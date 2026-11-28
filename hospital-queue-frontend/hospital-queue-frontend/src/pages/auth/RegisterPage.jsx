import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

import { useState } from "react";

import { useRegister } from "@/hooks/auth/useRegister";

import ROUTES from "@/constants/routes";


// ============================================================
// REGISTER PAGE
// ============================================================

export default function RegisterPage() {

    const navigate = useNavigate();

    const {
        mutate: registerPatient,
        isPending,
        isError,
        error,
    } = useRegister();


    // ========================================================
    // FORM STATE
    // ========================================================

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        bloodGroup: "",
        address: "",
        emergencyContact: "",
    });


    // ========================================================
    // HANDLE CHANGE
    // ========================================================

    function handleChange(event) {

        const {
            name,
            value,
        } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }


    // ========================================================
    // SUBMIT
    // ========================================================

    function handleSubmit(event) {

        event.preventDefault();

        /*
         * Send the complete RegisterRequest expected
         * by the backend.
         *
         * dateOfBirth -> YYYY-MM-DD
         * gender      -> backend Gender enum
         */

        registerPatient(
            formData,
            {
                onSuccess: () => {

                    navigate(
                        ROUTES.LOGIN,
                        {
                            replace: true,
                            state: {
                                registrationSuccess:
                                    true,
                            },
                        }
                    );
                },
            }
        );
    }


    // ========================================================
    // ERROR MESSAGE
    // ========================================================

    function getErrorMessage() {

        if (!error) {
            return "Registration failed. Please try again.";
        }

        return (
            error?.response?.data?.message ||
            error?.message ||
            "Registration failed. Please try again."
        );
    }


    // ========================================================
    // RENDER
    // ========================================================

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
                    maxWidth: 650,
                    border: "1px solid",
                    borderColor: "divider",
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

                    {/* ==================================================
                        HEADER
                    ================================================== */}

                    <Stack
                        spacing={1}
                        sx={{ mb: 4 }}
                    >

                        <Typography
                            variant="h4"
                            fontWeight={700}
                        >
                            Create Patient Account
                        </Typography>

                        <Typography
                            color="text.secondary"
                        >
                            Register as a patient to
                            book and manage your
                            appointments.
                        </Typography>

                    </Stack>


                    {/* ==================================================
                        ERROR
                    ================================================== */}

                    {isError && (

                        <Alert
                            severity="error"
                            sx={{ mb: 3 }}
                        >
                            {getErrorMessage()}
                        </Alert>

                    )}


                    {/* ==================================================
                        FORM
                    ================================================== */}

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                    >

                        <Stack spacing={3}>

                            {/* ==========================================
                                PERSONAL INFORMATION
                            ========================================== */}

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                Personal Information
                            </Typography>


                            <TextField
                                fullWidth
                                required
                                label="Full Name"
                                name="fullName"
                                value={
                                    formData.fullName
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="name"
                            />


                            <Stack
                                direction={{
                                    xs: "column",
                                    sm: "row",
                                }}
                                spacing={2}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    label="Date of Birth"
                                    name="dateOfBirth"
                                    type="date"
                                    value={
                                        formData.dateOfBirth
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    slotProps={{
                                        inputLabel: {
                                            shrink: true,
                                        },
                                    }}
                                />


                                <TextField
                                    fullWidth
                                    required
                                    select
                                    label="Gender"
                                    name="gender"
                                    value={
                                        formData.gender
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >

                                    <MenuItem value="MALE">
                                        Male
                                    </MenuItem>

                                    <MenuItem value="FEMALE">
                                        Female
                                    </MenuItem>

                                    <MenuItem value="OTHER">
                                        Other
                                    </MenuItem>

                                </TextField>

                            </Stack>


                            <TextField
                                fullWidth
                                select
                                label="Blood Group"
                                name="bloodGroup"
                                value={
                                    formData.bloodGroup
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <MenuItem value="">
                                    Prefer not to say
                                </MenuItem>

                                <MenuItem value="A_POSITIVE">
                                    A+
                                </MenuItem>

                                <MenuItem value="A_NEGATIVE">
                                    A-
                                </MenuItem>

                                <MenuItem value="B_POSITIVE">
                                    B+
                                </MenuItem>

                                <MenuItem value="B_NEGATIVE">
                                    B-
                                </MenuItem>

                                <MenuItem value="AB_POSITIVE">
                                    AB+
                                </MenuItem>

                                <MenuItem value="AB_NEGATIVE">
                                    AB-
                                </MenuItem>

                                <MenuItem value="O_POSITIVE">
                                    O+
                                </MenuItem>

                                <MenuItem value="O_NEGATIVE">
                                    O-
                                </MenuItem>

                            </TextField>


                            <Divider />


                            {/* ==========================================
                                ACCOUNT INFORMATION
                            ========================================== */}

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                Account Information
                            </Typography>


                            <TextField
                                fullWidth
                                required
                                label="Email"
                                name="email"
                                type="email"
                                value={
                                    formData.email
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="email"
                            />


                            <TextField
                                fullWidth
                                required
                                label="Password"
                                name="password"
                                type="password"
                                value={
                                    formData.password
                                }
                                onChange={
                                    handleChange
                                }
                                autoComplete="new-password"
                                helperText={
                                    "Minimum 8 characters with uppercase, lowercase, number and special character."
                                }
                            />


                            <TextField
                                fullWidth
                                required
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                value={
                                    formData.phone
                                }
                                onChange={
                                    handleChange
                                }
                                inputProps={{
                                    maxLength: 10,
                                }}
                                autoComplete="tel"
                            />


                            <Divider />


                            {/* ==========================================
                                CONTACT INFORMATION
                            ========================================== */}

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                Contact Information
                            </Typography>


                            <TextField
                                fullWidth
                                label="Address"
                                name="address"
                                multiline
                                minRows={3}
                                value={
                                    formData.address
                                }
                                onChange={
                                    handleChange
                                }
                                inputProps={{
                                    maxLength: 500,
                                }}
                            />


                            <TextField
                                fullWidth
                                label="Emergency Contact"
                                name="emergencyContact"
                                type="tel"
                                value={
                                    formData.emergencyContact
                                }
                                onChange={
                                    handleChange
                                }
                                inputProps={{
                                    maxLength: 10,
                                }}
                                helperText="Optional"
                            />


                            {/* ==========================================
                                SUBMIT
                            ========================================== */}

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                disabled={
                                    isPending
                                }
                            >

                                {isPending ? (

                                    <CircularProgress
                                        size={24}
                                        color="inherit"
                                    />

                                ) : (

                                    "Create Patient Account"

                                )}

                            </Button>


                            {/* ==========================================
                                LOGIN
                            ========================================== */}

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                textAlign="center"
                            >
                                Already have an account?
                            </Typography>


                            <Button
                                component={Link}
                                to={ROUTES.LOGIN}
                                variant="outlined"
                                size="large"
                                fullWidth
                                disabled={
                                    isPending
                                }
                            >
                                Back to Login
                            </Button>

                        </Stack>

                    </Box>

                </CardContent>

            </Card>

        </Box>
    );
}