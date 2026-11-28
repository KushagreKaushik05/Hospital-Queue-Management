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
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import QueueIcon from "@mui/icons-material/Queue";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

import {
    usePatientProfile,
} from "@/hooks/patient/usePatientProfile";

import {
    useMyAppointments,
} from "@/hooks/patient/useMyAppointments";

import {
    useMyQueue,
} from "@/hooks/patient/useMyQueue";


// ============================================================
// STATUS CONFIG
// ============================================================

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

    WAITING: {
        label: "Waiting",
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


// ============================================================
// HELPERS
// ============================================================

function getTodayLocalDate() {

    const today = new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function formatDate(date) {

    if (!date) {
        return "-";
    }

    return new Date(
        `${date}T00:00:00`
    ).toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );
}


function formatTime(time) {

    if (!time) {
        return "-";
    }

    const [
        hours,
        minutes,
    ] = time.split(":");


    const date = new Date();

    date.setHours(
        Number(hours),
        Number(minutes),
        0,
        0
    );


    return date.toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit",
        }
    );
}


function getStatusConfig(status) {

    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            color: "default",
        }
    );
}


// ============================================================
// STAT CARD
// ============================================================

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


                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                        >
                            {subtitle}
                        </Typography>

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


// ============================================================
// DASHBOARD
// ============================================================

export default function PatientDashboard() {

    const {
        data: profile,
        isLoading: profileLoading,
        isError: profileError,
    } = usePatientProfile();


    const {
        data: appointments = [],
        isLoading: appointmentsLoading,
        isError: appointmentsError,
    } = useMyAppointments();


    const {
        data: queue,
        isLoading: queueLoading,
    } = useMyQueue();


    const isLoading =
        profileLoading ||
        appointmentsLoading ||
        queueLoading;


    const today =
        getTodayLocalDate();


    // ========================================================
    // ACTIVE APPOINTMENTS
    // ========================================================

    const activeAppointments =
        appointments.filter(
            (appointment) =>
                [
                    "BOOKED",
                    "CONFIRMED",
                    "CHECKED_IN",
                    "WAITING",
                    "IN_QUEUE",
                    "IN_CONSULTATION",
                ].includes(
                    appointment.status
                )
        );


    // ========================================================
    // COMPLETED
    // ========================================================

    const completedAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status ===
                "COMPLETED"
        );


    // ========================================================
    // CURRENT APPOINTMENT
    // ========================================================

    const currentAppointment =
        queue
            ? appointments.find(
                (appointment) =>
                    appointment.appointmentNumber ===
                    queue.appointmentNumber
            )
            : null;


    // ========================================================
    // FALLBACK CURRENT APPOINTMENT
    //
    // If patient has no queue yet, show today's
    // active appointment instead.
    // ========================================================

    const fallbackAppointment =
        appointments
            .filter(
                (appointment) =>
                    appointment.appointmentDate ===
                    today
                    &&
                    [
                        "BOOKED",
                        "CONFIRMED",
                        "CHECKED_IN",
                    ].includes(
                        appointment.status
                    )
            )
            .sort(
                (a, b) =>
                    `${a.appointmentDate}${a.appointmentTime}`
                        .localeCompare(
                            `${b.appointmentDate}${b.appointmentTime}`
                        )
            )[0];


    const displayedAppointment =
        currentAppointment ||
        fallbackAppointment ||
        null;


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

            {/* ==================================================
                HEADER
            ================================================== */}

            <Box sx={{ mb: 4 }}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Good day,{" "}
                    {profile?.firstName ||
                        "Patient"}
                </Typography>


                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Here's your appointment
                    overview.
                </Typography>

            </Box>


            {/* ==================================================
                ERROR
            ================================================== */}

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


            {/* ==================================================
                STATISTICS
            ================================================== */}

            <Grid
                container
                spacing={3}
                sx={{ mb: 4 }}
            >

                {/* UPCOMING */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >

                    <StatCard
                        title="Upcoming"
                        value={
                            activeAppointments.length
                        }
                        subtitle="Active appointments"
                        icon={
                            <CalendarMonthIcon />
                        }
                    />

                </Grid>


                {/* COMPLETED */}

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
                        subtitle="Completed appointments"
                        icon={
                            <MedicalServicesIcon />
                        }
                    />

                </Grid>


                {/* QUEUE POSITION */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >

                    <StatCard
                        title="Queue Position"
                        value={
                            queue
                                ? `#${queue.queuePosition}`
                                : "-"
                        }
                        subtitle={
                            queue
                                ? `${queue.patientsAhead} patient${
                                    queue.patientsAhead !==
                                    1
                                        ? "s"
                                        : ""
                                } ahead`
                                : "Not currently in queue"
                        }
                        icon={
                            <QueueIcon />
                        }
                    />

                </Grid>


                {/* WAITING */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >

                    <StatCard
                        title="Patients Ahead"
                        value={
                            queue
                                ? queue.patientsAhead
                                : "-"
                        }
                        subtitle={
                            queue
                                ? "Current queue"
                                : "Not currently waiting"
                        }
                        icon={
                            <AccessTimeIcon />
                        }
                    />

                </Grid>

            </Grid>


            {/* ==================================================
                CURRENT APPOINTMENT
            ================================================== */}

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
                        sx={{ mb: 3 }}
                    >
                        Current Appointment
                    </Typography>


                    {!displayedAppointment ? (

                        <Typography
                            color="text.secondary"
                        >
                            You don't have a
                            current appointment
                            today.
                        </Typography>

                    ) : (

                        <Box>

                            {/* TOP */}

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
                                        Dr.{" "}
                                        {
                                            displayedAppointment.doctorName ||
                                            "Doctor"
                                        }
                                    </Typography>


                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mt: 0.5 }}
                                    >
                                        Appointment #
                                        {" "}
                                        {
                                            displayedAppointment.appointmentNumber
                                        }
                                    </Typography>

                                </Box>


                                <Chip
                                    label={
                                        getStatusConfig(
                                            displayedAppointment.status
                                        ).label
                                    }
                                    color={
                                        getStatusConfig(
                                            displayedAppointment.status
                                        ).color
                                    }
                                />

                            </Stack>


                            <Box
                                sx={{
                                    mt: 3,
                                    pt: 3,
                                    borderTop:
                                        "1px solid",
                                    borderColor:
                                        "divider",
                                }}
                            >

                                <Grid
                                    container
                                    spacing={3}
                                >

                                    {/* DATE */}

                                    <Grid
                                        size={{
                                            xs: 12,
                                            sm: 4,
                                        }}
                                    >

                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="center"
                                        >

                                            <CalendarMonthIcon
                                                color="primary"
                                            />

                                            <Box>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Date
                                                </Typography>

                                                <Typography
                                                    fontWeight={600}
                                                >
                                                    {
                                                        formatDate(
                                                            displayedAppointment.appointmentDate
                                                        )
                                                    }
                                                </Typography>

                                            </Box>

                                        </Stack>

                                    </Grid>


                                    {/* TIME */}

                                    <Grid
                                        size={{
                                            xs: 12,
                                            sm: 4,
                                        }}
                                    >

                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="center"
                                        >

                                            <AccessTimeIcon
                                                color="primary"
                                            />

                                            <Box>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Time
                                                </Typography>

                                                <Typography
                                                    fontWeight={600}
                                                >
                                                    {
                                                        formatTime(
                                                            displayedAppointment.appointmentTime
                                                        )
                                                    }
                                                </Typography>

                                            </Box>

                                        </Stack>

                                    </Grid>


                                    {/* APPOINTMENT NUMBER */}

                                    <Grid
                                        size={{
                                            xs: 12,
                                            sm: 4,
                                        }}
                                    >

                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="center"
                                        >

                                            <ConfirmationNumberIcon
                                                color="primary"
                                            />

                                            <Box>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Appointment Number
                                                </Typography>

                                                <Typography
                                                    fontWeight={600}
                                                >
                                                    {
                                                        displayedAppointment.appointmentNumber
                                                    }
                                                </Typography>

                                            </Box>

                                        </Stack>

                                    </Grid>

                                </Grid>

                            </Box>


                            {/* ==================================================
                                QUEUE
                            ================================================== */}

                            {queue && (

                                <Box
                                    sx={{
                                        mt: 3,
                                        p: 2.5,
                                        borderRadius: 2,
                                        bgcolor:
                                            "primary.50",
                                        border:
                                            "1px solid",
                                        borderColor:
                                            "primary.100",
                                    }}
                                >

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

                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            alignItems="center"
                                        >

                                            <QueueIcon
                                                color="primary"
                                            />

                                            <Box>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Your Queue Position
                                                </Typography>

                                                <Typography
                                                    variant="h6"
                                                    fontWeight={700}
                                                    color="primary.main"
                                                >
                                                    #
                                                    {
                                                        queue.queuePosition
                                                    }
                                                </Typography>

                                            </Box>

                                        </Stack>


                                        <Box
                                            sx={{
                                                textAlign: {
                                                    xs: "left",
                                                    sm: "right",
                                                },
                                            }}
                                        >

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Patients Ahead
                                            </Typography>

                                            <Typography
                                                variant="h6"
                                                fontWeight={700}
                                            >
                                                {
                                                    queue.patientsAhead
                                                }
                                            </Typography>

                                        </Box>

                                    </Stack>

                                </Box>

                            )}

                        </Box>

                    )}

                </CardContent>

            </Card>


            {/* ==================================================
                UPCOMING APPOINTMENTS
            ================================================== */}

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
                        Upcoming Appointments
                    </Typography>


                    {activeAppointments.length === 0 ? (

                        <Typography
                            color="text.secondary"
                        >
                            No upcoming
                            appointments.
                        </Typography>

                    ) : (

                        <Stack spacing={2}>

                            {activeAppointments
                                .slice(0, 5)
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
                                                    spacing={1}
                                                >

                                                    <Box>

                                                        <Typography
                                                            fontWeight={600}
                                                        >
                                                            Dr.{" "}
                                                            {
                                                                appointment.doctorName ||
                                                                "Doctor"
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