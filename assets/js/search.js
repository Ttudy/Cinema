import {searchMovies} from "./api.js";
const films = document.getElementById("films");
const input = document.getElementById("recherche");
const boutonResultats = document.getElementById("resultats")
let page = 1
let numeroRequete = 0
async function recherche(page = 1) {
    numeroRequete ++
    const numero = numeroRequete
    try {
        const movies = await searchMovies(input.value, page);
        if (numero !== numeroRequete) return;
        if (movies.Response === "False"){
            console.log("Aucun film trouvé")
        }
        affichage(movies)
    } catch (error) {
        console.error(error, "Une erreur est survenue, réessayez.");
    }
}
async function affichage(response){
    const infos = await response

    if (infos.Search) {
        for (let film in infos.Search) {
            let titre = document.createElement("h2")
            titre.textContent = infos.Search[film].Title
            let poster = document.createElement("img")
            poster.referrerPolicy = "no-referrer";
            poster.src = infos.Search[film].Poster
            let description = document.createElement("p")
            description.textContent = infos.Search[film].Plot
            films.appendChild(titre)
            films.appendChild(poster)
            films.appendChild(description)
        }
    }
}
input.addEventListener("keydown", () => {
    setTimeout(() => {
        let page = 1
        films.replaceChildren()
        recherche(page)
    }, 300)
})

boutonResultats.addEventListener("click", () => {
    page ++
    recherche(page)
})