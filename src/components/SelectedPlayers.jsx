import React from 'react';
import Selectedcards from './Selectedcards'

const selectedPlayers = ({chosen,removePlayer}) => {
    const players =chosen
    console.log(players)
    
    return (
        
        
        <div className='grid grid-cols-2 2xl:grid-cols-3'>
            {players.map(player=><Selectedcards player={player} removePlayer={removePlayer} ></Selectedcards>)}
        </div>
    );
};

export default selectedPlayers;