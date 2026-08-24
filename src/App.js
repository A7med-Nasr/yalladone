import "./App.css";
import TodoList from "./Components/TodoList";
import "@fontsource/cairo";
import "@fontsource/cairo/700.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodoContext } from "./Contexts/TodoContext";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastProvider } from "./Contexts/ToastContext";

const initialTasks = [
  {
    id: uuidv4(),
    title: "مهمة جديدة",
    details: "تفاصيل هذه المهمة",
    isComplete: false,
  },
];

const theme = createTheme({
  typography: {
    fontFamily: "Cairo, sans-serif",
  },
  palette: {
    primary: {
      main: "#dd2c00",
    },
  },
});

function App() {
  const [tasks, setTasks] = useState(initialTasks);


  return (
    <ThemeProvider theme={theme}>
      <ToastProvider >
        <div
          style={{
            backgroundColor: "#191B1F",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TodoContext.Provider value={{ tasks, setTasks }}>
            <TodoList />
          </TodoContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
