const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchNote = document.getElementById("searchNote");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchNote.textContent = "Type a game or category to search.";
    return;
  }

  const cards = [...document.querySelectorAll(".game-card")];
  let matches = 0;
  cards.forEach((card) => {
    const found = card.textContent.toLowerCase().includes(query);
    card.hidden = !found;
    if (found) matches++;
  });

  searchNote.textContent = matches
    ? `${matches} featured result(s) found.`
    : "No featured results. Try another keyword.";
});
