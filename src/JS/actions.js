import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "./actionstypes"; // ✅ importe le type

export const done_task = (id) => ({
  type: DONE_TASK,
  payload: id,
});

export const delete_task =(id)=>({
    type: DELETE_TASK,
    payload: id,
})

export const add_task=(task)=>({
    type:ADD_TASK,
    payload:task,
})
export const edit_task =(task)=>({
    type:EDIT_TASK,
    payload:task,
})
