import { addFavorite, getFavorites } from "./api.js";
import { renderFavorites, showMessage } from "./ui.js";

export async function handleFavoriteClick(event, favoritesElement, messageElement) {
  if (!event.target.classList.contains("favorite-btn")) {
    return;
  }

  const imageId = event.target.dataset.imageId;

  try {
    await addFavorite(imageId);
    showMessage(messageElement, "Dog added to favorites!");
    await loadFavorites(favoritesElement, messageElement);
  } catch (error) {
    showMessage(messageElement, error.message);
  }
}

export async function loadFavorites(favoritesElement, messageElement) {
  try {
    const favorites = await getFavorites();
    renderFavorites(favoritesElement, favorites);
  } catch (error) {
    showMessage(messageElement, error.message);
  }
}