import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, postTitle, postUrl, type Post } from "../../lib/posts";

function describe(post: Post) {
  if (post.collection === "essays") return post.data.summary;
  if (post.collection === "photos") return post.data.alt;
  if (post.collection === "art")
    return post.data.images.map((image) => image.alt).join(", ");
  // Notes have no summary, so send their text without component tags.
  return (post.body ?? "").replace(/<\/?[A-Za-z][^>]*>/g, "").trim();
}

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((post) => !post.data.archive);
  return rss({
    title: "Nate Donato",
    description: "Essays, notes, photos and art by Nate Donato.",
    site: context.site!,
    items: posts.map((post) => ({
      title: postTitle(post),
      link: postUrl(post),
      pubDate: post.data.date,
      description: describe(post),
    })),
  });
}
