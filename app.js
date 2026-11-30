import { displayTitle, isMobile } from "./ui.js";
import { fetchData, fetchLatestTitles } from "./api.js";

const toggleBtn = document.querySelector(".toggle");
const navMenu = document.querySelector(".nav-menu");

const searchBtn = document.getElementById("search-query-btn");
const userInput = document.getElementById("query-search");

const resultsContainer = document.querySelector(".results-container");
resultsContainer.innerHTML = "";

toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle("active");
    navMenu.classList.toggle("active");
});

const latestTitles = await fetchLatestTitles();
const results = latestTitles.results;

results.forEach(result => {
    resultsContainer.appendChild(displayTitle(result));
});

searchBtn.addEventListener("click", async () => {
    resultsContainer.innerHTML = "";

    if (!isMobile() && userInput.value === "") {
        alert("Please search something.");
        return;
    }

    const data = await fetchData(userInput.value);    
    const results = data.results;
    
    results.forEach(result => {
        resultsContainer.appendChild(displayTitle(result))
    })

    
    if (isMobile()) {
        userInput.classList.toggle("active");
    }

    if (isMobile() && userInput.value !== "") {

    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});