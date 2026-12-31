import { getCollection, type CollectionEntry } from "astro:content";

export const postTypes = ["essays", "notes", "photos", "art"] as const;
export type PostType = (typeof postTypes)[number];
export type Post = CollectionEntry<PostType>;

/** Newest first. Drafts show up in `npm run dev` but are never built. */
export async function getPosts(type?: PostType): Promise<Post[]> {
  const types = type ? [type] : postTypes;
  const groups = await Promise.all(
    types.map((t) =>
      getCollection(t, ({ data }) => import.meta.env.DEV || !data.draft),
    ),
  );
  return (groups.flat() as Post[]).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export const postUrl = (post: Post) => `/blog/${post.collection}/${post.id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const labels = { notes: "Note", photos: "Photo", art: "Art" };

/** Text for page titles and the RSS feed, since only essays have real titles. */
export const postTitle = (post: Post) =>
  post.collection === "essays"
    ? post.data.title
    : `${labels[post.collection]}, ${formatDate(post.data.date)}`;
