import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface WorkItem {
  _id: string
  title: string | null
  brandName?: string | null
  category?: string | null
  coverImage?: unknown
  contentUrl?: string | null
  description?: string | null
}
const CATEGORY_LABELS: Record<string, string> = {
  skincare: "Skincare Review",
  makeup: "Makeup Tutorial",
  ugc: "UGC Video / Reels",
  ambassador: "Brand Ambassador",
};

export function WorkCard({ work }: { work: WorkItem }) {
  return (
    <Card className="overflow-hidden flex flex-col justify-between group border-border/60">
      <div>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
          {work.coverImage ? (
            <Image
              src={urlFor(work.coverImage).width(600).height(750).url()}
              alt={work.title || "image-title"}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}
          {work.category && (
            <Badge
              variant="secondary"
              className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm"
            >
              {CATEGORY_LABELS[work.category] || work.category}
            </Badge>
          )}
        </div>

        <CardHeader className="pb-2">
          {work.brandName && (
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {work.brandName}
            </p>
          )}
          <CardTitle className="text-lg leading-snug">{work.title}</CardTitle>
        </CardHeader>

        {work.description && (
          <CardContent className="pb-4">
            <CardDescription className="line-clamp-2">
              {work.description}
            </CardDescription>
          </CardContent>
        )}
      </div>

      {work.contentUrl && (
        <CardFooter className="pt-0">
          <a href={work.contentUrl} target="_blank" rel="noreferrer">
            Lihat Konten
            <ExternalLink className="ml-2 h-3.5 w-3.5" />
          </a>
        </CardFooter>
      )}
    </Card>
  );
}
