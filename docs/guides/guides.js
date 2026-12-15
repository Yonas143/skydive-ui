"use strict";

// Keep the direct Markdown link usable when JavaScript or clipboard access is unavailable.
if (navigator.clipboard?.writeText && /^https?:$/.test(location.protocol)) {
  const button = document.querySelector(".formats button");
  const message = document.querySelector(".formats [role=status]");
  const url = document.querySelector(".formats .md").href;
  let reset;

  async function markdown() {
    const response = await fetch(url);
    if (!response.ok) throw Error();
    const text = await response.text();
    if (!text.startsWith("# ")) throw Error();
    return text;
  }

  button.hidden = false;
  button.addEventListener("click", async () => {
    if (button.getAttribute("aria-busy") === "true") return;
    clearTimeout(reset);
    button.setAttribute("aria-busy", "true");
    button.textContent = "Copying…";
    message.textContent = "";
    try {
      if (window.ClipboardItem && navigator.clipboard.write) {
        // Start the clipboard operation during the click, even while the file loads.
        const data = markdown().then(text => new Blob([text], {type: "text/plain"}));
        await navigator.clipboard.write([new ClipboardItem({"text/plain": data})]);
      } else {
        await navigator.clipboard.writeText(await markdown());
      }
      message.className = "success";
      message.textContent = "Markdown copied";
      button.textContent = "Copied ✓";
    } catch {
      button.textContent = "Copy Markdown";
      message.className = "";
      message.textContent = "Open View Markdown to copy the text manually.";
    } finally {
      button.removeAttribute("aria-busy");
      reset = setTimeout(() => {
        button.textContent = "Copy Markdown";
        message.textContent = "";
      }, 5000);
    }
  });
}
