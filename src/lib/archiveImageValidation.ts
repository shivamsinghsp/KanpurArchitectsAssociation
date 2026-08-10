export const ARCHIVE_ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
] as const;

export const ARCHIVE_ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'] as const;

/** Keep under Next.js serverActions bodySizeLimit (5mb). */
export const ARCHIVE_MAX_FILE_SIZE_BYTES = 4.5 * 1024 * 1024;

export type ArchiveValidationResult =
  | { ok: true }
  | { ok: false; error: string };

export function validateArchiveImageFile(file: {
  type?: string;
  size?: number;
  name?: string;
}): ArchiveValidationResult {
  const type = (file.type || '').toLowerCase();
  const name = (file.name || '').toLowerCase();
  const size = file.size ?? 0;

  const hasAllowedMime = ARCHIVE_ALLOWED_MIME_TYPES.includes(
    type as (typeof ARCHIVE_ALLOWED_MIME_TYPES)[number]
  );
  const hasAllowedExt = ARCHIVE_ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));

  if (!hasAllowedMime && !hasAllowedExt) {
    return { ok: false, error: 'Unsupported image format.' };
  }

  if (size <= 0) {
    return { ok: false, error: 'Upload failed. Please try again.' };
  }

  if (size > ARCHIVE_MAX_FILE_SIZE_BYTES) {
    return { ok: false, error: 'Image exceeds the maximum allowed size.' };
  }

  return { ok: true };
}

/** Lightweight magic-byte check to reject obviously corrupted / non-image files. */
export function looksLikeImageBuffer(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;

  // JPEG
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;

  // PNG
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return true;
  }

  // WEBP (RIFF....WEBP)
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return true;
  }

  return false;
}
