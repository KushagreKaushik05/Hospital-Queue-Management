import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Typography,
} from "@mui/material";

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

function formatTime(time) {
    if (!time) {
        return "-";
    }

    const [hours, minutes] =
        time.split(":");

    const date = new Date();

    date.setHours(
        Number(hours),
        Number(minutes),
        0,
        0
    );

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

function getStatusConfig(status) {
    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            color: "default",
        }
    );
}

export default function DoctorAppointmentCard({
                                                  appointment,
                                                  onStartConsultation,
                                                  onCompleteConsultation,
                                                  startLoading = false,
                                                  completeLoading = false,
                                              }) {
    const statusConfig =
        getStatusConfig(
            appointment.status
        );

    const canStart =
        appointment.status === "BOOKED" ||
        appointment.status === "CONFIRMED" ||
        appointment.status === "CHECKED_IN" ||
        appointment.status === "IN_QUEUE";

    const canComplete =
        appointment.status ===
        "IN_CONSULTATION";

    return (
        <Card
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                transition: "0.2s",
                "&:hover": {
                    boxShadow: 2,
                },
            }}
        >
            <CardContent sx={{ p: 2.5 }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent:
                            "space-between",
                        alignItems:
                            "flex-start",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            {appointment.patientName ||
                                "Patient"}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Appointment:{" "}
                            <strong>
                                {
                                    appointment.appointmentNumber
                                }
                            </strong>
                        </Typography>
                    </Box>

                    <Chip
                        label={
                            statusConfig.label
                        }
                        color={
                            statusConfig.color
                        }
                        size="small"
                    />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box
                    sx={{
                        display: "grid",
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
                            Date
                        </Typography>

                        <Typography
                            variant="body2"
                            fontWeight={500}
                        >
                            {appointment.appointmentDate ||
                                "-"}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Time
                        </Typography>

                        <Typography
                            variant="body2"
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
                            Reason
                        </Typography>

                        <Typography
                            variant="body2"
                            fontWeight={500}
                        >
                            {appointment.reasonForVisit ||
                                "Not provided"}
                        </Typography>
                    </Box>
                </Box>

                {(canStart ||
                    canComplete) && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent:
                                "flex-end",
                            mt: 2,
                        }}
                    >
                        {canStart && (
                            <Button
                                variant="contained"
                                onClick={() =>
                                    onStartConsultation(
                                        appointment.appointmentNumber
                                    )
                                }
                                disabled={
                                    startLoading
                                }
                            >
                                {startLoading
                                    ? "Starting..."
                                    : "Start Consultation"}
                            </Button>
                        )}

                        {canComplete && (
                            <Button
                                variant="contained"
                                color="success"
                                onClick={() =>
                                    onCompleteConsultation(
                                        appointment.appointmentNumber
                                    )
                                }
                                disabled={
                                    completeLoading
                                }
                            >
                                {completeLoading
                                    ? "Completing..."
                                    : "Complete Consultation"}
                            </Button>
                        )}
                    </Box>
                )}
            </CardContent>
        </Card>
    );
}