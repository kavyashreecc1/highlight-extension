const highlightsList = document.getElementById("highlights-list");

function loadHighlights() {
  chrome.storage.local.get({ highlights: [] }, (data) => {
    highlightsList.innerHTML = "";
    data.highlights.forEach((text, index) => {
      const div = document.createElement("div");
      div.textContent = text;
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        data.highlights.splice(index, 1);
        chrome.storage.local.set({ highlights: data.highlights });
        loadHighlights();
      });
      div.appendChild(deleteBtn);
      highlightsList.appendChild(div);
    });
  });
}

// Optional: Summarize with OpenAI
document.getElementById("summarize-btn").addEventListener("click", async () => {
  chrome.storage.local.get({ highlights: [] }, async (data) => {
    const combinedText = data.highlights.join(". ");
    if (!combinedText) return alert("No highlights to summarize.");

    const summary = await fetch("YOUR_SERVER_ENDPOINT_TO_CALL_OPENAI_API", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: combinedText }),
    }).then((res) => res.json());

    alert("Summary: " + summary.text);
  });
});

loadHighlights();
