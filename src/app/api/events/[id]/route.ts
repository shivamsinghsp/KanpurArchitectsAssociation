import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { Event } from '@/lib/db/models/Event';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import { revalidatePath } from 'next/cache';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    await connectDB();
    const event = await Event.findOne({
      _id: resolvedParams.id,
      isDeleted: false,
    });

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    return apiSuccess({ event });
  } catch (error) {
    return apiError(error);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    await connectDB();
    const data = await req.json();

    const event = await Event.findOneAndUpdate(
      { _id: resolvedParams.id, isDeleted: false },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    revalidatePath('/events');
    revalidatePath(`/events/${event.slug}`);

    return apiSuccess({ event });
  } catch (error: any) {
    if (error.code === 11000) {
      return apiError(new AppError('Slug must be unique', 409));
    }
    return apiError(error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    await connectDB();
    
    const event = await Event.findOneAndUpdate(
      { _id: resolvedParams.id },
      { $set: { isDeleted: true, status: 'cancelled' } },
      { new: true }
    );

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    revalidatePath('/events');
    if (event.slug) {
      revalidatePath(`/events/${event.slug}`);
    }

    return apiSuccess({ message: 'Event deleted successfully' });
  } catch (error) {
    return apiError(error);
  }
}
