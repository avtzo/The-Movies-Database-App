export function isMobile() {
  return window.matchMedia("(max-width: 799px)").matches;
}

export function displayTitle(data) {
  const container = document.createElement("div");
  container.className = "title-container";  

  container.innerHTML = 
    `
      <div>
        <img class="title-img" src="https://image.tmdb.org/t/p/w500/${data.poster_path}" alt="${data.title} Image">
        <h1 class="title">${data.title || "N/A"}</h1>
      </div>

      <button class="learn-more-btn">Learn More</button>
    `;

  return container;
}