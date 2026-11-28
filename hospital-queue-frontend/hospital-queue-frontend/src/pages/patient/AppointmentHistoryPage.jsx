import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

import {
    useMyAppointments,
} from "@/hooks/patient/useMyAppointments";


// ============================================================
// HISTORY STATUSES
// ============================================================

const HISTORY_STATUSES = [
    "COMPLETED",
    "CANCELLED",
    "NO_SHOW",
];


// ============================================================
// STATUS CONFIG
// ============================================================

const STATUS_CONFIG = {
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

    const date =
        new Date();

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


function getStatusConfig(
    status
) {

    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            color: "default",
        }
    );
}


// ============================================================
// PAGE
// ============================================================

export default function AppointmentHistoryPage() {

    const {
        data: appointments = [],
        isLoading,
        isError,
    } = useMyAppointments();


    // ========================================================
    // HISTORY
    // ========================================================

    /*
     * IMPORTANT:
     *
     * History is determined ONLY by terminal status.
     *
     * We do NOT use appointment date/time here.
     *
     * Therefore:
     *
     * WAITING
     * IN_CONSULTATION
     *
     * remain out of history until the backend marks them
     * COMPLETED / CANCELLED / NO_SHOW.
     */

    const historyAppointments =
        appointments
            .filter(
                (appointment) =>
                    HISTORY_STATUSES.includes(
                        appointment.status
                    )
            )
            .sort(
                (a, b) => {

                    const first =
                        new Date(
                            `${a.appointmentDate}T${a.appointmentTime}`
                        );

                    const second =
                        new Date(
                            `${b.appointmentDate}T${b.appointmentTime}`
                        );

                    return (
                        second.getTime() -
                        first.getTime()
                    );
                }
            );


    // ========================================================
    // LOADING
    // ========================================================

    if (isLoading) {

        return (
            <Box
                sx={{
                    minHeight: 400,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );

    }


    // ========================================================
    // RENDER
    // ========================================================

    return (

        <Box>

            {/* HEADER */}

            <Box sx={{ mb: 4 }}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Appointment History
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    View your completed,
                    cancelled and missed
                    appointments.
                </Typography>

            </Box>


            {/* ERROR */}

            {isError && (

                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    Unable to load your
                    appointment history.
                </Alert>

            )}


            {/* EMPTY */}

            {historyAppointments.length ===
            0 ? (

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor:
                            "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent
                        sx={{
                            py: 6,
                            textAlign:
                                "center",
                        }}
                    >

                        <Typography
                            color="text.secondary"
                        >
                            No appointment
                            history available.
                        </Typography>

                    </CardContent>

                </Card>

            ) : (

                <Stack spacing={3}>

                    {historyAppointments.map(
                        (
                            appointment
                        ) => {

                            const status =
                                getStatusConfig(
                                    appointment.status
                                );


                            return (

                                <Card
                                    key={
                                        appointment.appointmentNumber
                                    }
                                    elevation={0}
                                    sx={{
                                        border:
                                            "1px solid",
                                        borderColor:
                                            "divider",
                                        borderRadius: 3,
                                    }}
                                >

                                    <CardContent
                                        sx={{
                                            p: 3,
                                        }}
                                    >

                                        {/* HEADER */}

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
                                                        appointment.doctorName ||
                                                        "Doctor"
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
                                                        appointment.appointmentNumber
                                                    }
                                                </Typography>

                                            </Box>


                                            <Chip
                                                label={
                                                    status.label
                                                }
                                                color={
                                                    status.color
                                                }
                                            />

                                        </Stack>


                                        <Divider
                                            sx={{
                                                my: 3,
                                            }}
                                        />


                                        {/* DETAILS */}

                                        <Stack
                                            direction={{
                                                xs: "column",
                                                sm: "row",
                                            }}
                                            spacing={4}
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
                                                                appointment.appointmentDate
                                                            )
                                                        }
                                                    </Typography>

                                                </Box>

                                            </Stack>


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
                                                                appointment.appointmentTime
                                                            )
                                                        }
                                                    </Typography>

                                                </Box>

                                            </Stack>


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
                                                            appointment.appointmentNumber
                                                        }
                                                    </Typography>

                                                </Box>

                                            </Stack>

                                        </Stack>


                                        {/* REASON */}

                                        {appointment.reasonForVisit && (

                                            <Box
                                                sx={{
                                                    mt: 3,
                                                }}
                                            >

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Reason for Visit
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    {
                                                        appointment.reasonForVisit
                                                    }
                                                </Typography>

                                            </Box>

                                        )}


                                        {/* DOCTOR NOTES */}

                                        {appointment.doctorNotes && (

                                            <Box
                                                sx={{
                                                    mt: 3,
                                                    p: 2,
                                                    borderRadius: 2,
                                                    bgcolor:
                                                        "action.hover",
                                                }}
                                            >

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Doctor Notes
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    {
                                                        appointment.doctorNotes
                                                    }
                                                </Typography>

                                            </Box>

                                        )}


                                        {/* CANCELLATION REASON */}

                                        {appointment.cancellationReason && (

                                            <Box
                                                sx={{
                                                    mt: 3,
                                                    p: 2,
                                                    borderRadius: 2,
                                                    bgcolor:
                                                        "action.hover",
                                                }}
                                            >

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Cancellation Reason
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    {
                                                        appointment.cancellationReason
                                                    }
                                                </Typography>

                                            </Box>

                                        )}

                                    </CardContent>

                                </Card>

                            );

                        }
                    )}

                </Stack>

            )}

        </Box>
    );
}