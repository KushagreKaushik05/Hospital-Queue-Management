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

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

import {
    useDoctorProfile,
} from "@/hooks/doctor/useDoctorProfile";

import {
    useDoctorAppointments,
} from "@/hooks/doctor/useDoctorAppointments";

import {
    useDoctorLeaves,
} from "@/hooks/doctor/useDoctorLeaves";

function getTodayLocalDate() {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const STATUS_CONFIG = {
    BOOKED: {
        label: "Booked",
        color: "primary",
    },

    CONFIRMED: {
        label: "Confirmed",
        color: "info",
    },

    CHECKED_IN: {
        label: "Checked In",
        color: "warning",
    },

    IN_QUEUE: {
        label: "In Queue",
        color: "warning",
    },

    IN_CONSULTATION: {
        label: "In Consultation",
        color: "secondary",
    },

    COMPLETED: {
        label: "Completed",
        color: "success",
    },

    CANCELLED: {
        label: "Cancelled",
        color: "error",
    },

    NO_SHOW: {
        label: "No Show",
        color: "default",
    },
};

function getStatusConfig(status) {
    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            color: "default",
        }
    );
}

function StatCard({
                      title,
                      value,
                      subtitle,
                      icon,
                  }) {
    return (
        <Card
            elevation={0}
            sx={{
                height: "100%",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                >
                    <Box>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 1 }}
                        >
                            {title}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={700}
                        >
                            {value}
                        </Typography>

                        {subtitle && (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.5 }}
                            >
                                {subtitle}
                            </Typography>
                        )}
                    </Box>

                    <Box
                        sx={{
                            width: 44,
                            height: 44,
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "primary.50",
                            color: "primary.main",
                        }}
                    >
                        {icon}
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
}

export default function DoctorDashboard() {
    const {
        data: profile,
        isLoading: profileLoading,
        isError: profileError,
    } = useDoctorProfile();

    const today = getTodayLocalDate();

    const {
        data: appointments = [],
        isLoading: appointmentsLoading,
        isError: appointmentsError,
    } = useDoctorAppointments(today);

    const {
        data: leaves = [],
        isLoading: leavesLoading,
    } = useDoctorLeaves();

    const isLoading =
        profileLoading ||
        appointmentsLoading ||
        leavesLoading;

    const activeAppointments =
        appointments.filter(
            (appointment) =>
                ![
                    "COMPLETED",
                    "CANCELLED",
                    "NO_SHOW",
                ].includes(
                    appointment.status
                )
        );

    const completedAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status ===
                "COMPLETED"
        );

    const consultationAppointment =
        appointments.find(
            (appointment) =>
                appointment.status ===
                "IN_CONSULTATION"
        );

    if (isLoading) {
        return (
            <Box
                sx={{
                    minHeight: 400,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Good day, Dr.{" "}
                    {profile?.firstName || "Doctor"}
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Here's your overview for today.
                </Typography>
            </Box>

            {(profileError ||
                appointmentsError) && (
                <Alert
                    severity="warning"
                    sx={{ mb: 3 }}
                >
                    Some dashboard information
                    could not be loaded.
                </Alert>
            )}

            {/* Statistics */}
            <Grid
                container
                spacing={3}
                sx={{ mb: 4 }}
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
                        value={
                            appointments.length
                        }
                        subtitle="Scheduled today"
                        icon={
                            <CalendarMonthIcon />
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
                        title="Active"
                        value={
                            activeAppointments.length
                        }
                        subtitle="Awaiting consultation"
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
                        title="Completed"
                        value={
                            completedAppointments.length
                        }
                        subtitle="Completed today"
                        icon={
                            <MedicalServicesIcon />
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
                        title="Upcoming Leaves"
                        value={leaves.length}
                        subtitle="Configured leaves"
                        icon={
                            <EventBusyIcon />
                        }
                    />
                </Grid>
            </Grid>

            {/* Current Consultation */}
            <Card
                elevation={0}
                sx={{
                    mb: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 2 }}
                    >
                        Current Consultation
                    </Typography>

                    {consultationAppointment ? (
                        <Box>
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
                            >
                                <Box>
                                    <Typography
                                        variant="h6"
                                        fontWeight={600}
                                    >
                                        {
                                            consultationAppointment.patientName
                                        }
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                            mt: 0.5,
                                        }}
                                    >
                                        Appointment #
                                        {" "}
                                        {
                                            consultationAppointment.appointmentNumber
                                        }
                                    </Typography>
                                </Box>

                                <Chip
                                    label="In Consultation"
                                    color="secondary"
                                />
                            </Stack>
                        </Box>
                    ) : (
                        <Typography
                            color="text.secondary"
                        >
                            You don't have a
                            patient currently in
                            consultation.
                        </Typography>
                    )}
                </CardContent>
            </Card>

            {/* Today's appointments */}
            <Card
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                }}
            >
                <CardContent sx={{ p: 3 }}>
                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 3 }}
                    >
                        Today's Appointments
                    </Typography>

                    {appointments.length ===
                    0 ? (
                        <Typography
                            color="text.secondary"
                        >
                            No appointments
                            scheduled for today.
                        </Typography>
                    ) : (
                        <Stack spacing={2}>
                            {appointments
                                .slice(0, 6)
                                .map(
                                    (
                                        appointment
                                    ) => {
                                        const status =
                                            getStatusConfig(
                                                appointment.status
                                            );

                                        return (
                                            <Box
                                                key={
                                                    appointment.appointmentNumber
                                                }
                                                sx={{
                                                    p: 2,
                                                    border:
                                                        "1px solid",
                                                    borderColor:
                                                        "divider",
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <Stack
                                                    direction={{
                                                        xs: "column",
                                                        sm: "row",
                                                    }}
                                                    justifyContent="space-between"
                                                    spacing={
                                                        1
                                                    }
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
                                                                appointment.appointmentNumber
                                                            }
                                                        </Typography>
                                                    </Box>

                                                    <Chip
                                                        size="small"
                                                        label={
                                                            status.label
                                                        }
                                                        color={
                                                            status.color
                                                        }
                                                    />
                                                </Stack>
                                            </Box>
                                        );
                                    }
                                )}
                        </Stack>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}