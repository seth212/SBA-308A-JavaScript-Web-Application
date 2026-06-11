import { renderDogCards, showMessage } from "./ui.js";

let favoriteDogs = [];

export function handleFavoriteClick(event, favoritesElement, messageElement, currentDog, currentBreed) {
  if (!event.target.classList.contains("favorite-btn")) {
    return;
  }

  const alreadyFavorited = favoriteDogs.some((dog) => dog.id === currentDog.id);

  if (alreadyFavorited) {
    showMessage(messageElement, "This dog is already in favorites.");
    return;
  }

  favoriteDogs.push(currentDog);

  renderDogCards(favoritesElement, favoriteDogs, currentBreed);
  showMessage(messageElement, "Dog added to favorites!");
}

export function loadFavorites(favoritesElement, messageElement) {
  renderDogCards(favoritesElement, favoriteDogs, null);
}