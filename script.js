// Case study category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const caseCards = document.querySelectorAll(".case-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    caseCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(/\s+/);
      const matches = selected === "all" || categories.includes(selected);
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Copy-to-clipboard buttons for email & phone
const copyButtons = document.querySelectorAll("[data-copy]");

copyButtons.forEach((btn) => {
  const originalLabel = btn.textContent;

  btn.addEventListener("click", async () => {
    const textToCopy = btn.dataset.copy;
    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1600);
    } catch {
      btn.textContent = textToCopy;
    }
  });
});
