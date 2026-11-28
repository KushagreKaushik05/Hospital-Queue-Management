import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
    Grid,
    MenuItem,
    Stack,
    TextField,
    Typography,
    Pagination,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    useEffect,
    useState,
} from "react";

import {
    useAdminDoctorsPaged,
    useCreateDoctor,
    useDeleteDoctor,
} from "@/hooks/admin/useAdminDoctors";


// ============================================================
// ENUMS
// ============================================================

const DEPARTMENTS = [
    "CARDIOLOGY",
    "DERMATOLOGY",
    "EMERGENCY",
    "ENT",
    "GENERAL_MEDICINE",
    "ICU",
    "NEUROLOGY",
    "OPHTHALMOLOGY",
    "ORTHOPEDICS",
    "PEDIATRICS",
    "RADIOLOGY",
];


const SPECIALIZATIONS = [
    "CARDIOLOGY",
    "DERMATOLOGY",
    "NEUROLOGY",
    "ORTHOPEDICS",
    "PEDIATRICS",
    "PSYCHIATRY",
    "RADIOLOGY",
    "GENERAL_MEDICINE",
    "ENT",
    "OPHTHALMOLOGY",
];


// ============================================================
// INITIAL FORM
// ============================================================

const INITIAL_FORM = {

    fullName: "",

    email: "",

    password: "",

    phone: "",

    department: "",

    specialization: "",

    qualification: "",

    experienceYears: "",

    consultationFee: "",

};


// ============================================================
// HELPERS
// ============================================================

function getDoctorAccountStatus(
    doctor
) {

    return (
        doctor?.accountStatus ||
        doctor?.status ||
        doctor?.user?.accountStatus ||
        doctor?.user?.status ||
        ""
    ).toUpperCase();

}


function getErrorMessage(
    error
) {

    return (
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong."
    );

}


function formatEnum(
    value
) {

    if (!value) {
        return "-";
    }

    return value
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(
            /\b\w/g,
            (letter) =>
                letter.toUpperCase()
        );

}


// ============================================================
// PAGE
// ============================================================

export default function AdminDoctorsPage() {

    // ========================================================
    // FORM
    // ========================================================

    const [
        form,
        setForm,
    ] = useState(
        INITIAL_FORM
    );


    // ========================================================
    // MESSAGES
    // ========================================================

    const [
        successMessage,
        setSuccessMessage,
    ] = useState("");


    const [
        errorMessage,
        setErrorMessage,
    ] = useState("");


    // ========================================================
    // PAGINATION
    // ========================================================

    const [
        page,
        setPage,
    ] = useState(0);


    const [
        pageSize,
        setPageSize,
    ] = useState(10);


    // ========================================================
    // SEARCH / FILTER
    // ========================================================

    const [
        search,
        setSearch,
    ] = useState("");


    const [
        filterDepartment,
        setFilterDepartment,
    ] = useState("");


    const [
        filterSpecialization,
        setFilterSpecialization,
    ] = useState("");


    // ========================================================
    // DOCTORS QUERY
    // ========================================================

    const {
        data: doctorPage,
        isLoading,
        isFetching,
        isError,
        error,
    } =
        useAdminDoctorsPaged({

            page,

            size:
            pageSize,

            search,

            department:
            filterDepartment,

            specialization:
            filterSpecialization,

        });


    // ========================================================
    // RESPONSE DATA
    // ========================================================

    const doctors =
        doctorPage?.content ??
        [];


    const totalPages =
        doctorPage?.totalPages ??
        0;


    const totalElements =
        doctorPage?.totalElements ??
        0;


    // ========================================================
    // CREATE
    // ========================================================

    const {
        mutate: createDoctor,
        isPending: creating,
    } =
        useCreateDoctor();


    // ========================================================
    // DELETE / DEACTIVATE
    // ========================================================

    const {
        mutate: deleteDoctor,
        isPending: deleting,
    } =
        useDeleteDoctor();


    // ========================================================
    // RESET PAGE
    // ========================================================

    useEffect(() => {

        setPage(0);

    }, [
        search,
        filterDepartment,
        filterSpecialization,
        pageSize,
    ]);


    // ========================================================
    // CHANGE
    // ========================================================

    function handleChange(
        event
    ) {

        const {
            name,
            value,
        } = event.target;


        setForm(
            (previous) => ({
                ...previous,
                [name]: value,
            })
        );


        setSuccessMessage("");

        setErrorMessage("");

    }


    // ========================================================
    // SUBMIT
    // ========================================================

    function handleSubmit(
        event
    ) {

        event.preventDefault();


        setSuccessMessage("");

        setErrorMessage("");


        // ====================================================
        // VALIDATION
        // ====================================================

        if (!form.fullName.trim()) {

            setErrorMessage(
                "Full name is required."
            );

            return;
        }


        if (!form.email.trim()) {

            setErrorMessage(
                "Email is required."
            );

            return;
        }


        if (!form.password) {

            setErrorMessage(
                "Password is required."
            );

            return;
        }


        if (
            !/^[6-9][0-9]{9}$/.test(
                form.phone.trim()
            )
        ) {

            setErrorMessage(
                "Enter a valid 10-digit Indian mobile number."
            );

            return;
        }


        if (!form.department) {

            setErrorMessage(
                "Department is required."
            );

            return;
        }


        if (!form.specialization) {

            setErrorMessage(
                "Specialization is required."
            );

            return;
        }


        if (!form.qualification.trim()) {

            setErrorMessage(
                "Qualification is required."
            );

            return;
        }


        if (
            form.experienceYears === "" ||
            Number(form.experienceYears) < 0
        ) {

            setErrorMessage(
                "Experience years must be a valid number."
            );

            return;
        }


        if (
            form.consultationFee === "" ||
            Number(form.consultationFee) < 0
        ) {

            setErrorMessage(
                "Consultation fee must be a valid number."
            );

            return;
        }


        // ====================================================
        // PAYLOAD
        // ====================================================

        const payload = {

            fullName:
                form.fullName.trim(),

            email:
                form.email.trim(),

            password:
            form.password,

            phone:
                form.phone.trim(),

            department:
            form.department,

            specialization:
            form.specialization,

            qualification:
                form.qualification.trim(),

            experienceYears:
                Number(
                    form.experienceYears
                ),

            consultationFee:
                Number(
                    form.consultationFee
                ),

        };


        // ====================================================
        // CREATE
        // ====================================================

        createDoctor(
            payload,
            {

                onSuccess: () => {

                    setSuccessMessage(
                        "Doctor account created successfully."
                    );


                    setForm(
                        INITIAL_FORM
                    );

                },


                onError: (
                    mutationError
                ) => {

                    setErrorMessage(
                        getErrorMessage(
                            mutationError
                        )
                    );

                },

            }
        );

    }


    // ========================================================
    // DEACTIVATE DOCTOR
    // ========================================================

    function handleDeleteDoctor(
        doctor
    ) {

        const doctorId =
            doctor?.id ||
            doctor?.doctorId ||
            doctor?.userId;


        if (!doctorId) {

            setErrorMessage(
                "Unable to determine doctor ID."
            );

            return;
        }


        const doctorName =
            doctor?.fullName ||
            doctor?.name ||
            "Doctor";


        const confirmed =
            window.confirm(
                `Deactivate doctor "${doctorName}"?`
            );


        if (!confirmed) {
            return;
        }


        setSuccessMessage("");

        setErrorMessage("");


        deleteDoctor(
            doctorId,
            {

                onSuccess: () => {

                    setSuccessMessage(
                        "Doctor deactivated successfully."
                    );

                },


                onError: (
                    mutationError
                ) => {

                    setErrorMessage(
                        getErrorMessage(
                            mutationError
                        )
                    );

                },

            }
        );

    }


    // ========================================================
    // PAGE CHANGE
    // ========================================================

    function handlePageChange(
        _event,
        value
    ) {

        setPage(
            value - 1
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    }


    // ========================================================
    // LOADING
    // ========================================================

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


    // ========================================================
    // RENDER
    // ========================================================

    return (

        <Box>

            {/* ==================================================
                HEADER
            ================================================== */}

            <Box
                sx={{
                    mb: 4,
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Doctors
                </Typography>


                <Typography
                    color="text.secondary"
                    sx={{
                        mt: 0.5,
                    }}
                >
                    Create and manage doctor accounts.
                </Typography>

            </Box>


            {/* ==================================================
                ALERTS
            ================================================== */}

            {successMessage && (

                <Alert
                    severity="success"
                    sx={{
                        mb: 3,
                    }}
                >
                    {successMessage}
                </Alert>

            )}


            {errorMessage && (

                <Alert
                    severity="error"
                    sx={{
                        mb: 3,
                    }}
                >
                    {errorMessage}
                </Alert>

            )}


            {/* ==================================================
                CREATE DOCTOR
            ================================================== */}

            <Card
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                    mb: 4,
                }}
            >

                <CardContent
                    sx={{
                        p: 4,
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                        sx={{
                            mb: 1,
                        }}
                    >

                        <PersonAddIcon
                            color="primary"
                        />

                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            Create Doctor
                        </Typography>

                    </Stack>


                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            mb: 3,
                        }}
                    >
                        Create a complete doctor account.
                    </Typography>


                    <Divider
                        sx={{
                            mb: 4,
                        }}
                    />


                    <Box
                        component="form"
                        onSubmit={
                            handleSubmit
                        }
                    >

                        <Grid
                            container
                            spacing={3}
                        >

                            {/* FULL NAME */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    name="fullName"
                                    label="Full Name"
                                    value={
                                        form.fullName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* EMAIL */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    type="email"
                                    name="email"
                                    label="Email"
                                    value={
                                        form.email
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* PASSWORD */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    type="password"
                                    name="password"
                                    label="Temporary Password"
                                    value={
                                        form.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* PHONE */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    name="phone"
                                    label="Phone Number"
                                    value={
                                        form.phone
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    inputProps={{
                                        maxLength: 10,
                                    }}
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* DEPARTMENT */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    select
                                    name="department"
                                    label="Department"
                                    value={
                                        form.department
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                >

                                    {DEPARTMENTS.map(
                                        (department) => (

                                            <MenuItem
                                                key={
                                                    department
                                                }
                                                value={
                                                    department
                                                }
                                            >
                                                {formatEnum(
                                                    department
                                                )}
                                            </MenuItem>

                                        )
                                    )}

                                </TextField>

                            </Grid>


                            {/* SPECIALIZATION */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    select
                                    name="specialization"
                                    label="Specialization"
                                    value={
                                        form.specialization
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                >

                                    {SPECIALIZATIONS.map(
                                        (
                                            specialization
                                        ) => (

                                            <MenuItem
                                                key={
                                                    specialization
                                                }
                                                value={
                                                    specialization
                                                }
                                            >
                                                {formatEnum(
                                                    specialization
                                                )}
                                            </MenuItem>

                                        )
                                    )}

                                </TextField>

                            </Grid>


                            {/* QUALIFICATION */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    name="qualification"
                                    label="Qualification"
                                    placeholder="MBBS, MD, MS..."
                                    value={
                                        form.qualification
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* EXPERIENCE */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 3,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    type="number"
                                    name="experienceYears"
                                    label="Experience (Years)"
                                    value={
                                        form.experienceYears
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    inputProps={{
                                        min: 0,
                                    }}
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* CONSULTATION FEE */}

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 3,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    type="number"
                                    name="consultationFee"
                                    label="Consultation Fee"
                                    value={
                                        form.consultationFee
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    inputProps={{
                                        min: 0,
                                        step: "0.01",
                                    }}
                                    disabled={
                                        creating
                                    }
                                />

                            </Grid>


                            {/* SUBMIT */}

                            <Grid
                                size={{
                                    xs: 12,
                                }}
                            >

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        mt: 1,
                                    }}
                                >

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        disabled={
                                            creating
                                        }
                                        startIcon={
                                            creating
                                                ? (
                                                    <CircularProgress
                                                        size={20}
                                                        color="inherit"
                                                    />
                                                )
                                                : (
                                                    <PersonAddIcon />
                                                )
                                        }
                                    >

                                        {creating
                                            ? "Creating..."
                                            : "Create Doctor"}

                                    </Button>

                                </Box>

                            </Grid>

                        </Grid>

                    </Box>

                </CardContent>

            </Card>


            {/* ==================================================
                DOCTOR LIST
            ================================================== */}

            <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                    mb: 2,
                }}
            >
                Existing Doctors
            </Typography>


            {/* ==================================================
                SEARCH / FILTER
            ================================================== */}

            <Stack
                direction={{
                    xs: "column",
                    md: "row",
                }}
                spacing={2}
                sx={{
                    mb: 3,
                }}
            >

                <TextField
                    fullWidth
                    label="Search doctors"
                    placeholder="Name, employee ID or qualification"
                    value={search}
                    onChange={(event) =>
                        setSearch(
                            event.target.value
                        )
                    }
                />


                <TextField
                    select
                    label="Department"
                    value={
                        filterDepartment
                    }
                    onChange={(event) =>
                        setFilterDepartment(
                            event.target.value
                        )
                    }
                    sx={{
                        minWidth: 210,
                    }}
                >

                    <MenuItem value="">
                        All departments
                    </MenuItem>


                    {DEPARTMENTS.map(
                        (department) => (

                            <MenuItem
                                key={
                                    department
                                }
                                value={
                                    department
                                }
                            >
                                {formatEnum(
                                    department
                                )}
                            </MenuItem>

                        )
                    )}

                </TextField>


                <TextField
                    select
                    label="Specialization"
                    value={
                        filterSpecialization
                    }
                    onChange={(event) =>
                        setFilterSpecialization(
                            event.target.value
                        )
                    }
                    sx={{
                        minWidth: 210,
                    }}
                >

                    <MenuItem value="">
                        All specializations
                    </MenuItem>


                    {SPECIALIZATIONS.map(
                        (
                            specialization
                        ) => (

                            <MenuItem
                                key={
                                    specialization
                                }
                                value={
                                    specialization
                                }
                            >
                                {formatEnum(
                                    specialization
                                )}
                            </MenuItem>

                        )
                    )}

                </TextField>


                <TextField
                    select
                    label="Page size"
                    value={
                        pageSize
                    }
                    onChange={(event) => {

                        setPageSize(
                            Number(
                                event.target.value
                            )
                        );

                        setPage(0);

                    }}
                    sx={{
                        minWidth: 130,
                    }}
                >

                    {[10, 20, 50].map(
                        (value) => (

                            <MenuItem
                                key={value}
                                value={value}
                            >
                                {value}
                            </MenuItem>

                        )
                    )}

                </TextField>

            </Stack>


            {/* ==================================================
                ERROR
            ================================================== */}

            {isError && (

                <Alert
                    severity="error"
                    sx={{
                        mb: 3,
                    }}
                >
                    {getErrorMessage(error)}
                </Alert>

            )}


            {/* ==================================================
                RESULT COUNT
            ================================================== */}

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                    mb: 2,
                }}
            >
                Showing {doctors.length} of{" "}
                {totalElements} doctors.
            </Typography>


            {/* ==================================================
                DOCTOR LIST
            ================================================== */}

            {doctors.length === 0 ? (

                <Card
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Typography
                            color="text.secondary"
                        >
                            No doctors found.
                        </Typography>

                    </CardContent>

                </Card>

            ) : (

                <Stack spacing={2}>

                    {doctors.map(
                        (doctor) => {

                            const doctorStatus =
                                getDoctorAccountStatus(
                                    doctor
                                );


                            const isActive =
                                doctorStatus ===
                                "ACTIVE";


                            return (

                                <Card
                                    key={
                                        doctor.id ||
                                        doctor.doctorId ||
                                        doctor.userId
                                    }
                                    elevation={0}
                                    sx={{
                                        border:
                                            "1px solid",
                                        borderColor:
                                            "divider",
                                        borderRadius: 3,
                                    }}
                                >

                                    <CardContent>

                                        <Stack
                                            direction={{
                                                xs: "column",
                                                md: "row",
                                            }}
                                            justifyContent="space-between"
                                            spacing={2}
                                        >

                                            {/* INFO */}

                                            <Box
                                                sx={{
                                                    flex: 1,
                                                }}
                                            >

                                                <Typography
                                                    variant="h6"
                                                    fontWeight={600}
                                                >
                                                    Dr.{" "}
                                                    {
                                                        doctor.fullName ||
                                                        doctor.name ||
                                                        "Doctor"
                                                    }
                                                </Typography>


                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    {
                                                        doctor.email ||
                                                        "-"
                                                    }
                                                </Typography>


                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    Department:{" "}
                                                    {
                                                        formatEnum(
                                                            doctor.department
                                                        )
                                                    }
                                                </Typography>


                                                {doctor.specialization && (

                                                    <Typography
                                                        color="text.secondary"
                                                    >
                                                        Specialization:{" "}
                                                        {
                                                            formatEnum(
                                                                doctor.specialization
                                                            )
                                                        }
                                                    </Typography>

                                                )}


                                                {doctorStatus && (

                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            mt: 1,
                                                            fontWeight: 600,
                                                            color:
                                                                isActive
                                                                    ? "success.main"
                                                                    : "error.main",
                                                        }}
                                                    >
                                                        Account Status:{" "}
                                                        {
                                                            formatEnum(
                                                                doctorStatus
                                                            )
                                                        }
                                                    </Typography>

                                                )}

                                            </Box>


                                            {/* ==================================================
                                                ACTIONS
                                            ================================================== */}

                                            {isActive && (

                                                <Stack
                                                    direction={{
                                                        xs: "column",
                                                        sm: "row",
                                                    }}
                                                    spacing={1}
                                                    alignSelf={{
                                                        xs: "stretch",
                                                        md: "flex-start",
                                                    }}
                                                >

                                                    <Button
                                                        color="error"
                                                        variant="outlined"
                                                        startIcon={
                                                            <DeleteIcon />
                                                        }
                                                        disabled={
                                                            deleting
                                                        }
                                                        onClick={() =>
                                                            handleDeleteDoctor(
                                                                doctor
                                                            )
                                                        }
                                                    >

                                                        {deleting
                                                            ? "Deactivating..."
                                                            : "Deactivate"}

                                                    </Button>

                                                </Stack>

                                            )}

                                        </Stack>

                                    </CardContent>

                                </Card>

                            );

                        }
                    )}

                </Stack>

            )}


            {/* ==================================================
                FETCHING
            ================================================== */}

            {!isLoading &&
                isFetching &&
                doctors.length > 0 && (

                    <Stack
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                        spacing={1}
                        sx={{
                            mt: 2,
                        }}
                    >

                        <CircularProgress
                            size={18}
                        />

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Updating results...
                        </Typography>

                    </Stack>

                )}


            {/* ==================================================
                PAGINATION
            ================================================== */}

            {!isError &&
                totalPages > 1 && (

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row",
                        }}
                        alignItems="center"
                        justifyContent="space-between"
                        spacing={2}
                        sx={{
                            mt: 4,
                        }}
                    >

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Page{" "}
                            {page + 1}{" "}
                            of{" "}
                            {totalPages}
                        </Typography>


                        <Pagination
                            count={
                                totalPages
                            }
                            page={
                                page + 1
                            }
                            onChange={
                                handlePageChange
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