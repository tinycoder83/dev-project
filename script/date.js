document.addEventListener("DOMContentLoaded", () => {
  const dateContainer = document.getElementById("current-date");

  // Get current date
  const now = new Date();

  // Format options
  const optionsDay = { weekday: "short" }; // e.g. "Wed"
  const optionsDate = { month: "short", day: "numeric", year: "numeric" }; // e.g. "Jul 23, 2025"

  const day = now.toLocaleDateString("en-US", optionsDay);
  const date = now.toLocaleDateString("en-US", optionsDate);

  // Put into HTML
  dateContainer.innerHTML = `
    <h3 class="font-semibold">${day},</h3>
    <h3 class="font-semibold">${date}</h3>
  `;
});
