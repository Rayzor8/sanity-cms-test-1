import { WorksGallery } from "@/components/works-gallery";
import { Badge } from "@/components/ui/badge";
import { getWorksData } from "@/sanity/lib/cached-queries";

export default async function WorksPage() {
  const data = await getWorksData();

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
      <div className="max-w-2xl space-y-3">
        <Badge variant="outline">Portfolio</Badge>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Selected Works & Campaigns
        </h1>
        <p className="text-muted-foreground">
          Kumpulan kolaborasi brand, ulasan produk skincare, tutorial makeup,
          dan konten UGC.
        </p>
      </div>

      <WorksGallery works={data || []} />
    </div>
  );
}
