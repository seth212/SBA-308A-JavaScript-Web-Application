export function showMessage(messageElement, text) {
  messageElement.textContent = text;
}

export function clearGallery(galleryElement) {
  galleryElement.innerHTML = "";
}

export function renderDogCards(galleryElement, dogs, breed) {
  clearGallery(galleryElement);

  dogs.forEach((dog) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const breed = dog.breeds?.[0];

    card.innerHTML = `
      <img src="${dog.url}" alt="${breed?.name || "Dog image"}" />
      <h3>${breed?.name || "Unknown Breed"}</h3>
      <p><strong>Temperament:</strong> ${breed?.temperament || "Not available"}</p>
      <p><strong>Life Span:</strong> ${breed?.life_span || "Not available"}</p>
      <button class="favorite-btn" data-image-id="${dog.id}">
        Add to Favorites
      </button>
    `;

    galleryElement.appendChild(card);
  });
}

export function renderFavorites(favoritesElement, favorites) {
  clearGallery(favoritesElement);

  favorites.forEach((favorite) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${favorite.image.url}" alt="Favorite dog" />
    `;

    favoritesElement.appendChild(card);
  });
}