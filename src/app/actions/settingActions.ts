"use server";

import { connectToDatabase } from '@/lib/db';
import Setting from '@/models/Setting';
import { revalidatePath } from 'next/cache';
import { verifyAuth } from '@/lib/auth';

const defaultSettings: Record<string, string> = {
  siteEmail: 'hello@kanpurarchitects.in',
  sitePhone: '+91 512 XXX XXXX',
  siteAddress: 'Kanpur Architect Council, Civil Lines, Kanpur, UP 208001',
  workingHours: 'Mon-Sat, 10:00 AM — 6:00 PM',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
  whatsapp: 'https://wa.me/910000000000',
};

type SettingsCache = {
  data: Record<string, string>;
  expiresAt: number;
};

const SETTINGS_TTL_MS = 60_000;
let settingsCache: SettingsCache | null = null;

export async function getSettings() {
  try {
    if (settingsCache && settingsCache.expiresAt > Date.now()) {
      return settingsCache.data;
    }

    await connectToDatabase();
    const settings = await Setting.find({}).lean();
    
    const settingsMap = { ...defaultSettings };
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });

    settingsCache = {
      data: settingsMap,
      expiresAt: Date.now() + SETTINGS_TTL_MS,
    };
    
    return settingsMap;
  } catch (error) {
    console.error("Error fetching settings:", error);
    return settingsCache?.data || defaultSettings;
  }
}

export async function updateSettings(data: Record<string, string>) {
  try {
    await verifyAuth();
    await connectToDatabase();
    
    for (const [key, value] of Object.entries(data)) {
      await Setting.findOneAndUpdate(
        { key },
        { value },
        { upsert: true, new: true }
      );
    }

    settingsCache = null;
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error: unknown) {
    console.error("Error updating settings:", error);
    return { success: false, error: error instanceof Error ? error.message : "Update failed" };
  }
}
