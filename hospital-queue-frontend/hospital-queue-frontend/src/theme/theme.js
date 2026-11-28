import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            main: "#1976d2",
        },

        secondary: {
            main: "#00acc1",
        },

        background: {
            default: "#f5f7fb",
            paper: "#ffffff",
        },
    },

    typography: {
        fontFamily: "Roboto, sans-serif",

        h4: {
            fontWeight: 700,
        },

        h5: {
            fontWeight: 600,
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },

    shape: {
        borderRadius: 10,
    },
    components: {
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    borderRight: "1px solid #E0E0E0",
                },
            },
        },

        MuiAppBar: {
            defaultProps: {
                elevation: 1,
            },
        },
    },
});

export default theme;