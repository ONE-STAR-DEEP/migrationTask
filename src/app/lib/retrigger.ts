// lib/retriggerDataAnime.ts
export function retriggerDataAnime() {
  const elements = document.querySelectorAll("[data-anime]");

  elements.forEach((el) => {
    const htmlEl = el as HTMLElement;

    // remove animation
    htmlEl.classList.remove("anime");

    // hide element so observer "loses" it
    htmlEl.style.visibility = "hidden";
  });

  // next frame → show again
  requestAnimationFrame(() => {
    elements.forEach((el) => {
      (el as HTMLElement).style.visibility = "visible";
    });

    // force observer recalculation
    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
  });
}
