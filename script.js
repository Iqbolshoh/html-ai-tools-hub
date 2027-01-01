// Fade-up reveal of the tool cards.
// Cards already on screen at load are revealed right away; the rest appear
// as they scroll into view. Without IntersectionObserver they stay visible.

const cards = document.querySelectorAll(".card");

if ("IntersectionObserver" in window) {
  cards.forEach(card => card.classList.add("reveal"));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
}
