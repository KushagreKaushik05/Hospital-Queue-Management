import {
    Alert,
    Box,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    Stack,
    Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PersonIcon from "@mui/icons-material/Person";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

import {
    useAdminUsers,
} from "@/hooks/admin/useAdminUsers";

import {
    useAdminDoctors,
} from "@/hooks/admin/useAdminDoctors";

import {
    useAdminPatients,
} from "@/hooks/admin/useAdminPatients";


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


export default function AdminDashboard() {
    const {
        data: users = [],
        isLoading: usersLoading,
        isError: usersError,
    } = useAdminUsers();

    const {
        data: doctors = [],
        isLoading: doctorsLoading,
        isError: doctorsError,
    } = useAdminDoctors();

    const {
        data: patients = [],
        isLoading: patientsLoading,
        isError: patientsError,
    } = useAdminPatients();

    const isLoading =
        usersLoading ||
        doctorsLoading ||
        patientsLoading;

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

    const receptionists =
        users.filter(
            (user) =>
                user.role === "RECEPTIONIST"
        );

    const activeUsers =
        users.filter(
            (user) =>
                !user.accountStatus ||
                user.accountStatus === "ACTIVE"
        );

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Admin Dashboard
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Overview of hospital users and
                    administration.
                </Typography>
            </Box>

            {(usersError ||
                doctorsError ||
                patientsError) && (
                <Alert
                    severity="warning"
                    sx={{ mb: 3 }}
                >
                    Some administration data could
                    not be loaded.
                </Alert>
            )}

            <Grid
                container
                spacing={3}
                sx={{ mb: 4 }}
            >
                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Total Users"
                        value={users.length}
                        subtitle="Registered accounts"
                        icon={
                            <PeopleIcon />
                        }
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Doctors"
                        value={doctors.length}
                        subtitle="Active doctors"
                        icon={
                            <MedicalServicesIcon />
                        }
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Patients"
                        value={patients.length}
                        subtitle="Registered patients"
                        icon={
                            <PersonIcon />
                        }
                    />
                </Grid>

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 3,
                    }}
                >
                    <StatCard
                        title="Receptionists"
                        value={receptionists.length}
                        subtitle="Reception accounts"
                        icon={
                            <SupportAgentIcon />
                        }
                    />
                </Grid>
            </Grid>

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
                        sx={{ mb: 2 }}
                    >
                        System Overview
                    </Typography>

                    <Stack spacing={2}>
                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Active Accounts
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                {activeUsers.length}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Inactive / Other Accounts
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={600}
                            >
                                {users.length -
                                    activeUsers.length}
                            </Typography>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
}