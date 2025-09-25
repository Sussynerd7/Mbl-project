import React, { useState } from 'react';
import userimg from '../assets/image.png'
 import flagimg from '../assets/download.png'
const Playercards = ({player,setBudget,budget,setChosen,chosen}) => {
    const [isSelected,setisSelected]=useState(false)
   
    return (
        <div className='w-[360px] space-y-2 h-[500px] m-3 border-1 border-black rounded-xl  shadow-2xl p-7 font-semibold '>
            
            
            <img src="https://i.ibb.co.com/7MKdr1p/3-A0-J3-C5-scaled.webp" className=' rounded-xl border-1 border-black shadow-xl h-[200px] mx-auto ' alt="" />
            <div className='flex items-center gap-2 mt-3'>
                <span><img className=' rounded-[50px]  h-[40px] ' src={userimg} alt="" /></span>
                <h1 className='text-xl'>{player.name}</h1>
            </div>
            <div className='border-b-1 border-black  pb-3 flex justify-between items-center'>
                <div className=' flex font items-center text-gray-500'>

                    <img src={flagimg} className=' h-[27px]' alt="" />
                    <p>{player.country}</p>
                </div>
               <p className='text-sm font-medium bg-gray-200 p-2 rounded-md relative top-0.5 bg-'> All Rounder</p>
            </div>
<div className='flex justify-between'>
            <div className=' space-y-1 text-[17px]'>
<h1>Rating</h1>
<h1>handedness</h1>
<h1>Cost: {player.price}$</h1>

            </div>

            <div className='text-right text-[17px] space-y-1'>
                <h1>{player.rating}</h1>
                <h1>{player.handedness}</h1>
                <button disabled={isSelected ||budget===0} onClick={()=>{
                    setChosen([...chosen,player])
                    setisSelected(true);
                    
                    setBudget(budget => 
    budget >= 1500000000 ? budget - 1500000000 : budget
);
                }} className='btn btn-default'>{isSelected===false?'Choose Player':'Selected'}</button>
            </div>
           
        </div>
   </div>
    );
};

export default Playercards;