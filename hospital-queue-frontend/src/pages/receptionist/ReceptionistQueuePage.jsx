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

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import QueueIcon from "@mui/icons-material/Queue";

import {
    useWaitingAppointments,
} from "@/hooks/receptionist/useReceptionistAppointments";


function ReceptionistQueuePage() {

    const {
        data: appointments = [],
        isLoading,
        isError,
        error,
    } = useWaitingAppointments();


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
                <CircularProgress />
            </Box>
        );
    }


    if (isError) {
        return (
            <Box p={3}>
                <Alert severity="error">
                    {error
                            ?.response
                            ?.data
                            ?.message ||
                        "Unable to load waiting queue."}
                </Alert>
            </Box>
        );
    }


    return (
        <Box p={{ xs: 2, md: 3 }}>

            <Box mb={4}>

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Waiting Queue
                </Typography>

                <Typography
                    color="text.secondary"
                    mt={0.5}
                >
                    Patients currently waiting for
                    doctor consultation.
                </Typography>

            </Box>


            <Card
                sx={{
                    borderRadius: 3,
                }}
            >

                <CardContent>

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        mb={3}
                    >

                        <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                        >

                            <QueueIcon />

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Current Queue
                            </Typography>

                        </Stack>


                        <Chip
                            label={`${appointments.length} waiting`}
                            color="warning"
                        />

                    </Stack>


                    {appointments.length === 0 ? (

                        <Box
                            py={6}
                            textAlign="center"
                        >

                            <Typography
                                variant="h6"
                                color="text.secondary"
                            >
                                Queue is empty
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                mt={1}
                            >
                                No patients are currently
                                waiting.
                            </Typography>

                        </Box>

                    ) : (

                        <Stack>

                            {appointments.map(
                                (
                                    appointment,
                                    index
                                ) => (

                                    <Box
                                        key={
                                            appointment.appointmentNumber
                                        }
                                    >

                                        <Box
                                            py={2}
                                            display="flex"
                                            justifyContent="space-between"
                                            alignItems={{
                                                xs: "flex-start",
                                                sm: "center",
                                            }}
                                            gap={2}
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
                                                        borderRadius:
                                                            "50%",
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            "center",
                                                        justifyContent:
                                                            "center",
                                                        backgroundColor:
                                                            "action.hover",
                                                        fontWeight:
                                                            700,
                                                    }}
                                                >
                                                    {index + 1}
                                                </Box>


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
                                                            appointment.doctorName
                                                        }
                                                    </Typography>

                                                </Box>

                                            </Stack>


                                            <Stack
                                                direction="row"
                                                spacing={1}
                                                alignItems="center"
                                            >

                                                <AccessTimeIcon
                                                    fontSize="small"
                                                />

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {
                                                        appointment.appointmentTime
                                                    }
                                                </Typography>

                                            </Stack>

                                        </Box>


                                        {index <
                                            appointments.length -
                                            1 && (
                                                <Divider />
                                            )}

                                    </Box>

                                )
                            )}

                        </Stack>

                    )}

                </CardContent>

            </Card>

        </Box>
    );
}

export default ReceptionistQueuePage;