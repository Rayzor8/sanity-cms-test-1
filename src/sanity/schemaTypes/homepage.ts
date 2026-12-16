import { defineField, defineType } from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Headline Utama',
      description: 'Teks besar yang pertama kali dilihat pengunjung (contoh: Beauty & Lifestyle Creator)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Sub-headline Singkat',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'bannerImage',
      title: 'Foto Banner Utama',
      description: 'Gunakan foto landscape resolusi tinggi (rasio 16:9)',
      type: 'image',
      options: {
        hotspot: true, // Memungkinkan klien mengatur titik fokus crop foto!
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Deskripsi Foto (Alt Text)',
          type: 'string',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredWorks',
      title: 'Karya Unggulan di Home (Maksimal 3)',
      description: 'Pilih beberapa karya terbaik untuk ditampilkan di halaman depan',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'work' }] }],
      validation: (Rule) => Rule.max(3),
    }),
  ],
})