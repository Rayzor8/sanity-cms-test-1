import { defineQuery } from 'next-sanity'

export const HOME_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    heroTitle,
    heroSubtitle,
    bannerImage,
    featuredWorks[]->{
      _id,
      title,
      brandName,
      category,
      coverImage,
      contentUrl
    }
  }
`)

export const ABOUT_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0]{
    fullName,
    tagline,
    profilePhoto,
    bio,
    audienceStats,
    contactEmail
  }
`)

export const WORKS_QUERY = defineQuery(`
  *[_type == "work"] | order(_createdAt desc){
    _id,
    title,
    brandName,
    category,
    coverImage,
    contentUrl,
    description
  }
`)