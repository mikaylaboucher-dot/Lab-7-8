// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.


// AI was used to help organize code based on the Week 10 and Week 11 class material.

// Change the page heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

// Hide and show the welcome note
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

noteBtn.addEventListener("click", function () {
    note.classList.toggle("d-none");
    const isHidden = note.classList.contains("d-none");

    if (isHidden) {
        noteBtn.textContent = "Show note";
        noteBtn.setAttribute("aria-expanded", "false");
    } else {
        noteBtn.textContent = "Hide note";
        noteBtn.setAttribute("aria-expanded", "true");
    }
});

// Change between light mode and dark mode
const themeBtn = document.querySelector("#themeBtn");
const html = document.querySelector("html");

themeBtn.addEventListener("click", function () {
    const currentTheme = html.getAttribute("data-bs-theme");

    if (currentTheme === "dark") {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    }
});

// Return a label based on the price
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return "$" + price;
    }
}

// Create the HTML for one cafe card
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">
                <div class="card-body">
                    <h2 class="card-title">${item.title}</h2>
                    <p class="card-text">${item.category}</p>
                    <p class="card-text">${priceLabel(item.price)}</p>
                    <button class="btn-solid theme-primary save-btn"
                        data-id="${item.id}" aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Draw all cafe cards from the items array
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// Keep track of saved items
const savedCount = document.querySelector("#savedCount");
let savedItems = 0;


// Use one listener for all Save buttons
tourList.addEventListener("click", function (event) {

    // Find the Save button that was clicked
    const button = event.target.closest(".save-btn");

    // Stop if the click was not on a Save button
    if (!button) {
        return;
    }

    // Toggle the saved class on the button
    button.classList.toggle("is-saved");

    // Check if the button is currently saved
    const isSaved = button.classList.contains("is-saved");

    // If saved, change the button and increase the counter
    if (isSaved) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
        savedItems = savedItems + 1;
    }

    // If not saved, change it back and decrease the counter
    else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
        savedItems = savedItems - 1;
    }

    // Update the saved count on the page
    savedCount.textContent = savedItems;
});
