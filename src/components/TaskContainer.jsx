import React from 'react'
import AddTask from './AddTask';
import Score from './Score';
import Filter from './Filter';
import TaskModel from './TaskModel';

const TaskContainer = () => {
  return (
    <div className="border bg-white shadow-xl w-10/12 mx-auto md:w-6/12 my-10 p-6 rounded-2xl  border-slate-400 flex flex-col gap-4 ">
      <div className="flex justify-between items-center">
        <AddTask/>
        <Score/>
        <Filter/>
      </div>
      <div>
        <TaskModel/>
      </div>
    </div>
  );
}

export default TaskContainer
