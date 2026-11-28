import { useState } from "react";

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
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    CheckCircle,
    Close,
    EventAvailable,
    HourglassTop,
    PersonOff,
    Queue,
} from "@mui/icons-material";

import {
    useTodayReceptionAppointments,
    useCheckInAppointment,
    useMoveAppointmentToWaiting,
    useMarkAppointmentNoShow,
    useCancelReceptionAppointment,
} from "@/hooks/receptionist/useReceptionistAppointments";


/* =========================================================
   STATUS ACTIONS
========================================================= */

const getReceptionActions = (status) => {
    switch (status) {

        case "BOOKED":
            return {
                checkIn: true,
                waiting: false,
                noShow: true,
                cancel: true,
            };

        case "CHECKED_IN":
            return {
                checkIn: false,
                waiting: true,
                noShow: true,
                cancel: false,
            };

        case "WAITING":
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };

        case "IN_CONSULTATION":
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };

        case "COMPLETED":
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };

        case "CANCELLED":
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };

        case "NO_SHOW":
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };

        default:
            return {
                checkIn: false,
                waiting: false,
                noShow: false,
                cancel: false,
            };
    }
};


/* =========================================================
   STATUS COLORS
========================================================= */

const getStatusColor = (status) => {
    switch (status) {

        case "BOOKED":
            return "default";

        case "CHECKED_IN":
            return "info";

        case "WAITING":
            return "warning";

        case "IN_CONSULTATION":
            return "secondary";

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


/* =========================================================
   STATUS LABEL
========================================================= */

const getStatusLabel = (status) => {
    switch (status) {

        case "BOOKED":
            return "Booked";

        case "CHECKED_IN":
            return "Checked In";

        case "WAITING":
            return "Waiting";

        case "IN_CONSULTATION":
            return "In Consultation";

        case "COMPLETED":
            return "Completed";

        case "CANCELLED":
            return "Cancelled";

        case "NO_SHOW":
            return "No Show";

        default:
            return status || "Unknown";
    }
};


/* =========================================================
   TIME FORMATTER
========================================================= */

const formatTime = (time) => {

    if (!time) {
        return "-";
    }

    const parts = time.split(":");

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    const date = new Date();

    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);

    return date.toLocaleTimeString(
        "en-IN",
        {
            hour: "2-digit",
            minute: "2-digit",
        }
    );
};


/* =========================================================
   PAGE
========================================================= */

export default function ReceptionistAppointmentsPage() {

    /* =====================================================
       QUERY
    ===================================================== */

    const {
        data: appointments = [],
        isLoading,
        isError,
        error,
    } = useTodayReceptionAppointments();


    /* =====================================================
       MUTATIONS
    ===================================================== */

    const checkInMutation =
        useCheckInAppointment();

    const waitingMutation =
        useMoveAppointmentToWaiting();

    const noShowMutation =
        useMarkAppointmentNoShow();

    const cancelMutation =
        useCancelReceptionAppointment();


    /* =====================================================
       LOCAL STATE
    ===================================================== */

    const [statusFilter, setStatusFilter] =
        useState("ALL");

    const [cancelDialogOpen, setCancelDialogOpen] =
        useState(false);

    const [selectedAppointment, setSelectedAppointment] =
        useState(null);

    const [cancellationReason, setCancellationReason] =
        useState("");


    /* =====================================================
       FILTER
    ===================================================== */

    const filteredAppointments =
        statusFilter === "ALL"
            ? appointments
            : appointments.filter(
                (appointment) =>
                    appointment.status === statusFilter
            );


    /* =====================================================
       HANDLERS
    ===================================================== */

    const handleCheckIn = async (
        appointmentNumber
    ) => {

        try {

            await checkInMutation.mutateAsync(
                appointmentNumber
            );

        } catch (error) {

            console.error(
                "Check-in failed:",
                error
            );
        }
    };


    const handleMoveToWaiting = async (
        appointmentNumber
    ) => {

        try {

            await waitingMutation.mutateAsync(
                appointmentNumber
            );

        } catch (error) {

            console.error(
                "Move to waiting failed:",
                error
            );
        }
    };


    const handleNoShow = async (
        appointmentNumber
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to mark this patient as a no-show?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await noShowMutation.mutateAsync(
                appointmentNumber
            );

        } catch (error) {

            console.error(
                "Mark no-show failed:",
                error
            );
        }
    };


    const openCancelDialog = (
        appointment
    ) => {

        setSelectedAppointment(
            appointment
        );

        setCancellationReason("");

        setCancelDialogOpen(true);
    };


    const closeCancelDialog = () => {

        if (cancelMutation.isPending) {
            return;
        }

        setCancelDialogOpen(false);

        setSelectedAppointment(null);

        setCancellationReason("");
    };


    const handleCancel = async () => {

        if (!selectedAppointment) {
            return;
        }

        if (!cancellationReason.trim()) {
            return;
        }

        try {

            await cancelMutation.mutateAsync({
                appointmentNumber:
                selectedAppointment.appointmentNumber,

                data: {
                    cancellationReason:
                        cancellationReason.trim(),
                },
            });

            closeCancelDialog();

        } catch (error) {

            console.error(
                "Cancellation failed:",
                error
            );
        }
    };


    /* =====================================================
       LOADING
    ===================================================== */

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


    /* =====================================================
       ERROR
    ===================================================== */

    if (isError) {

        return (
            <Box p={3}>

                <Alert severity="error">

                    {error?.response?.data?.message ||
                        "Unable to load today's appointments."}

                </Alert>

            </Box>
        );
    }


    /* =====================================================
       COUNTS
    ===================================================== */

    const totalAppointments =
        appointments.length;

    const bookedCount =
        appointments.filter(
            (appointment) =>
                appointment.status === "BOOKED"
        ).length;

    const checkedInCount =
        appointments.filter(
            (appointment) =>
                appointment.status === "CHECKED_IN"
        ).length;

    const waitingCount =
        appointments.filter(
            (appointment) =>
                appointment.status === "WAITING"
        ).length;

    const completedCount =
        appointments.filter(
            (appointment) =>
                appointment.status === "COMPLETED"
        ).length;


    /* =====================================================
       UI
    ===================================================== */

    return (
        <Box
            sx={{
                p: {
                    xs: 2,
                    md: 3,
                },
            }}
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <Box mb={3}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Today's Appointments
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{
                        mt: 0.5,
                    }}
                >
                    Manage patient arrival and queue
                    workflow.
                </Typography>

            </Box>


            {/* =================================================
                SUMMARY CARDS
            ================================================= */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        lg: "repeat(4, 1fr)",
                    },
                    gap: 2,
                    mb: 3,
                }}
            >

                {/* Total */}

                <Card
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #e0e0e0",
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
                                    color="text.secondary"
                                    variant="body2"
                                >
                                    Today's Appointments
                                </Typography>

                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {totalAppointments}
                                </Typography>

                            </Box>

                            <EventAvailable
                                sx={{
                                    fontSize: 34,
                                    color: "primary.main",
                                }}
                            />

                        </Stack>

                    </CardContent>
                </Card>


                {/* Booked */}

                <Card
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #e0e0e0",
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
                                    color="text.secondary"
                                    variant="body2"
                                >
                                    Booked
                                </Typography>

                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {bookedCount}
                                </Typography>

                            </Box>

                            <EventAvailable
                                sx={{
                                    fontSize: 34,
                                }}
                            />

                        </Stack>

                    </CardContent>
                </Card>


                {/* Waiting */}

                <Card
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #e0e0e0",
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
                                    color="text.secondary"
                                    variant="body2"
                                >
                                    Waiting
                                </Typography>

                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {waitingCount}
                                </Typography>

                            </Box>

                            <HourglassTop
                                sx={{
                                    fontSize: 34,
                                }}
                            />

                        </Stack>

                    </CardContent>
                </Card>


                {/* Checked In */}

                <Card
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #e0e0e0",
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
                                    color="text.secondary"
                                    variant="body2"
                                >
                                    Checked In
                                </Typography>

                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {checkedInCount}
                                </Typography>

                            </Box>

                            <CheckCircle
                                sx={{
                                    fontSize: 34,
                                }}
                            />

                        </Stack>

                    </CardContent>
                </Card>

            </Box>


            {/* =================================================
                APPOINTMENTS CARD
            ================================================= */}

            <Card
                elevation={0}
                sx={{
                    border:
                        "1px solid #e0e0e0",
                    borderRadius: 3,
                }}
            >

                <CardContent>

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
                        mb={3}
                    >

                        <Box>

                            <Typography
                                variant="h5"
                                fontWeight={600}
                            >
                                Today's Appointments
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {filteredAppointments.length}{" "}
                                appointment
                                {filteredAppointments.length !== 1
                                    ? "s"
                                    : ""}
                            </Typography>

                        </Box>


                        {/* Filter */}

                        <Select
                            size="small"
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(
                                    event.target.value
                                )
                            }
                            sx={{
                                minWidth: 180,
                            }}
                        >

                            <MenuItem value="ALL">
                                All Appointments
                            </MenuItem>

                            <MenuItem value="BOOKED">
                                Booked
                            </MenuItem>

                            <MenuItem value="CHECKED_IN">
                                Checked In
                            </MenuItem>

                            <MenuItem value="WAITING">
                                Waiting
                            </MenuItem>

                            <MenuItem value="IN_CONSULTATION">
                                In Consultation
                            </MenuItem>

                            <MenuItem value="COMPLETED">
                                Completed
                            </MenuItem>

                            <MenuItem value="CANCELLED">
                                Cancelled
                            </MenuItem>

                            <MenuItem value="NO_SHOW">
                                No Show
                            </MenuItem>

                        </Select>

                    </Stack>


                    <Divider sx={{ mb: 2 }} />


                    {/* =================================================
                        EMPTY
                    ================================================= */}

                    {filteredAppointments.length === 0 ? (

                        <Box
                            sx={{
                                py: 8,
                                textAlign: "center",
                            }}
                        >

                            <EventAvailable
                                sx={{
                                    fontSize: 48,
                                    color:
                                        "text.disabled",
                                    mb: 1,
                                }}
                            />

                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                No appointments found
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                There are no appointments
                                matching the selected
                                filter.
                            </Typography>

                        </Box>

                    ) : (

                        <Stack spacing={2}>

                            {filteredAppointments.map(
                                (appointment) => {

                                    /*
                                     * IMPORTANT:
                                     *
                                     * Use the status returned
                                     * by the backend.
                                     *
                                     * Do NOT hardcode BOOKED.
                                     */

                                    const status =
                                        appointment.status;

                                    const actions =
                                        getReceptionActions(
                                            status
                                        );

                                    return (

                                        <Card
                                            key={
                                                appointment.appointmentNumber
                                            }
                                            variant="outlined"
                                            sx={{
                                                borderRadius: 3,
                                                transition:
                                                    "0.2s",
                                                "&:hover": {
                                                    boxShadow:
                                                        "0 4px 14px rgba(0,0,0,0.08)",
                                                },
                                            }}
                                        >

                                            <CardContent>

                                                {/* Appointment Header */}

                                                <Stack
                                                    direction={{
                                                        xs: "column",
                                                        md: "row",
                                                    }}
                                                    justifyContent="space-between"
                                                    alignItems={{
                                                        xs: "flex-start",
                                                        md: "center",
                                                    }}
                                                    spacing={2}
                                                >

                                                    {/* Patient */}

                                                    <Box>

                                                        <Typography
                                                            variant="h6"
                                                            fontWeight={600}
                                                        >
                                                            {
                                                                appointment.patientName
                                                            }
                                                        </Typography>

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Appointment #
                                                            {
                                                                appointment.appointmentNumber
                                                            }
                                                        </Typography>

                                                    </Box>


                                                    {/* Status */}

                                                    <Chip
                                                        label={getStatusLabel(
                                                            status
                                                        )}
                                                        color={getStatusColor(
                                                            status
                                                        )}
                                                        size="small"
                                                    />

                                                </Stack>


                                                <Divider
                                                    sx={{
                                                        my: 2,
                                                    }}
                                                />


                                                {/* Appointment Details */}

                                                <Box
                                                    sx={{
                                                        display:
                                                            "grid",
                                                        gridTemplateColumns:
                                                            {
                                                                xs: "1fr",
                                                                sm: "repeat(3, 1fr)",
                                                            },
                                                        gap: 2,
                                                    }}
                                                >

                                                    <Box>

                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Time
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {formatTime(
                                                                appointment.appointmentTime
                                                            )}
                                                        </Typography>

                                                    </Box>


                                                    <Box>

                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Doctor
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {
                                                                appointment.doctorName
                                                            }
                                                        </Typography>

                                                    </Box>


                                                    <Box>

                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Reason
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {
                                                                appointment.reasonForVisit ||
                                                                "-"
                                                            }
                                                        </Typography>

                                                    </Box>

                                                </Box>


                                                {/* =================================================
                                                    ACTIONS
                                                ================================================= */}

                                                {(actions.checkIn ||
                                                    actions.waiting ||
                                                    actions.noShow ||
                                                    actions.cancel) && (

                                                    <Box
                                                        sx={{
                                                            mt: 3,
                                                            display:
                                                                "flex",
                                                            flexWrap:
                                                                "wrap",
                                                            gap: 1.5,
                                                        }}
                                                    >

                                                        {/* CHECK IN */}

                                                        {actions.checkIn && (

                                                            <Button
                                                                variant="contained"
                                                                startIcon={
                                                                    <CheckCircle />
                                                                }
                                                                onClick={() =>
                                                                    handleCheckIn(
                                                                        appointment.appointmentNumber
                                                                    )
                                                                }
                                                                disabled={
                                                                    checkInMutation.isPending
                                                                }
                                                            >
                                                                {checkInMutation.isPending
                                                                    ? "Checking In..."
                                                                    : "Check In"}
                                                            </Button>

                                                        )}


                                                        {/* MOVE TO WAITING */}

                                                        {actions.waiting && (

                                                            <Button
                                                                variant="contained"
                                                                startIcon={
                                                                    <Queue />
                                                                }
                                                                onClick={() =>
                                                                    handleMoveToWaiting(
                                                                        appointment.appointmentNumber
                                                                    )
                                                                }
                                                                disabled={
                                                                    waitingMutation.isPending
                                                                }
                                                            >
                                                                {waitingMutation.isPending
                                                                    ? "Moving..."
                                                                    : "Move to Waiting"}
                                                            </Button>

                                                        )}


                                                        {/* NO SHOW */}

                                                        {actions.noShow && (

                                                            <Button
                                                                variant="outlined"
                                                                color="warning"
                                                                startIcon={
                                                                    <PersonOff />
                                                                }
                                                                onClick={() =>
                                                                    handleNoShow(
                                                                        appointment.appointmentNumber
                                                                    )
                                                                }
                                                                disabled={
                                                                    noShowMutation.isPending
                                                                }
                                                            >
                                                                No Show
                                                            </Button>

                                                        )}


                                                        {/* CANCEL */}

                                                        {actions.cancel && (

                                                            <Button
                                                                variant="outlined"
                                                                color="error"
                                                                startIcon={
                                                                    <Close />
                                                                }
                                                                onClick={() =>
                                                                    openCancelDialog(
                                                                        appointment
                                                                    )
                                                                }
                                                                disabled={
                                                                    cancelMutation.isPending
                                                                }
                                                            >
                                                                Cancel
                                                            </Button>

                                                        )}

                                                    </Box>

                                                )}


                                                {/* No receptionist actions */}

                                                {!actions.checkIn &&
                                                    !actions.waiting &&
                                                    !actions.noShow &&
                                                    !actions.cancel && (

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{
                                                                mt: 2,
                                                            }}
                                                        >
                                                            No receptionist
                                                            action is
                                                            available for
                                                            this appointment.
                                                        </Typography>

                                                    )}

                                            </CardContent>

                                        </Card>

                                    );
                                }
                            )}

                        </Stack>

                    )}

                </CardContent>

            </Card>


            {/* =================================================
                CANCEL DIALOG
            ================================================= */}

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
                        color="text.secondary"
                        sx={{
                            mb: 2,
                        }}
                    >
                        Cancel appointment for{" "}
                        <strong>
                            {
                                selectedAppointment?.patientName
                            }
                        </strong>
                        ?
                    </Typography>

                    <TextField
                        fullWidth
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
                        placeholder="Enter the reason for cancellation"
                    />

                </DialogContent>


                <DialogActions
                    sx={{
                        px: 3,
                        pb: 2,
                    }}
                >

                    <Button
                        onClick={
                            closeCancelDialog
                        }
                        disabled={
                            cancelMutation.isPending
                        }
                    >
                        Close
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleCancel}
                        disabled={
                            cancelMutation.isPending ||
                            !cancellationReason.trim()
                        }
                    >
                        {cancelMutation.isPending
                            ? "Cancelling..."
                            : "Confirm Cancellation"}
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>
    );
}