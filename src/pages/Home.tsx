import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <Container>
      <Typography variant="h4">Bienvenue 🎉</Typography>
      <Button onClick={logout}>Se déconnecter</Button>
    </Container>
  );
}
