import React from 'react'
import { useSelector } from 'react-redux'

const Score = () => {
    const Todos =useSelector(state=> state.Todos)
    const total = Todos.length
    const donetasks= Todos.filter(t=>t.isDone).length
  return (
    <div>
      <h1>score: {donetasks}/{total}</h1>
    </div>
  )
}

export default Score
