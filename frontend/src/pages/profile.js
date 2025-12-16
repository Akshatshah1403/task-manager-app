import { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert
} from "@mui/material";
import API from "../api/axios";

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    API.get("/users/profile").then((res) => {
      setName(res.data.name);
      setEmail(res.data.email);
    });
  }, []);

  const updateProfile = async () => {
    await API.put("/users/profile", { name, email });
    setSuccess("Profile updated successfully");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          Edit Profile
        </Typography>

        {success && <Alert severity="success">{success}</Alert>}

        <TextField
          fullWidth
          label="Name"
          sx={{ mt: 2 }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          sx={{ mt: 2 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
          onClick={updateProfile}
        >
          Save Changes
        </Button>
      </Paper>
    </Container>
  );
}
