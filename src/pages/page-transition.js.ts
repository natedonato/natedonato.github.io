// Serves the page fade at /page-transition.js for other projects on the domain.
import code from "../scripts/page-transition.js?raw";

export const GET = () =>
  new Response(code, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  });
