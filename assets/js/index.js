import {getMovie} from "./api.js";
import {searchMovies} from "./api.js";

const sectionFilm = document.getElementById("films");
let page = 1
const boutonRecherche = document.getElementById("recherche2024")

const mots = [
    "kingdom", "planet", "dragon", "mission", "legend",
    "return", "rise", "super", "ride", "war",
    "king", "mad", "heart", "twisters", "bad boys",
    "universe", "empire", "galaxy", "knight", "hero",
    "night", "world", "dark", "last", "black",
    "love", "dead", "blood", "fire", "road",
    "summer", "secret", "ghost", "journey", "wild",
    "lost", "red", "final", "shadow", "hunter",
    "wolf", "storm", "island", "castle", "tiger",
    "vampire", "monster", "robot", "alien", "ocean",
];

const films = [
    "tt22084616",
    "tt29355505",
    "tt26743210",
    "tt1757678",
    "tt26443597",
    "tt5950044",
    "tt31036941",
    "tt16311594",
    "tt9603208",
    "tt10676052",
];

const mot = mots[Math.floor(Math.random() * mots.length)];

function afficherFilm(film, id){
    let conteneur = document.createElement("div")
    const titre = document.createElement("h2");
    titre.textContent = film.Title;

    const poster = document.createElement("img");
    poster.src = film.Poster;
    poster.addEventListener("error", () => {
        poster.src = "../assets/images/poster.png"
    })
    poster.src = film.Poster

    const lien = document.createElement("a")
    lien.textContent = "En savoir plus"
    lien.href = "pages/movie.html"
    lien.addEventListener("click", () => {
        sessionStorage.setItem("id", id)
    })
    conteneur.append(titre, poster, lien)
    sectionFilm.appendChild(conteneur)
}

async function afficherTendances(){
    try {
        for (const id of films) {
            const film = await getMovie(id);
            afficherFilm(film, id);
        }
    } catch(error){
        sectionFilm.textContent = "Impossible de charger les films, réessayez plus tard."
    }
}

afficherTendances()

boutonRecherche.addEventListener("click", async () =>{
    try {
        const infosFilm = await searchMovies(mot, page, 2024)
        if (infosFilm.Search) {
            for (const film of infosFilm.Search) {
                afficherFilm(film, film.imdbID)
            }
            page++
        }
    } catch (error) {
        console.log(error)
    }
})