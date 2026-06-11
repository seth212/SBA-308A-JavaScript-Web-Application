const API_KEY = 'live_XjODklWq4hauObXuUCjFBOmMA9tmkRV5PA4PpiCUjTW9nq5SuPMIPk7RVbTv1MbI';
const BASE_URL = "https://api.thedogapi.com/v1";

export async function searchBreed(searchText) {
  const response = await fetch(`${BASE_URL}/breeds/search?q=${searchText}`, {
    headers: {
      "x-api-key": API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to search breed.");
  }

  return response.json();
}

export async function getDogImagesByBreed(breedId, page = 0, limit = 8) {
    
  const response = await fetch(
    `${BASE_URL}/images/search?breed_ids=${breedId}&limit=${limit}&has_breeds=1&include_breeds=true`,
    {
      headers: {
        "x-api-key": API_KEY,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch dog images.");
  }

  return response.json();
}


export async function addFavorite(imageId) {
  const response = await fetch(`${BASE_URL}/favourites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      image_id: imageId,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to add favorite.");
  }

  return response.json();
}

export async function getBreeds() {
  const response = await fetch(`${BASE_URL}/breeds`, {
    headers: {
      "x-api-key": API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch breeds.");
  }

  return response.json();
}

export async function getFavorites() {
  const response = await fetch(`${BASE_URL}/favourites`, {
    headers: {
      "x-api-key": API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch favorites.");
  }

  return response.json();
}



