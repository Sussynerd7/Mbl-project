import React, { use,  } from 'react';

import Playercards from './Playercards';

const AvailablePlayers = ({playerpromise,setBudget,budget,setChosen,chosen}) => {
    
    const playerData = use(playerpromise);
    
   
    return (
        
       <>
      <div className='mx-auto grid grid-cols-2 2xl:grid-cols-3 max-w-[1200px]'>

      
       {
        playerData.map(player =><Playercards chosen={chosen} setChosen={setChosen} budget={budget} setBudget={setBudget} player={player}></Playercards>)
       }
       </div>
       </>
    );
};

export default AvailablePlayers;