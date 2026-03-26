import React from 'react'
import { Link } from 'react-router-dom';

export const Navbar = () => {

  return (
    <nav className='bg-black/70 backdrop-blur-md border-b border-purple-500/30 px-6 py-4 flex justify-between items-center shadow-lg'>
        <h1 className='text-2xl font-bold text-purple-400 tracking wide'>
            🎮 Game Tracker
        </h1>

        <div className='space-x-6'>
        <Link to='/' className='text-purple-400 hover:text-green-300 transition'>My Games</Link>
        <Link to='/add' className='text-purple-400 hover:text-green-300 transition'>Add Game</Link>
        </div>
    </nav>
  );
};
