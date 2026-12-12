import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Messaging apps read the original HTML and need absolute preview URLs.
export async function GET(
  request: Request,
  { params }: { params: Promise<{ edition: string }> },
) {
  const { edition } = await params;
  if (edition !== "emerald" && edition !== "classic") {
    return new Response("Not found", { status: 404 });
  }

  const file = edition === "emerald" ? "index.html" : "invitation.html";
  const html = await readFile(join(process.cwd(), "public", file), "utf8");
  const url = new URL(request.url);
  const host = request.headers.get("host") || url.host;
  const protocol = request.headers.get("x-forwarded-proto") === "https" ? "https:" : url.protocol;
  // Construct a fresh origin so an internal server port cannot leak into shared links.
  const origin = new URL(process.env.INVITATION_ORIGIN || `${protocol}//${host}`).origin;

  const preview = html
    .replaceAll('content="images/', `content="${origin}/images/`)
    .replace('<meta property="og:type"', `<meta property="og:url" content="${origin}/${file}">\n<meta property="og:type"`);

  return new Response(preview, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
