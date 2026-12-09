import {getMovie} from "./api.js";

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

function afficherFilm(film, id){
    const titre = document.createElement("h2");
    titre.textContent = film.Title;

    const poster = document.createElement("img");
    poster.src = film.Poster;

    const lien = document.createElement("a")
    lien.textContent = "en savoir plus"
    lien.href = "pages/movie.html"
    lien.addEventListener("click", () => {
        sessionStorage.setItem("id", id)
    })
    document.body.append(titre, poster, lien);
}

async function afficherTendances(){
    try {
        for (const id of films) {
            const film = await getMovie(id);
            afficherFilm(film, id);
        }
    } catch(error){
        console.log(error)
    }
}

afficherTendances()
