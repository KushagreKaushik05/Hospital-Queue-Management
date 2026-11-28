import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";

import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const drawerWidth = 240;

function MainLayout() {
    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
            }}
        >
            <Topbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: {
                        xs: "100%",
                        md: `calc(100% - ${drawerWidth}px)`,
                    },
                    p: 4,
                    backgroundColor: "#f5f7fb",
                    minHeight: "100vh",
                }}
            >
                <Toolbar />

                <Outlet />
            </Box>
        </Box>
    );
}

export default MainLayout;