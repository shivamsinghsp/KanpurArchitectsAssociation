import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { Architect } from '@/lib/db/models/Architect';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import { revalidatePath } from 'next/cache';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    await connectDB();
    const architect = await Architect.findOne({
      _id: resolvedParams.id,
      isDeleted: false,
    });

    if (!architect) {
      throw new AppError('Architect not found', 404);
    }

    return apiSuccess({ architect });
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

    const architect = await Architect.findOneAndUpdate(
      { _id: resolvedParams.id, isDeleted: false },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!architect) {
      throw new AppError('Architect not found', 404);
    }

    // Revalidate frontend cache
    revalidatePath('/architects');
    revalidatePath(`/architects/${architect.slug}`);

    return apiSuccess({ architect });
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
    
    // Soft delete
    const architect = await Architect.findOneAndUpdate(
      { _id: resolvedParams.id },
      { $set: { isDeleted: true, isActive: false } },
      { new: true }
    );

    if (!architect) {
      throw new AppError('Architect not found', 404);
    }

    // Revalidate frontend cache
    revalidatePath('/architects');
    if (architect.slug) {
      revalidatePath(`/architects/${architect.slug}`);
    }

    return apiSuccess({ message: 'Architect deleted successfully' });
  } catch (error) {
    return apiError(error);
  }
}
