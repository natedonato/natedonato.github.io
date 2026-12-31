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
| `src/content/essays/` | `date`, `title`, `summary` |

Add `draft: true` to keep a post out of the live site. Each folder has an example draft to copy.
Photos sit next to their post and are resized automatically.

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
