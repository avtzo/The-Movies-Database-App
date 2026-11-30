const API_KEY = "";
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchLatestTitles() {
    try {
        const response = await fetch(`${BASE_URL}/trending/all/week`, 
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        
        return data;
    } catch(error) {
        console.error(`Error: ${error.message}`);
    }
}

export async function fetchData(query, type = "movie") {
    try {
        const response = await fetch(`${BASE_URL}/search/${type}?query=${encodeURIComponent(query)}`, 
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        
        return data;

    } catch(error) {
        console.error(`Error: ${error.message}`);
    }
}