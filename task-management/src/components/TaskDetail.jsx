import React from 'react'
import { useParams, Link } from 'react-router'
import {tasks} from './tasks'

const TaskDetail = () => {
      const {id} = useParams(); 

      const task = tasks.find((task) => task.id === Number(id));
  return (
    <div >
      <h2 style={{display:"flex",justifyContent:"center",alignContent:"center"}}>TaskDetail</h2>
      
      {task ? (
      <>
            <h3 style={{display:"flex",justifyContent:"center",alignContent:"center"}}>{task.title}</h3>
            <p style={{display:"flex",justifyContent:"center",alignContent:"center"}}> {task.description}</p>
      </>) :(
       <p>Task Does not exist</p>)
      }
      <Link to ={"/"} style={{display:"flex",justifyContent:"center",alignContent:"center"}}>Back to Main </Link>
      </div>
  )
}

export default TaskDetail