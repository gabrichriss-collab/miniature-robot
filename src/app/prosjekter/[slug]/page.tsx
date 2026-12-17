import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Prosjekt" };
  const title = `${project.title} — ${project.category}`;
  return {
    title,
    description: project.shortDescription,
    openGraph: { title, description: project.shortDescription }
  };
}

function ImageStrip({
  images,
  label
}: {
  images: string[];
  label: string;
}) {
  return (
    <section className="mx-auto max-w-[var(--page-max)] px-6 py-14 md:px-10 md:py-20">
      <p className="kicker mb-6">{label}</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <div
            key={`${label}-${i}`}
            className="relative overflow-hidden bg-surface"
            style={{ aspectRatio: "4 / 3" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${label} ${i + 1}`}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ProjectPage({ params }: Params) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const before = project.beforeImages ?? [];
  const process = project.processImages ?? [];
  const finished = project.finishedImages ?? [];

  return (
    <>
      {/* Toppdel i samme hvite system som resten av nettstedet:
          tekst oeverst, prosjektfotografiet under. */}
      <header className="mx-auto max-w-[var(--page-max)] px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-40">
        <p className="kicker fade-in">
          {project.category} · {project.location} · {project.year}
        </p>
        <h1 className="display t-page fade-in mt-3 max-w-[20ch] md:mt-4" style={{ animationDelay: "120ms" }}>
          {project.title}
        </h1>
        <p className="lede fade-in mt-5 md:mt-6" style={{ animationDelay: "240ms" }}>
          {project.shortDescription}
        </p>
      </header>
      <div className="mx-auto max-w-[var(--page-max)] px-6 md:px-10">
        <div
          aria-hidden
          className="aspect-[4/3] w-full md:aspect-[21/9]"
          style={{
            background: project.gradient,
            backgroundImage: project.heroImage
              ? `url(${project.heroImage}), ${project.gradient}`
              : project.gradient,
            backgroundSize: "cover",
            backgroundPosition: project.heroImagePosition ?? "center"
          }}
        />
      </div>

      {/* Sections */}
      {project.challenge && (
        <section className="mx-auto max-w-[var(--page-max)] px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display t-sub">Utgangspunktet</h2>
            </div>
            <p className="md:col-span-8 max-w-2xl text-lg text-ink/85">
              {project.challenge}
            </p>
          </div>
        </section>
      )}

      {before.length > 0 && <ImageStrip label="Før" images={before} />}

      {project.solution && (
        <section className="mx-auto max-w-[var(--page-max)] px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display t-sub">Løsningen</h2>
            </div>
            <p className="md:col-span-8 max-w-2xl text-lg text-ink/85">
              {project.solution}
            </p>
          </div>
        </section>
      )}

      {project.execution && (
        <section className="mx-auto max-w-[var(--page-max)] px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display t-sub">Utførelsen</h2>
            </div>
            <p className="md:col-span-8 max-w-2xl text-lg text-ink/85">
              {project.execution}
            </p>
          </div>
        </section>
      )}

      {process.length > 0 && (
        <ImageStrip label="Underveis" images={process} />
      )}

      {project.details && (
        <section className="bg-surface">
          <div className="mx-auto max-w-[var(--page-max)] px-6 py-20 md:px-10 md:py-28">
            <div className="grid gap-14 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="display t-sub">Detaljene</h2>
              </div>
              <p className="md:col-span-8 max-w-2xl text-lg text-ink/85">
                {project.details}
              </p>
            </div>
          </div>
        </section>
      )}

      {finished.length > 0 && <ImageStrip label="Ferdig" images={finished} />}

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-32">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <h2 className="display t-section max-w-2xl">
              Vurderer du et lignende prosjekt?
            </h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/prisestimat"
                className="link-line text-[0.9375rem]"
              >
                Få prisestimat →
              </Link>
              <Link
                href={`/kontakt?type=tilbud&prosjekt=${encodeURIComponent(project.title)}`}
                className="btn btn-dark group !pr-5"
              >
                Be om tilbud
                <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
