'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { WorkCard, type WorkItem } from '@/components/work-card'
import { Card, CardContent } from '@/components/ui/card'

const CATEGORIES = [
  { value: 'all', label: 'Semua Karya' },
  { value: 'skincare', label: 'Skincare Review' },
  { value: 'makeup', label: 'Makeup Tutorial' },
  { value: 'ugc', label: 'UGC Video / Reels' },
  { value: 'ambassador', label: 'Brand Ambassador' },
]

export function WorksGallery({ works }: { works: WorkItem[] }) {
  return (
    <Tabs defaultValue="all" className="space-y-8">
      <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/70 p-1">
        {CATEGORIES.map((cat) => (
          <TabsTrigger key={cat.value} value={cat.value}>
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {CATEGORIES.map((cat) => {
        const filtered =
          cat.value === 'all'
            ? works
            : works.filter((w) => w.category === cat.value)

        return (
          <TabsContent key={cat.value} value={cat.value} className="mt-0">
            {filtered.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  Belum ada portofolio pada kategori ini.
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filtered.map((work) => (
                  <WorkCard key={work._id} work={work} />
                ))}
              </div>
            )}
          </TabsContent>
        )
      })}
    </Tabs>
  )
}