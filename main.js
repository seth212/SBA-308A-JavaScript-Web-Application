import { getBreeds, getDogImagesByBreed } from "./api.js";
import { renderDogCards, showMessage } from "./ui.js";
import { handleFavoriteClick, loadFavorites } from "./favorites.js";

const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const gallery = document.querySelector("#gallery");
const favorites = document.querySelector("#favorites");
const message = document.querySelector("#message");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const pageNumber = document.querySelector("#pageNumber");

let breeds = [];
let currentBreed = null;
let currentBreedId = null;
let currentPage = 0;
let currentDog = null;

async function startApp() {
  try {
    showMessage(message, "Loading breeds...");
    breeds = await getBreeds();
    showMessage(message, "Search for a dog breed to begin.");
    await loadFavorites(favorites, message);
  } catch (error) {
    showMessage(message, error.message);
  }
}

async function searchDogs() {
  const searchText = searchInput.value.toLowerCase().trim();

  const matchedBreed = breeds.find((breed) =>
  breed.name.toLowerCase().includes(searchText)
);

  if (!matchedBreed) {
    showMessage(message, "No matching breed found.");
    return;
  }

 currentBreedId = matchedBreed.id;
currentBreed = matchedBreed;
currentPage = 0;

  await loadDogs();
}

async function loadDogs() {
  try {
    showMessage(message, "Loading dogs...");
    gallery.innerHTML = ''
    const dogs = await getDogImagesByBreed(currentBreedId, currentPage);

console.log("Breed ID:", currentBreedId);
console.log("Dogs:", dogs);




    renderDogCards(gallery, dogs, currentBreed);
    pageNumber.textContent = `Page ${currentPage + 1}`;
    showMessage(message, "Dogs loaded!");
  } catch (error) {
    showMessage(message, error.message);
  }
}

searchBtn.addEventListener("click", searchDogs);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchDogs();
  }
});

nextBtn.addEventListener("click", async () => {
  if (currentBreedId === null) return;

  currentPage++;
  await loadDogs();
});

prevBtn.addEventListener("click", async () => {
  if (currentBreedId === null || currentPage === 0) return;

  currentPage--;
  await loadDogs();
});

gallery.addEventListener("click", (event) => {
  handleFavoriteClick(event, favorites, message);
});

startApp();