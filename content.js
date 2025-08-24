document.addEventListener("mouseup", () => {
  const selection = window.getSelection().toString().trim();
  if (!selection) return;

  // Remove old popup if exists
  const existingPopup = document.getElementById("highlight-popup");
  if (existingPopup) existingPopup.remove();

  // Create popup
  const popup = document.createElement("div");
  popup.id = "highlight-popup";
  popup.textContent = "Save Highlight?";
  Object.assign(popup.style, {
    position: "absolute",
    top: `${window.scrollY + event.pageY}px`,
    left: `${window.scrollX + event.pageX}px`,
    background: "yellow",
    padding: "5px",
    border: "1px solid black",
    cursor: "pointer",
    zIndex: 9999,
  });
  document.body.appendChild(popup);

  popup.addEventListener("click", () => {
    chrome.storage.local.get({ highlights: [] }, (data) => {
      const highlights = data.highlights;
      highlights.push(selection);
      chrome.storage.local.set({ highlights });
      popup.remove();
      alert("Highlight saved!");
    });
  });
});
