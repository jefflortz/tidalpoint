import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('article').title('Articles'),
      S.documentTypeListItem('socialCampaign').title('Social Campaigns — Review & Schedule'),
      S.documentTypeListItem('locationPage').title('Location pages'),
      S.documentTypeListItem('photo').title('Photo library'),
      S.divider(),
      S.documentTypeListItem('author').title('Authors'),
      S.documentTypeListItem('category').title('Categories'),
    ])
