import axios from 'axios'


const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL


export async function getAllGames() {
    const res = await axios.get(`${BACKEND_URL}/api/games`);
    return res.data;
}

export async function getGameById(gameId: string) {
    try {
        const res = await axios.get(`${BACKEND_URL}/api/games/${gameId}`);
        console.log("Game data fetched:", res.data);
        return res.data;
    } catch (err) {
        console.error("Error fetching game:", err);
        throw err; // important so your component catches it
    }
}

export async function getPlayerMe(token: string) {
    const res = await axios.get(`${BACKEND_URL}/api/players/me`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.data;
}

export async function createPlayerApi(token: string, payload: any) {
    const res = await axios.post(`${BACKEND_URL}/api/players`, payload, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    return res.data;
}

export async function createRestaurant(data: any) {
    const res = await axios.post(`${BACKEND_URL}/owner/restaurant/create-restaurant`, data);
    return res.data;
}

export async function getRestaurantDishes(restaurantId: string) {
    const res = await axios.get(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes`);
    return res.data;
}

export async function addDish(restaurantId: string, dish: any) {
    const res = await axios.post(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/create`, dish);
    return res.data;
}

export async function publishDish(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/publish`);
}

export async function unpublishDish(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/unpublish`);
}

export async function markDishOutOfStock(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/out-of-stock`);
}

export async function markDishBackInStock(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/back-in-stock`);
}

export async function manuallyOpenRestaurant(restaurantId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/manual-open`);
}

export async function manuallyCloseRestaurant(restaurantId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/manual-close`);
}

export async function checkRestaurantOpen(restaurantId: string): Promise<boolean> {
    const res = await axios.put<boolean>(`${BACKEND_URL}/owner/restaurant/${restaurantId}/check-open`);
    return res.data;
}

export async function editDish(restaurantId: string, dishId: string, updatedDish: any) {
    const res = await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/edit`, updatedDish);
    return res.data;
}

