import { displayTitle, displayPopupBox, isMobile } from "./ui.js";
import { searchData, fetchLatestTitles, fetchTitleInfo } from "./api.js";

const toggleBtn = document.querySelector(".toggle");
const navMenu = document.querySelector(".nav-menu");

const searchBtn = document.getElementById("search-query-btn");
const userInput = document.getElementById("query-search");

const resultsContainer = document.querySelector(".results-container");
const popupBox = document.querySelector(".popup-box");

resultsContainer.innerHTML = "";

async function displayDailyMovies() {
    const latestTitles = await fetchLatestTitles();
    const results = latestTitles.results;

    results.forEach(result => {
        resultsContainer.appendChild(displayTitle(result));
    });
}

displayDailyMovies();

toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle("active");
    navMenu.classList.toggle("active");
});


searchBtn.addEventListener("click", async () => {
    if (!isMobile() && userInput.value === "") {
        resultsContainer.innerHTML = "";
        displayDailyMovies();
        return;
    }

    if (isMobile()) {
        userInput.classList.toggle("active");
        return;
    }
    
    if (isMobile() && userInput.value !== "") {
        // Mobile Search Logic
    }

    resultsContainer.innerHTML = "";

    const data = await searchData(userInput.value);    
    const results = data.results;
    
    results.forEach(result => {
        resultsContainer.appendChild(displayTitle(result))
    })
});

document.addEventListener("click", async (e) => {
    const learnMoreBtns = e.target.closest(".learn-more-btn");
    const movieData = learnMoreBtns?.closest(".title-container");

    if (learnMoreBtns) {
        const titleId = movieData.dataset.titleid;
        const titleType = movieData.dataset.titletype;
        const data = await fetchTitleInfo(titleId, titleType);        

        popupBox.classList.add("visible");

        displayPopupBox(data);
    }

    const closePopupBoxBtns = e.target.closest(".close-popup-btn");

    if (closePopupBoxBtns) {
        popupBox.classList.remove("visible");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }

    if (e.key === "Escape") {
        popupBox.classList.remove("visible");
    }
});

