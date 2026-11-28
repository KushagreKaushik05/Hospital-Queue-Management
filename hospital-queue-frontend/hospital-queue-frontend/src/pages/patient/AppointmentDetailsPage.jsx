import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    Grid,
    Stack,
    Typography
} from "@mui/material";

import {
    ArrowBack,
    CalendarMonth,
    AccessTime,
    MedicalServices,
    Person,
    Badge,
    Notes,
    Cancel
} from "@mui/icons-material";

import { useNavigate, useParams } from "react-router-dom";

import { useAppointmentDetails } from "@/hooks/patient/useAppointmentDetails";


function AppointmentDetailsPage() {

    const navigate = useNavigate();

    const {
        appointmentNumber
    } = useParams();

    const {
        data: appointment,
        isLoading,
        isError,
        error
    } = useAppointmentDetails(
        appointmentNumber
    );


    const formatDate = (date) => {

        if (!date) {
            return "N/A";
        }

        return new Date(
            `${date}T00:00:00`
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    };


    const formatTime = (time) => {

        if (!time) {
            return "N/A";
        }

        return new Date(
            `1970-01-01T${time}`
        ).toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            }
        );
    };


    const formatStatus = (status) => {

        if (!status) {
            return "N/A";
        }

        return status
            .replaceAll("_", " ")
            .toLowerCase()
            .replace(
                /\b\w/g,
                letter => letter.toUpperCase()
            );
    };


    const getStatusColor = (status) => {

        switch (status) {

            case "BOOKED":
                return "info";

            case "CONFIRMED":
                return "success";

            case "CHECKED_IN":
                return "warning";

            case "IN_QUEUE":
                return "warning";

            case "IN_CONSULTATION":
                return "secondary";

            case "COMPLETED":
                return "success";

            case "CANCELLED":
                return "error";

            case "NO_SHOW":
                return "default";

            default:
                return "default";
        }
    };


    if (isLoading) {

        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: 400
                }}
            >
                <CircularProgress />
            </Box>
        );
    }


    if (isError) {

        return (
            <Box>

                <Typography
                    variant="h4"
                    fontWeight={600}
                    mb={3}
                >
                    Appointment Details
                </Typography>

                <Alert severity="error">
                    {error?.response?.data?.message ??
                        "Unable to load appointment details."}
                </Alert>

            </Box>
        );
    }


    if (!appointment) {

        return (
            <Alert severity="warning">
                Appointment not found.
            </Alert>
        );
    }


    return (

        <Box>

            {/* Header */}

            <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ mb: 4 }}
            >

                <Box
                    onClick={() => navigate(-1)}
                    sx={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center"
                    }}
                >
                    <ArrowBack />
                </Box>

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={600}
                    >
                        Appointment Details
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        {appointment.appointmentNumber}
                    </Typography>

                </Box>

            </Stack>


            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow: 3
                }}
            >

                <CardContent sx={{ p: 4 }}>

                    {/* Header */}

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 3 }}
                    >

                        <Typography
                            variant="h5"
                            fontWeight={600}
                        >
                            Appointment Information
                        </Typography>

                        <Chip
                            label={formatStatus(
                                appointment.status
                            )}
                            color={getStatusColor(
                                appointment.status
                            )}
                        />

                    </Stack>


                    <Divider sx={{ mb: 4 }} />


                    {/* Doctor */}

                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 2 }}
                    >
                        Doctor Information
                    </Typography>


                    <Grid
                        container
                        spacing={3}
                        sx={{ mb: 4 }}
                    >

                        <Grid item xs={12} md={6}>

                            <DetailItem
                                icon={<MedicalServices />}
                                label="Doctor"
                                value={
                                    appointment.doctorName ??
                                    "N/A"
                                }
                            />

                        </Grid>


                        <Grid item xs={12} md={6}>

                            <DetailItem
                                icon={<Badge />}
                                label="Employee ID"
                                value={
                                    appointment.doctorEmployeeId ??
                                    "N/A"
                                }
                            />

                        </Grid>


                        <Grid item xs={12} md={6}>

                            <DetailItem
                                icon={<Person />}
                                label="Specialization"
                                value={
                                    appointment.specialization ??
                                    "N/A"
                                }
                            />

                        </Grid>

                    </Grid>


                    <Divider sx={{ mb: 4 }} />


                    {/* Appointment */}

                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 2 }}
                    >
                        Appointment Information
                    </Typography>


                    <Grid
                        container
                        spacing={3}
                        sx={{ mb: 4 }}
                    >

                        <Grid item xs={12} md={6}>

                            <DetailItem
                                icon={<CalendarMonth />}
                                label="Date"
                                value={formatDate(
                                    appointment.appointmentDate
                                )}
                            />

                        </Grid>


                        <Grid item xs={12} md={6}>

                            <DetailItem
                                icon={<AccessTime />}
                                label="Time"
                                value={formatTime(
                                    appointment.appointmentTime
                                )}
                            />

                        </Grid>


                        <Grid item xs={12}>

                            <DetailItem
                                icon={<Notes />}
                                label="Reason for Visit"
                                value={
                                    appointment.reasonForVisit ??
                                    "N/A"
                                }
                            />

                        </Grid>

                    </Grid>


                    {/* Doctor Notes */}

                    {appointment.doctorNotes && (

                        <>
                            <Divider sx={{ mb: 4 }} />

                            <Typography
                                variant="h6"
                                fontWeight={600}
                                sx={{ mb: 2 }}
                            >
                                Doctor Notes
                            </Typography>

                            <Alert
                                severity="info"
                                icon={<Notes />}
                                sx={{ mb: 3 }}
                            >
                                {appointment.doctorNotes}
                            </Alert>

                        </>
                    )}


                    {/* Cancellation */}

                    {appointment.cancellationReason && (

                        <>
                            <Divider sx={{ mb: 4 }} />

                            <Typography
                                variant="h6"
                                fontWeight={600}
                                sx={{ mb: 2 }}
                            >
                                Cancellation Information
                            </Typography>

                            <Alert
                                severity="error"
                                icon={<Cancel />}
                            >
                                <Typography
                                    fontWeight={600}
                                    sx={{ mb: 0.5 }}
                                >
                                    Cancellation Reason
                                </Typography>

                                <Typography>
                                    {
                                        appointment.cancellationReason
                                    }
                                </Typography>

                            </Alert>

                        </>
                    )}

                </CardContent>

            </Card>

        </Box>
    );
}


function DetailItem({
                        icon,
                        label,
                        value
                    }) {

    return (

        <Stack
            direction="row"
            spacing={2}
            alignItems="flex-start"
        >

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "primary.main"
                }}
            >
                {icon}
            </Box>

            <Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    {label}
                </Typography>

                <Typography
                    fontWeight={600}
                    sx={{ mt: 0.5 }}
                >
                    {value}
                </Typography>

            </Box>

        </Stack>
    );
}


export default AppointmentDetailsPage;