'use client';

import { useEffect, useState } from 'react';
import api from '../lib/api';

interface Match {
  id: number;
  team1: number;
  team2: number | null;
  external_opponent: string | null;
  date: string;
  ground: number;
}

export default function UpcomingMatches() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await api.get('/api/matches/');
        const today = new Date();
        const futureMatches = response.data
          .filter((match: Match) => new Date(match.date) >= today)
          .sort((a: Match, b: Match) => new Date(a.date).getTime() - new Date(b.date).getTime());

        setMatches(futureMatches.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) return <div>Loading matches...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Upcoming Matches</h3>
      {matches.length === 0 ? (
        <p className="text-gray-500">No upcoming matches.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {matches.map((match) => (
            <li key={match.id} className="py-3">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">
                  {/* Ideally fetch team names, but for now showing IDs/Opponent */}
                   Team {match.team1} vs {match.team2 ? `Team ${match.team2}` : match.external_opponent}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(match.date).toLocaleDateString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
