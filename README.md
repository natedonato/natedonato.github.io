# natedonato.com

Built with [Astro](https://astro.build). Needs the Node version in `.node-version` (`fnm use`).

```
npm install
npm run dev      # local site at localhost:4321, drafts included
npm run build    # production build in dist/, drafts left out
npm run check    # type check
```

## Posting

Add a file to one of these folders. The file name becomes the URL, e.g.
`src/content/notes/hello.md` is `/blog/notes/hello/`.

| Folder                | Required fields            |
| --------------------- | -------------------------- |
| `src/content/notes/`  | `date`                     |
| `src/content/photos/` | `date`, `image`, `alt`     |
| `src/content/art/`    | `date`, `images`           |
| `src/content/essays/` | `date`, `title`, `summary` |

Add `draft: true` to keep a post out of the live site. Each folder has an example draft to copy.
Photos sit next to their post and are resized automatically.

Wrap text in `<pre class="text">` when its exact spacing matters.

Art posts hold GIFs and glitch art. The files are never resized. Each one lists its images, and tags are optional:

```yaml
date: 2013-04-22
images:
  - src: ./cubes.gif
    alt: Spinning cubes
tags: [gif, python]
```

Add `archive: true` to any post to leave it out of the main feed and RSS.

### Components in posts

Name the file `.mdx` instead of `.md` and use a component without importing it:

```mdx
Reach out via <Popup src="/assets/about/pigeon.gif" alt="A pigeon">other channels</Popup>.
```

To add another component, create it in `src/components/` and list it in `PostBody.astro`.

## Layout

- `src/pages/`: the site's pages
- `public/`: files served as they are, including the rain page sounds and the zine PDFs

Other repos also publish under this domain (such as `/generative/`), so don't reuse their names for pages.

## Page fades in other projects

Any project served from `www.natedonato.com` can fade to and from this site. Add this inside its `<head>`:

```html
<script src="/page-transition.js"></script>
```

If the page color comes from a canvas or image, add it with `data-color="#123456"`. Links between pages need to stay on `www` (or use paths like `/generative/`), because a redirect skips the fade.
