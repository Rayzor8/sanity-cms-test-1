import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About & Biodata',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Nama Lengkap / Nama Panggung',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Niche / Spesialisasi',
      description: 'Contoh: Skincare Enthusiast • Makeup Artist • UGC Creator',
      type: 'string',
    }),
    defineField({
      name: 'profilePhoto',
      title: 'Foto Data Diri (Portrait)',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bio',
      title: 'Cerita Singkat / Biografi',
      type: 'array',
      of: [{ type: 'block' }], // Rich text editor sederhana
    }),
    defineField({
      name: 'audienceStats',
      title: 'Statistik Media Sosial (Media Kit)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', title: 'Platform (Instagram/TikTok/YouTube)', type: 'string' },
            { name: 'followers', title: 'Jumlah Followers (misal: 120K)', type: 'string' },
            { name: 'engagementRate', title: 'Engagement Rate (misal: 4.8%)', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'contactEmail',
      title: 'Email untuk Brand / Endorsement',
      type: 'string',
    }),
  ],
})