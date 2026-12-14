import {defineArrayMember, defineField, defineType} from 'sanity'

// Photo library: one place to keep every licensed photo, with its alt text,
// licence and where it is used. The website does not read these documents;
// articles and pages still pick their own images.
export const photoType = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Short name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe what is in the photo, for screen readers and search.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Region', value: 'region'},
          {title: 'Main site', value: 'site'},
          {title: 'Article', value: 'article'},
          {title: 'Unused', value: 'unused'},
        ],
        layout: 'grid',
      },
    }),
    defineField({name: 'stockId', title: 'Stock number', type: 'string', description: 'For example iStock-1226870245.'}),
    defineField({
      name: 'licence',
      title: 'Licence',
      type: 'string',
      options: {
        list: [
          {title: 'iStock standard (commercial)', value: 'istock-standard'},
          {title: 'iStock extended (commercial)', value: 'istock-extended'},
          {title: 'Own photo', value: 'own'},
          {title: 'Not confirmed', value: 'unconfirmed'},
        ],
      },
      description: 'Commercial licences only. Never use "Editorial use only" photos.',
    }),
    defineField({
      name: 'usedOn',
      title: 'Where it is used',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'Pages or articles, for example "Cape Cod page" or "Article: The Business Grew".',
    }),
    defineField({name: 'notes', title: 'Notes', type: 'text', rows: 3}),
  ],
  preview: {
    select: {title: 'title', media: 'image', stockId: 'stockId', tags: 'tags'},
    prepare: ({title, media, stockId, tags}) => ({
      title,
      media,
      subtitle: [stockId, Array.isArray(tags) ? tags.join(', ') : undefined].filter(Boolean).join(' · '),
    }),
  },
  orderings: [{title: 'Name', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]}],
})
