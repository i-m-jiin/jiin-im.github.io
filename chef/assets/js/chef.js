/* CheF page enhancement. The page and citation remain readable without JS. */
"use strict";

const copyButton = document.querySelector("#copy-bibtex");
const citation = document.querySelector("#bibtex-code");
const copyStatus = document.querySelector("#copy-status");

if (copyButton && citation && copyStatus) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent.trim());
      copyStatus.textContent = "Provisional citation copied.";
    } catch {
      // Clipboard access may be denied, or unavailable outside HTTPS/localhost.
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(citation);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copyStatus.textContent = "Clipboard unavailable. Select the citation and copy it manually.";
    }
  });
}
