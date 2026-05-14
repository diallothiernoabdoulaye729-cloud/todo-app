import React from 'react'
import { useSelector } from 'react-redux'
import TaskList from './TaskList'

const TaskModel = () => {
    const Todos = useSelector(state=>state.Todos)
  return (
    <div>
      {  
       Todos.map((Todo)=>
      <TaskList Todo={Todo} key ={Todo.id}/>)
      }
    </div>
  )
}

export default TaskModel
