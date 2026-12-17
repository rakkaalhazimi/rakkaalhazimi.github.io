import { defineCollection, defineContentConfig } from '@nuxt/content';
import { z } from 'zod';



const createLogoSchema = () => z.object({
  name: z.string(),
  icon_path: z.string(),
})

const createExperienceSchema = () => z.object({
  title: z.string(),
  company: z.string(),
  points: z.array(z.string()),
  date_start: z.date(),
  date_end: z.date(),
  icon_path: z.string(),
})

const createProjectSchema = () => z.object({
  title: z.string(),
  description: z.string(),
  categories: z.array(z.string()),
  process: z.array(z.string()),
  date: z.date(),
  link: z.string(),
  img_path: z.string(),
  images: z.array(z.string()).optional(),
})

const createGameSchema = () => z.object({
  title: z.string(),
  uid: z.string(),
  nickname: z.string(),
  level: z.string(),
  logo_path: z.string(),
  bg_path: z.string(),
})

const createCosplaySchema = () => z.object({
  character: z.string(),
  event_name: z.string(),
  date: z.date(),
  img_path: z.string(),
})

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'data',
      source: 'index.yml',
      schema: z.object({
        tabs: z.array(z.object({
          title: z.string(),
          icon: z.string(),
        })),
      })
    }),

    softwareEngineer: defineCollection({
      type: 'data',
      source: 'software-engineer.yml',
      schema: z.object({
        about: z.string(),
        skills: z.object({
          programming_languages: z.array(createLogoSchema()),
          frameworks: z.array(createLogoSchema()),
          database: z.array(createLogoSchema()),
          cloud: z.array(createLogoSchema()),
          third_party: z.array(createLogoSchema()),
        }),
        experiences: z.array(createExperienceSchema()),
        projects: z.array(createProjectSchema()),
      })
    }),

    game: defineCollection({
      type: 'data',
      source: 'game.yml',
      schema: z.object({
        gacha_games: z.array(createGameSchema()),
      }),
    }),

    cosplay: defineCollection({
      type: 'data',
      source: 'cosplay.yml',
      schema: z.object({
        cosplay: z.array(createCosplaySchema()),
      })
    }),
  }
});

