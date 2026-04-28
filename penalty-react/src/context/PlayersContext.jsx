import { useState, useEffect, createContext } from 'react';
import { playersData as initialPlayersData } from '../data/playersData';

export const PlayersContext = createContext();

export const PlayersProvider = ({ children }) => {
    const [players, setPlayers] = useState(() => {
        const savedPlayers = localStorage.getItem('playersData');
        return savedPlayers ? JSON.parse(savedPlayers) : initialPlayersData;
    });

    useEffect(() => {
        localStorage.setItem('playersData', JSON.stringify(players));
    }, [players]);

    const addPlayer = (newPlayer) => {
        // Find the highest ID to generate a new unique ID
        const maxId = players.reduce((max, player) => Math.max(max, player.id), 0);
        
        const playerToAdd = {
            id: maxId + 1,
            name: newPlayer.name,
            year: newPlayer.year || "2024",
            height: newPlayer.height || "غير محدد",
            weight: newPlayer.weight ? `${newPlayer.weight} كجم` : "غير محدد",
            position: newPlayer.position,
            image: newPlayer.image || "/logo.jpeg", // Fallback image if not provided
            description: newPlayer.description || `لاعب جديد انضم إلينا مؤخراً في مركز ${newPlayer.position}.`,
            youtube: newPlayer.youtube || ""
        };

        setPlayers(prevPlayers => [playerToAdd, ...prevPlayers]);
    };

    const deletePlayer = (id) => {
        setPlayers(prevPlayers => prevPlayers.filter(player => String(player.id) !== String(id)));
    };

    return (
        <PlayersContext.Provider value={{ players, addPlayer, deletePlayer }}>
            {children}
        </PlayersContext.Provider>
    );
};
