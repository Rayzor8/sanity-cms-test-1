import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { getHomeData } from "@/sanity/lib/cached-queries";

export default async function HomePage() {
  const data = await getHomeData();

  if (!data) {
    return (
      <div className="p-12 text-center">
        Silakan isi konten Home Page di /studio terlebih dahulu.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">
      {/* Hero & Banner */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {data.heroTitle}
          </h1>
          {data.heroSubtitle && (
            <p className="text-lg text-stone-600">{data.heroSubtitle}</p>
          )}
        </div>

        {data.bannerImage && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-stone-200">
            <Image
              src={urlFor(data.bannerImage).width(1600).height(900).url()}
              alt={data.bannerImage.alt || data.heroTitle || "image-banner"}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}
      </section>

      {/* Featured Works */}
      {data.featuredWorks && data.featuredWorks.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Featured Collaborations</h2>
            <Link
              href="/works"
              className="text-sm text-rose-600 hover:underline"
            >
              Lihat Semua Works →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.featuredWorks.map((work) => (
              <a
                key={work._id}
                href={work.contentUrl || "/works"}
                target="_blank"
                rel="noreferrer"
                className="group block space-y-3"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-200">
                  {work.coverImage && (
                    <Image
                      src={urlFor(work.coverImage).width(600).height(750).url()}
                      alt={work.title || "image-title"}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-rose-500">
                    {work.brandName}
                  </p>
                  <h3 className="font-medium">{work.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
