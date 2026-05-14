import React from 'react'
import Delete from './Delete'
import Edit from './Edit'
import Done from './Done'

const TaskList = ({Todo}) => {
  return (
    <div
      className={` p-2 rounded  border border-gray-50 flex items-center min-h-10  justify-between
         ${Todo.isDone ? "border-green-400 bg-green-100" : "bg-slate-100"}`}
    >
      <div className="flex flex-col">
        <p className="font-bold">{Todo.title}</p>
        <p>{Todo.description}</p>
      </div>

      <div className="flex items-center gap-2 ">
        <Done Todo={Todo} />
        <Edit  Todo={Todo} />
        <Delete Todo={Todo} />
      </div>
    </div>
  );
}

export default TaskList
