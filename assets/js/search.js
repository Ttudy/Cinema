import {searchMovies} from "./api.js";
const films = document.getElementById("films");
const input = document.getElementById("recherche");
const boutonResultats = document.getElementById("resultats")
let page = 1
let numeroRequete = 0
let timer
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
        films.textContent = "Impossible de charger les films, réessayez plus tard."
    }
}
async function affichage(response){
    const infos = await response

    if (infos.Search) {
        for (let film in infos.Search) {
            let conteneur = document.createElement("div")
            let titre = document.createElement("h2")
            titre.textContent = infos.Search[film].Title
            let poster = document.createElement("img")
            poster.addEventListener("error", () => {
                poster.src = "../assets/images/poster.png"
            })
                poster.src = infos.Search[film].Poster

            const lien = document.createElement("a")
            lien.textContent = "En savoir plus"
            lien.href = "movie.html"
            lien.addEventListener("click", () => {
                sessionStorage.setItem("id", infos.Search[film].imdbID)
            })
            conteneur.append(titre, poster, lien)
            films.appendChild(conteneur)
        }
    }
}

input.addEventListener("input", () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
        page = 1
        films.replaceChildren()
        recherche(page)
    }, 300)
})

boutonResultats.addEventListener("click", () => {
    page ++
    recherche(page)
})