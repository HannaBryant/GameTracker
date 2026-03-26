import React from 'react'

export const GameCard = ({ game, onDelete }) => {
    return (
        <div className='bg-gray-900 border border-purple-500/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-green-400/40 hover:-translate-y-1 transition duration-500'>
            <img src={game.image_url}
                alt={game.title}
                onError={(event) => {
                    event.target.src = "https://via.placeholder.com/400x200?text=No+Image";
                }}
                className='w-30 h-40 object-cover mx-auto mt-4 rounded shadow-lg border-2 border-green-300' />

            <div className='p-5'>
                <h2 className='text-xl font-bold text-purple-300'>{game.title}</h2>
                <p className='text-gray-400 text-sm mt-1'>{game.genre}</p>
                <p className='text-yellow-400 mt-2'>⭐{game.rating}/5</p>

                <button onClick={() => onDelete(game.id)} className='mt-4 w-full bg-red-500/80 hover:bg-red-600 text-white py-2 rounded-lg transition'>Delete?</button>
            </div>
        </div>
    );
};
