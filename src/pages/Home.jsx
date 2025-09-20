// src/pages/Home.jsx
import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Home = ({ user, logout }) => {
    return (
        <Container sx={{ mt: 6, textAlign: "center" }}>
            <Typography variant="h4" gutterBottom color="secondary">
                Bienvenido a la App 🚀
            </Typography>
            {user ? (
                <>
                    <Typography variant="h6">Hola, {user.username}!</Typography>
                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{ mt: 2 }}
                        onClick={logout}
                    >
                        Cerrar sesión
                    </Button>
                    <br />
                    <Button
                        variant="outlined"
                        component={Link}
                        to="/profile"
                        sx={{ mt: 2 }}
                    >
                        Ir a Perfil
                    </Button>
                </>
            ) : (
                <Button variant="contained" component={Link} to="/login">
                    Inicia sesión
                </Button>
            )}
        </Container>
    );
};

export default Home;