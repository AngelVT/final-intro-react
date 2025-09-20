import { Container, Paper, Typography } from "@mui/material";

const Profile = ({ user }) => {
    return (
        <Container maxWidth="sm" sx={{ mt: 6 }}>
            <Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
                <Typography variant="h4" gutterBottom color="secondary">
                    Perfil
                </Typography>
                {user && (
                    <Typography variant="h6">
                        Nombre de usuario: <strong>{user.username}</strong>
                    </Typography>
                )}
            </Paper>
        </Container>
    );
};

export default Profile;