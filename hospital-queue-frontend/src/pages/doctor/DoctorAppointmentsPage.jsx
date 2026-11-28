import { useMemo, useState } from "react";

import {
    Alert,
    Avatar,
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
    IconButton,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    CalendarMonth,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    EventAvailable,
    EventNote,
    Person,
    Schedule,
    Today as TodayIcon,
} from "@mui/icons-material";

import {
    useDoctorAppointments,
    useStartConsultation,
    useCompleteAppointment,
} from "@/hooks/doctor/useDoctorAppointments";


// ============================================================
// APPOINTMENT STATUS
// ============================================================

const APPOINTMENT_STATUS = {
    BOOKED: "BOOKED",
    CONFIRMED: "CONFIRMED",
    CHECKED_IN: "CHECKED_IN",
    IN_QUEUE: "IN_QUEUE",
    IN_CONSULTATION: "IN_CONSULTATION",
    COMPLETED: "COMPLETED",
    CANCELLED: "CANCELLED",
    NO_SHOW: "NO_SHOW",
};


// ============================================================
// DATE HELPERS
// ============================================================

const getTodayLocalDate = () => {

    const today = new Date();


    const year =
        today.getFullYear();


    const month =
        String(today.getMonth() + 1)
            .padStart(2, "0");


    const day =
        String(today.getDate())
            .padStart(2, "0");


    return `${year}-${month}-${day}`;

};


const parseLocalDate = (
    dateString
) => {

    if (!dateString) {
        return new Date();
    }


    const [
        year,
        month,
        day,
    ] = dateString
        .split("-")
        .map(Number);


    return new Date(
        year,
        month - 1,
        day
    );

};


const formatDisplayDate = (
    dateString
) => {

    const date =
        parseLocalDate(dateString);


    return date.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );

};


const formatShortDate = (
    dateString
) => {

    const date =
        parseLocalDate(dateString);


    return date.toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }
    );

};


const changeDateValue = (
    dateString,
    amount
) => {

    const date =
        parseLocalDate(dateString);


    date.setDate(
        date.getDate() + amount
    );


    const year =
        date.getFullYear();


    const month =
        String(date.getMonth() + 1)
            .padStart(2, "0");


    const day =
        String(date.getDate())
            .padStart(2, "0");


    return `${year}-${month}-${day}`;

};


// ============================================================
// STATUS HELPERS
// ============================================================

const getStatusColor = (
    status
) => {

    switch (status) {

        case APPOINTMENT_STATUS.BOOKED:
            return "default";

        case APPOINTMENT_STATUS.CONFIRMED:
            return "info";

        case APPOINTMENT_STATUS.CHECKED_IN:
            return "warning";

        case APPOINTMENT_STATUS.IN_QUEUE:
            return "warning";

        case APPOINTMENT_STATUS.IN_CONSULTATION:
            return "primary";

        case APPOINTMENT_STATUS.COMPLETED:
            return "success";

        case APPOINTMENT_STATUS.CANCELLED:
            return "error";

        case APPOINTMENT_STATUS.NO_SHOW:
            return "error";

        default:
            return "default";

    }

};


const formatStatus = (
    status
) => {

    if (!status) {
        return "Unknown";
    }


    return status
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(
            /\b\w/g,
            (character) =>
                character.toUpperCase()
        );

};


// ============================================================
// APPOINTMENT HELPERS
// ============================================================

const getAppointmentDate = (
    appointment
) => {

    return (
        appointment?.appointmentDate ||
        appointment?.date ||
        appointment?.scheduledDate ||
        null
    );

};


const getAppointmentTime = (
    appointment
) => {

    return (
        appointment?.appointmentTime ||
        appointment?.time ||
        appointment?.scheduledTime ||
        "--:--"
    );

};


const getPatientName = (
    appointment
) => {

    if (
        appointment?.patientName
    ) {

        return appointment.patientName;

    }


    if (
        appointment?.patient?.name
    ) {

        return appointment.patient.name;

    }


    if (
        appointment?.patient?.user?.name
    ) {

        return appointment.patient.user.name;

    }


    if (
        appointment?.patient?.user?.firstName
    ) {

        return [
            appointment.patient.user.firstName,
            appointment.patient.user.lastName,
        ]
            .filter(Boolean)
            .join(" ");

    }


    return "Patient";

};


const getPatientInitial = (
    appointment
) => {

    const name =
        getPatientName(appointment);


    return name
        ? name
            .charAt(0)
            .toUpperCase()
        : "P";

};


// ============================================================
// COMPONENT
// ============================================================

function DoctorAppointmentsPage() {

    // ========================================================
    // DATE
    // ========================================================

    const [
        selectedDate,
        setSelectedDate,
    ] = useState(
        getTodayLocalDate
    );


    // ========================================================
    // COMPLETE DIALOG
    // ========================================================

    const [
        completeDialogOpen,
        setCompleteDialogOpen,
    ] = useState(false);


    const [
        selectedAppointment,
        setSelectedAppointment,
    ] = useState(null);


    const [
        doctorNotes,
        setDoctorNotes,
    ] = useState("");


    // ========================================================
    // HOOKS
    // ========================================================

    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
    } = useDoctorAppointments(
        selectedDate
    );


    const startConsultationMutation =
        useStartConsultation();


    const completeAppointmentMutation =
        useCompleteAppointment();


    // ========================================================
    // DATE STATE
    // ========================================================

    const today =
        getTodayLocalDate();


    const isToday =
        selectedDate === today;


    const isPast =
        selectedDate < today;


    const isFuture =
        selectedDate > today;


    const relativeLabel =
        isToday
            ? "Today"
            : isPast
                ? "Previous"
                : "Upcoming";


    // ========================================================
    // APPOINTMENTS
    // ========================================================

    const appointments = useMemo(() => {

        if (!data) {
            return [];
        }


        if (Array.isArray(data)) {
            return data;
        }


        if (
            Array.isArray(
                data.content
            )
        ) {

            return data.content;

        }


        if (
            Array.isArray(
                data.appointments
            )
        ) {

            return data.appointments;

        }


        if (
            Array.isArray(
                data.data
            )
        ) {

            return data.data;

        }


        return [];

    }, [data]);


    // ========================================================
    // SORT BY TIME
    // ========================================================

    const sortedAppointments =
        useMemo(() => {

            return [
                ...appointments,
            ].sort(
                (a, b) => {

                    const timeA =
                        getAppointmentTime(a);


                    const timeB =
                        getAppointmentTime(b);


                    return timeA.localeCompare(
                        timeB
                    );

                }
            );

        }, [appointments]);


    // ========================================================
    // STATISTICS
    // ========================================================

    const totalAppointments =
        sortedAppointments.length;


    const completedAppointments =
        sortedAppointments.filter(
            (appointment) =>
                appointment.status ===
                APPOINTMENT_STATUS.COMPLETED
        ).length;


    const cancelledAppointments =
        sortedAppointments.filter(
            (appointment) =>
                appointment.status ===
                APPOINTMENT_STATUS.CANCELLED
        ).length;


    const pendingAppointments =
        sortedAppointments.filter(
            (appointment) =>
                ![
                    APPOINTMENT_STATUS.COMPLETED,
                    APPOINTMENT_STATUS.CANCELLED,
                    APPOINTMENT_STATUS.NO_SHOW,
                ].includes(
                    appointment.status
                )
        ).length;


    // ========================================================
    // DATE NAVIGATION
    // ========================================================

    const goToPreviousDate = () => {

        setSelectedDate(
            changeDateValue(
                selectedDate,
                -1
            )
        );

    };


    const goToNextDate = () => {

        setSelectedDate(
            changeDateValue(
                selectedDate,
                1
            )
        );

    };


    const goToToday = () => {

        setSelectedDate(today);

    };


    // ========================================================
    // START CONSULTATION
    // ========================================================

    const handleStartConsultation = (
        appointment
    ) => {

        if (!isToday) {
            return;
        }


        if (
            !appointment?.appointmentNumber
        ) {
            return;
        }


        /*
         * Backend state machine:
         *
         * IN_QUEUE
         *     ↓
         * IN_CONSULTATION
         */

        if (
            appointment.status !==
            APPOINTMENT_STATUS.IN_QUEUE
        ) {

            return;

        }


        startConsultationMutation.mutate(
            appointment.appointmentNumber,
            {
                onSuccess: () => {
                    refetch();
                },
            }
        );

    };


    // ========================================================
    // OPEN COMPLETE DIALOG
    // ========================================================

    const handleOpenCompleteDialog = (
        appointment
    ) => {

        if (!isToday) {
            return;
        }


        if (
            appointment?.status !==
            APPOINTMENT_STATUS.IN_CONSULTATION
        ) {

            return;

        }


        setSelectedAppointment(
            appointment
        );


        setDoctorNotes(
            appointment?.doctorNotes || ""
        );


        setCompleteDialogOpen(true);

    };


    // ========================================================
    // CLOSE COMPLETE DIALOG
    // ========================================================

    const handleCloseCompleteDialog = () => {

        if (
            completeAppointmentMutation.isPending
        ) {

            return;

        }


        setCompleteDialogOpen(false);


        setSelectedAppointment(null);


        setDoctorNotes("");

    };


    // ========================================================
    // COMPLETE APPOINTMENT
    // ========================================================

    const handleCompleteAppointment = () => {

        if (!isToday) {
            return;
        }


        if (
            !selectedAppointment
                ?.appointmentNumber
        ) {

            return;

        }


        if (
            selectedAppointment.status !==
            APPOINTMENT_STATUS.IN_CONSULTATION
        ) {

            return;

        }


        completeAppointmentMutation.mutate(
            {
                appointmentNumber:
                selectedAppointment
                    .appointmentNumber,

                data: {
                    doctorNotes:
                        doctorNotes.trim(),
                },
            },
            {
                onSuccess: () => {

                    handleCloseCompleteDialog();

                    refetch();

                },
            }
        );

    };


    // ========================================================
    // LOADING
    // ========================================================

    if (isLoading) {

        return (

            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >

                <Stack
                    alignItems="center"
                    spacing={2}
                >

                    <CircularProgress />

                    <Typography
                        color="text.secondary"
                    >
                        Loading appointments...
                    </Typography>

                </Stack>

            </Box>

        );

    }


    // ========================================================
    // ERROR
    // ========================================================

    if (isError) {

        return (

            <Box>

                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 700,
                        mb: 1,
                    }}
                >
                    Appointments
                </Typography>


                <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                >

                    {error?.response?.data?.message ||
                        error?.message ||
                        "Unable to load appointments."}

                </Alert>


                <Button
                    variant="contained"
                    onClick={refetch}
                >
                    Retry
                </Button>

            </Box>

        );

    }


    // ========================================================
    // RENDER
    // ========================================================

    return (

        <Box
            sx={{
                width: "100%",
                maxWidth: 1500,
                mx: "auto",
            }}
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <Box sx={{ mb: 2 }}>

                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 700,
                    }}
                >
                    Appointments
                </Typography>


                <Typography
                    variant="body1"
                    color="text.secondary"
                >
                    View and manage your patient appointments.
                </Typography>

            </Box>


            {/* =================================================
                DATE NAVIGATION
            ================================================= */}

            <Card
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                    mb: 2,
                }}
            >

                <CardContent
                    sx={{
                        p: {
                            xs: 2,
                            md: 2.5,
                        },

                        "&:last-child": {
                            pb: {
                                xs: 2,
                                md: 2.5,
                            },
                        },
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            flexWrap: "wrap",
                        }}
                    >

                        {/* PREVIOUS */}

                        <IconButton
                            onClick={
                                goToPreviousDate
                            }
                            sx={{
                                width: 44,
                                height: 44,
                                border: "1px solid",
                                borderColor: "divider",
                            }}
                        >
                            <ChevronLeft />
                        </IconButton>


                        {/* SELECTED DATE */}

                        <Box
                            sx={{
                                flex: 1,
                                minWidth: {
                                    xs: "100%",
                                    sm: 260,
                                },
                                textAlign: "center",
                            }}
                        >

                            <Stack
                                direction="row"
                                justifyContent="center"
                                alignItems="center"
                                spacing={1}
                            >

                                <CalendarMonth
                                    color="primary"
                                />


                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                    }}
                                >
                                    {
                                        formatDisplayDate(
                                            selectedDate
                                        )
                                    }
                                </Typography>

                            </Stack>


                            <Stack
                                direction="row"
                                justifyContent="center"
                                alignItems="center"
                                spacing={1}
                                sx={{ mt: 0.5 }}
                            >

                                <Chip
                                    label={
                                        relativeLabel
                                    }
                                    size="small"
                                    color={
                                        isToday
                                            ? "success"
                                            : isFuture
                                                ? "primary"
                                                : "default"
                                    }
                                />


                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {
                                        formatShortDate(
                                            selectedDate
                                        )
                                    }
                                </Typography>

                            </Stack>

                        </Box>


                        {/* NEXT */}

                        <IconButton
                            onClick={
                                goToNextDate
                            }
                            sx={{
                                width: 44,
                                height: 44,
                                border: "1px solid",
                                borderColor: "divider",
                            }}
                        >
                            <ChevronRight />
                        </IconButton>


                        {/* DATE PICKER */}

                        <TextField
                            type="date"
                            value={selectedDate}
                            onChange={(event) =>
                                setSelectedDate(
                                    event.target.value
                                )
                            }
                            size="small"
                            sx={{
                                width: {
                                    xs: "100%",
                                    sm: 175,
                                },

                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                },
                            }}
                        />


                        {/* TODAY */}

                        <Button
                            variant={
                                isToday
                                    ? "contained"
                                    : "outlined"
                            }
                            startIcon={
                                <TodayIcon />
                            }
                            onClick={
                                goToToday
                            }
                            disabled={isToday}
                            sx={{
                                height: 40,
                                minWidth: 105,
                                borderRadius: 2,
                                fontWeight: 600,
                            }}
                        >
                            Today
                        </Button>

                    </Box>

                </CardContent>

            </Card>


            {/* =================================================
                READ ONLY MESSAGE
            ================================================= */}

            {!isToday && (

                <Alert
                    severity={
                        isFuture
                            ? "warning"
                            : "info"
                    }
                    icon={
                        isFuture
                            ? undefined
                            : <EventNote />
                    }
                    sx={{
                        mb: 2,
                        borderRadius: 2,
                    }}
                >

                    {isFuture
                        ? "Future appointments are read-only. Appointment statuses cannot be changed."
                        : "Previous appointments are read-only. Appointment statuses cannot be changed."
                    }

                </Alert>

            )}


            {/* =================================================
                STATISTICS
            ================================================= */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(4, 1fr)",
                    },
                    gap: 2,
                    mb: 2,
                }}
            >

                {/* TOTAL */}

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >

                            <Avatar
                                sx={{
                                    bgcolor: "primary.50",
                                    color: "primary.main",
                                }}
                            >
                                <EventAvailable />
                            </Avatar>


                            <Box>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Total Appointments
                                </Typography>


                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {
                                        totalAppointments
                                    }
                                </Typography>

                            </Box>

                        </Stack>

                    </CardContent>

                </Card>


                {/* PENDING */}

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >

                            <Avatar
                                sx={{
                                    bgcolor: "warning.50",
                                    color: "warning.main",
                                }}
                            >
                                <Schedule />
                            </Avatar>


                            <Box>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Pending
                                </Typography>


                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {
                                        pendingAppointments
                                    }
                                </Typography>

                            </Box>

                        </Stack>

                    </CardContent>

                </Card>


                {/* COMPLETED */}

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >

                            <Avatar
                                sx={{
                                    bgcolor: "success.50",
                                    color: "success.main",
                                }}
                            >
                                <CheckCircle />
                            </Avatar>


                            <Box>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Completed
                                </Typography>


                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {
                                        completedAppointments
                                    }
                                </Typography>

                            </Box>

                        </Stack>

                    </CardContent>

                </Card>


                {/* CANCELLED */}

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                        >

                            <Avatar
                                sx={{
                                    bgcolor: "error.50",
                                    color: "error.main",
                                }}
                            >
                                <EventNote />
                            </Avatar>


                            <Box>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Cancelled
                                </Typography>


                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                >
                                    {
                                        cancelledAppointments
                                    }
                                </Typography>

                            </Box>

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
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                    overflow: "hidden",
                }}
            >

                {/* HEADER */}

                <Box
                    sx={{
                        px: {
                            xs: 2,
                            md: 2.5,
                        },
                        py: 2,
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
                        spacing={1}
                    >

                        <Box>

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Appointments for{" "}
                                {
                                    formatDisplayDate(
                                        selectedDate
                                    )
                                }
                            </Typography>


                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {totalAppointments}{" "}
                                appointment
                                {
                                    totalAppointments !== 1
                                        ? "s"
                                        : ""
                                }
                            </Typography>

                        </Box>


                        <Chip
                            icon={
                                <CalendarMonth />
                            }
                            label={
                                isToday
                                    ? "Today's schedule"
                                    : isPast
                                        ? "Previous schedule"
                                        : "Upcoming schedule"
                            }
                            color={
                                isToday
                                    ? "success"
                                    : "default"
                            }
                        />

                    </Stack>

                </Box>


                <Divider />


                {/* =================================================
                    EMPTY
                ================================================= */}

                {sortedAppointments.length === 0 ? (

                    <Box
                        sx={{
                            py: 7,
                            px: 2,
                            textAlign: "center",
                        }}
                    >

                        <Avatar
                            sx={{
                                width: 64,
                                height: 64,
                                mx: "auto",
                                mb: 2,
                                bgcolor: "action.hover",
                                color: "text.secondary",
                            }}
                        >
                            <EventNote
                                fontSize="large"
                            />
                        </Avatar>


                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            No appointments
                        </Typography>


                        <Typography
                            color="text.secondary"
                        >
                            There are no appointments
                            scheduled for this date.
                        </Typography>

                    </Box>

                ) : (

                    <Box>

                        {sortedAppointments.map(
                            (
                                appointment,
                                index
                            ) => {

                                const status =
                                    appointment.status;


                                const canModify =
                                    isToday;


                                // ------------------------------------------------
                                // IN_QUEUE → IN_CONSULTATION
                                // ------------------------------------------------

                                const canStart =
                                    canModify &&
                                    status ===
                                    APPOINTMENT_STATUS.IN_QUEUE;


                                // ------------------------------------------------
                                // IN_CONSULTATION → COMPLETED
                                // ------------------------------------------------

                                const canComplete =
                                    canModify &&
                                    status ===
                                    APPOINTMENT_STATUS.IN_CONSULTATION;


                                return (

                                    <Box
                                        key={
                                            appointment.id ||
                                            appointment.appointmentNumber ||
                                            index
                                        }
                                        sx={{
                                            px: {
                                                xs: 2,
                                                md: 2.5,
                                            },
                                            py: 2,
                                        }}
                                    >

                                        <Stack
                                            direction={{
                                                xs: "column",
                                                md: "row",
                                            }}
                                            spacing={2}
                                            alignItems={{
                                                xs: "flex-start",
                                                md: "center",
                                            }}
                                        >

                                            {/* PATIENT */}

                                            <Stack
                                                direction="row"
                                                spacing={1.5}
                                                alignItems="center"
                                                sx={{
                                                    flex: 1,
                                                    minWidth: 240,
                                                }}
                                            >

                                                <Avatar>
                                                    {
                                                        getPatientInitial(
                                                            appointment
                                                        )
                                                    }
                                                </Avatar>


                                                <Box>

                                                    <Typography
                                                        fontWeight={600}
                                                    >
                                                        {
                                                            getPatientName(
                                                                appointment
                                                            )
                                                        }
                                                    </Typography>


                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        Appointment #
                                                        {
                                                            appointment.appointmentNumber ||
                                                            "N/A"
                                                        }
                                                    </Typography>

                                                </Box>

                                            </Stack>


                                            {/* TIME */}

                                            <Box
                                                sx={{
                                                    minWidth: 110,
                                                }}
                                            >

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
                                                        getAppointmentTime(
                                                            appointment
                                                        )
                                                    }
                                                </Typography>

                                            </Box>


                                            {/* REASON */}

                                            <Box
                                                sx={{
                                                    minWidth: 180,
                                                    flex: 1,
                                                }}
                                            >

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Reason
                                                </Typography>


                                                <Typography
                                                    fontWeight={500}
                                                    sx={{
                                                        wordBreak:
                                                            "break-word",
                                                    }}
                                                >
                                                    {
                                                        appointment.reasonForVisit ||
                                                        appointment.reason ||
                                                        "Not specified"
                                                    }
                                                </Typography>

                                            </Box>


                                            {/* STATUS */}

                                            <Box
                                                sx={{
                                                    minWidth: 140,
                                                }}
                                            >

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                    display="block"
                                                    sx={{
                                                        mb: 0.5,
                                                    }}
                                                >
                                                    Status
                                                </Typography>


                                                <Chip
                                                    label={
                                                        formatStatus(
                                                            status
                                                        )
                                                    }
                                                    color={
                                                        getStatusColor(
                                                            status
                                                        )
                                                    }
                                                    size="small"
                                                />

                                            </Box>


                                            {/* ACTIONS */}

                                            <Box
                                                sx={{
                                                    minWidth: 190,
                                                }}
                                            >

                                                {!canModify ? (

                                                    <Chip
                                                        label="Read only"
                                                        size="small"
                                                        variant="outlined"
                                                    />

                                                ) : (

                                                    <Stack
                                                        direction="row"
                                                        spacing={1}
                                                        flexWrap="wrap"
                                                    >

                                                        {/* START */}

                                                        {canStart && (

                                                            <Button
                                                                size="small"
                                                                variant="contained"
                                                                onClick={() =>
                                                                    handleStartConsultation(
                                                                        appointment
                                                                    )
                                                                }
                                                                disabled={
                                                                    startConsultationMutation.isPending
                                                                }
                                                                startIcon={
                                                                    startConsultationMutation.isPending
                                                                        ? (
                                                                            <CircularProgress
                                                                                size={16}
                                                                                color="inherit"
                                                                            />
                                                                        )
                                                                        : (
                                                                            <Person />
                                                                        )
                                                                }
                                                                sx={{
                                                                    borderRadius: 2,
                                                                    textTransform:
                                                                        "none",
                                                                    fontWeight: 600,
                                                                }}
                                                            >
                                                                {
                                                                    startConsultationMutation.isPending
                                                                        ? "Starting..."
                                                                        : "Start Consultation"
                                                                }
                                                            </Button>

                                                        )}


                                                        {/* COMPLETE */}

                                                        {canComplete && (

                                                            <Button
                                                                size="small"
                                                                variant="contained"
                                                                color="success"
                                                                onClick={() =>
                                                                    handleOpenCompleteDialog(
                                                                        appointment
                                                                    )
                                                                }
                                                                startIcon={
                                                                    <CheckCircle />
                                                                }
                                                                sx={{
                                                                    borderRadius: 2,
                                                                    textTransform:
                                                                        "none",
                                                                    fontWeight: 600,
                                                                }}
                                                            >
                                                                Complete
                                                            </Button>

                                                        )}


                                                        {/* NO ACTION */}

                                                        {!canStart &&
                                                            !canComplete && (

                                                                <Chip
                                                                    label="No action"
                                                                    size="small"
                                                                    variant="outlined"
                                                                />

                                                            )}

                                                    </Stack>

                                                )}

                                            </Box>

                                        </Stack>

                                    </Box>

                                );

                            }
                        )}

                    </Box>

                )}

            </Card>


            {/* =================================================
                COMPLETE APPOINTMENT DIALOG
            ================================================= */}

            <Dialog
                open={
                    completeDialogOpen
                }
                onClose={
                    handleCloseCompleteDialog
                }
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle
                    sx={{
                        fontWeight: 700,
                    }}
                >
                    Complete Appointment
                </DialogTitle>


                <DialogContent>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mb: 2,
                        }}
                    >
                        Add any relevant consultation notes
                        before completing the appointment.
                    </Typography>


                    {selectedAppointment && (

                        <Card
                            elevation={0}
                            sx={{
                                mb: 2,
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                            }}
                        >

                            <CardContent>

                                <Stack
                                    direction="row"
                                    spacing={1.5}
                                    alignItems="center"
                                >

                                    <Avatar>
                                        {
                                            getPatientInitial(
                                                selectedAppointment
                                            )
                                        }
                                    </Avatar>


                                    <Box>

                                        <Typography
                                            fontWeight={600}
                                        >
                                            {
                                                getPatientName(
                                                    selectedAppointment
                                                )
                                            }
                                        </Typography>


                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {
                                                selectedAppointment
                                                    .appointmentNumber
                                            }
                                        </Typography>

                                    </Box>

                                </Stack>

                            </CardContent>

                        </Card>

                    )}


                    <TextField
                        fullWidth
                        multiline
                        minRows={5}
                        label="Doctor Notes"
                        placeholder="Enter consultation notes..."
                        value={doctorNotes}
                        onChange={(event) =>
                            setDoctorNotes(
                                event.target.value
                            )
                        }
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
                            handleCloseCompleteDialog
                        }
                        disabled={
                            completeAppointmentMutation.isPending
                        }
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="contained"
                        color="success"
                        onClick={
                            handleCompleteAppointment
                        }
                        disabled={
                            completeAppointmentMutation.isPending
                        }
                        startIcon={
                            completeAppointmentMutation.isPending
                                ? (
                                    <CircularProgress
                                        size={18}
                                        color="inherit"
                                    />
                                )
                                : (
                                    <CheckCircle />
                                )
                        }
                    >

                        {completeAppointmentMutation.isPending
                            ? "Completing..."
                            : "Complete Appointment"}

                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}


export default DoctorAppointmentsPage;