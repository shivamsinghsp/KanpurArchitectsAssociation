import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { Architect } from '@/lib/db/models/Architect';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import { generateSlug } from '@/lib/utils/slugify';
import { revalidatePath } from 'next/cache';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const search = url.searchParams.get('search') || '';
    const status = url.searchParams.get('status');

    let query: any = { isDeleted: false };
    
    if (search) {
      query.$text = { $search: search };
    }
    if (status) {
      query.isActive = status === 'active';
    }

    const architects = await Architect.find(query).sort({ displayOrder: 1, createdAt: -1 }).lean();

    return apiSuccess({ architects });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const data = await req.json();

    if (!data.name || !data.phone) {
      throw new AppError('Name and phone are required', 400);
    }

    // Auto-generate slug if not provided or empty
    if (!data.slug) {
      let baseSlug = generateSlug(data.name);
      let slug = baseSlug;
      let counter = 1;
      
      // Ensure unique slug
      while (await Architect.exists({ slug })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
      data.slug = slug;
    }

    const newArchitect = await Architect.create(data);

    // Revalidate frontend cache
    revalidatePath('/architects');

    return apiSuccess({ architect: newArchitect }, 201);
  } catch (error: any) {
    if (error.code === 11000) {
      return apiError(new AppError('Slug must be unique', 409));
    }
    return apiError(error);
  }
}
