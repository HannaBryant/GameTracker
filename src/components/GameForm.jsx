import React from 'react';
import { useState } from 'react';
import { addGame } from '../services/gameService';
import { useNavigate } from 'react-router-dom';

export const GameForm = () => {
    const [title, setTitle] = useState("");
    const [genre, setGenre] = useState("");
    const [rating, setRating] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        await addGame({
            title,
            genre,
            rating: Number(rating),
            image_url: image,
        });

        navigate('/');
    };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-bold text-center text-purple-500 mb-6'>Add New Game</h1>

        <form onSubmit={handleSubmit} className='bg-black/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-purple-500/30 w-full max-w-lg space-y-4 mb-4'>
            <input className='w-full p-2 rounded bg-gray-800 border border-gray-600 focus:ring-2 focus:ring-purple-500' value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" />
            <input className='w-full p-2 rounded bg-gray-800 border border-gray-600 focus:ring-2 focus:ring-purple-500' value={genre} onChange={(event) => setGenre(event.target.value)} placeholder="Genre" />
            <input className='w-full p-2 rounded bg-gray-800 border border-gray-600 focus:ring-2 focus:ring-purple-500' value={rating} onChange={(event) => setRating(event.target.value)} placeholder="Rating 1-5" type='number' />
             <input className='w-full p-2 rounded bg-gray-800 border border-gray-600 focus:ring-2 focus:ring-purple-500' value={image} onChange={(event) => setImage(event.target.value)} placeholder="Image URL" />
            <button className='w-full bg-purple-500 hover:bg-green-300 hover:text-gray-950 py-2 rounded-lg transition font-semibold' type='submit'>Add Game</button>
        </form>
    </div>
  );
};
