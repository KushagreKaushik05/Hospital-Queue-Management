// import { useMemo, useState } from "react";
//
// import {
//     Alert,
//     Box,
//     Button,
//     Card,
//     CardContent,
//     CircularProgress,
//     Grid,
//     Stack,
//     TextField,
//     Typography,
// } from "@mui/material";
//
// import DeleteIcon from "@mui/icons-material/Delete";
//
// import {
//     useAdminPatients,
//     useDeletePatient,
// } from "@/hooks/admin/useAdminPatients";
//
//
// export default function AdminPatientsPage() {
//     const {
//         data: patients = [],
//         isLoading,
//         isError,
//         error,
//     } = useAdminPatients();
//
//     const deleteMutation =
//         useDeletePatient();
//
//     const [
//         search,
//         setSearch,
//     ] = useState("");
//
//     const filteredPatients =
//         useMemo(() => {
//             const query =
//                 search
//                     .trim()
//                     .toLowerCase();
//
//             if (!query) {
//                 return patients;
//             }
//
//             return patients.filter(
//                 (patient) =>
//                     patient.fullName
//                         ?.toLowerCase()
//                         .includes(query) ||
//                     patient.email
//                         ?.toLowerCase()
//                         .includes(query) ||
//                     patient.phone
//                         ?.toLowerCase()
//                         .includes(query)
//             );
//         }, [
//             patients,
//             search,
//         ]);
//
//     const handleDelete = async (
//         patient
//     ) => {
//         const confirmed =
//             window.confirm(
//                 `Deactivate patient ${patient.fullName}?`
//             );
//
//         if (!confirmed) {
//             return;
//         }
//
//         await deleteMutation.mutateAsync(
//             patient.patientId ??
//             patient.id
//         );
//     };
//
//     if (isLoading) {
//         return (
//             <Box
//                 sx={{
//                     minHeight: 400,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                 }}
//             >
//                 <CircularProgress />
//             </Box>
//         );
//     }
//
//     return (
//         <Box>
//             <Box sx={{ mb: 4 }}>
//                 <Typography
//                     variant="h4"
//                     fontWeight={700}
//                 >
//                     Patients
//                 </Typography>
//
//                 <Typography
//                     color="text.secondary"
//                     sx={{ mt: 0.5 }}
//                 >
//                     View registered patients and
//                     manage patient accounts.
//                 </Typography>
//             </Box>
//
//             {isError && (
//                 <Alert
//                     severity="error"
//                     sx={{ mb: 3 }}
//                 >
//                     {error?.response?.data?.message ||
//                         "Unable to load patients."}
//                 </Alert>
//             )}
//
//             <TextField
//                 fullWidth
//                 label="Search patients"
//                 placeholder="Name, email or phone"
//                 value={search}
//                 onChange={(event) =>
//                     setSearch(
//                         event.target.value
//                     )
//                 }
//                 sx={{ mb: 3 }}
//             />
//
//             <Grid
//                 container
//                 spacing={3}
//             >
//                 {filteredPatients.length ===
//                 0 ? (
//                     <Grid
//                         size={{
//                             xs: 12,
//                         }}
//                     >
//                         <Card>
//                             <CardContent>
//                                 <Typography
//                                     textAlign="center"
//                                     color="text.secondary"
//                                 >
//                                     No patients found.
//                                 </Typography>
//                             </CardContent>
//                         </Card>
//                     </Grid>
//                 ) : (
//                     filteredPatients.map(
//                         (patient) => (
//                             <Grid
//                                 key={
//                                     patient.patientId ??
//                                     patient.id
//                                 }
//                                 size={{
//                                     xs: 12,
//                                     md: 6,
//                                     lg: 4,
//                                 }}
//                             >
//                                 <Card
//                                     elevation={0}
//                                     sx={{
//                                         border:
//                                             "1px solid",
//                                         borderColor:
//                                             "divider",
//                                         borderRadius: 3,
//                                     }}
//                                 >
//                                     <CardContent
//                                         sx={{
//                                             p: 3,
//                                         }}
//                                     >
//                                         <Stack
//                                             spacing={2}
//                                         >
//                                             <Typography
//                                                 variant="h6"
//                                                 fontWeight={600}
//                                             >
//                                                 {
//                                                     patient.fullName
//                                                 }
//                                             </Typography>
//
//                                             <Box>
//                                                 <Typography
//                                                     variant="body2"
//                                                     color="text.secondary"
//                                                 >
//                                                     Email
//                                                 </Typography>
//
//                                                 <Typography>
//                                                     {
//                                                         patient.email
//                                                     }
//                                                 </Typography>
//                                             </Box>
//
//                                             <Box>
//                                                 <Typography
//                                                     variant="body2"
//                                                     color="text.secondary"
//                                                 >
//                                                     Phone
//                                                 </Typography>
//
//                                                 <Typography>
//                                                     {
//                                                         patient.phone ||
//                                                         "-"
//                                                     }
//                                                 </Typography>
//                                             </Box>
//
//                                             <Box>
//                                                 <Typography
//                                                     variant="body2"
//                                                     color="text.secondary"
//                                                 >
//                                                     Blood Group
//                                                 </Typography>
//
//                                                 <Typography>
//                                                     {
//                                                         patient.bloodGroup ||
//                                                         "-"
//                                                     }
//                                                 </Typography>
//                                             </Box>
//
//                                             <Button
//                                                 color="error"
//                                                 variant="outlined"
//                                                 startIcon={
//                                                     <DeleteIcon />
//                                                 }
//                                                 onClick={() =>
//                                                     handleDelete(
//                                                         patient
//                                                     )
//                                                 }
//                                                 disabled={
//                                                     deleteMutation.isPending
//                                                 }
//                                             >
//                                                 Deactivate Patient
//                                             </Button>
//                                         </Stack>
//                                     </CardContent>
//                                 </Card>
//                             </Grid>
//                         )
//                     )
//                 )}
//             </Grid>
//         </Box>
//     );
// }



import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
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

import DeleteIcon from "@mui/icons-material/Delete";

import {
    useAdminPatientsPaged,
    useDeletePatient,
} from "@/hooks/admin/useAdminPatients";


const PAGE_SIZE_OPTIONS = [10, 20, 50];

const GENDERS = [
    "MALE",
    "FEMALE",
    "OTHER",
];

const BLOOD_GROUPS = [
    "A_POSITIVE",
    "A_NEGATIVE",
    "B_POSITIVE",
    "B_NEGATIVE",
    "AB_POSITIVE",
    "AB_NEGATIVE",
    "O_POSITIVE",
    "O_NEGATIVE",
];


function formatEnum(value) {
    return value
        ? value.replaceAll("_", " ")
        : "-";
}


export default function AdminPatientsPage() {

    const [
        page,
        setPage,
    ] = useState(0);

    const [
        size,
        setSize,
    ] = useState(10);

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        gender,
        setGender,
    ] = useState("");

    const [
        bloodGroup,
        setBloodGroup,
    ] = useState("");

    const {
        data: pageResponse,
        isLoading,
        isError,
        error,
    } = useAdminPatientsPaged({
        page,
        size,
        search,
        gender,
        bloodGroup,
    });

    const deleteMutation = useDeletePatient();

    const patients = pageResponse?.content ?? [];
    const totalPages = pageResponse?.totalPages ?? 0;
    const totalElements = pageResponse?.totalElements ?? 0;

    useEffect(() => {
        setPage(0);
    }, [
        search,
        gender,
        bloodGroup,
        size,
    ]);

    const handleDelete = async (patient) => {
        const confirmed = window.confirm(
            `Deactivate patient ${patient.fullName}?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteMutation.mutateAsync(
                patient.patientId ?? patient.id
            );
        } catch {
            // React Query exposes the mutation error to the UI state.
        }
    };

    if (isLoading && !pageResponse) {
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

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Patients
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    View registered patients and manage patient accounts.
                </Typography>
            </Box>

            {isError && (
                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    {error?.response?.data?.message ||
                        "Unable to load patients."}
                </Alert>
            )}

            {deleteMutation.isError && (
                <Alert
                    severity="error"
                    sx={{ mb: 3 }}
                >
                    {deleteMutation.error?.response?.data?.message ||
                        "Unable to deactivate patient."}
                </Alert>
            )}

            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                sx={{ mb: 3 }}
            >
                <TextField
                    fullWidth
                    label="Search patients"
                    placeholder="Name, email or phone"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                />

                <FormControl sx={{ minWidth: 170 }}>
                    <InputLabel>Gender</InputLabel>
                    <Select
                        label="Gender"
                        value={gender}
                        onChange={(event) =>
                            setGender(event.target.value)
                        }
                    >
                        <MenuItem value="">
                            All genders
                        </MenuItem>

                        {GENDERS.map((item) => (
                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {formatEnum(item)}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 190 }}>
                    <InputLabel>Blood group</InputLabel>
                    <Select
                        label="Blood group"
                        value={bloodGroup}
                        onChange={(event) =>
                            setBloodGroup(event.target.value)
                        }
                    >
                        <MenuItem value="">
                            All blood groups
                        </MenuItem>

                        {BLOOD_GROUPS.map((item) => (
                            <MenuItem
                                key={item}
                                value={item}
                            >
                                {formatEnum(item)}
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

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
            >
                Showing {patients.length} of {totalElements} patients.
            </Typography>

            <Grid
                container
                spacing={3}
            >
                {patients.length === 0 ? (
                    <Grid size={{ xs: 12 }}>
                        <Card>
                            <CardContent>
                                <Typography
                                    textAlign="center"
                                    color="text.secondary"
                                >
                                    No patients found.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ) : (
                    patients.map((patient) => (
                        <Grid
                            key={
                                patient.patientId ??
                                patient.id
                            }
                            size={{
                                xs: 12,
                                md: 6,
                                lg: 4,
                            }}
                        >
                            <Card
                                elevation={0}
                                sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 3,
                                    height: "100%",
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Stack spacing={2}>
                                        <Typography
                                            variant="h6"
                                            fontWeight={600}
                                        >
                                            {patient.fullName}
                                        </Typography>

                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Email
                                            </Typography>
                                            <Typography>
                                                {patient.email}
                                            </Typography>
                                        </Box>

                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Phone
                                            </Typography>
                                            <Typography>
                                                {patient.phone || "-"}
                                            </Typography>
                                        </Box>

                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Gender
                                            </Typography>
                                            <Typography>
                                                {formatEnum(patient.gender)}
                                            </Typography>
                                        </Box>

                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Blood Group
                                            </Typography>
                                            <Typography>
                                                {formatEnum(patient.bloodGroup)}
                                            </Typography>
                                        </Box>

                                        <Button
                                            color="error"
                                            variant="outlined"
                                            startIcon={<DeleteIcon />}
                                            onClick={() =>
                                                handleDelete(patient)
                                            }
                                            disabled={
                                                deleteMutation.isPending
                                            }
                                        >
                                            Deactivate Patient
                                        </Button>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))
                )}
            </Grid>

            {totalPages > 1 && (
                <Stack
                    direction={{ xs: "column", sm: "row" }}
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
        </Box>
    );
}

