'use client';

import { useEffect, useState } from 'react';
import api from '../lib/api';

interface Player {
  id: number;
  first_name: string;
  last_name: string;
  role: string;
}

export default function NewMembers() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await api.get('/api/players/');
        // Assuming the ID increments, higher ID means newer member.
        // Slice the last 5 players.
        const sortedPlayers = response.data.sort((a: Player, b: Player) => b.id - a.id);
        setPlayers(sortedPlayers.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch players:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, []);

  if (loading) return <div>Loading new members...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">New Members</h3>
      {players.length === 0 ? (
        <p className="text-gray-500">No members found.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {players.map((player) => (
            <li key={player.id} className="py-3 flex justify-between">
              <span className="font-medium text-gray-900">{player.first_name} {player.last_name}</span>
              <span className="text-sm text-gray-500">{player.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
