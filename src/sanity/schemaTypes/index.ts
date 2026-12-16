import { type SchemaTypeDefinition } from 'sanity'
import { workType } from './work'
import { aboutPageType } from './about'
import { homePageType } from './homepage'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homePageType, aboutPageType, workType],
}
