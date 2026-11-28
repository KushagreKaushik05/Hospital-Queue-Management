import { useMemo, useState } from "react";

import {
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
    Grid,
    IconButton,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    Add,
    CalendarMonth,
    Delete,
    Edit,
    EventAvailable,
} from "@mui/icons-material";

import {
    useDoctorLeaves,
    useCreateDoctorLeave,
    useUpdateDoctorLeave,
    useDeleteDoctorLeave,
} from "@/hooks/doctor/useDoctorLeaves";

function DoctorLeavesPage() {

    const {
        data: leaves = [],
        isLoading,
        isError,
    } = useDoctorLeaves();

    const createLeave =
        useCreateDoctorLeave();

    const updateLeave =
        useUpdateDoctorLeave();

    const deleteLeave =
        useDeleteDoctorLeave();

    const [openDialog, setOpenDialog] =
        useState(false);

    const [editingLeave, setEditingLeave] =
        useState(null);

    const [leaveDate, setLeaveDate] =
        useState("");

    const [reason, setReason] =
        useState("");

    const today =
        new Date().toISOString().split("T")[0];

    const upcomingLeaves = useMemo(() => {

        return leaves
            .filter(
                (leave) =>
                    leave.leaveDate >= today
            )
            .sort(
                (a, b) =>
                    a.leaveDate.localeCompare(
                        b.leaveDate
                    )
            );

    }, [leaves, today]);

    const pastLeaves = useMemo(() => {

        return leaves
            .filter(
                (leave) =>
                    leave.leaveDate < today
            )
            .sort(
                (a, b) =>
                    b.leaveDate.localeCompare(
                        a.leaveDate
                    )
            );

    }, [leaves, today]);

    const openCreateDialog = () => {

        setEditingLeave(null);
        setLeaveDate("");
        setReason("");
        setOpenDialog(true);
    };

    const openEditDialog = (leave) => {

        setEditingLeave(leave);
        setLeaveDate(leave.leaveDate);
        setReason(leave.reason);
        setOpenDialog(true);
    };

    const closeDialog = () => {
        setOpenDialog(false);
        setEditingLeave(null);
        setLeaveDate("");
        setReason("");
    };

    const handleSubmit = async () => {

        if (!reason.trim()) {
            return;
        }

        try {

            if (editingLeave) {

                await updateLeave.mutateAsync({
                    leaveDate:
                    editingLeave.leaveDate,

                    data: {
                        reason: reason.trim(),
                    },
                });

            } else {

                await createLeave.mutateAsync({
                    leaveDate,
                    reason: reason.trim(),
                });
            }

            closeDialog();

        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (
        leaveDate
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this leave?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await deleteLeave.mutateAsync(
                leaveDate
            );

        } catch (error) {
            console.error(error);
        }
    };

    const formatDate = (date) => {

        return new Date(
            `${date}T00:00:00`
        ).toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        );
    };

    if (isLoading) {

        return (
            <Typography>
                Loading leaves...
            </Typography>
        );
    }

    if (isError) {

        return (
            <Typography color="error">
                Unable to load leaves.
            </Typography>
        );
    }

    return (
        <Box>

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
                sx={{ mb: 4 }}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        My Leaves
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Manage your upcoming
                        leave dates.
                    </Typography>

                </Box>

                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={openCreateDialog}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        py: 1.2,
                    }}
                >
                    Add Leave
                </Button>

            </Stack>

            {/* SUMMARY */}

            <Grid
                container
                spacing={2}
                sx={{ mb: 4 }}
            >

                <Grid item xs={12} sm={4}>

                    <Card
                        elevation={0}
                        sx={{
                            border:
                                "1px solid #e0e4ea",
                            borderRadius: 3,
                        }}
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <EventAvailable
                                    color="primary"
                                />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Upcoming Leaves
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {
                                            upcomingLeaves.length
                                        }
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid item xs={12} sm={4}>

                    <Card
                        elevation={0}
                        sx={{
                            border:
                                "1px solid #e0e4ea",
                            borderRadius: 3,
                        }}
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <CalendarMonth
                                    color="primary"
                                />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Total Leaves
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {leaves.length}
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid item xs={12} sm={4}>

                    <Card
                        elevation={0}
                        sx={{
                            border:
                                "1px solid #e0e4ea",
                            borderRadius: 3,
                        }}
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <CalendarMonth
                                    color="disabled"
                                />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Previous Leaves
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {pastLeaves.length}
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>

            {/* UPCOMING */}

            <Card
                elevation={0}
                sx={{
                    border:
                        "1px solid #e0e4ea",
                    borderRadius: 3,
                    mb: 3,
                }}
            >

                <CardContent sx={{ p: 3 }}>

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                    >

                        <EventAvailable
                            color="primary"
                        />

                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            Upcoming Leaves
                        </Typography>

                        <Chip
                            label={
                                upcomingLeaves.length
                            }
                            size="small"
                        />

                    </Stack>

                    {upcomingLeaves.length === 0 ? (

                        <Box
                            sx={{
                                py: 5,
                                textAlign: "center",
                            }}
                        >

                            <CalendarMonth
                                sx={{
                                    fontSize: 42,
                                    color:
                                        "text.disabled",
                                    mb: 1,
                                }}
                            />

                            <Typography
                                color="text.secondary"
                            >
                                No upcoming leaves.
                            </Typography>

                        </Box>

                    ) : (

                        upcomingLeaves.map(
                            (leave) => (

                                <Box
                                    key={leave.id}
                                    sx={{
                                        py: 2,
                                    }}
                                >

                                    <Stack
                                        direction={{
                                            xs: "column",
                                            md: "row",
                                        }}
                                        justifyContent="space-between"
                                        spacing={2}
                                    >

                                        <Stack
                                            direction="row"
                                            spacing={2}
                                            alignItems="center"
                                        >

                                            <Box
                                                sx={{
                                                    width: 48,
                                                    height: 48,
                                                    borderRadius: 2,
                                                    display:
                                                        "flex",
                                                    alignItems:
                                                        "center",
                                                    justifyContent:
                                                        "center",
                                                    bgcolor:
                                                        "primary.50",
                                                }}
                                            >

                                                <CalendarMonth
                                                    color="primary"
                                                />

                                            </Box>

                                            <Box>

                                                <Typography
                                                    fontWeight={600}
                                                >
                                                    {formatDate(
                                                        leave.leaveDate
                                                    )}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    {
                                                        leave.reason
                                                    }
                                                </Typography>

                                            </Box>

                                        </Stack>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                        >

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={
                                                    <Edit />
                                                }
                                                onClick={() =>
                                                    openEditDialog(
                                                        leave
                                                    )
                                                }
                                                sx={{
                                                    textTransform:
                                                        "none",
                                                }}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                size="small"
                                                color="error"
                                                variant="outlined"
                                                startIcon={
                                                    <Delete />
                                                }
                                                onClick={() =>
                                                    handleDelete(
                                                        leave.leaveDate
                                                    )
                                                }
                                                sx={{
                                                    textTransform:
                                                        "none",
                                                }}
                                            >
                                                Delete
                                            </Button>

                                        </Stack>

                                    </Stack>

                                    <Divider
                                        sx={{
                                            mt: 2,
                                        }}
                                    />

                                </Box>

                            )
                        )

                    )}

                </CardContent>

            </Card>

            {/* PAST */}

            {pastLeaves.length > 0 && (

                <Card
                    elevation={0}
                    sx={{
                        border:
                            "1px solid #e0e4ea",
                        borderRadius: 3,
                    }}
                >

                    <CardContent sx={{ p: 3 }}>

                        <Typography
                            variant="h6"
                            fontWeight={600}
                            sx={{ mb: 2 }}
                        >
                            Previous Leaves
                        </Typography>

                        {pastLeaves.map(
                            (leave) => (

                                <Stack
                                    key={leave.id}
                                    direction={{
                                        xs: "column",
                                        sm: "row",
                                    }}
                                    justifyContent="space-between"
                                    sx={{
                                        py: 1.5,
                                        opacity: 0.65,
                                    }}
                                >

                                    <Box>

                                        <Typography
                                            fontWeight={500}
                                        >
                                            {formatDate(
                                                leave.leaveDate
                                            )}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {
                                                leave.reason
                                            }
                                        </Typography>

                                    </Box>

                                    <Chip
                                        label="Past"
                                        size="small"
                                        variant="outlined"
                                    />

                                </Stack>

                            )
                        )}

                    </CardContent>

                </Card>

            )}

            {/* ADD / EDIT DIALOG */}

            <Dialog
                open={openDialog}
                onClose={closeDialog}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>
                    {editingLeave
                        ? "Edit Leave"
                        : "Add Leave"}
                </DialogTitle>

                <DialogContent>

                    <Stack spacing={3} sx={{ mt: 1 }}>

                        <TextField
                            label="Leave Date"
                            type="date"
                            fullWidth
                            value={leaveDate}
                            disabled={Boolean(
                                editingLeave
                            )}
                            onChange={(event) =>
                                setLeaveDate(
                                    event.target.value
                                )
                            }
                            InputLabelProps={{
                                shrink: true,
                            }}
                            inputProps={{
                                min: today,
                            }}
                        />

                        <TextField
                            label="Reason"
                            placeholder="Enter reason for leave"
                            fullWidth
                            multiline
                            minRows={3}
                            value={reason}
                            onChange={(event) =>
                                setReason(
                                    event.target.value
                                )
                            }
                        />

                    </Stack>

                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2 }}>

                    <Button
                        onClick={closeDialog}
                        sx={{
                            textTransform:
                                "none",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={
                            !reason.trim() ||
                            (!editingLeave &&
                                !leaveDate) ||
                            createLeave.isPending ||
                            updateLeave.isPending
                        }
                        sx={{
                            textTransform:
                                "none",
                        }}
                    >
                        {editingLeave
                            ? "Save Changes"
                            : "Add Leave"}
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>
    );
}

export default DoctorLeavesPage;