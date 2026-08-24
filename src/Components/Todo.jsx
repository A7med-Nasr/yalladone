import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import CheckIcon from "@mui/icons-material/Check";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useState, useContext } from "react";
import { TodoContext } from "../Contexts/TodoContext";
import { ToastContext } from "../Contexts/ToastContext";

export default function Todo({ todo, handleComplete }) {
  const { tasks, setTasks } = useContext(TodoContext);
  const {showHideToast} = useContext(ToastContext);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdataDialog, setShowUpdateDialog] = useState(false);
  const [updatedTask, setUpdatedTask] = useState({
    title: todo.title,
    details: todo.details,
  });

  function handleCheckClick(taskId) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === todo.id) {
        task.isComplete = !task.isComplete;
      }
      return task;
    });
    setTasks(updatedTasks);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
    showHideToast("تم التعديل بنجاح");
  }

  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handleDeleteClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    const updatedTasks = tasks.filter((task) => {
      // if(task.id === todo.id){
      //   return false;
      // } else {
      //   return true;
      // }
      return task.id !== todo.id;
    });
    setTasks(updatedTasks);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
    showHideToast("تم حذف المهمة بنجاح ")
  }

  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    const updatedTasks = tasks.map((task) => {
      if (task.id === todo.id) {
        return {
          ...task,
          title: updatedTask.title,
          details: updatedTask.details,
        };
      }
      return task;
    });
    setTasks(updatedTasks);
    setShowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
    showHideToast("تم تعديل المهمة بنجاح ")
  }

  return (
    <>
      <Dialog
        open={showDeleteDialog}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "#b23c17" }}>
          هل أنت متأكد من حذف هذه المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            سيتم حذف المهمة نهائيًا، ولا يمكن التراجع عن هذا الإجراء.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} autoFocus>
            إلغاء
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            sx={{ backgroundColor: "#b23c17", color: "white" }}
          >
            نعم, قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={showUpdataDialog}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "#1769aa" }}>
          تعديل مهمة.
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="title"
            label="العنوان"
            fullWidth
            variant="standard"
            value={updatedTask.title}
            onChange={(e) => {
              setUpdatedTask({ ...updatedTask, title: e.target.value });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleUpdateConfirm();
              }
            }}
          />
          <TextField
            margin="dense"
            id="description"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={updatedTask.details}
            onChange={(e) => {
              setUpdatedTask({ ...updatedTask, details: e.target.value });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleUpdateConfirm();
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose} autoFocus>
            إلغاء
          </Button>
          <Button
            onClick={handleUpdateConfirm}
            sx={{ backgroundColor: "#1769aa", color: "white" }}
          >
            تعديل
          </Button>
        </DialogActions>
      </Dialog>

      <Card
        className="taskCard"
        sx={{
          minWidth: 275,
          backgroundColor: "#283593",
          color: "white",
          margin: "20px 0",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8} sx={{ textAlign: "right" }}>
              <Typography
                variant="h6"
                sx={{
                  textDecoration: todo.isComplete ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="p"
                sx={{
                  textDecoration: todo.isComplete ? "line-through" : "none",
                }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <IconButton
                className="iconBtn"
                onClick={() => handleCheckClick(todo.id)}
                aria-label="delete"
                size="small"
                sx={{
                  color: todo.isComplete ? "white" : "#8bc34a",
                  backgroundColor: todo.isComplete ? "#8bc34a" : "white",
                  border: "3px solid #8bc34a",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={handleUpdateClick}
                className="iconBtn"
                aria-label="delete"
                size="small"
                sx={{
                  color: "#1769aa",
                  backgroundColor: "white",
                  border: "3px solid #1769aa",
                }}
              >
                <EditOutlinedIcon />
              </IconButton>
              <IconButton
                onClick={handleDeleteClick}
                className="iconBtn"
                aria-label="delete"
                size="small"
                sx={{
                  color: "#b23c17",
                  backgroundColor: "white",
                  border: "3px solid #b23c17",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
