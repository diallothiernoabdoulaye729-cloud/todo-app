import { Button } from "antd";
import React from "react";
import { useDispatch } from "react-redux";
import { done_task } from "../JS/actions"; // ← ajoute ça

const Done = ({ Todo }) => {
  const dispatch = useDispatch();
  return (
    <div>
      <Button onClick={() => dispatch(done_task(Todo.id))}>
        {Todo.isDone ? "Undone" : "Done"}
      </Button>
    </div>
  );
};

export default Done;
