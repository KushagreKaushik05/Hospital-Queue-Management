// import {
//     Box,
//     Card,
//     CardContent,
//     Chip,
//     Grid,
//     Typography,
// } from "@mui/material";
//
// import PeopleIcon from "@mui/icons-material/People";
//
// import {
//     useAdminUsers,
// } from "@/hooks/admin/useAdminUsers";
//
// function AdminUsersPage() {
//
//     const {
//         data: users = [],
//         isLoading,
//         isError,
//     } = useAdminUsers();
//
//     /*
//      * Only display ACTIVE accounts.
//      *
//      * Backend should already return active users,
//      * but keeping this filter here prevents inactive/
//      * deactivated accounts from appearing if the API
//      * ever returns them.
//      */
//     const activeUsers = users.filter(
//         (user) =>
//             String(
//                 user.accountStatus ??
//                 user.status ??
//                 ""
//             ).toUpperCase() === "ACTIVE"
//     );
//
//     if (isLoading) {
//         return (
//             <Box>
//                 <Typography
//                     variant="h4"
//                     fontWeight={600}
//                     gutterBottom
//                 >
//                     Users
//                 </Typography>
//
//                 <Typography>
//                     Loading users...
//                 </Typography>
//             </Box>
//         );
//     }
//
//     if (isError) {
//         return (
//             <Box>
//                 <Typography
//                     variant="h4"
//                     fontWeight={600}
//                     gutterBottom
//                 >
//                     Users
//                 </Typography>
//
//                 <Typography color="error">
//                     Failed to load users.
//                 </Typography>
//             </Box>
//         );
//     }
//
//     return (
//         <Box>
//
//             {/* =====================================================
//                 HEADER
//             ===================================================== */}
//
//             <Box
//                 sx={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 2,
//                     mb: 4,
//                 }}
//             >
//
//                 <Box>
//                     <Typography
//                         variant="h3"
//                         fontWeight={600}
//                     >
//                         Users
//                     </Typography>
//
//                     <Typography
//                         variant="body1"
//                         color="text.secondary"
//                     >
//                         Manage users and staff accounts.
//                     </Typography>
//                 </Box>
//
//             </Box>
//
//
//             {/* =====================================================
//                 USER LIST
//             ===================================================== */}
//
//             {activeUsers.length === 0 ? (
//
//                 <Card>
//                     <CardContent
//                         sx={{
//                             py: 6,
//                             textAlign: "center",
//                         }}
//                     >
//
//                         <PeopleIcon
//                             sx={{
//                                 fontSize: 48,
//                                 color: "text.secondary",
//                                 mb: 1,
//                             }}
//                         />
//
//                         <Typography
//                             variant="h6"
//                         >
//                             No active users found
//                         </Typography>
//
//                     </CardContent>
//                 </Card>
//
//             ) : (
//
//                 <Grid
//                     container
//                     spacing={3}
//                 >
//
//                     {activeUsers.map(
//                         (user) => (
//
//                             <Grid
//                                 item
//                                 xs={12}
//                                 sm={6}
//                                 md={4}
//                                 lg={3}
//                                 key={user.userId}
//                             >
//
//                                 <Card
//                                     sx={{
//                                         height: "100%",
//                                         borderRadius: 3,
//                                     }}
//                                 >
//
//                                     <CardContent>
//
//                                         {/* Name */}
//
//                                         <Typography
//                                             variant="h6"
//                                             fontWeight={500}
//                                             gutterBottom
//                                         >
//                                             {user.fullName}
//                                         </Typography>
//
//
//                                         {/* Email */}
//
//                                         <Typography
//                                             variant="body2"
//                                             color="text.secondary"
//                                             sx={{
//                                                 mb: 2,
//                                                 wordBreak:
//                                                     "break-word",
//                                             }}
//                                         >
//                                             {user.email}
//                                         </Typography>
//
//
//                                         {/* Role */}
//
//                                         <Chip
//                                             label={
//                                                 user.role
//                                             }
//                                             size="small"
//                                             sx={{
//                                                 mb: 2,
//                                             }}
//                                         />
//
//
//                                         {/* Phone */}
//
//                                         <Typography
//                                             variant="body2"
//                                             sx={{
//                                                 fontWeight: 600,
//                                             }}
//                                         >
//                                             Phone:{" "}
//                                             {user.phone ||
//                                                 "N/A"}
//                                         </Typography>
//
//                                     </CardContent>
//
//                                 </Card>
//
//                             </Grid>
//
//                         )
//                     )}
//
//                 </Grid>
//
//             )}
//
//         </Box>
//     );
// }
//
// export default AdminUsersPage;

import {
    Box,
    Card,
    CardContent,
    Chip,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Pagination,
    Select,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";

import { useEffect, useState } from "react";

import {
    useAdminUsersPaged,
} from "@/hooks/admin/useAdminUsers";


const PAGE_SIZE_OPTIONS = [10, 20, 50];

const ROLES = [
    "ADMIN",
    "DOCTOR",
    "PATIENT",
    "RECEPTIONIST",
];

const ACCOUNT_STATUSES = [
    "ACTIVE",
    "INACTIVE",
];


function AdminUsersPage() {

    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [accountStatus, setAccountStatus] = useState("ACTIVE");

    const {
        data: pageResponse,
        isLoading,
        isError,
    } = useAdminUsersPaged({
        page,
        size,
        search,
        role,
        accountStatus,
    });

    const users = pageResponse?.content ?? [];
    const totalPages = pageResponse?.totalPages ?? 0;
    const totalElements = pageResponse?.totalElements ?? 0;

    useEffect(() => {
        setPage(0);
    }, [search, role, accountStatus, size]);

    if (isLoading && !pageResponse) {
        return (
            <Box>
                <Typography
                    variant="h4"
                    fontWeight={600}
                    gutterBottom
                >
                    Users
                </Typography>

                <Typography>
                    Loading users...
                </Typography>
            </Box>
        );
    }

    if (isError && !pageResponse) {
        return (
            <Box>
                <Typography
                    variant="h4"
                    fontWeight={600}
                    gutterBottom
                >
                    Users
                </Typography>

                <Typography color="error">
                    Failed to load users.
                </Typography>
            </Box>
        );
    }

    return (
        <Box>

            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h3"
                    fontWeight={600}
                >
                    Users
                </Typography>

                <Typography
                    variant="body1"
                    color="text.secondary"
                >
                    Manage users and staff accounts.
                </Typography>
            </Box>


            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                sx={{ mb: 3 }}
            >
                <TextField
                    fullWidth
                    label="Search users"
                    placeholder="Name, email or phone"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />

                <FormControl sx={{ minWidth: 180 }}>
                    <InputLabel>Role</InputLabel>
                    <Select
                        label="Role"
                        value={role}
                        onChange={(event) =>
                            setRole(event.target.value)
                        }
                    >
                        <MenuItem value="">
                            All roles
                        </MenuItem>

                        {ROLES.map((item) => (
                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 180 }}>
                    <InputLabel>Status</InputLabel>
                    <Select
                        label="Status"
                        value={accountStatus}
                        onChange={(event) =>
                            setAccountStatus(event.target.value)
                        }
                    >
                        <MenuItem value="">
                            All statuses
                        </MenuItem>

                        {ACCOUNT_STATUSES.map((item) => (
                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 130 }}>
                    <InputLabel>Page size</InputLabel>
                    <Select
                        label="Page size"
                        value={size}
                        onChange={(event) =>
                            setSize(Number(event.target.value))
                        }
                    >
                        {PAGE_SIZE_OPTIONS.map((item) => (
                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {item}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Stack>


            {isError && (
                <Typography
                    color="error"
                    sx={{ mb: 2 }}
                >
                    Failed to load the requested page.
                </Typography>
            )}


            {users.length === 0 ? (
                <Card>
                    <CardContent
                        sx={{
                            py: 6,
                            textAlign: "center",
                        }}
                    >
                        <PeopleIcon
                            sx={{
                                fontSize: 48,
                                color: "text.secondary",
                                mb: 1,
                            }}
                        />

                        <Typography variant="h6">
                            No users found
                        </Typography>
                    </CardContent>
                </Card>
            ) : (
                <>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                    >
                        Showing {users.length} of {totalElements} users.
                    </Typography>

                    <Grid
                        container
                        spacing={3}
                    >
                        {users.map((user) => (
                            <Grid
                                key={
                                    user.userId ??
                                    user.id
                                }
                                size={{
                                    xs: 12,
                                    sm: 6,
                                    md: 4,
                                    lg: 3,
                                }}
                            >
                                <Card
                                    sx={{
                                        height: "100%",
                                        borderRadius: 3,
                                    }}
                                >
                                    <CardContent>
                                        <Typography
                                            variant="h6"
                                            fontWeight={500}
                                            gutterBottom
                                        >
                                            {user.fullName}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                mb: 2,
                                                wordBreak: "break-word",
                                            }}
                                        >
                                            {user.email}
                                        </Typography>

                                        <Chip
                                            label={user.role}
                                            size="small"
                                            sx={{ mb: 2 }}
                                        />

                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontWeight: 600,
                                            }}
                                        >
                                            Phone: {user.phone || "N/A"}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 1 }}
                                        >
                                            Status: {
                                            user.accountStatus ||
                                            user.status ||
                                            "N/A"
                                        }
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {totalPages > 1 && (
                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row",
                            }}
                            alignItems="center"
                            justifyContent="space-between"
                            spacing={2}
                            sx={{ mt: 4 }}
                        >
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Page {page + 1} of {totalPages}
                            </Typography>

                            <Pagination
                                count={totalPages}
                                page={page + 1}
                                onChange={(_, value) =>
                                    setPage(value - 1)
                                }
                                color="primary"
                                showFirstButton
                                showLastButton
                            />
                        </Stack>
                    )}
                </>
            )}
        </Box>
    );
}

export default AdminUsersPage;
