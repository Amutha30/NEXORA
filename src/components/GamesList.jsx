import React from 'react';

const GAMES = [
  { id: 1, name: 'Knowledge Flip', url: 'https://knowledge-flip.vercel.app/' },
  { id: 2, name: 'Eco Maze', url: 'https://eco-maze.vercel.app/' },
  { id: 3, name: 'Water Leak', url: 'https://water-leak-sigma.vercel.app/' },
  { id: 4, name: 'Clean Beach', url: 'https://cleanbeach-khaki.vercel.app/' },
];

export default function GamesList() {
  return (
    <div>
      <h3>Available Games</h3>
      <div className="leaderboard">
        {GAMES.map(game => (
          <div key={game.id} className="card">
            <div style={{ fontWeight: 'bold', marginBottom: 8 }}>{game.name}</div>
            <button
              className="btn"
              onClick={() => window.open(game.url, '_blank')}
            >
              Play
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
