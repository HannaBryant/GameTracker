import React from 'react'
import { useEffect, useState } from 'react';
import { getGames, deleteGame } from '../services/gameService';
import { GameCard } from '../components/GameCard';

export const HomePage = () => {

    const [games, setGames] = useState([]);

    const fetchGames = async () => {
        const data = await getGames();
        setGames(data);
    };

    useEffect(() => {
        fetchGames();
    }, []);

    const handleDelete = async (id) => {
        await deleteGame(id);
        fetchGames();
    };

    return (
        <>
            <div className='p-8 max-w-6xl mx-auto'>
                <h1 className='text-4xl font-bold mb-8 text-center text-purple-400'>My Games</h1>

                <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
                    {games.map((game) => (
                        <GameCard key={game.id} game={game} onDelete={handleDelete} />
                    ))}
                </div>
            </div>

        </>
    );
}
