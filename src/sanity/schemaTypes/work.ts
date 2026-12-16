import { defineField, defineType } from 'sanity'

export const workType = defineType({
  name: 'work',
  title: 'Portfolio Works',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Judul Campaign / Konten',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'brandName',
      title: 'Nama Brand / Klien',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Kategori Konten',
      type: 'string',
      options: {
        list: [
          { title: 'Skincare Review', value: 'skincare' },
          { title: 'Makeup Tutorial', value: 'makeup' },
          { title: 'UGC Video / Reels', value: 'ugc' },
          { title: 'Brand Ambassador', value: 'ambassador' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Thumbnail / Foto Hasil Karya',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'contentUrl',
      title: 'Link Postingan (Instagram / TikTok / YouTube)',
      type: 'url',
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Singkat & Hasil Campaign',
      type: 'text',
      rows: 3,
    }),
  ],
})