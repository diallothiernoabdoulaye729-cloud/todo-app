import { Button, Input, Modal } from "antd";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {  edit_task } from "../JS/actions";

const Edit = ({Todo}) => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const [title, setTitle] = useState(Todo.title);
  const [description, setDescription] = useState(Todo.description);

  const handleTitle = (e) => setTitle(e.target.value);
  const handleDescription = (e) => setDescription(e.target.value);

  const handleAdd = () => {
    dispatch(
      edit_task({
        id: Math.random(),
        title,
        description,
        isDone: false,
      }),
    );
    hideModal();
    setDescription("");
    setTitle("");
  };

  const showModal = () => {
    setOpen(true);
  };

  const hideModal = () => {
    setOpen(false);
  };
  const { TextArea } = Input;

  return (
    <div>
      <Button variant="text" color="default" onClick={showModal}>
        Edit
      </Button>
      <Modal
        title="Modal"
        open={open}
        onOk={handleAdd}
        onCancel={hideModal}
        okText="Ok"
        cancelText="Cancel"
      >
        <p className="">Title</p>
        <Input onChange={handleTitle} value={title} type="text" />
        <br />
        <br />
        <p>Description</p>
        <TextArea onChange={handleDescription} value={description} rows={4} />
      </Modal>
    </div>
  );
};

export default Edit;
