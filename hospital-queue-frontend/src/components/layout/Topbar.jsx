import {
    AppBar,
    Box,
    Button,
    Toolbar,
    Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import useAuthStore from "@/store/authStore";
import ROUTES from "@/constants/routes";

function Topbar() {
    const navigate = useNavigate();

    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN);
    };

    return (
        <AppBar

            position="fixed"

            sx={{

                zIndex:(theme)=>
                    theme.zIndex.drawer + 1

            }}

        >
            <Toolbar>
                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        fontWeight: 600,
                    }}
                >
                    Hospital Queue Management System
                </Typography>

                <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-end"
                    mr={3}
                >
                    <Typography fontWeight={600}>
                        {user?.fullName}
                    </Typography>

                    <Typography
                        variant="caption"
                        color="inherit"
                    >
                        {user?.role}
                    </Typography>
                </Box>

                <Button
                    color="inherit"
                    onClick={handleLogout}
                >
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    );
}

export default Topbar;