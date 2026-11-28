import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    Login as LoginIcon,
} from "@mui/icons-material";

import {
    useLogin,
} from "@/hooks/auth/useLogin";

import useAuthStore from "@/store/authStore";

import ROUTES from "@/constants/routes";

import ROLES from "@/constants/roles";


export default function LoginPage() {

    const navigate =
        useNavigate();


    const login =
        useAuthStore(
            (state) =>
                state.login
        );


    const {
        mutate,
        isPending,
        error,
    } = useLogin();


    const [
        email,
        setEmail,
    ] = useState("");


    const [
        password,
        setPassword,
    ] = useState("");


    const [
        validationError,
        setValidationError,
    ] = useState("");


    const getDashboardRoute =
        (role) => {

            switch (role) {

                case ROLES.ADMIN:
                    return ROUTES.ADMIN;

                case ROLES.DOCTOR:
                    return ROUTES.DOCTOR;

                case ROLES.PATIENT:
                    return ROUTES.PATIENT;

                case ROLES.RECEPTIONIST:
                    return ROUTES.RECEPTIONIST;

                default:
                    return ROUTES.LOGIN;
            }
        };


    const handleSubmit =
        (event) => {

            event.preventDefault();


            setValidationError("");


            const trimmedEmail =
                email.trim();


            if (!trimmedEmail) {

                setValidationError(
                    "Email is required."
                );

                return;
            }


            if (!password) {

                setValidationError(
                    "Password is required."
                );

                return;
            }


            mutate(
                {
                    email:
                    trimmedEmail,

                    password,
                },

                {
                    onSuccess:
                        (response) => {

                            console.log(
                                "LOGIN RESPONSE:",
                                response
                            );


                            /*
                             * Backend LoginResponse:
                             *
                             * {
                             *   token,
                             *   userId,
                             *   fullName,
                             *   email,
                             *   role,
                             *   message
                             * }
                             */


                            const loginSuccessful =
                                login(
                                    response
                                );


                            if (!loginSuccessful) {

                                setValidationError(
                                    "Login succeeded but no authentication token was returned."
                                );

                                return;
                            }


                            const role =
                                response.role;


                            const dashboardRoute =
                                getDashboardRoute(
                                    role
                                );


                            /*
                             * Replace login page
                             * with dashboard.
                             */
                            navigate(
                                dashboardRoute,
                                {
                                    replace: true,
                                }
                            );
                        },

                    onError:
                        (error) => {

                            console.error(
                                "LOGIN ERROR:",
                                error
                            );
                        },
                }
            );
        };


    const getErrorMessage =
        () => {

            if (
                validationError
            ) {
                return validationError;
            }


            if (
                !error
            ) {
                return "";
            }


            const responseData =
                error.response?.data;


            if (
                responseData?.message
            ) {
                return responseData.message;
            }


            if (
                error.response?.status ===
                401
            ) {
                return "Invalid email or password.";
            }


            if (
                error.response?.status ===
                403
            ) {
                return "Your account is inactive or suspended.";
            }


            return (
                "Unable to login. Please try again."
            );
        };


    const errorMessage =
        getErrorMessage();


    return (

        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 2,
                py: 4,
                bgcolor: "background.default",
            }}
        >

            <Card
                elevation={0}
                sx={{
                    width: "100%",
                    maxWidth: 440,
                    border:
                        "1px solid",
                    borderColor:
                        "divider",
                    borderRadius: 3,
                }}
            >

                <CardContent
                    sx={{
                        p: {
                            xs: 3,
                            sm: 4,
                        },
                    }}
                >

                    {/* HEADER */}

                    <Stack
                        spacing={1}
                        sx={{
                            mb: 4,
                            textAlign:
                                "center",
                        }}
                    >

                        <Box
                            sx={{
                                width: 56,
                                height: 56,
                                mx: "auto",
                                mb: 1,
                                borderRadius: 2,
                                display: "flex",
                                alignItems:
                                    "center",
                                justifyContent:
                                    "center",
                                bgcolor:
                                    "primary.main",
                                color:
                                    "primary.contrastText",
                            }}
                        >

                            <LoginIcon />

                        </Box>


                        <Typography
                            variant="h4"
                            fontWeight={700}
                        >
                            Welcome Back
                        </Typography>


                        <Typography
                            color="text.secondary"
                        >
                            Sign in to your
                            account
                        </Typography>

                    </Stack>


                    {/* ERROR */}

                    {errorMessage && (

                        <Alert
                            severity="error"
                            sx={{
                                mb: 3,
                            }}
                        >
                            {errorMessage}
                        </Alert>

                    )}


                    {/* FORM */}

                    <Box
                        component="form"
                        onSubmit={
                            handleSubmit
                        }
                    >

                        <Stack
                            spacing={2.5}
                        >

                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={email}
                                onChange={(
                                    event
                                ) =>
                                    setEmail(
                                        event.target
                                            .value
                                    )
                                }
                                autoComplete="email"
                                disabled={
                                    isPending
                                }
                            />


                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(
                                    event
                                ) =>
                                    setPassword(
                                        event.target
                                            .value
                                    )
                                }
                                autoComplete="current-password"
                                disabled={
                                    isPending
                                }
                            />


                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                disabled={
                                    isPending
                                }
                                sx={{
                                    mt: 1,
                                    py: 1.4,
                                    borderRadius: 2,
                                }}
                            >

                                {isPending ? (

                                    <CircularProgress
                                        size={24}
                                        color="inherit"
                                    />

                                ) : (

                                    "Login"

                                )}

                            </Button>

                        </Stack>

                    </Box>


                    <Divider
                        sx={{
                            my: 3,
                        }}
                    />


                    {/* PATIENT REGISTRATION */}

                    <Stack
                        spacing={1}
                        alignItems="center"
                    >

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Are you a new
                            patient?
                        </Typography>


                        <Button
                            variant="text"
                            onClick={() =>
                                navigate(
                                    "/register"
                                )
                            }
                            disabled={
                                isPending
                            }
                        >
                            Create Patient
                            Account
                        </Button>

                    </Stack>

                </CardContent>

            </Card>

        </Box>
    );
}