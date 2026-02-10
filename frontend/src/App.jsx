import { useEffect, useState } from 'react'
import './App.css'
import axios from "axios"
function App() {
  const [jokes,  setJokes] = useState([])

  
  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setJokes(response.data)
    })
    .catch(error=>{
      console.log(error);
      
    })
  },[])
  return (
    <>
     <h2>Working on Fullstack project.</h2>
     <hr />
     <p>Number of Jokes: {jokes.length}</p>
     <hr />
     <div>
      {jokes.map((items, index)=>(
        <div key={items.id}>
          <h3>{items.title}: {items.content}</h3>
        </div>
      ))}
     </div>
    </>
  )
}

export default App
