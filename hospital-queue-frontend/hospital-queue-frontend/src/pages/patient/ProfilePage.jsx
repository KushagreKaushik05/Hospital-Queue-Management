import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Grid,
    MenuItem,
    Stack,
    TextField,
    Typography
} from "@mui/material";

import {
    Edit,
    Person,
    Email,
    Phone,
    CalendarMonth,
    Bloodtype,
    LocationOn,
    ContactEmergency,
    Wc
} from "@mui/icons-material";

import { useState } from "react";
import { toast } from "react-toastify";

import { usePatientProfile } from "@/hooks/patient/usePatientProfile";
import { useUpdatePatientProfile } from "@/hooks/patient/useUpdatePatientProfile";


function ProfilePage() {

    const {
        data,
        isLoading,
        error
    } = usePatientProfile();


    const {
        mutate: updateProfile,
        isPending: isUpdating
    } = useUpdatePatientProfile();


    const [editOpen, setEditOpen] = useState(false);


    const [form, setForm] = useState({
        dateOfBirth: "",
        gender: "",
        bloodGroup: "",
        address: "",
        emergencyContact: ""
    });


    const openEditDialog = () => {

        setForm({
            dateOfBirth: data?.dateOfBirth || "",
            gender: data?.gender || "",
            bloodGroup: data?.bloodGroup || "",
            address: data?.address || "",
            emergencyContact: data?.emergencyContact || ""
        });

        setEditOpen(true);
    };


    const closeEditDialog = () => {

        if (isUpdating) {
            return;
        }

        setEditOpen(false);
    };


    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = () => {

        updateProfile(form, {

            onSuccess: () => {

                toast.success(
                    "Profile updated successfully."
                );

                setEditOpen(false);
            },

            onError: (error) => {

                toast.error(
                    error.response?.data?.message ??
                    "Unable to update profile."
                );

            }

        });

    };


    if (isLoading) {

        return (

            <Box
                sx={{
                    minHeight: 350,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >

                <CircularProgress />

            </Box>

        );

    }


    if (error || !data) {

        return (

            <Alert severity="error">

                Unable to load profile.

            </Alert>

        );

    }


    return (

        <Box>

            {/* ========================= */}
            {/* PAGE HEADER */}
            {/* ========================= */}

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: {
                        xs: "flex-start",
                        sm: "center"
                    },
                    flexDirection: {
                        xs: "column",
                        sm: "row"
                    },
                    gap: 2,
                    mb: 4
                }}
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
                        View and manage your personal information.
                    </Typography>

                </Box>


                <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={openEditDialog}
                    sx={{
                        borderRadius: 2,
                        px: 3
                    }}
                >
                    Edit Profile
                </Button>

            </Box>


            {/* ========================= */}
            {/* PROFILE CARD */}
            {/* ========================= */}

            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow: 3,
                    overflow: "hidden"
                }}
            >

                {/* Profile Header */}

                <Box
                    sx={{
                        p: 4,
                        background:
                            "linear-gradient(135deg, #1976d2, #42a5f5)",
                        color: "white"
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <Box
                            sx={{
                                width: 64,
                                height: 64,
                                borderRadius: "50%",
                                backgroundColor:
                                    "rgba(255,255,255,0.2)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        >

                            <Person
                                sx={{
                                    fontSize: 38
                                }}
                            />

                        </Box>


                        <Box>

                            <Typography
                                variant="h5"
                                fontWeight={700}
                            >
                                {data.fullName}
                            </Typography>

                            <Typography
                                sx={{
                                    opacity: 0.9
                                }}
                            >
                                Patient
                            </Typography>

                        </Box>

                    </Stack>

                </Box>


                <CardContent sx={{ p: 4 }}>

                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 2 }}
                    >
                        Personal Information
                    </Typography>


                    <Divider sx={{ mb: 3 }} />


                    <Grid
                        container
                        spacing={3}
                    >

                        {/* Name */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<Person />}
                                label="Full Name"
                                value={data.fullName}
                            />

                        </Grid>


                        {/* Email */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<Email />}
                                label="Email"
                                value={data.email}
                            />

                        </Grid>


                        {/* Phone */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<Phone />}
                                label="Phone"
                                value={data.phone}
                            />

                        </Grid>


                        {/* Date of Birth */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<CalendarMonth />}
                                label="Date of Birth"
                                value={data.dateOfBirth}
                            />

                        </Grid>


                        {/* Gender */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<Wc />}
                                label="Gender"
                                value={data.gender}
                            />

                        </Grid>


                        {/* Blood Group */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<Bloodtype />}
                                label="Blood Group"
                                value={data.bloodGroup}
                            />

                        </Grid>


                        {/* Address */}

                        <Grid
                            item
                            xs={12}
                        >

                            <ProfileField
                                icon={<LocationOn />}
                                label="Address"
                                value={data.address}
                            />

                        </Grid>


                        {/* Emergency Contact */}

                        <Grid
                            item
                            xs={12}
                            md={6}
                        >

                            <ProfileField
                                icon={<ContactEmergency />}
                                label="Emergency Contact"
                                value={data.emergencyContact}
                            />

                        </Grid>

                    </Grid>

                </CardContent>

            </Card>


            {/* ========================= */}
            {/* EDIT PROFILE DIALOG */}
            {/* ========================= */}

            <Dialog
                open={editOpen}
                onClose={closeEditDialog}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle
                    sx={{
                        fontWeight: 700
                    }}
                >
                    Edit Profile
                </DialogTitle>


                <DialogContent>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 3 }}
                    >
                        Update your personal information below.
                    </Typography>


                    <TextField
                        fullWidth
                        type="date"
                        label="Date of Birth"
                        name="dateOfBirth"
                        value={form.dateOfBirth}
                        onChange={handleChange}
                        slotProps={{
                            inputLabel: {
                                shrink: true
                            }
                        }}
                        sx={{ mb: 2 }}
                    />


                    <TextField
                        select
                        fullWidth
                        label="Gender"
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        sx={{ mb: 2 }}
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


                    <TextField
                        select
                        fullWidth
                        label="Blood Group"
                        name="bloodGroup"
                        value={form.bloodGroup}
                        onChange={handleChange}
                        sx={{ mb: 2 }}
                    >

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


                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Address"
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        sx={{ mb: 2 }}
                    />


                    <TextField
                        fullWidth
                        label="Emergency Contact"
                        name="emergencyContact"
                        value={form.emergencyContact}
                        onChange={handleChange}
                    />

                </DialogContent>


                <DialogActions
                    sx={{
                        p: 3
                    }}
                >

                    <Button
                        onClick={closeEditDialog}
                        disabled={isUpdating}
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={isUpdating}
                    >

                        {isUpdating
                            ? "Saving..."
                            : "Save Changes"
                        }

                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}


/* ================================================= */
/* PROFILE FIELD */
/* ================================================= */

function ProfileField({
                          icon,
                          label,
                          value
                      }) {

    return (

        <Box
            sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                p: 2,
                borderRadius: 2,
                backgroundColor: "action.hover"
            }}
        >

            <Box
                sx={{
                    color: "primary.main",
                    display: "flex"
                }}
            >
                {icon}
            </Box>


            <Box>

                <Typography
                    variant="caption"
                    color="text.secondary"
                >
                    {label}
                </Typography>

                <Typography
                    fontWeight={500}
                >
                    {value || "Not provided"}
                </Typography>

            </Box>

        </Box>

    );

}


export default ProfilePage;