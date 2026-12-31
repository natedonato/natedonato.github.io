// Positions <Popup> images. Loaded by layouts/Blog.astro.
const padding = 15;

function place(img: HTMLImageElement) {
  const spot = (space: number) =>
    `${padding + Math.random() * Math.max(0, space - 2 * padding)}px`;
  img.style.left = spot(document.documentElement.clientWidth - img.offsetWidth);
  img.style.top = spot(window.innerHeight - img.offsetHeight);
}

for (const trigger of document.querySelectorAll<HTMLElement>(
  ".popup-trigger",
)) {
  const img = trigger.querySelector<HTMLImageElement>(".popup-image")!;
  const show = () => {
    delete trigger.dataset.dismissed;
    place(img);
  };
  // The image only downloads once shown, so its size isn't known until then.
  img.addEventListener("load", () => place(img));
  trigger.addEventListener("mouseenter", show);
  trigger.addEventListener("focus", show);
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document
    .querySelectorAll<HTMLElement>(".popup-trigger")
    .forEach((trigger) => (trigger.dataset.dismissed = ""));
});

export {};
