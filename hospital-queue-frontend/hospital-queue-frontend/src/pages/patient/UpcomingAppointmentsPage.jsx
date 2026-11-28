import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import QueueIcon from "@mui/icons-material/Queue";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

import { useState } from "react";

import {
    useMyAppointments,
} from "@/hooks/patient/useMyAppointments";

import {
    useCancelAppointment,
} from "@/hooks/patient/useCancelAppointment";


// ============================================================
// ACTIVE STATUSES
// ============================================================

const ACTIVE_STATUSES = [
    "BOOKED",
    "CONFIRMED",
    "CHECKED_IN",
    "WAITING",
    "IN_QUEUE",
    "IN_CONSULTATION",
];


// ============================================================
// QUEUE STATUSES
// ============================================================

const QUEUE_STATUSES = [
    "CHECKED_IN",
    "WAITING",
    "IN_QUEUE",
    "IN_CONSULTATION",
];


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


function getStatusConfig(status) {

    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            color: "default",
        }
    );
}


// ============================================================
// GET APPOINTMENT DATE/TIME
// ============================================================

function getAppointmentDateTime(
    appointment
) {

    if (
        !appointment.appointmentDate ||
        !appointment.appointmentTime
    ) {
        return 0;
    }


    return new Date(
        `${appointment.appointmentDate}T${appointment.appointmentTime}`
    ).getTime();
}


// ============================================================
// CALCULATE QUEUE POSITION
// ============================================================

function getQueueInformation(
    appointment,
    appointments
) {

    if (
        !QUEUE_STATUSES.includes(
            appointment.status
        )
    ) {
        return null;
    }


    /*
     * Queue is only relevant for today's
     * appointments.
     */

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    if (
        appointment.appointmentDate !==
        today
    ) {
        return null;
    }


    /*
     * Only appointments participating
     * in the current queue are considered.
     */

    const queueAppointments =
        appointments
            .filter(
                (item) =>
                    item.appointmentDate ===
                    appointment.appointmentDate
                    &&
                    item.doctorId ===
                    appointment.doctorId
                    &&
                    QUEUE_STATUSES.includes(
                        item.status
                    )
            )
            .sort(
                (a, b) =>
                    getAppointmentDateTime(a) -
                    getAppointmentDateTime(b)
            );


    const queueIndex =
        queueAppointments.findIndex(
            (item) =>
                item.appointmentNumber ===
                appointment.appointmentNumber
        );


    if (queueIndex === -1) {
        return null;
    }


    const queuePosition =
        queueIndex + 1;


    return {
        queuePosition,

        patientsAhead:
            queuePosition - 1,
    };
}


// ============================================================
// PAGE
// ============================================================

export default function UpcomingAppointmentsPage() {

    const {
        data: appointments = [],
        isLoading,
        isError,
    } = useMyAppointments();


    const {
        mutate: cancelAppointment,
        isPending: cancelling,
    } = useCancelAppointment();


    const [
        cancelDialogOpen,
        setCancelDialogOpen,
    ] = useState(false);


    const [
        selectedAppointment,
        setSelectedAppointment,
    ] = useState(null);


    const [
        cancellationReason,
        setCancellationReason,
    ] = useState("");


    // ========================================================
    // UPCOMING
    // ========================================================

    const upcomingAppointments =
        appointments
            .filter(
                (appointment) =>
                    ACTIVE_STATUSES.includes(
                        appointment.status
                    )
            )
            .sort(
                (a, b) =>
                    getAppointmentDateTime(a) -
                    getAppointmentDateTime(b)
            );


    // ========================================================
    // OPEN CANCEL DIALOG
    // ========================================================

    function openCancelDialog(
        appointment
    ) {

        setSelectedAppointment(
            appointment
        );

        setCancellationReason("");

        setCancelDialogOpen(true);
    }


    // ========================================================
    // CLOSE CANCEL DIALOG
    // ========================================================

    function closeCancelDialog() {

        if (cancelling) {
            return;
        }

        setCancelDialogOpen(false);

        setSelectedAppointment(null);

        setCancellationReason("");
    }


    // ========================================================
    // CANCEL
    // ========================================================

    function handleCancel() {

        if (!selectedAppointment) {
            return;
        }


        const reason =
            cancellationReason.trim();


        if (!reason) {
            return;
        }


        /*
         * IMPORTANT
         *
         * The mutation expects:
         *
         * {
         *     appointmentNumber,
         *     cancellationReason
         * }
         *
         * NOT:
         *
         * {
         *     appointmentNumber,
         *     data: {...}
         * }
         */

        cancelAppointment(
            {
                appointmentNumber:
                selectedAppointment.appointmentNumber,

                cancellationReason:
                reason,
            },

            {
                onSuccess: () => {

                    closeCancelDialog();

                },
            }
        );
    }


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

            {/* ==================================================
                HEADER
            ================================================== */}

            <Box sx={{ mb: 4 }}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Upcoming Appointments
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    View and manage your
                    active appointments.
                </Typography>

            </Box>


            {/* ==================================================
                ERROR
            ================================================== */}

            {isError && (

                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    Unable to load your
                    appointments.
                </Alert>

            )}


            {/* ==================================================
                EMPTY
            ================================================== */}

            {upcomingAppointments.length === 0 ? (

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent
                        sx={{
                            py: 6,
                            textAlign: "center",
                        }}
                    >

                        <Typography
                            color="text.secondary"
                        >
                            You don't have any
                            upcoming appointments.
                        </Typography>

                    </CardContent>

                </Card>

            ) : (

                <Stack spacing={3}>

                    {upcomingAppointments.map(
                        (appointment) => {

                            const status =
                                getStatusConfig(
                                    appointment.status
                                );


                            const queue =
                                getQueueInformation(
                                    appointment,
                                    appointments
                                );


                            const canCancel =
                                [
                                    "BOOKED",
                                    "CONFIRMED",
                                ].includes(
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

                                        {/* ====================
                                            TOP
                                        ==================== */}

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


                                        {/* ====================
                                            DETAILS
                                        ==================== */}

                                        <Stack
                                            direction={{
                                                xs: "column",
                                                sm: "row",
                                            }}
                                            spacing={4}
                                        >

                                            {/* DATE */}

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


                                            {/* TIME */}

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


                                            {/* APPOINTMENT NUMBER */}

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


                                        {/* ====================
                                            REASON
                                        ==================== */}

                                        {appointment.reasonForVisit && (

                                            <Box sx={{ mt: 3 }}>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Reason for Visit
                                                </Typography>

                                                <Typography
                                                    sx={{ mt: 0.5 }}
                                                >
                                                    {
                                                        appointment.reasonForVisit
                                                    }
                                                </Typography>

                                            </Box>

                                        )}


                                        {/* ====================
                                            QUEUE
                                        ==================== */}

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
                                                    spacing={2}
                                                >

                                                    <Box>

                                                        <Stack
                                                            direction="row"
                                                            spacing={1}
                                                            alignItems="center"
                                                        >

                                                            <QueueIcon
                                                                color="primary"
                                                            />

                                                            <Typography
                                                                fontWeight={600}
                                                            >
                                                                Queue Position
                                                            </Typography>

                                                        </Stack>


                                                        <Typography
                                                            variant="h4"
                                                            fontWeight={700}
                                                            color="primary.main"
                                                            sx={{
                                                                mt: 1,
                                                            }}
                                                        >
                                                            #
                                                            {
                                                                queue.queuePosition
                                                            }
                                                        </Typography>


                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >

                                                            {queue.patientsAhead ===
                                                            0
                                                                ? "You are next"
                                                                : `${queue.patientsAhead} patient${
                                                                    queue.patientsAhead !==
                                                                    1
                                                                        ? "s"
                                                                        : ""
                                                                } ahead of you`}

                                                        </Typography>

                                                    </Box>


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
                                                            Current Queue
                                                        </Typography>


                                                        <Typography
                                                            variant="h6"
                                                            fontWeight={700}
                                                        >
                                                            {
                                                                queue.queuePosition
                                                            }{" "}
                                                            patient
                                                            {queue.queuePosition !==
                                                            1
                                                                ? "s"
                                                                : ""}
                                                        </Typography>

                                                    </Box>

                                                </Stack>

                                            </Box>

                                        )}


                                        {/* ====================
                                            CANCEL
                                        ==================== */}

                                        {canCancel && (

                                            <Box
                                                sx={{
                                                    mt: 3,
                                                    display: "flex",
                                                    justifyContent:
                                                        "flex-end",
                                                }}
                                            >

                                                <Button
                                                    color="error"
                                                    variant="outlined"
                                                    onClick={() =>
                                                        openCancelDialog(
                                                            appointment
                                                        )
                                                    }
                                                >
                                                    Cancel Appointment
                                                </Button>

                                            </Box>

                                        )}

                                    </CardContent>

                                </Card>

                            );
                        }
                    )}

                </Stack>

            )}


            {/* ==================================================
                CANCEL DIALOG
            ================================================== */}

            <Dialog
                open={cancelDialogOpen}
                onClose={closeCancelDialog}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>
                    Cancel Appointment
                </DialogTitle>


                <DialogContent>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        Please provide a reason
                        for cancelling your
                        appointment.
                    </Typography>


                    <TextField
                        fullWidth
                        required
                        multiline
                        minRows={3}
                        label="Cancellation Reason"
                        value={
                            cancellationReason
                        }
                        onChange={(event) =>
                            setCancellationReason(
                                event.target.value
                            )
                        }
                        error={
                            cancellationReason.length >
                            0 &&
                            !cancellationReason.trim()
                        }
                    />

                </DialogContent>


                <DialogActions>

                    <Button
                        onClick={
                            closeCancelDialog
                        }
                        disabled={cancelling}
                    >
                        Close
                    </Button>


                    <Button
                        color="error"
                        variant="contained"
                        onClick={
                            handleCancel
                        }
                        disabled={
                            cancelling ||
                            !cancellationReason.trim()
                        }
                    >
                        {cancelling
                            ? "Cancelling..."
                            : "Cancel Appointment"}
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>
    );
}