import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  TextField,
  Paper,
  IconButton,
  Checkbox,
  Stack,
  Chip,
  Grid
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import LogoutIcon from "@mui/icons-material/Logout";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  const fetchTasks = async () => {
    const res = await API.get(`/tasks?search=${search}`);
    setTasks(res.data);
  };

  const fetchProfile = async () => {
    const res = await API.get("/users/profile");
    setUser(res.data);
  };

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, [search]);

  const addTask = async () => {
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    await API.put(`/tasks/${id}`, { completed: !completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      {/* Navbar */}
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }} variant="h6">
            TaskManager Dashboard
          </Typography>

          {user && <Typography sx={{ mr: 2 }}>{user.name}</Typography>}

          <Button color="inherit" startIcon={<LogoutIcon />} onClick={logout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        {/* Add Task */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Add New Task
          </Typography>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              fullWidth
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Button variant="contained" onClick={addTask}>
              Add Task
            </Button>
          </Stack>
        </Paper>

        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search tasks..."
          sx={{ mb: 3 }}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Task Grid */}
        <Grid container spacing={3}>
          {tasks.map((task) => (
            <Grid item xs={12} md={6} lg={4} key={task._id}>
              <Paper
                sx={{
                  p: 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <Box>
                  <Typography variant="h6">{task.title}</Typography>
                  <Chip
                    label={task.completed ? "Completed" : "Pending"}
                    color={task.completed ? "success" : "warning"}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>

                <Box display="flex" justifyContent="space-between" mt={2}>
                  <Checkbox
                    checked={task.completed}
                    onChange={() =>
                      toggleTask(task._id, task.completed)
                    }
                  />
                  <IconButton
                    color="error"
                    onClick={() => deleteTask(task._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
