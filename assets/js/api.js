import {apikey} from "./config.js";
async function getJSON(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Erreur HTTP " + response.status);
    return response.json();
}
export async function searchMovies(recherche, page = 1, annee = "") {
        let search = encodeURIComponent(recherche)
        let url = `https://www.omdbapi.com/?s=${search}&apikey=${apikey}&page=${page}&type=movie`
        if (annee){
            url += `&y=${annee}`
        }
        const response = await getJSON(url);
        return response
}

export async function getMovie(id){
    const response = await getJSON(`https://www.omdbapi.com/?i=${id}&apikey=${apikey}&plot=full`);
    await Unavailable(response)
    return response
}

async function Unavailable(response){
    for (let info in response){
        if (response[info] === "N/A"){
            response[info] = "Information indisponible"
        }
    }
}