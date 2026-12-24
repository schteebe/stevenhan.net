import { inject } from "@vercel/analytics";

// Vercel Web Analytics (no-op when not on Vercel).
inject();

/**
 * The page is half black, half white, and the edge between them follows the
 * pointer. Four links are written in black on the black side, so they only show
 * once the white side passes under them.
 */
const REST = 0.58; // through the X; matches scaleX(0.42) in styles.css
const MOUSE_LEAD = 0.1; // keep the edge ahead of the cursor so links under it stay lit

const white = document.querySelector<HTMLElement>(".white")!;
const gems = document.querySelectorAll<HTMLAnchorElement>(".gem");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let edge = REST; // where the edge is, 0 to 1 across the page
let target = REST;
let frame = 0;

function draw(): void {
  white.style.transform = `scaleX(${1 - edge})`;
}

function step(): void {
  edge += (target - edge) * 0.14;
  if (Math.abs(target - edge) < 0.0004) edge = target;
  draw();
  frame = edge === target ? 0 : requestAnimationFrame(step);
}

function moveTo(position: number): void {
  target = Math.min(1, Math.max(0, position));
  if (reducedMotion.matches) {
    edge = target;
    draw();
  } else if (!frame) {
    frame = requestAnimationFrame(step);
  }
}

window.addEventListener("pointermove", (event) => {
  const lead = event.pointerType === "mouse" ? MOUSE_LEAD : 0;
  moveTo(event.clientX / window.innerWidth - lead);
});

document.documentElement.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse") moveTo(REST);
});

gems.forEach((gem) => {
  // Keyboard users get the whole page lit while they are on a hidden link.
  gem.addEventListener("focus", () => {
    if (gem.matches(":focus-visible")) moveTo(0);
  });
  gem.addEventListener("blur", () => {
    if (target === 0) moveTo(REST);
  });
  // A tap on empty black should not open a link nobody can see.
  gem.addEventListener("click", (event) => {
    if (edge * window.innerWidth > gem.getBoundingClientRect().right - 20) event.preventDefault();
  });
});
