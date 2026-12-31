import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The folder a post lives in decides its type.
const posts = (type: string) =>
  glob({ base: `./src/content/${type}`, pattern: "**/[^_]*.{md,mdx}" });

const common = {
  date: z.coerce.date(),
  draft: z.boolean().default(false),
};

const notes = defineCollection({
  loader: posts("notes"),
  schema: z.object(common),
});

const photos = defineCollection({
  loader: posts("photos"),
  schema: ({ image }) =>
    z.object({ ...common, image: image(), alt: z.string() }),
});

const essays = defineCollection({
  loader: posts("essays"),
  schema: z.object({ ...common, title: z.string(), summary: z.string() }),
});

export const collections = { notes, photos, essays };
