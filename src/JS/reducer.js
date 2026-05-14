import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "./actionstypes";



const initialisation = {
  Todos: [
    {
      id: Math.random(),
      title: "title1",
      description: "desc1",
      isDone: false,
    },
    {
      id: Math.random(),
      title: "title2",
      description: "desc2",
      isDone: true,
    },
    {
      id: Math.random(),
      title: "title3",

      description: "desc3",
      isDone: false,
    },
  ],
};



const Todoreducer = (state = initialisation, {type, payload}) => {
    switch (type) {
        case DONE_TASK:
            return { ...state, Todos: state.Todos.map((Todo) =>
                Todo.id === payload ? { ...Todo, isDone: !Todo.isDone } : Todo
            )};
        case DELETE_TASK:
            return { ...state, Todos: state.Todos.filter((Todo) => Todo.id !== payload) };
        case ADD_TASK:
            return { ...state, Todos: [...state.Todos, payload] };  

            case EDIT_TASK:
                  return {
                    ...state,
                    Todos: state.Todos.map((Todo) =>
                      Todo.id === payload.id ? { ...Todo, ...payload } : Todo,
                    ),
                  };
        default:
            return state;
    }
}

export default Todoreducer;