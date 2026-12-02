export function isMobile() {
  return window.matchMedia("(max-width: 799px)").matches;
}

export function displayTitle(data) {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500/";
  const container = document.createElement("div");
  container.className = "title-container";  
  container.setAttribute("data-titleId", data.id);
  container.setAttribute("data-titleType", data.media_type);
  
  let titleName = data.title || data.original_name;

  if (titleName.length > 30) {
    titleName = Array.from(titleName).slice(0, 29).join("").trimEnd() + "...";
  }  

  container.innerHTML = 
    `
      <div>
        <img class="title-img" src="${data.poster_path ? imageBaseUrl+data.poster_path : data.profile_path ? imageBaseUrl+data.profile_path : "assets/images/not_found.png"}" alt="${data.title || "Not found"} Image">
        <h1 class="title">${titleName || "N/A"}</h1>
          ${data.media_type !== "person" ? 
            `<p class="title-release">Released: <span>${data.release_date || data.first_air_date || "N/A"}</span></p>`
            : ""
          }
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
  <img src="${imageBaseUrl+data.backdrop_path}">
  
  <div class="popup-box-layout">
    <img src="${imageBaseUrl+data.poster_path}">
    
    <div>
      <h1 id="popup-title">${data.title || data.original_name || "N/A"}</h1>

      <div id="popup-genres">
        ${(data.genres ?? []).map(genre => `<p class="popup-genre">${genre.name}</p>`).join("")}
      </div>

      <h2 class="tagline">${data.tagline || ""}</h2>

      <div id="prod-companies">
        ${(data.production_companies ?? []).map(prod => `<img src="${prod.logo_path ? imageBaseUrl+prod.logo_path : `assets/images/not_found_icon.png`}" alt="${prod.name || 'N/A'}" title="${prod.name || "No name"}">`).join("")}
      </div>

      <p id="plot">${data.overview || ""}</p>
    </div>
    
    <button type="button" class="close-popup-btn"><i class="fa-solid fa-x"></i></button>
  </div>
  
  `;
}