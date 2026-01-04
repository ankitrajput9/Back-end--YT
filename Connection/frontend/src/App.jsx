import React from 'react';
import { useState } from 'react';
import axios from "axios"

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
    <div>
      <h1 className='text-4xl'>Jokes-{joke.length}</h1>


<button className='bg-gray-500 active:scale-90 ' onClick={jokesdata}>get data</button>

{joke.map((elem)=>{
  return <h1 key={elem.id}>{elem.content}</h1>
})}
    </div>
  );
}

export default App;
