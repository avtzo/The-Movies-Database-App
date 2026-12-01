export function isMobile() {
  return window.matchMedia("(max-width: 799px)").matches;
}

export function displayTitle(data) {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500/";
  const container = document.createElement("div");
  container.className = "title-container";  
  container.setAttribute("data-titleId", data.id);
  container.setAttribute("data-titleType", data.media_type);

  container.innerHTML = 
    `
      <div>
        <img class="title-img" src="${data.poster_path ? imageBaseUrl+data.poster_path : data.profile_path ? imageBaseUrl+data.profile_path : "assets/images/not_found.png"}" alt="${data.title || "Not found"} Image">
        <h1 class="title">${data.title || data.original_name || "N/A"}</h1>
      </div>

      <button class="learn-more-btn">Learn More</button>
    `;

  return container;
}

const popupBox = document.querySelector(".popup-box");

export function displayPopupBox(data) {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500/";

  popupBox.innerHTML = 
  `
    <div>
      <img src="${imageBaseUrl+data.backdrop_path}">

      <div>
        <img src="${imageBaseUrl+data.poster_path}" id="popup-img">
      </div>

      <div class="popup-info">
        <h1 id="popup-title">${data.title || data.original_name || "N/A"}</h1>

        <div class="popup-genres">
          ${(data.genres ?? []).map(genre => `<p class="popup-genre">${genre.name}</p>`).join("")}
        </div>    
      </div>


      <button type="button" class="close-popup-btn"><i class="fa-solid fa-x"></i></button>
    </div>
  `;
}