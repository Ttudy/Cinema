import {getMovie} from "./api.js";
const id = sessionStorage.getItem("id")
const fiche = document.getElementById("ficheFilm")
async function afficherFilm(){
    try{
        const film = await getMovie(id)
        if (film.Response === "False") {
            fiche.classList.add("ficheIndisponible")
            fiche.textContent = "Aucun film trouvé"
        } else{
            const informations = document.createElement("div")

            const titre = document.createElement("h1");
            titre.textContent = film.Title;

            const poster = document.createElement("img");
            poster.src = film.Poster;
            poster.addEventListener("error", () => {
                poster.src = "../assets/images/poster.png"
            })
            poster.src = film.Poster

            const sortie = document.createElement("p")
            sortie.textContent = `Date de sortie: ${film.Year}`;

            const resume = document.createElement("p");
            resume.textContent = `Synopsis: ${film.Plot}`;

            const genre = document.createElement("p");
            genre.textContent = `Genre : ${film.Genre}`;

            const acteurs = document.createElement("p");
            acteurs.textContent = `Acteurs : ${film.Actors}`;

            informations.append(titre, sortie, genre, acteurs, resume)
            fiche.append(poster, informations);
        }

    } catch(error){
        fiche.classList.add("ficheIndisponible")
        fiche.textContent = "Impossible de charger le film, réessayez plus tard."
    }
}

afficherFilm()