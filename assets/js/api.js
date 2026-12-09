import {apikey} from "./config.js";
async function getJSON(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Erreur HTTP " + response.status);
    return response.json();
}
export async function searchMovies(recherche, page = 1) {
        let search = encodeURIComponent(recherche)
        const response = await getJSON(`https://www.omdbapi.com/?s=${search}&apikey=${apikey}&page=${page}&type=movie`);
        return response
}

export async function getMovie(id){
    const response = await getJSON(`https://www.omdbapi.com/?i=${id}&apikey=${apikey}&plot=full`);
    return response
}