import React from 'react'
import {useState} from 'react'


const Hero = ({Title}) => {
    const [count, setCount] = useState(0)
  return (
    <div>
        <ul>
            {Task.map((task) => (
                <li key={task.id}>{task.name}</li>
            ))}
        </ul>
      <h1>{Title}</h1>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count + 1)}>Mala Vadhawa</button>
      <button onClick={()=> setCount(count - 1)}>Mala Kmi kra</button>
    </div>
  )
}

const Task = [
    { id: 1, name: "IronMan" },
    { id: 2, name: "Thor" },
    { id: 3, name: "Captain America" },
]


export default Hero
