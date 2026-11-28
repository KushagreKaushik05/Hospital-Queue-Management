import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    Grid,
    MenuItem,
    Pagination,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { useDoctors } from "@/hooks/doctor/useDoctors";
import { useAvailableSlots } from "@/hooks/patient/useAvailableSlots";
import { useBookAppointment } from "@/hooks/patient/useBookAppointment";


function BookAppointmentPage() {

    // ============================================================
    // FORM STATE
    // ============================================================

    const [form, setForm] = useState({
        doctorId: "",
        appointmentDate: "",
        appointmentTime: "",
        reasonForVisit: "",
    });


    // ============================================================
    // CURRENT TIME
    // ============================================================

    const [currentTime, setCurrentTime] = useState(
        new Date()
    );


    // ============================================================
    // DOCTOR PAGINATION
    // ============================================================

    const [
        doctorPage,
        setDoctorPage,
    ] = useState(0);


    // ============================================================
    // DOCTORS
    // ============================================================

    const {
        data: doctorsResponse,
        isLoading: doctorsLoading,
        isError: doctorsError,
    } = useDoctors({
        page: doctorPage,
        size: 10,
    });


    const doctors =
        doctorsResponse?.content ?? [];


    const doctorTotalPages =
        doctorsResponse?.totalPages ?? 0;


    // ============================================================
    // AVAILABLE SLOTS
    // ============================================================

    const {
        data: slots = [],
        isLoading: slotsLoading,
        error: slotsError,
    } = useAvailableSlots(
        form.doctorId,
        form.appointmentDate
    );


    // ============================================================
    // BOOK APPOINTMENT MUTATION
    // ============================================================

    const {
        mutate: bookAppointment,
        isPending,
    } = useBookAppointment();


    // ============================================================
    // UPDATE CURRENT TIME
    // ============================================================

    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentTime(new Date());

        }, 30_000);


        return () => {

            clearInterval(interval);

        };

    }, []);


    // ============================================================
    // TODAY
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


    // ============================================================
    // CURRENT TIME STRING
    // ============================================================

    const getCurrentTimeString = () => {

        const hours =
            String(currentTime.getHours())
                .padStart(2, "0");


        const minutes =
            String(currentTime.getMinutes())
                .padStart(2, "0");


        const seconds =
            String(currentTime.getSeconds())
                .padStart(2, "0");


        return `${hours}:${minutes}:${seconds}`;

    };


    // ============================================================
    // SELECTED DOCTOR + DATE
    // ============================================================

    const hasSelectedDate =
        Boolean(
            form.doctorId &&
            form.appointmentDate
        );


    // ============================================================
    // AVAILABLE SLOTS
    // ============================================================

    const availableSlots = useMemo(() => {

        // --------------------------------------------------------
        // Doctor/date not selected
        // --------------------------------------------------------

        if (
            !form.doctorId ||
            !form.appointmentDate
        ) {
            return [];
        }


        const today =
            getTodayLocalDate();


        // --------------------------------------------------------
        // Past date
        // --------------------------------------------------------

        if (
            form.appointmentDate < today
        ) {
            return [];
        }


        // --------------------------------------------------------
        // Future date
        // --------------------------------------------------------

        if (
            form.appointmentDate > today
        ) {

            return Array.isArray(slots)
                ? slots
                : [];

        }


        // --------------------------------------------------------
        // TODAY
        // --------------------------------------------------------

        return (
            Array.isArray(slots)
                ? slots
                : []
        ).filter((slot) => {

            if (!slot?.startTime) {
                return false;
            }


            const [
                hours,
                minutes,
                seconds = 0,
            ] = slot.startTime
                .split(":")
                .map(Number);


            const slotDateTime =
                new Date();


            slotDateTime.setHours(
                hours,
                minutes,
                seconds,
                0
            );


            return slotDateTime > currentTime;

        });

    }, [
        slots,
        form.doctorId,
        form.appointmentDate,
        currentTime,
    ]);


    // ============================================================
    // CLEAR EXPIRED SELECTED SLOT
    // ============================================================

    useEffect(() => {

        if (!form.appointmentTime) {
            return;
        }


        const stillAvailable =
            availableSlots.some(
                (slot) =>
                    slot?.startTime ===
                    form.appointmentTime
            );


        if (!stillAvailable) {

            setForm((previous) => ({
                ...previous,
                appointmentTime: "",
            }));

        }

    }, [
        availableSlots,
        form.appointmentTime,
    ]);


    // ============================================================
    // FORM CHANGE
    // ============================================================

    const handleChange = (event) => {

        const {
            name,
            value,
        } = event.target;


        setForm((previous) => ({

            ...previous,

            [name]: value,

            /*
             * Changing doctor/date invalidates
             * the previously selected time.
             */

            appointmentTime:
                name === "doctorId" ||
                name === "appointmentDate"
                    ? ""
                    : previous.appointmentTime,

        }));

    };


    // ============================================================
    // DOCTOR PAGE CHANGE
    // ============================================================

    const handleDoctorPageChange = (
        _event,
        value
    ) => {

        setDoctorPage(value - 1);


        setForm((previous) => ({

            ...previous,

            doctorId: "",
            appointmentTime: "",

        }));

    };


    // ============================================================
    // SELECT SLOT
    // ============================================================

    const handleSelectSlot = (
        startTime
    ) => {

        setForm((previous) => ({

            ...previous,

            appointmentTime: startTime,

        }));

    };


    // ============================================================
    // BOOK APPOINTMENT
    // ============================================================

    const handleBooking = () => {

        // --------------------------------------------------------
        // Validation
        // --------------------------------------------------------

        if (
            !form.doctorId ||
            !form.appointmentDate ||
            !form.appointmentTime ||
            !form.reasonForVisit.trim()
        ) {

            toast.error(
                "Please complete all appointment details."
            );

            return;

        }


        // --------------------------------------------------------
        // Prevent booking a past date
        // --------------------------------------------------------

        const today =
            getTodayLocalDate();


        if (
            form.appointmentDate < today
        ) {

            toast.error(
                "You cannot book an appointment for a past date."
            );

            return;

        }


        // --------------------------------------------------------
        // Verify slot still exists
        // --------------------------------------------------------

        const selectedSlotStillAvailable =
            availableSlots.some(
                (slot) =>
                    slot?.startTime ===
                    form.appointmentTime
            );


        if (!selectedSlotStillAvailable) {

            toast.error(
                "This appointment time is no longer available."
            );


            setForm((previous) => ({

                ...previous,

                appointmentTime: "",

            }));


            return;

        }


        // --------------------------------------------------------
        // Payload
        // --------------------------------------------------------

        const payload = {

            doctorId:
                Number(form.doctorId),

            appointmentDate:
            form.appointmentDate,

            appointmentTime:
            form.appointmentTime,

            reasonForVisit:
                form.reasonForVisit.trim(),

        };


        // --------------------------------------------------------
        // API call
        // --------------------------------------------------------

        bookAppointment(
            payload,
            {

                onSuccess: () => {

                    toast.success(
                        "Appointment booked successfully."
                    );


                    setForm({

                        doctorId: "",
                        appointmentDate: "",
                        appointmentTime: "",
                        reasonForVisit: "",

                    });

                },


                onError: (error) => {

                    const message =
                        error?.response?.data?.message ||
                        error?.message ||
                        "Unable to book appointment.";


                    toast.error(message);

                },

            }
        );

    };


    // ============================================================
    // RENDER
    // ============================================================

    return (

        <Box
            sx={{
                width: "100%",
                maxWidth: 1100,
                mx: "auto",
            }}
        >

            {/* ====================================================
                HEADER
            ==================================================== */}

            <Box sx={{ mb: 3 }}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Book Appointment
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Select a doctor, appointment date,
                    available time and reason for your visit.
                </Typography>

            </Box>


            {/* ====================================================
                CARD
            ==================================================== */}

            <Card
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                }}
            >

                <CardContent
                    sx={{
                        p: {
                            xs: 2,
                            sm: 3,
                            md: 4,
                        },

                        "&:last-child": {
                            pb: {
                                xs: 2,
                                sm: 3,
                                md: 4,
                            },
                        },
                    }}
                >

                    {/* =================================================
                        DOCTOR
                    ================================================= */}

                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        sx={{ mb: 1 }}
                    >
                        Doctor
                    </Typography>


                    <TextField
                        select
                        fullWidth
                        label="Select Doctor"
                        name="doctorId"
                        value={form.doctorId}
                        onChange={handleChange}
                        disabled={doctorsLoading}
                        error={doctorsError}
                        helperText={
                            doctorsError
                                ? "Unable to load doctors."
                                : ""
                        }
                        sx={{ mb: 2 }}
                    >

                        {doctors.length === 0 &&
                            !doctorsLoading && (

                                <MenuItem disabled>
                                    No doctors available
                                </MenuItem>

                            )}


                        {doctors.map((doctor) => (

                            <MenuItem
                                key={
                                    doctor.doctorId
                                }
                                value={
                                    doctor.doctorId
                                }
                            >

                                Dr.{" "}

                                {doctor.fullName ||
                                    doctor.name ||
                                    doctor.email ||
                                    `Doctor ${doctor.doctorId}`}

                            </MenuItem>

                        ))}

                    </TextField>


                    {/* =================================================
                        DOCTOR PAGINATION
                    ================================================= */}

                    {doctorTotalPages > 1 && (

                        <Stack
                            direction="row"
                            justifyContent="center"
                            sx={{ mb: 3 }}
                        >

                            <Pagination
                                count={
                                    doctorTotalPages
                                }
                                page={
                                    doctorPage + 1
                                }
                                onChange={
                                    handleDoctorPageChange
                                }
                                color="primary"
                                showFirstButton
                                showLastButton
                            />

                        </Stack>

                    )}


                    {/* =================================================
                        DATE
                    ================================================= */}

                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        sx={{ mb: 1 }}
                    >
                        Appointment Date
                    </Typography>


                    <TextField
                        fullWidth
                        type="date"
                        name="appointmentDate"
                        label="Appointment Date"
                        value={
                            form.appointmentDate
                        }
                        onChange={handleChange}
                        slotProps={{

                            inputLabel: {
                                shrink: true,
                            },

                            htmlInput: {
                                min:
                                    getTodayLocalDate(),
                            },

                        }}
                        sx={{ mb: 3 }}
                    />


                    {/* =================================================
                        REASON
                    ================================================= */}

                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        sx={{ mb: 1 }}
                    >
                        Reason For Visit
                    </Typography>


                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Reason For Visit"
                        name="reasonForVisit"
                        value={
                            form.reasonForVisit
                        }
                        onChange={handleChange}
                        placeholder="Describe the reason for your appointment..."
                        sx={{ mb: 3 }}
                    />


                    <Divider sx={{ mb: 3 }} />


                    {/* =================================================
                        SLOT HEADER
                    ================================================= */}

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
                        sx={{ mb: 2 }}
                    >

                        <Box>

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Available Slots
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Select an available appointment time.
                            </Typography>

                        </Box>


                        {hasSelectedDate && (

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Current time:{" "}

                                {currentTime.toLocaleTimeString(
                                    [],
                                    {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        second: "2-digit",
                                    }
                                )}

                            </Typography>

                        )}

                    </Stack>


                    {/* =================================================
                        NO DOCTOR / DATE
                    ================================================= */}

                    {!hasSelectedDate && (

                        <Alert
                            severity="info"
                            sx={{ mb: 2 }}
                        >
                            Select a doctor and date to
                            view available appointment slots.
                        </Alert>

                    )}


                    {/* =================================================
                        LOADING
                    ================================================= */}

                    {hasSelectedDate &&
                        slotsLoading && (

                            <Alert
                                severity="info"
                                sx={{ mb: 2 }}
                            >
                                Loading available slots...
                            </Alert>

                        )}


                    {/* =================================================
                        ERROR
                    ================================================= */}

                    {hasSelectedDate &&
                        !slotsLoading &&
                        slotsError && (

                            <Alert
                                severity="error"
                                sx={{ mb: 2 }}
                            >
                                {slotsError?.response?.data?.message ||
                                    "Unable to load available appointment slots."}
                            </Alert>

                        )}


                    {/* =================================================
                        NO SLOTS
                    ================================================= */}

                    {hasSelectedDate &&
                        !slotsLoading &&
                        !slotsError &&
                        availableSlots.length === 0 && (

                            <Alert
                                severity="warning"
                                sx={{ mb: 2 }}
                            >
                                No appointment slots are currently
                                available for the selected date.
                            </Alert>

                        )}


                    {/* =================================================
                        AVAILABLE SLOT COUNT
                    ================================================= */}

                    {availableSlots.length > 0 && (

                        <Alert
                            severity="success"
                            sx={{ mb: 2 }}
                        >

                            {availableSlots.length}{" "}

                            {availableSlots.length === 1
                                ? "slot"
                                : "slots"}{" "}

                            available.

                        </Alert>

                    )}


                    {/* =================================================
                        SLOT BUTTONS
                    ================================================= */}

                    {availableSlots.length > 0 && (

                        <Grid
                            container
                            spacing={1.5}
                        >

                            {availableSlots.map(
                                (slot) => {

                                    const isSelected =
                                        form.appointmentTime ===
                                        slot.startTime;


                                    return (

                                        <Grid
                                            key={
                                                slot.startTime
                                            }
                                            size={{
                                                xs: 6,
                                                sm: 4,
                                                md: 3,
                                            }}
                                        >

                                            <Button
                                                fullWidth
                                                variant={
                                                    isSelected
                                                        ? "contained"
                                                        : "outlined"
                                                }
                                                onClick={() =>
                                                    handleSelectSlot(
                                                        slot.startTime
                                                    )
                                                }
                                                sx={{
                                                    minHeight: 48,
                                                    borderRadius: 2,
                                                    fontWeight: 600,
                                                }}
                                            >

                                                {
                                                    slot.startTime
                                                }

                                            </Button>

                                        </Grid>

                                    );

                                }
                            )}

                        </Grid>

                    )}


                    {/* =================================================
                        SELECTED TIME
                    ================================================= */}

                    {form.appointmentTime && (

                        <Alert
                            severity="info"
                            sx={{ mt: 3 }}
                        >

                            Selected appointment time:{" "}

                            <strong>
                                {
                                    form.appointmentTime
                                }
                            </strong>

                        </Alert>

                    )}


                    {/* =================================================
                        BOOK BUTTON
                    ================================================= */}

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        onClick={handleBooking}
                        disabled={
                            !form.doctorId ||
                            !form.appointmentDate ||
                            !form.appointmentTime ||
                            !form.reasonForVisit.trim() ||
                            isPending
                        }
                        sx={{
                            mt: 4,
                            minHeight: 50,
                            borderRadius: 2,
                            fontWeight: 700,
                            textTransform: "none",
                        }}
                    >

                        {isPending
                            ? "Booking Appointment..."
                            : "Book Appointment"}

                    </Button>

                </CardContent>

            </Card>

        </Box>

    );

}


export default BookAppointmentPage;