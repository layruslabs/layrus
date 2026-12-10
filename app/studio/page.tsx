import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Arrow } from "@/components/Arrow";
import { StudioLoginForm } from "@/components/studio/StudioLoginForm";
import { isStudioAuthed, studioConfigured } from "@/lib/studio-auth";
import { STUDIO_ASSETS } from "@/lib/studio-assets";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Brand Studio",
  description: "Private Layrus Labs brand asset library.",
  robots: { index: false, follow: false },
};

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  if (!(await isStudioAuthed())) {
    const params = await searchParams;
    const requested = typeof params.next === "string" ? params.next : "/studio";
    const next =
      requested === "/studio" ||
      STUDIO_ASSETS.some((asset) => requested === `/studio/assets/${asset.file}`)
        ? requested
        : "/studio";

    return (
      <>
        <PageHeader
          eyebrow="Private"
          title="Brand Studio"
          intro="The working library of Layrus Labs brand assets. Enter the studio password to continue."
        />

        <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
          <div className="max-w-md">
            {studioConfigured() ? (
              <StudioLoginForm next={next} />
            ) : (
              <div className="card p-6 md:p-8">
                <p
                  style={{ color: "var(--text-primary)", fontFamily: "var(--font-inter)" }}
                  className="text-sm leading-relaxed"
                >
                  The studio is not available right now.
                </p>
              </div>
            )}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Private"
        title="Brand assets"
        intro="Every asset as a self-contained HTML file. Fonts, CSS and images are inlined, so each one opens and prints exactly as it was designed."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div
          style={{ borderColor: "var(--border)" }}
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
        >
          <p
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
            className="text-sm"
          >
            {STUDIO_ASSETS.length} assets · signed in
          </p>

          <form action={logout}>
            <button type="submit" className="btn-outline">
              Sign out
            </button>
          </form>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STUDIO_ASSETS.map((asset, index) => (
            <article key={asset.file} className="card flex h-full flex-col p-6">
              <p className="eyebrow" style={{ color: "var(--accent-terracotta)" }}>
                {String(index + 1).padStart(2, "0")} · {asset.category}
              </p>

              <h2
                style={{
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-playfair)",
                }}
                className="mt-3 text-2xl font-bold leading-tight"
              >
                {asset.title}
              </h2>

              <p
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-inter)" }}
                className="mt-3 text-sm leading-relaxed"
              >
                {asset.description}
              </p>

              <p
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-inter)" }}
                className="mt-4 text-[0.75rem] tracking-wide uppercase"
              >
                {asset.meta}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                <a
                  href={`/studio/assets/${asset.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open asset <Arrow />
                </a>
                <a
                  href={`/studio/assets/${asset.file}?download=1`}
                  download={asset.file}
                  className="btn-ghost"
                >
                  Download HTML
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
