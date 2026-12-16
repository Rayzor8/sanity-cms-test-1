import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Kelola Website Portofolio')
    .items([
      // Singleton: Home Page
      S.listItem()
        .title('Home Page (Banner & Utama)')
        .id('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage')),

      // Singleton: About Me
      S.listItem()
        .title('About & Biodata')
        .id('aboutPage')
        .child(S.document().schemaType('aboutPage').documentId('aboutPage')),

      S.divider(),

      // Collection: Portfolio Works
      S.documentTypeListItem('work').title('Portfolio Works (Konten & Brand)'),
    ])