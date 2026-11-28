import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";

import {
    useDoctorProfile,
    useUpdateDoctorProfile,
} from "@/hooks/doctor/useDoctorProfile";

export default function DoctorProfilePage() {
    const {
        data: profile,
        isLoading,
        isError,
        error,
    } = useDoctorProfile();

    const updateMutation =
        useUpdateDoctorProfile();

    const [isEditing, setIsEditing] =
        useState(false);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        specialization: "",
        department: "",
        licenseNumber: "",
    });

    const [formError, setFormError] =
        useState("");

    useEffect(() => {
        if (!profile) {
            return;
        }

        setForm({
            firstName:
                profile.firstName || "",

            lastName:
                profile.lastName || "",

            email:
                profile.email || "",

            phoneNumber:
                profile.phoneNumber || "",

            specialization:
                profile.specialization ||
                "",

            department:
                profile.department || "",

            licenseNumber:
                profile.licenseNumber ||
                "",
        });
    }, [profile]);

    const handleChange = (
        event
    ) => {
        const {
            name,
            value,
        } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSave = async () => {
        setFormError("");

        try {
            await updateMutation.mutateAsync(
                form
            );

            setIsEditing(false);
        } catch (mutationError) {
            setFormError(
                mutationError?.response
                    ?.data?.message ||
                "Unable to update profile."
            );
        }
    };

    const handleCancel = () => {
        setFormError("");

        if (profile) {
            setForm({
                firstName:
                    profile.firstName ||
                    "",

                lastName:
                    profile.lastName ||
                    "",

                email:
                    profile.email ||
                    "",

                phoneNumber:
                    profile.phoneNumber ||
                    "",

                specialization:
                    profile.specialization ||
                    "",

                department:
                    profile.department ||
                    "",

                licenseNumber:
                    profile.licenseNumber ||
                    "",
            });
        }

        setIsEditing(false);
    };

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: 400,
                    display: "flex",
                    justifyContent:
                        "center",
                    alignItems:
                        "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Alert severity="error">
                {error?.response?.data
                        ?.message ||
                    "Unable to load doctor profile."}
            </Alert>
        );
    }

    return (
        <Box>
            {/* Header */}
            <Stack
                direction={{
                    xs: "column",
                    sm: "row",
                }}
                justifyContent="space-between"
                alignItems={{
                    xs: "flex-start",
                    sm: "center",
                }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        My Profile
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        View and manage your
                        professional information.
                    </Typography>
                </Box>

                {!isEditing ? (
                    <Button
                        variant="contained"
                        startIcon={
                            <EditIcon />
                        }
                        onClick={() =>
                            setIsEditing(
                                true
                            )
                        }
                    >
                        Edit Profile
                    </Button>
                ) : (
                    <Stack
                        direction="row"
                        spacing={1}
                    >
                        <Button
                            variant="outlined"
                            onClick={
                                handleCancel
                            }
                            disabled={
                                updateMutation.isPending
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={
                                <SaveIcon />
                            }
                            onClick={
                                handleSave
                            }
                            disabled={
                                updateMutation.isPending
                            }
                        >
                            {updateMutation.isPending
                                ? "Saving..."
                                : "Save Changes"}
                        </Button>
                    </Stack>
                )}
            </Stack>

            {formError && (
                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    {formError}
                </Alert>
            )}

            <Card
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor:
                        "divider",
                    borderRadius: 3,
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 3 }}
                    >
                        Personal Information
                    </Typography>

                    <Grid
                        container
                        spacing={3}
                    >
                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="First Name"
                                name="firstName"
                                value={
                                    form.firstName
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="Last Name"
                                name="lastName"
                                value={
                                    form.lastName
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                value={
                                    form.email
                                }
                                disabled
                            />
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phoneNumber"
                                value={
                                    form.phoneNumber
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>
                    </Grid>

                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{
                            mt: 4,
                            mb: 3,
                        }}
                    >
                        Professional Information
                    </Typography>

                    <Grid
                        container
                        spacing={3}
                    >
                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="Specialization"
                                name="specialization"
                                value={
                                    form.specialization
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="Department"
                                name="department"
                                value={
                                    form.department
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                label="License Number"
                                name="licenseNumber"
                                value={
                                    form.licenseNumber
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    !isEditing
                                }
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
}