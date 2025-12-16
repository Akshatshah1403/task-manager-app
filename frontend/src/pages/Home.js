import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Grid,
  Paper
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <SecurityIcon fontSize="large" color="primary" />,
      title: "Secure Authentication",
      desc: "JWT-based authentication ensures your data stays protected."
    },
    {
      icon: <TaskAltIcon fontSize="large" color="primary" />,
      title: "Task Management",
      desc: "Create, update, search, filter and manage tasks easily."
    },
    {
      icon: <DashboardIcon fontSize="large" color="primary" />,
      title: "Modern Dashboard",
      desc: "Clean and responsive UI inspired by real-world products."
    }
  ];

  return (
    <>
      {/* Navbar */}
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 600, cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            TaskManager
          </Typography>

          <Button onClick={() => navigate("/login")} sx={{ mr: 1 }}>
            Sign In
          </Button>
          <Button variant="contained" onClick={() => navigate("/register")}>
            Sign Up
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ backgroundColor: "#f5f5f5", py: 10 }}>
        <Container maxWidth="md" align="center">
          <Typography variant="h3" fontWeight={600} gutterBottom>
            Boost Your Productivity.
          </Typography>

          <Typography variant="h6" color="text.secondary" mb={4}>
            A secure, simple and powerful task management platform built
            with modern web technologies.
          </Typography>

          <Button
            size="large"
            variant="contained"
            sx={{ mr: 2, px: 4 }}
            onClick={() => navigate("/register")}
          >
            Get Started
          </Button>

          <Button
            size="large"
            variant="outlined"
            sx={{ px: 4 }}
            onClick={() => navigate("/login")}
          >
            Sign In
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                elevation={2}
                sx={{
                  p: 4,
                  height: "100%",
                  textAlign: "center",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6
                  }
                }}
              >
                <Box mb={2}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">
                  {feature.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ backgroundColor: "#131921", color: "#fff", py: 3 }}>
        <Typography align="center" variant="body2">
          © {new Date().getFullYear()} TaskManager. All rights reserved.
        </Typography>
      </Box>
    </>
  );
}
