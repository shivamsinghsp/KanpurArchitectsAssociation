import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { Event } from '@/lib/db/models/Event';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import { generateSlug } from '@/lib/utils/slugify';
import { revalidatePath } from 'next/cache';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const status = url.searchParams.get('status');

    let query: any = { isDeleted: false };
    
    if (status) {
      query.status = status;
    }

    const events = await Event.find(query).sort({ startDate: 1 }).lean();

    return apiSuccess({ events });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const data = await req.json();

    if (!data.title || !data.startDate || !data.endDate) {
      throw new AppError('Title, Start Date, and End Date are required', 400);
    }

    if (!data.slug) {
      let baseSlug = generateSlug(data.title);
      let slug = baseSlug;
      let counter = 1;
      
      while (await Event.exists({ slug })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
      data.slug = slug;
    }

    const newEvent = await Event.create(data);
    revalidatePath('/events');

    return apiSuccess({ event: newEvent }, 201);
  } catch (error: any) {
    if (error.code === 11000) {
      return apiError(new AppError('Slug must be unique', 409));
    }
    return apiError(error);
  }
}
