"use server";

import { connectToDatabase } from "@/lib/db";
import Founder, { type FounderSlot } from "@/models/Founder";
import { uploadImageToCloudinary, deleteImageFromCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { verifyAuth } from "@/lib/auth";

export type FoundingTeamMember = {
  id: string;
  slot: FounderSlot;
  name: string;
  designation: string;
  image: string;
};

export type FoundingTeamSlotView = {
  slot: FounderSlot;
  member: FoundingTeamMember | null;
};

const MAX_SLOTS = 3;
const VALID_SLOTS: FounderSlot[] = [1, 2, 3];

function parseSlot(value: unknown): FounderSlot | null {
  const n = typeof value === "string" ? parseInt(value, 10) : Number(value);
  if (n === 1 || n === 2 || n === 3) return n;
  return null;
}

function serializeMember(doc: {
  _id: { toString(): string };
  slot: number;
  name: string;
  designation: string;
  image: string;
}): FoundingTeamMember {
  return {
    id: doc._id.toString(),
    slot: doc.slot as FounderSlot,
    name: doc.name,
    designation: doc.designation,
    image: doc.image,
  };
}

/**
 * One-time-safe migration: map legacy founder docs (order/isActive) into unique slots 1–3.
 * Extra records beyond 3 are removed. Records without slots get the next free slot by order.
 */
let founderMigrationChecked = false;

async function ensureSlotMigration() {
  if (founderMigrationChecked) return;

  const all = await Founder.find().lean();
  if (all.length === 0) {
    founderMigrationChecked = true;
    return;
  }

  const withSlot = all.filter((f) => VALID_SLOTS.includes(f.slot as FounderSlot));
  const withoutSlot = all.filter((f) => !VALID_SLOTS.includes(f.slot as FounderSlot));

  if (withoutSlot.length === 0 && withSlot.length <= MAX_SLOTS) {
    // Deduplicate slots if somehow duplicated
    const seen = new Set<number>();
    for (const f of withSlot) {
      if (seen.has(f.slot)) {
        await Founder.findByIdAndDelete(f._id);
      } else {
        seen.add(f.slot);
      }
    }
    founderMigrationChecked = true;
    return;
  }

  // Prefer already-slotted, then legacy by order ascending
  const legacySorted = [...withoutSlot].sort((a, b) => {
    const aOrder = (a as unknown as { order?: number }).order;
    const bOrder = (b as unknown as { order?: number }).order;
    const ao = typeof aOrder === "number" ? aOrder : 999;
    const bo = typeof bOrder === "number" ? bOrder : 999;
    return ao - bo;
  });

  const usedSlots = new Set<number>(withSlot.map((f) => f.slot));
  let nextSlot = 1;

  for (const f of legacySorted) {
    while (nextSlot <= MAX_SLOTS && usedSlots.has(nextSlot)) nextSlot++;
    if (nextSlot > MAX_SLOTS) {
      await Founder.findByIdAndDelete(f._id);
      continue;
    }
    await Founder.findByIdAndUpdate(f._id, {
      $set: { slot: nextSlot },
      $unset: { order: 1, isActive: 1, linkedin: 1, twitter: 1 },
    });
    usedSlots.add(nextSlot);
    nextSlot++;
  }

  // Cap any overflow
  const remaining = await Founder.find().sort({ slot: 1 }).lean();
  if (remaining.length > MAX_SLOTS) {
    for (const extra of remaining.slice(MAX_SLOTS)) {
      await Founder.findByIdAndDelete(extra._id);
    }
  }

  founderMigrationChecked = true;
}

export async function getFoundingTeamSlots(): Promise<FoundingTeamSlotView[]> {
  await connectToDatabase();
  await ensureSlotMigration();

  const members = await Founder.find()
    .sort({ slot: 1 })
    .lean();

  const bySlot = new Map<number, FoundingTeamMember>();
  for (const m of members) {
    if (!VALID_SLOTS.includes(m.slot as FounderSlot)) continue;
    if (bySlot.has(m.slot)) continue;
    bySlot.set(m.slot, serializeMember(m as typeof m & { _id: { toString(): string } }));
  }

  return VALID_SLOTS.map((slot) => ({
    slot,
    member: bySlot.get(slot) ?? null,
  }));
}

/** Public: only configured members, sorted by slot, max 3. */
export async function getFoundingTeam(): Promise<FoundingTeamMember[]> {
  const slots = await getFoundingTeamSlots();
  return slots
    .filter((s) => s.member !== null)
    .map((s) => s.member!)
    .slice(0, MAX_SLOTS);
}

export async function saveFoundingTeamSlot(formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    await verifyAuth();
    await connectToDatabase();
    await ensureSlotMigration();

    const slot = parseSlot(formData.get("slot"));
    if (!slot) {
      return { success: false, error: "Invalid slot. Only positions 1, 2, or 3 are allowed." };
    }

    const name = String(formData.get("name") || "").trim();
    const designation = String(formData.get("designation") || "").trim();
    const memberId = String(formData.get("memberId") || "").trim();
    const croppedImage = formData.get("croppedImage") as string | null;

    if (!name) return { success: false, error: "Name is required." };
    if (!designation) return { success: false, error: "Designation is required." };

    const existingInSlot = await Founder.findOne({ slot }).lean();
    const editing =
      memberId
        ? await Founder.findById(memberId).lean()
        : existingInSlot;

    let imageUrl = editing?.image || "";

    if (croppedImage && croppedImage.startsWith("data:image")) {
      const base64Data = croppedImage.replace(/^data:image\/\w+;base64,/, "");
      const buffer = Buffer.from(base64Data, "base64");
      imageUrl = await uploadImageToCloudinary(buffer, "founders");

      // Clean up previous image when replacing
      if (editing?.image && editing.image !== imageUrl) {
        try {
          await deleteImageFromCloudinary(editing.image);
        } catch {
          // non-fatal
        }
      }
    }

    if (!imageUrl) {
      return { success: false, error: "Profile image is required." };
    }

    // If editing an existing member and moving them to a different slot, swap safely
    if (editing && editing.slot !== slot) {
      const previousSlot = editing.slot as FounderSlot;
      const occupant = await Founder.findOne({ slot });

      if (occupant && occupant._id.toString() !== editing._id.toString()) {
        // Free target slot → move editor → restore occupant to previous slot
        await Founder.collection.updateOne(
          { _id: occupant._id },
          { $set: { slot: -1, updatedAt: new Date() } }
        );
        await Founder.collection.updateOne(
          { _id: editing._id },
          {
            $set: {
              name,
              designation,
              image: imageUrl,
              slot,
              updatedAt: new Date(),
            },
          }
        );
        await Founder.collection.updateOne(
          { _id: occupant._id },
          { $set: { slot: previousSlot, updatedAt: new Date() } }
        );
      } else {
        await Founder.findByIdAndUpdate(editing._id, {
          name,
          designation,
          image: imageUrl,
          slot,
        });
      }
    } else if (editing) {
      await Founder.findByIdAndUpdate(editing._id, {
        name,
        designation,
        image: imageUrl,
        slot,
      });
    } else {
      // Configuring an empty slot — enforce max 3 at write time
      const count = await Founder.countDocuments();
      if (count >= MAX_SLOTS) {
        return {
          success: false,
          error: "Maximum of 3 founding team members reached. Clear a slot before adding another.",
        };
      }

      const occupied = await Founder.findOne({ slot });
      if (occupied) {
        return { success: false, error: `Position ${slot} is already configured. Edit it instead.` };
      }

      await Founder.create({
        name,
        designation,
        image: imageUrl,
        slot,
      });
    }

    // Hard cap safety net
    const all = await Founder.find().sort({ slot: 1 });
    if (all.length > MAX_SLOTS) {
      for (const extra of all.slice(MAX_SLOTS)) {
        await Founder.findByIdAndDelete(extra._id);
      }
    }

    revalidatePath("/");
    revalidatePath("/admin/founders");
    return { success: true };
  } catch (err: unknown) {
    console.error("saveFoundingTeamSlot error:", err);
    const message = err instanceof Error ? err.message : "Failed to save founding team member.";
    if (message.includes("duplicate key") || message.includes("E11000")) {
      return { success: false, error: "That position is already taken. Please refresh and try again." };
    }
    return { success: false, error: message };
  }
}

export async function clearFoundingTeamSlot(slot: number): Promise<{ success: boolean; error?: string }> {
  try {
    await verifyAuth();
    await connectToDatabase();

    const parsed = parseSlot(slot);
    if (!parsed) {
      return { success: false, error: "Invalid slot." };
    }

    const member = await Founder.findOne({ slot: parsed });
    if (!member) {
      return { success: true };
    }

    if (member.image) {
      try {
        await deleteImageFromCloudinary(member.image);
      } catch {
        // non-fatal
      }
    }

    await Founder.findByIdAndDelete(member._id);

    revalidatePath("/");
    revalidatePath("/admin/founders");
    return { success: true };
  } catch (err: unknown) {
    console.error("clearFoundingTeamSlot error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to clear slot.",
    };
  }
}

/** Reject legacy unbounded create attempts. */
export async function createFounder(): Promise<never> {
  await verifyAuth();
  throw new Error(
    "Creating unlimited founders is disabled. Use the three founding team slots on /admin/founders."
  );
}
