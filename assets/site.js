const galleryLinks = Array.from(document.querySelectorAll(".gallery-link"));
const lightbox = document.querySelector("#galeri");

if (lightbox && typeof lightbox.showModal === "function") {
  const preview = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector("#galeri-altyazi");
  const previous = lightbox.querySelector(".previous");
  const next = lightbox.querySelector(".next");
  let activeIndex = 0;
  let opener;

  function showImage(index) {
    activeIndex = (index + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[activeIndex];
    preview.alt = link.querySelector("img").alt;
    preview.src = link.href;
    caption.textContent = link.closest("figure").querySelector("figcaption").textContent;
  }

  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      showImage(index);
      lightbox.showModal();
    });
  });

  previous.addEventListener("click", () => showImage(activeIndex - 1));
  next.addEventListener("click", () => showImage(activeIndex + 1));
  lightbox.querySelector(".close-lightbox").addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(activeIndex + 1);
    }
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => opener?.focus());
}

