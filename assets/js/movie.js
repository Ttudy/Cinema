import {getMovie} from "./api.js";
const id = sessionStorage.getItem("id")

async function afficherFilm(){
    try{
        const film = await getMovie(id)
        if (film.Response === "False") {
            console.log("Film introuvable.");
        } else{
            const titre = document.createElement("h1");
            titre.textContent = film.Title;

            const poster = document.createElement("img");
            poster.src = film.Poster;

            const resume = document.createElement("p");
            resume.textContent = film.Plot;

            const genre = document.createElement("p");
            genre.textContent = `Genre : ${film.Genre}`;

            const acteurs = document.createElement("p");
            acteurs.textContent = `Acteurs : ${film.Actors}`;

            document.body.append(titre, poster, resume, genre, acteurs);
        }

    } catch(error){
        console.log(error)
    }
}

afficherFilm()