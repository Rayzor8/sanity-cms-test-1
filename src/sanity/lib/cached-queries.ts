import { sanityFetch } from './live'
import { HOME_QUERY, ABOUT_QUERY, WORKS_QUERY } from './queries'

export async function getHomeData() {
  'use cache'
  const { data } = await sanityFetch({ query: HOME_QUERY })
  return data
}

export async function getAboutData() {
  'use cache'
  const { data } = await sanityFetch({ query: ABOUT_QUERY })
  return data
}

export async function getWorksData() {
  'use cache'
  const { data } = await sanityFetch({ query: WORKS_QUERY })
  return data
}