/**
 * Annotated discussion text examples module: renders all example papers stacked vertically.
 */
window.DiscussLearnExamples = (function () {
  function buildParagraph(parts) {
    const p = document.createElement("p");
    parts.forEach((part) => {
      if (typeof part === "string") {
        p.appendChild(document.createTextNode(part));
      } else {
        const span = document.createElement("span");
        span.className = "v";
        span.tabIndex = 0;
        span.dataset.m = part.meaning;
        span.textContent = part.word;
        p.appendChild(span);
      }
    });
    return p;
  }

  function buildPaper(example) {
    const article = document.createElement("article");
    article.className = "paper";

    const title = document.createElement("h2");
    title.textContent = example.title;
    article.appendChild(title);

    const subtitle = document.createElement("p");
    subtitle.className = "center mu paper-subtitle";
    subtitle.textContent = example.subtitle;
    article.appendChild(subtitle);

    example.sections.forEach((section) => {
      const block = document.createElement("div");
      block.className = "sb";

      const badge = document.createElement("span");
      badge.className = `st ${section.tone}`;
      badge.textContent = section.label;
      block.appendChild(badge);

      block.appendChild(buildParagraph(section.parts));
      article.appendChild(block);
    });

    return article;
  }

  function updateTooltipAlignment(el) {
    const rect = el.getBoundingClientRect();
    el.classList.remove("tip-left", "tip-right");

    if (rect.left < 95) {
      el.classList.add("tip-left");
    } else if (window.innerWidth - rect.right < 95) {
      el.classList.add("tip-right");
    }
  }

  function init(examples) {
    const listEl = document.querySelector("#example-list");
    if (!listEl || !examples.length) return;

    listEl.innerHTML = "";
    examples.forEach((ex) => {
      listEl.appendChild(buildPaper(ex));
    });

    listEl.addEventListener("mouseover", (event) => {
      const vocab = event.target.closest(".v");
      if (vocab) updateTooltipAlignment(vocab);
    });

    listEl.addEventListener("focusin", (event) => {
      const vocab = event.target.closest(".v");
      if (vocab) updateTooltipAlignment(vocab);
    });

    listEl.addEventListener("click", (event) => {
      const vocab = event.target.closest(".v");
      if (!vocab) return;
      updateTooltipAlignment(vocab);
      vocab.focus({ preventScroll: true });
    });
  }

  return { init };
})();
