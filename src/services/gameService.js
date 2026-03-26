const url = import.meta.env.VITE_SUPABASE_URL;
const token = import.meta.env.VITE_SUPABASE_KEY;

export const getGames = async () => {
    const response = await fetch(url, {
        headers: {
            apikey: token,
            Authorization: `Bearer ${token}`,
        },
    });
    return response.json();
};

export const addGame = async (game) => {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            apikey: token,
            Authorization : `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(game),
        });
};

 export const deleteGame = async (id) => {

    await fetch(`${url}?id=eq.${id}`, {
        method: "DELETE",
        headers: {
            apikey: token,
            Authorization: `Bearer ${token}`
        },
    });
}