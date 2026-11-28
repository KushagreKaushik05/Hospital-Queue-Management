import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

import MENU from "@/constants/menu";

import useAuthStore from "@/store/authStore";

const drawerWidth = 240;

function Sidebar() {

    const { user } = useAuthStore();

    const location = useLocation();

    const menuItems = MENU[user.role] ?? [];
    const drawerWidth = 240;

    return (
        <Drawer

            variant="permanent"

            sx={{

                width:drawerWidth,

                flexShrink:0,


                "& .MuiDrawer-paper":{

                    width:drawerWidth,

                    boxSizing:"border-box",

                }

            }}

        >
            <Toolbar />

            <List>

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <ListItemButton
                            key={item.title}
                            component={Link}
                            to={item.path}
                            selected={location.pathname === item.path}
                        >
                            <ListItemIcon>

                                <Icon />

                            </ListItemIcon>

                            <ListItemText primary={item.title} />

                        </ListItemButton>
                    );

                })}

            </List>

        </Drawer>
    );
}

export default Sidebar;