import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import { Button, Grid, TextField } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { useContext, useEffect, useMemo } from "react";
import { TodoContext } from "../Contexts/TodoContext";
import { ToastContext } from "../Contexts/ToastContext";

export default function TodoList() {
  const { tasks, setTasks } = useContext(TodoContext);
  const { showHideToast } = useContext(ToastContext);
  const [inputTask, setInputTask] = useState("");
  const [displayTodos, setDisplayTodos] = useState("all");

  const completedTasks = useMemo(() => {
    return tasks.filter((task) => {
      return task.isComplete;
    });
  }, [tasks]);

  const notCompletedTasks = useMemo(() => {
    return tasks.filter((task) => {
      return !task.isComplete;
    });
  }, [tasks]);

  let tasksToBeRendered = tasks;
  if (displayTodos === "completed") {
    tasksToBeRendered = completedTasks;
  } else if (displayTodos === "not-completed") {
    tasksToBeRendered = notCompletedTasks;
  } else {
    tasksToBeRendered = tasks;
  }

  const myTasks = tasksToBeRendered.map((task) => {
    return <Todo key={task.id} todo={task} />;
  });

  useEffect(() => {
    const localTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTasks(localTodos);
  }, []);

  function handleAddClick() {
    const newTask = {
      id: uuidv4(),
      title: inputTask,
      details: "",
      isComplete: false,
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
    setInputTask("");
    showHideToast("تمت إضافة مهمة جديدة بنجاح");
  }

  function changeDisplayedType(e) {
    setDisplayTodos(e.target.value);
  }

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275, textAlign: "center" }}
          style={{ maxHeight: "80vh", overflowY: "auto" }}
        >
          <CardContent>
            <Typography
              sx={{ fontWeight: 700, paddingBottom: "30px" }}
              variant="h2"
            >
              مهامي
            </Typography>
            <Divider />

            <ToggleButtonGroup
              value={displayTodos}
              exclusive
              onChange={changeDisplayedType}
              aria-label="text alignment"
              sx={{ padding: "20px 0 0 0 ", direction: "ltr" }}
              color="primary"
            >
              <ToggleButton value="not-completed">غير المنجز</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>

            {myTasks}

            <Grid container spacing={2} sx={{ marginTop: "15px" }}>
              <Grid size={8}>
                <TextField
                  value={inputTask}
                  onChange={(e) => setInputTask(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleAddClick();
                    }
                  }}
                  sx={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                />
              </Grid>
              <Grid size={4}>
                <Button
                  className="addBtn"
                  sx={{
                    width: "100%",
                    height: "100%",
                    color: "primary",
                  }}
                  variant="contained"
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={inputTask.length === 0}
                >
                  إضافة مهمة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
          <CardActions></CardActions>
        </Card>
      </Container>
    </React.Fragment>
  );
}
