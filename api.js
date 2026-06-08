const API_KEY = 'live_XjODklWq4hauObXuUCjFBOmMA9tmkRV5PA4PpiCUjTW9nq5SuPMIPk7RVbTv1MbI';
const BASE_URL = 'https://api.thedogapi.com/v1';

export async function getBreeds(){
    const response = await fetch (`${BASE_URL}/breeds`,{
        headers: {
            'x-api-key': API_KEY
        },
    });

    if(!response.ok) {
        throw new Error('Failed to fetch breeds.')
    }
    return response.json();
}

export async function getDogImagesByBreed(breedId,page = 0, limit = 6){
    const response = await fetch(
        `${BASE_URL}/images/search?breed_ids=${breedId}&limit=${limit}&page=${page}&order=ASC`,
    {
        headers: {
            'x-api-key': API_KEY,
        },
    }
)

if (!response.ok){
    throw new Error('Failed to fetch dog images')
}
    return response.json();
}

export async function addFavorites(imageId){
    const response = await fetch(`${BASE_URL}/favourites`,{
        method: 'POST',
        headers: {
            'x-api-key': API_KEY,
        },
        body: JSON.stringify({
            imageId: imageId,
        }),
    });

    if (!response.ok){
        throw new Error('Failed to add favorite')
    }
    return response.json();
}

export async function getFavorites(){
    const response = fetch(`${BASE_URL}/favourites`,{
        headers: {
            'x-api-key': API_KEY,
        },
    });
    if (!response.ok){
        throw new Error('Failed to fetch favorites')
    }
}


