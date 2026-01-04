import React from 'react';
import { useState } from 'react';
import axios from "axios"
import Cards from './components/Cards';

const App = () => {
  const [joke, setJoke] = useState([])
  const jokesdata = async()=>{
    try {
      let res= await axios.get("/api/jokes")
      if(res){
        setJoke(res.data)
      }
    } catch (error) {
      console.log("Error in Jokes ",error)
    }

  }
  return (
    <div className='flex flex-col gap-4 items-center'>
      <h1 className='text-4xl'>Jokes- <span className='font-semibold'>{joke.length}</span></h1>


<button className='bg-gray-500 active:scale-90 px-4 py-2  rounded-lg cursor-pointer ' onClick={jokesdata}>Get Jokes</button>

<div className='flex gap-3  flex-wrap justify-center'>
{joke.map((elem)=>{
  return <div  key={elem.id}>
    <Cards elem={elem}/>
    </div>
})}
</div>
    </div>
  );
}

export default App;
