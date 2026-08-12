import { GET as handleGet } from "../stream";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string; fileId: string }> }
) {
  return handleGet(request, context, "download");
}
