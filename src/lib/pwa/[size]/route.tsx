import { renderAppIcon } from "../icon-image";

const ALLOWED_SIZES = new Set([192, 512]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ size: string }> },
) {
  const { size } = await context.params;
  const value = Number(size);

  if (!ALLOWED_SIZES.has(value)) {
    return new Response("Not found", { status: 404 });
  }

  return renderAppIcon(value);
}
