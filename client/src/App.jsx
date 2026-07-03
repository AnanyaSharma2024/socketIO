import {io} from "socket.io-client";
import {useEffect} from "react";
import Container from "@mui/material/Container";
import { Typography } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const App = () => {
  const socket = io("http://localhost:3000")
  const handleSubmit = (event) => {
    event.preventDefault();
  }
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server");
    });

    socket.on("message", (msg) => {
      console.log("Message from server:", msg);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome to the Socket.IO React App
      </Typography>

      <form onSubmit  = {handleSubmit}>
        <TextField
          label="Message"
          variant="outlined"
          fullWidth
          margin="normal"
        />

        <Button
          variant="contained"
          color="primary"
          type="submit"
        >
          Send
        </Button>
      </form>
    </Container>
  );
};


export default App;