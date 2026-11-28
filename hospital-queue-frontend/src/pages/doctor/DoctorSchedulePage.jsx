import { useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";

import {
    Add,
    CalendarMonth,
    Delete,
    Edit,
    Schedule,
    Close,
    History,
} from "@mui/icons-material";

import {
    useDoctorSchedules,
    useCreateDoctorSchedule,
    useUpdateDoctorSchedule,
    useDeleteDoctorSchedule,
} from "@/hooks/doctor/useDoctorSchedules";

const DAYS = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
];

const DAY_LABELS = {
    MONDAY: "Monday",
    TUESDAY: "Tuesday",
    WEDNESDAY: "Wednesday",
    THURSDAY: "Thursday",
    FRIDAY: "Friday",
    SATURDAY: "Saturday",
    SUNDAY: "Sunday",
};

const EMPTY_FORM = {
    dayOfWeek: "",
    effectiveFrom: "",
    startTime: "",
    endTime: "",
    slotDurationMinutes: "",
    isWorking: true,
};

function DoctorSchedulePage() {
    const {
        data: schedules = [],
        isLoading,
        isError,
        error,
    } = useDoctorSchedules();

    const createMutation = useCreateDoctorSchedule();
    const updateMutation = useUpdateDoctorSchedule();
    const deleteMutation = useDeleteDoctorSchedule();

    const [openDialog, setOpenDialog] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [formError, setFormError] = useState("");

    const getTodayLocalDate = () => {
        const today = new Date();

        const offset =
            today.getTimezoneOffset() * 60000;

        return new Date(
            today.getTime() - offset
        )
            .toISOString()
            .split("T")[0];
    };

    const today = getTodayLocalDate();

    /*
     * IMPORTANT:
     *
     * A schedule is considered past based on its
     * effectiveFrom date.
     *
     * effectiveFrom < today
     *      => Past
     *
     * effectiveFrom >= today
     *      => Active / Upcoming
     */
    const activeSchedules = useMemo(() => {
        return schedules
            .filter(
                (schedule) =>
                    schedule.effectiveFrom >= today
            )
            .sort((a, b) => {
                const dayDifference =
                    DAYS.indexOf(a.dayOfWeek) -
                    DAYS.indexOf(b.dayOfWeek);

                if (dayDifference !== 0) {
                    return dayDifference;
                }

                return a.effectiveFrom.localeCompare(
                    b.effectiveFrom
                );
            });
    }, [schedules, today]);

    const pastSchedules = useMemo(() => {
        return schedules
            .filter(
                (schedule) =>
                    schedule.effectiveFrom < today
            )
            .sort((a, b) => {
                return (
                    b.effectiveFrom.localeCompare(
                        a.effectiveFrom
                    )
                );
            });
    }, [schedules, today]);

    const schedulesByDay = useMemo(() => {
        const map = {};

        DAYS.forEach((day) => {
            map[day] = activeSchedules.filter(
                (schedule) =>
                    schedule.dayOfWeek === day
            );
        });

        return map;
    }, [activeSchedules]);

    /*
     * Total configured schedules.
     *
     * IMPORTANT:
     * We deliberately use schedules.length,
     * not activeSchedules.length.
     *
     * Therefore historical schedules are also
     * included in the configured total.
     */
    const configuredScheduleCount =
        schedules.length;

    const configuredDaysCount = useMemo(() => {
        return new Set(
            schedules.map(
                (schedule) => schedule.dayOfWeek
            )
        ).size;
    }, [schedules]);

    const openCreateDialog = () => {
        setEditingSchedule(null);

        setForm({
            ...EMPTY_FORM,
            effectiveFrom: today,
        });

        setFormError("");
        setOpenDialog(true);
    };

    const openEditDialog = (schedule) => {
        /*
         * Extra frontend protection.
         *
         * Even if somebody somehow calls this function
         * for a past schedule, editing is blocked.
         */
        if (schedule.effectiveFrom < today) {
            return;
        }

        setEditingSchedule(schedule);

        setForm({
            dayOfWeek: schedule.dayOfWeek,
            effectiveFrom:
                schedule.effectiveFrom || "",
            startTime:
                schedule.startTime?.substring(0, 5) || "",
            endTime:
                schedule.endTime?.substring(0, 5) || "",
            slotDurationMinutes:
                schedule.slotDurationMinutes?.toString() ||
                "",
            isWorking:
                schedule.isWorking ?? true,
        });

        setFormError("");
        setOpenDialog(true);
    };

    const closeDialog = () => {
        if (
            createMutation.isPending ||
            updateMutation.isPending
        ) {
            return;
        }

        setOpenDialog(false);
        setEditingSchedule(null);
        setForm(EMPTY_FORM);
        setFormError("");
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setFormError("");
    };

    const handleWorkingChange = (event) => {
        setForm((previous) => ({
            ...previous,
            isWorking:
                event.target.value === "true",
        }));

        setFormError("");
    };

    const validateForm = () => {
        if (!form.dayOfWeek) {
            return "Please select a day.";
        }

        if (!form.effectiveFrom) {
            return "Please select an effective-from date.";
        }

        if (form.effectiveFrom < today) {
            return "A schedule cannot be created or updated with a past effective date.";
        }

        if (!form.isWorking) {
            return null;
        }

        if (!form.startTime || !form.endTime) {
            return "Start time and end time are required.";
        }

        if (!form.slotDurationMinutes) {
            return "Slot duration is required.";
        }

        const start = new Date(
            `1970-01-01T${form.startTime}`
        );

        const end = new Date(
            `1970-01-01T${form.endTime}`
        );

        if (start >= end) {
            return "Start time must be before end time.";
        }

        const duration =
            Number(form.slotDurationMinutes);

        if (!duration || duration <= 0) {
            return "Slot duration must be greater than zero.";
        }

        const workingMinutes =
            (end - start) / 60000;

        if (duration > workingMinutes) {
            return "Slot duration cannot exceed working hours.";
        }

        if (workingMinutes % duration !== 0) {
            return "Working hours must be divisible by slot duration.";
        }

        return null;
    };

    const handleSubmit = async () => {
        const validationError = validateForm();

        if (validationError) {
            setFormError(validationError);
            return;
        }

        try {
            if (editingSchedule) {
                await updateMutation.mutateAsync({
                    dayOfWeek:
                    editingSchedule.dayOfWeek,

                    effectiveFrom:
                    editingSchedule.effectiveFrom,

                    data: {
                        startTime:
                            form.isWorking
                                ? form.startTime
                                : null,

                        endTime:
                            form.isWorking
                                ? form.endTime
                                : null,

                        slotDurationMinutes:
                            form.isWorking
                                ? Number(
                                    form.slotDurationMinutes
                                )
                                : null,

                        isWorking:
                        form.isWorking,
                    },
                });
            } else {
                await createMutation.mutateAsync({
                    dayOfWeek:
                    form.dayOfWeek,

                    effectiveFrom:
                    form.effectiveFrom,

                    startTime:
                        form.isWorking
                            ? form.startTime
                            : null,

                    endTime:
                        form.isWorking
                            ? form.endTime
                            : null,

                    slotDurationMinutes:
                        form.isWorking
                            ? Number(
                                form.slotDurationMinutes
                            )
                            : null,

                    isWorking:
                    form.isWorking,
                });
            }

            closeDialog();
        } catch (err) {
            setFormError(
                err?.response?.data?.message ||
                "Unable to save schedule."
            );
        }
    };

    const handleDelete = async (schedule) => {
        /*
         * NEVER allow deletion of historical schedules.
         */
        if (schedule.effectiveFrom < today) {
            return;
        }

        const confirmed = window.confirm(
            `Delete the ${
                DAY_LABELS[schedule.dayOfWeek]
            } schedule effective from ${
                schedule.effectiveFrom
            }?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteMutation.mutateAsync({
                dayOfWeek:
                schedule.dayOfWeek,

                effectiveFrom:
                schedule.effectiveFrom,
            });
        } catch (err) {
            console.error(
                "Failed to delete schedule",
                err
            );
        }
    };

    const formatTime = (time) => {
        if (!time) {
            return "--";
        }

        const [hourString, minute] =
            time.split(":");

        const hour = Number(hourString);

        const suffix =
            hour >= 12 ? "PM" : "AM";

        const formattedHour =
            hour % 12 || 12;

        return `${formattedHour}:${minute} ${suffix}`;
    };

    if (isLoading) {
        return (
            <Box>
                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    My Schedule
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >
                    Loading your schedules...
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            {/* =====================================================
                HEADER
            ====================================================== */}

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems={{
                    xs: "flex-start",
                    md: "center",
                }}
                flexDirection={{
                    xs: "column",
                    md: "row",
                }}
                gap={2}
                mb={4}
            >
                <Box>
                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        My Schedule
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Configure your weekly working
                        hours and future schedule changes.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={openCreateDialog}
                    sx={{
                        px: 3,
                        py: 1.2,
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                    }}
                >
                    Add Schedule
                </Button>
            </Box>

            {/* =====================================================
                ERROR
            ====================================================== */}

            {isError && (
                <Alert
                    severity="error"
                    sx={{
                        mb: 3,
                        borderRadius: 2,
                    }}
                >
                    {error?.response?.data?.message ||
                        "Unable to load your schedules."}
                </Alert>
            )}

            {/* =====================================================
                SUMMARY
            ====================================================== */}

            <Grid
                container
                spacing={2}
                sx={{ mb: 3 }}
            >
                {/* Configured Days */}
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card
                        sx={{
                            borderRadius: 3,
                            boxShadow:
                                "0 2px 8px rgba(0,0,0,0.06)",
                        }}
                    >
                        <CardContent>
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >
                                <Box
                                    sx={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        justifyContent:
                                            "center",
                                        backgroundColor:
                                            "primary.50",
                                        color:
                                            "primary.main",
                                    }}
                                >
                                    <CalendarMonth />
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Configured Days
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {
                                            configuredDaysCount
                                        }
                                        /7
                                    </Typography>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Total Configured Schedules */}
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card
                        sx={{
                            borderRadius: 3,
                            boxShadow:
                                "0 2px 8px rgba(0,0,0,0.06)",
                        }}
                    >
                        <CardContent>
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >
                                <Box
                                    sx={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        justifyContent:
                                            "center",
                                        backgroundColor:
                                            "success.50",
                                        color:
                                            "success.main",
                                    }}
                                >
                                    <Schedule />
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Total Configured
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {
                                            configuredScheduleCount
                                        }
                                    </Typography>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Historical */}
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Card
                        sx={{
                            borderRadius: 3,
                            boxShadow:
                                "0 2px 8px rgba(0,0,0,0.06)",
                        }}
                    >
                        <CardContent>
                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >
                                <Box
                                    sx={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        justifyContent:
                                            "center",
                                        backgroundColor:
                                            "grey.100",
                                        color:
                                            "grey.700",
                                    }}
                                >
                                    <History />
                                </Box>

                                <Box>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Historical
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {
                                            pastSchedules.length
                                        }
                                    </Typography>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* =====================================================
                ACTIVE / UPCOMING SCHEDULES
            ====================================================== */}

            <Card
                sx={{
                    borderRadius: 3,
                    boxShadow:
                        "0 2px 10px rgba(0,0,0,0.06)",
                    overflow: "hidden",
                    mb: 4,
                }}
            >
                <Box sx={{ p: 3 }}>
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                    >
                        <Schedule color="primary" />

                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            Current & Upcoming Schedule
                        </Typography>
                    </Stack>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Only active and future schedules can
                        be modified.
                    </Typography>
                </Box>

                <Divider />

                {DAYS.map((day, index) => {
                    const daySchedules =
                        schedulesByDay[day];

                    return (
                        <Box key={day}>
                            <Box
                                sx={{
                                    px: 3,
                                    py: 2.5,
                                    backgroundColor:
                                        daySchedules.length
                                            ? "background.paper"
                                            : "grey.50",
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
                                    {/* Day */}
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                        sx={{
                                            minWidth: {
                                                md: 220,
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 42,
                                                height: 42,
                                                borderRadius: 2,
                                                display:
                                                    "flex",
                                                alignItems:
                                                    "center",
                                                justifyContent:
                                                    "center",
                                                backgroundColor:
                                                    daySchedules.length
                                                        ? "primary.50"
                                                        : "grey.200",
                                                color:
                                                    daySchedules.length
                                                        ? "primary.main"
                                                        : "grey.600",
                                            }}
                                        >
                                            <CalendarMonth fontSize="small" />
                                        </Box>

                                        <Box>
                                            <Typography fontWeight={600}>
                                                {
                                                    DAY_LABELS[
                                                        day
                                                        ]
                                                }
                                            </Typography>

                                            {!daySchedules.length && (
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Not configured
                                                </Typography>
                                            )}
                                        </Box>
                                    </Stack>

                                    {/* Schedule */}
                                    <Box
                                        sx={{
                                            flexGrow: 1,
                                            width: {
                                                xs: "100%",
                                                md: "auto",
                                            },
                                        }}
                                    >
                                        {daySchedules.map(
                                            (schedule) => (
                                                <Box
                                                    key={
                                                        schedule.id
                                                    }
                                                    sx={{
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            {
                                                                xs: "flex-start",
                                                                md: "center",
                                                            },
                                                        justifyContent:
                                                            "space-between",
                                                        gap: 2,
                                                        flexDirection:
                                                            {
                                                                xs: "column",
                                                                md: "row",
                                                            },
                                                    }}
                                                >
                                                    <Box>
                                                        <Stack
                                                            direction="row"
                                                            spacing={
                                                                1
                                                            }
                                                            alignItems="center"
                                                            flexWrap="wrap"
                                                        >
                                                            <Typography fontWeight={600}>
                                                                {formatTime(
                                                                    schedule.startTime
                                                                )}{" "}
                                                                -{" "}
                                                                {formatTime(
                                                                    schedule.endTime
                                                                )}
                                                            </Typography>

                                                            <Chip
                                                                label={`${schedule.slotDurationMinutes} min`}
                                                                size="small"
                                                                variant="outlined"
                                                            />
                                                        </Stack>

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{
                                                                mt: 0.5,
                                                            }}
                                                        >
                                                            Effective from{" "}
                                                            {
                                                                schedule.effectiveFrom
                                                            }
                                                        </Typography>

                                                        {schedule.effectiveFrom ===
                                                            today && (
                                                                <Chip
                                                                    label="Effective Today"
                                                                    size="small"
                                                                    color="success"
                                                                    sx={{
                                                                        mt: 1,
                                                                    }}
                                                                />
                                                            )}
                                                    </Box>

                                                    <Stack
                                                        direction="row"
                                                        spacing={1}
                                                    >
                                                        <Tooltip title="Edit schedule">
                                                            <Button
                                                                size="small"
                                                                variant="outlined"
                                                                startIcon={
                                                                    <Edit />
                                                                }
                                                                onClick={() =>
                                                                    openEditDialog(
                                                                        schedule
                                                                    )
                                                                }
                                                                sx={{
                                                                    textTransform:
                                                                        "none",
                                                                    borderRadius: 2,
                                                                }}
                                                            >
                                                                Edit
                                                            </Button>
                                                        </Tooltip>

                                                        <Tooltip title="Delete schedule">
                                                            <Button
                                                                size="small"
                                                                color="error"
                                                                variant="outlined"
                                                                startIcon={
                                                                    <Delete />
                                                                }
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        schedule
                                                                    )
                                                                }
                                                                disabled={
                                                                    deleteMutation.isPending
                                                                }
                                                                sx={{
                                                                    textTransform:
                                                                        "none",
                                                                    borderRadius: 2,
                                                                }}
                                                            >
                                                                Delete
                                                            </Button>
                                                        </Tooltip>
                                                    </Stack>
                                                </Box>
                                            )
                                        )}
                                    </Box>
                                </Stack>
                            </Box>

                            {index <
                                DAYS.length - 1 && (
                                    <Divider />
                                )}
                        </Box>
                    );
                })}
            </Card>

            {/* =====================================================
                PAST / HISTORICAL SCHEDULES
            ====================================================== */}

            {pastSchedules.length > 0 && (
                <Card
                    sx={{
                        borderRadius: 3,
                        boxShadow:
                            "0 2px 10px rgba(0,0,0,0.05)",
                        overflow: "hidden",
                        mb: 4,
                    }}
                >
                    <Box
                        sx={{
                            p: 3,
                            backgroundColor: "grey.50",
                        }}
                    >
                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >
                            <History color="action" />

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                Schedule History
                            </Typography>

                            <Chip
                                label={`${pastSchedules.length} historical`}
                                size="small"
                            />
                        </Stack>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                        >
                            Historical schedules are retained
                            for record keeping and cannot be
                            modified or deleted.
                        </Typography>
                    </Box>

                    <Divider />

                    {pastSchedules.map(
                        (schedule, index) => (
                            <Box key={schedule.id}>
                                <Box
                                    sx={{
                                        px: 3,
                                        py: 2.5,
                                        opacity: 0.75,
                                    }}
                                >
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
                                        <Stack
                                            direction="row"
                                            spacing={2}
                                            alignItems="center"
                                        >
                                            <Box
                                                sx={{
                                                    width: 42,
                                                    height: 42,
                                                    borderRadius: 2,
                                                    display:
                                                        "flex",
                                                    alignItems:
                                                        "center",
                                                    justifyContent:
                                                        "center",
                                                    backgroundColor:
                                                        "grey.200",
                                                    color:
                                                        "grey.600",
                                                }}
                                            >
                                                <History fontSize="small" />
                                            </Box>

                                            <Box>
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    alignItems="center"
                                                >
                                                    <Typography
                                                        fontWeight={
                                                            600
                                                        }
                                                    >
                                                        {
                                                            DAY_LABELS[
                                                                schedule
                                                                    .dayOfWeek
                                                                ]
                                                        }
                                                    </Typography>

                                                    <Chip
                                                        label="Past"
                                                        size="small"
                                                        variant="outlined"
                                                    />
                                                </Stack>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {formatTime(
                                                        schedule.startTime
                                                    )}{" "}
                                                    -{" "}
                                                    {formatTime(
                                                        schedule.endTime
                                                    )}
                                                </Typography>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Effective from{" "}
                                                    {
                                                        schedule.effectiveFrom
                                                    }
                                                </Typography>
                                            </Box>
                                        </Stack>

                                        {/* NO EDIT / DELETE BUTTONS */}
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            Historical record
                                        </Typography>
                                    </Stack>
                                </Box>

                                {index <
                                    pastSchedules.length -
                                    1 && (
                                        <Divider />
                                    )}
                            </Box>
                        )
                    )}
                </Card>
            )}

            {/* =====================================================
                CREATE / UPDATE DIALOG
            ====================================================== */}

            <Dialog
                open={openDialog}
                onClose={closeDialog}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontWeight: 700,
                    }}
                >
                    {editingSchedule
                        ? "Edit Schedule"
                        : "Add Schedule"}

                    <IconButton
                        onClick={closeDialog}
                        disabled={
                            createMutation.isPending ||
                            updateMutation.isPending
                        }
                    >
                        <Close />
                    </IconButton>
                </DialogTitle>

                <DialogContent dividers>
                    <Stack spacing={2.5}>
                        {formError && (
                            <Alert severity="error">
                                {formError}
                            </Alert>
                        )}

                        <FormControl fullWidth>
                            <InputLabel>
                                Day of Week
                            </InputLabel>

                            <Select
                                name="dayOfWeek"
                                value={form.dayOfWeek}
                                label="Day of Week"
                                onChange={handleChange}
                                disabled={Boolean(
                                    editingSchedule
                                )}
                            >
                                {DAYS.map((day) => (
                                    <MenuItem
                                        key={day}
                                        value={day}
                                    >
                                        {
                                            DAY_LABELS[
                                                day
                                                ]
                                        }
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <TextField
                            fullWidth
                            type="date"
                            name="effectiveFrom"
                            label="Effective From"
                            value={
                                form.effectiveFrom
                            }
                            onChange={handleChange}
                            disabled={Boolean(
                                editingSchedule
                            )}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                            helperText={
                                editingSchedule
                                    ? "The effective date identifies this schedule version."
                                    : "The schedule will apply from this date."
                            }
                        />

                        <FormControl fullWidth>
                            <InputLabel>
                                Working Status
                            </InputLabel>

                            <Select
                                value={
                                    form.isWorking
                                        ? "true"
                                        : "false"
                                }
                                label="Working Status"
                                onChange={
                                    handleWorkingChange
                                }
                            >
                                <MenuItem value="true">
                                    Working
                                </MenuItem>

                                <MenuItem value="false">
                                    Not Working
                                </MenuItem>
                            </Select>
                        </FormControl>

                        {form.isWorking && (
                            <>
                                <Stack
                                    direction={{
                                        xs: "column",
                                        sm: "row",
                                    }}
                                    spacing={2}
                                >
                                    <TextField
                                        fullWidth
                                        type="time"
                                        name="startTime"
                                        label="Start Time"
                                        value={
                                            form.startTime
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        slotProps={{
                                            inputLabel: {
                                                shrink: true,
                                            },
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        type="time"
                                        name="endTime"
                                        label="End Time"
                                        value={
                                            form.endTime
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        slotProps={{
                                            inputLabel: {
                                                shrink: true,
                                            },
                                        }}
                                    />
                                </Stack>

                                <TextField
                                    fullWidth
                                    type="number"
                                    name="slotDurationMinutes"
                                    label="Slot Duration"
                                    value={
                                        form.slotDurationMinutes
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    inputProps={{
                                        min: 1,
                                    }}
                                    helperText="Example: 15, 20, 30 or 60 minutes."
                                />
                            </>
                        )}
                    </Stack>
                </DialogContent>

                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                    }}
                >
                    <Button
                        onClick={closeDialog}
                        disabled={
                            createMutation.isPending ||
                            updateMutation.isPending
                        }
                        sx={{
                            textTransform: "none",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={
                            createMutation.isPending ||
                            updateMutation.isPending
                        }
                        sx={{
                            px: 3,
                            textTransform: "none",
                            borderRadius: 2,
                        }}
                    >
                        {createMutation.isPending ||
                        updateMutation.isPending
                            ? "Saving..."
                            : editingSchedule
                                ? "Update Schedule"
                                : "Create Schedule"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default DoctorSchedulePage;