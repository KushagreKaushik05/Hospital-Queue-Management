import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Grid,
    Stack,
    Typography,
} from "@mui/material";

import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";

import {
    useTodayAppointments,
    useWaitingAppointments,
} from "@/hooks/receptionist/useReceptionistAppointments";

import {
    useReceptionistProfile,
} from "@/hooks/receptionist/useReceptionistProfile";


const getStatusLabel = (status) => {
    if (!status) {
        return "UNKNOWN";
    }

    return status.replaceAll("_", " ");
};


const getStatusColor = (status) => {
    switch (status) {
        case "BOOKED":
            return "info";

        case "CONFIRMED":
            return "primary";

        case "CHECKED_IN":
            return "warning";

        case "WAITING":
            return "secondary";

        case "IN_CONSULTATION":
            return "success";

        case "COMPLETED":
            return "success";

        case "CANCELLED":
            return "error";

        case "NO_SHOW":
            return "error";

        default:
            return "default";
    }
};


function StatCard({
                      title,
                      value,
                      icon,
                  }) {
    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
            }}
        >
            <CardContent>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Box>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            mb={1}
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={700}
                        >
                            {value}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor:
                                "action.hover",
                        }}
                    >
                        {icon}
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
}


function ReceptionistDashboard() {
    const {
        data: appointments = [],
        isLoading: appointmentsLoading,
        isError: appointmentsError,
        error: appointmentsErrorObject,
    } = useTodayAppointments();

    const {
        data: waitingAppointments = [],
        isLoading: waitingLoading,
    } = useWaitingAppointments();

    const {
        data: profile,
    } = useReceptionistProfile();


    if (
        appointmentsLoading ||
        waitingLoading
    ) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }


    if (appointmentsError) {
        return (
            <Box p={3}>
                <Alert severity="error">
                    {appointmentsErrorObject
                            ?.response
                            ?.data
                            ?.message ||
                        "Unable to load today's appointments."}
                </Alert>
            </Box>
        );
    }


    const completedAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status ===
                "COMPLETED"
        );


    const checkedInAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status ===
                "CHECKED_IN"
        );


    const today = new Date();

    const formattedDate =
        today.toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        );


    return (
        <Box p={{ xs: 2, md: 3 }}>

            {/* Header */}

            <Box mb={4}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                    gutterBottom
                >
                    Receptionist Dashboard
                </Typography>

                <Typography
                    color="text.secondary"
                >
                    {formattedDate}
                </Typography>

                {profile && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        mt={1}
                    >
                        {profile.fullName}
                        {profile.counterNumber
                            ? ` • Counter ${profile.counterNumber}`
                            : ""}
                    </Typography>
                )}

            </Box>


            {/* Stats */}

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Today's Appointments"
                        value={appointments.length}
                        icon={
                            <EventAvailableIcon />
                        }
                    />
                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Waiting"
                        value={
                            waitingAppointments.length
                        }
                        icon={
                            <HourglassBottomIcon />
                        }
                    />
                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Checked In"
                        value={
                            checkedInAppointments.length
                        }
                        icon={
                            <PersonIcon />
                        }
                    />
                </Grid>


                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Completed"
                        value={
                            completedAppointments.length
                        }
                        icon={
                            <CheckCircleIcon />
                        }
                    />
                </Grid>

            </Grid>


            {/* Today's appointments */}

            <Card
                sx={{
                    borderRadius: 3,
                    mb: 3,
                }}
            >

                <CardContent>

                    <Typography
                        variant="h6"
                        fontWeight={700}
                        mb={2}
                    >
                        Today's Appointments
                    </Typography>


                    {appointments.length === 0 ? (
                        <Typography
                            color="text.secondary"
                        >
                            No appointments scheduled
                            for today.
                        </Typography>
                    ) : (

                        <Stack spacing={1}>

                            {appointments
                                .slice(0, 8)
                                .map(
                                    (
                                        appointment
                                    ) => (

                                        <Box
                                            key={
                                                appointment.appointmentNumber
                                            }
                                            sx={{
                                                display:
                                                    "flex",
                                                justifyContent:
                                                    "space-between",
                                                alignItems:
                                                    "center",
                                                gap: 2,
                                                p: 2,
                                                borderRadius: 2,
                                                backgroundColor:
                                                    "action.hover",
                                            }}
                                        >

                                            <Box>

                                                <Typography
                                                    fontWeight={
                                                        600
                                                    }
                                                >
                                                    {
                                                        appointment.patientName
                                                    }
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {
                                                        appointment.appointmentTime
                                                    }

                                                    {" • "}

                                                    {
                                                        appointment.doctorName
                                                    }
                                                </Typography>

                                            </Box>


                                            <Chip
                                                size="small"
                                                label={getStatusLabel(
                                                    appointment.status
                                                )}
                                                color={getStatusColor(
                                                    appointment.status
                                                )}
                                            />

                                        </Box>

                                    )
                                )}

                        </Stack>

                    )}

                </CardContent>

            </Card>


            {/* Waiting patients */}

            <Card
                sx={{
                    borderRadius: 3,
                }}
            >

                <CardContent>

                    <Typography
                        variant="h6"
                        fontWeight={700}
                        mb={2}
                    >
                        Waiting Patients
                    </Typography>


                    {waitingAppointments.length ===
                    0 ? (
                        <Typography
                            color="text.secondary"
                        >
                            No patients are currently
                            waiting.
                        </Typography>
                    ) : (

                        <Stack spacing={1}>

                            {waitingAppointments
                                .slice(0, 8)
                                .map(
                                    (
                                        appointment
                                    ) => (

                                        <Box
                                            key={
                                                appointment.appointmentNumber
                                            }
                                            sx={{
                                                display:
                                                    "flex",
                                                justifyContent:
                                                    "space-between",
                                                alignItems:
                                                    "center",
                                                p: 2,
                                                borderRadius: 2,
                                                backgroundColor:
                                                    "action.hover",
                                            }}
                                        >

                                            <Box>

                                                <Typography
                                                    fontWeight={
                                                        600
                                                    }
                                                >
                                                    {
                                                        appointment.patientName
                                                    }
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Token{" "}
                                                    {
                                                        appointment.appointmentNumber
                                                    }

                                                </Typography>

                                            </Box>


                                            <Chip
                                                label="WAITING"
                                                color="warning"
                                                size="small"
                                            />

                                        </Box>

                                    )
                                )}

                        </Stack>

                    )}

                </CardContent>

            </Card>

        </Box>
    );
}

export default ReceptionistDashboard;