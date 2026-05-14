import React from 'react'

import TaskContainer from './components/TaskContainer';

const App = () => {
  return (
    <div className="'bg-slate-50 min-h-screen">
      <h1 className="text-center bg-amber-300 py-4 text-6xl font-semibold text-slate-900">
        TO DO APP
      </h1>
     <TaskContainer/>
    </div>
  );
}

export default App
