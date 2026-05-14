import { Button, Modal } from "antd"; // ✅ Modal ajouté
import React from "react";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { delete_task } from "../JS/actions";

const { confirm } = Modal; // ✅ ajouté

const Delete = ({ Todo }) => {
  const dispatch = useDispatch();
  const showDeleteConfirm = () => {
    confirm({
      title: "Are you sure delete this task?",
      icon: <ExclamationCircleFilled />,
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk() {
        dispatch(delete_task(Todo.id));
      },
      onCancel() {
        console.log("Cancel");
      },
    });
  };
  return (
    <div>
      <Button color="danger" variant="solid" onClick={showDeleteConfirm}>
        Delete
      </Button>
    </div>
  );
};

export default Delete;
