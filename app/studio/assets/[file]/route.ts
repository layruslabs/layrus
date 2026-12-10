import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isStudioAuthed } from "@/lib/studio-auth";
import { findStudioAsset } from "@/lib/studio-assets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The assets live outside public/ on purpose: every request is checked against
 * the studio session before a single byte of the HTML is returned, so there is
 * no unprotected static URL hiding behind the login.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;

  if (!(await isStudioAuthed())) {
    const login = new URL("/studio", request.url);
    login.searchParams.set("next", `/studio/assets/${file}`);
    return NextResponse.redirect(login);
  }

  const asset = findStudioAsset(file);
  if (!asset) {
    return new NextResponse("Asset not found", { status: 404 });
  }

  const assetPath = path.join(
    process.cwd(),
    "private",
    "brand-assets",
    asset.file,
  );

  try {
    const html = await readFile(assetPath);
    const download = new URL(request.url).searchParams.get("download") === "1";

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${asset.file}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
        "Referrer-Policy": "no-referrer",
      },
    });
  } catch (error) {
    console.error(`studio: could not read ${asset.file}`, error);
    return new NextResponse("Asset not available", { status: 404 });
  }
}
