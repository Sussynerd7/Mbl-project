import navimg from './assets/logo.png'
import './App.css'

// import players from '../public/players.json'
import AvailablePlayers from './components/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers'
import { Suspense, useState } from 'react'
const fetchPlayers =async ()=> {
  const res = fetch("../public/players.json")
  return (await res).json()
  
}
const playerpromise = fetchPlayers();



const App =()=> {
  const [chosen,setChosen]= useState([]);
  
  const removePlayer =(info)=>{
const filterplayer = chosen.filter(ply=>ply.name!==info.name)
console.log(filterplayer)
setChosen(filterplayer)
setBudget(budget+1500000000)
}
   
const [toggle,setToggle]=useState(true);
const [budget,setBudget]= useState(6000000000);
  return (
    <div className='max-w-[1200px] mx-auto'>



   <div className='mynav'>
     <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className=""><img src={navimg} alt="" /></a>
  </div>
  <div className='py-3 w-[180px]   border-1 shadow-2xl rounded-md border-black'>
    <h1 className='text-md font-semibold text-center'>{budget} Coins 💰</h1>
  </div>
</div>
</div>

<div className='   flex justify-between'>
<h1 className='text-2xl'>Availabe Players</h1>
<div>
  <button onClick={()=>setToggle(true)} className={`${toggle===true?"bg-amber-300":"bg-white"} border-1 border-black rounded-l-xl py-2  px-4`}>Availabe</button>
<button onClick={()=>setToggle(false)} className={`${toggle===false?"bg-amber-300":"bg-white"} border-1 border-black rounded-r-xl py-2  px-4 `}>Selected(<span>{chosen.length}</span>)</button>
</div>

</div>
{
  toggle===true?
  
<Suspense fallback={<span className=" loading loading-ring loading-xl"></span>}>
  <AvailablePlayers chosen={chosen} setChosen={setChosen} setBudget={setBudget} budget={budget}  playerpromise={playerpromise}>

</AvailablePlayers>
</Suspense>:
<SelectedPlayers removePlayer={removePlayer} chosen={chosen}>

</SelectedPlayers>

}






    </div>
  )
}

export default App
