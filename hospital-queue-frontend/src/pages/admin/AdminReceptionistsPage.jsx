import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Divider,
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

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    useEffect,
    useState,
} from "react";

import {
    useCreateReceptionist,
    useDeleteReceptionist,
    useSearchAdminReceptionists,
} from "@/hooks/admin/useAdminReceptionist";


// ============================================================
// CONSTANTS
// ============================================================

const PAGE_SIZE_OPTIONS = [
    10,
    20,
    50,
];

const ACCOUNT_STATUSES = [
    "ACTIVE",
    "INACTIVE",
];

const INITIAL_FORM = {
    fullName: "",
    email: "",
    password: "",
    phone: "",
    department: "",
    counterNumber: "",
};


// ============================================================
// HELPERS
// ============================================================

function formatEnum(value) {

    if (!value) {
        return "-";
    }

    return value
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(/\b\w/g, (letter) =>
            letter.toUpperCase()
        );
}


function getErrorMessage(error) {

    return (
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong."
    );
}


// ============================================================
// PAGE
// ============================================================

export default function AdminReceptionistsPage() {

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
    // SEARCH / FILTER
    // ========================================================

    const [
        search,
        setSearch,
    ] = useState("");

    const [
        department,
        setDepartment,
    ] = useState("");

    const [
        counterNumber,
        setCounterNumber,
    ] = useState("");

    const [
        accountStatus,
        setAccountStatus,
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
    // CREATE MUTATION
    // ========================================================

    const createMutation =
        useCreateReceptionist();


    // ========================================================
    // DELETE MUTATION
    // ========================================================

    const deleteMutation =
        useDeleteReceptionist();


    // ========================================================
    // FETCH RECEPTIONISTS
    // ========================================================

    const {
        data: receptionistResponse,
        isLoading,
        isFetching,
        error,
    } =
        useSearchAdminReceptionists({
            page,
            size: pageSize,
            search,
            department,
            counterNumber,
            accountStatus,
        });


    // ========================================================
    // RESPONSE DATA
    // ========================================================

    /*
     * Global wrapper is already removed by axiosClient.
     *
     * Therefore:
     *
     * receptionistResponse
     *
     * is:
     *
     * {
     *     content: [],
     *     page: 0,
     *     size: 10,
     *     totalElements: 5,
     *     totalPages: 1,
     *     first: true,
     *     last: true,
     *     empty: false
     * }
     */

    const receptionists =
        receptionistResponse?.content ??
        [];

    const totalPages =
        receptionistResponse?.totalPages ??
        0;

    const totalElements =
        receptionistResponse?.totalElements ??
        0;


    // ========================================================
    // RESET PAGE WHEN SEARCH / FILTER CHANGES
    // ========================================================

    useEffect(() => {

        setPage(0);

    }, [
        search,
        department,
        counterNumber,
        accountStatus,
        pageSize,
    ]);


    // ========================================================
    // FORM CHANGE
    // ========================================================

    function handleChange(event) {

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
    // SEARCH CHANGE
    // ========================================================

    function handleSearchChange(event) {

        setSearch(
            event.target.value
        );

        setSuccessMessage("");
        setErrorMessage("");
    }


    // ========================================================
    // CREATE RECEPTIONIST
    // ========================================================

    function handleSubmit(event) {

        event.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");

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
                form.department.trim(),

            counterNumber:
                form.counterNumber.trim(),
        };


        createMutation.mutate(
            payload,
            {
                onSuccess: () => {

                    setSuccessMessage(
                        "Receptionist account created successfully."
                    );

                    setForm(
                        INITIAL_FORM
                    );
                },

                onError: (mutationError) => {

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
    // DELETE / DEACTIVATE
    // ========================================================

    function handleDelete(
        receptionist
    ) {

        const receptionistId =
            receptionist?.id;

        if (!receptionistId) {
            return;
        }


        const confirmed =
            window.confirm(
                `Deactivate receptionist "${receptionist.fullName || receptionist.employeeId}"?`
            );


        if (!confirmed) {
            return;
        }


        setSuccessMessage("");
        setErrorMessage("");


        deleteMutation.mutate(
            receptionistId,
            {
                onSuccess: () => {

                    setSuccessMessage(
                        "Receptionist deactivated successfully."
                    );
                },

                onError: (mutationError) => {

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
    // CLEAR FILTERS
    // ========================================================

    function handleClearFilters() {

        setSearch("");
        setDepartment("");
        setCounterNumber("");
        setAccountStatus("");
        setPage(0);
    }


    // ========================================================
    // PAGE SIZE
    // ========================================================

    function handlePageSizeChange(
        event
    ) {

        setPageSize(
            Number(
                event.target.value
            )
        );

        setPage(0);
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
                    Receptionists
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{
                        mt: 0.5,
                    }}
                >
                    Create and manage receptionist accounts.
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
                CREATE RECEPTIONIST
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

                <CardContent>

                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{
                            mb: 3,
                        }}
                    >

                        <PersonAddIcon />

                        <Typography
                            variant="h6"
                            fontWeight={600}
                        >
                            Create Receptionist
                        </Typography>

                    </Stack>


                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                    >

                        <Grid
                            container
                            spacing={2}
                        >

                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    label="Full Name"
                                    name="fullName"
                                    value={
                                        form.fullName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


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
                                    label="Email"
                                    name="email"
                                    value={
                                        form.email
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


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
                                    label="Password"
                                    name="password"
                                    value={
                                        form.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    required
                                    label="Phone"
                                    name="phone"
                                    value={
                                        form.phone
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    label="Department"
                                    name="department"
                                    value={
                                        form.department
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


                            <Grid
                                size={{
                                    xs: 12,
                                    md: 6,
                                }}
                            >

                                <TextField
                                    fullWidth
                                    label="Counter Number"
                                    name="counterNumber"
                                    value={
                                        form.counterNumber
                                    }
                                    onChange={
                                        handleChange
                                    }
                                />

                            </Grid>


                            <Grid
                                size={12}
                            >

                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={
                                        <PersonAddIcon />
                                    }
                                    disabled={
                                        createMutation.isPending
                                    }
                                >

                                    {createMutation.isPending
                                        ? "Creating..."
                                        : "Create Receptionist"}

                                </Button>

                            </Grid>

                        </Grid>

                    </Box>

                </CardContent>

            </Card>


            {/* ==================================================
                SEARCH / FILTER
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

                <CardContent>

                    <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{
                            mb: 3,
                        }}
                    >
                        Search & Filters
                    </Typography>


                    <Grid
                        container
                        spacing={2}
                    >

                        {/* SEARCH */}

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >

                            <TextField
                                fullWidth
                                label="Search"
                                placeholder="Name, email, phone, employee ID..."
                                value={search}
                                onChange={
                                    handleSearchChange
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
                                label="Department"
                                placeholder="e.g. OPD"
                                value={department}
                                onChange={(event) =>
                                    setDepartment(
                                        event.target.value
                                    )
                                }
                            />

                        </Grid>


                        {/* COUNTER */}

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >

                            <TextField
                                fullWidth
                                label="Counter Number"
                                placeholder="e.g. 2"
                                value={counterNumber}
                                onChange={(event) =>
                                    setCounterNumber(
                                        event.target.value
                                    )
                                }
                            />

                        </Grid>


                        {/* ACCOUNT STATUS */}

                        <Grid
                            size={{
                                xs: 12,
                                md: 6,
                            }}
                        >

                            <FormControl
                                fullWidth
                            >

                                <InputLabel>
                                    Account Status
                                </InputLabel>

                                <Select
                                    label="Account Status"
                                    value={
                                        accountStatus
                                    }
                                    onChange={(event) =>
                                        setAccountStatus(
                                            event.target.value
                                        )
                                    }
                                >

                                    <MenuItem value="">
                                        All
                                    </MenuItem>

                                    {ACCOUNT_STATUSES.map(
                                        (status) => (
                                            <MenuItem
                                                key={status}
                                                value={status}
                                            >
                                                {formatEnum(
                                                    status
                                                )}
                                            </MenuItem>
                                        )
                                    )}

                                </Select>

                            </FormControl>

                        </Grid>


                        {/* CLEAR */}

                        <Grid
                            size={12}
                        >

                            <Button
                                variant="outlined"
                                onClick={
                                    handleClearFilters
                                }
                            >
                                Clear Filters
                            </Button>

                        </Grid>

                    </Grid>

                </CardContent>

            </Card>


            {/* ==================================================
                LIST HEADER
            ================================================== */}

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
                sx={{
                    mb: 2,
                }}
            >

                <Box>

                    <Typography
                        variant="h6"
                        fontWeight={600}
                    >
                        Receptionist List
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        {totalElements} receptionist
                        {totalElements === 1
                            ? ""
                            : "s"} found
                    </Typography>

                </Box>


                <FormControl
                    size="small"
                    sx={{
                        minWidth: 120,
                    }}
                >

                    <InputLabel>
                        Page Size
                    </InputLabel>

                    <Select
                        label="Page Size"
                        value={pageSize}
                        onChange={
                            handlePageSizeChange
                        }
                    >

                        {PAGE_SIZE_OPTIONS.map(
                            (size) => (
                                <MenuItem
                                    key={size}
                                    value={size}
                                >
                                    {size}
                                </MenuItem>
                            )
                        )}

                    </Select>

                </FormControl>

            </Stack>


            {/* ==================================================
                LOADING
            ================================================== */}

            {isLoading && (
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
                            alignItems="center"
                            justifyContent="center"
                            spacing={2}
                            sx={{
                                py: 6,
                            }}
                        >

                            <CircularProgress />

                            <Typography
                                color="text.secondary"
                            >
                                Loading receptionists...
                            </Typography>

                        </Stack>

                    </CardContent>

                </Card>
            )}


            {/* ==================================================
                ERROR
            ================================================== */}

            {!isLoading && error && (
                <Alert severity="error">
                    {getErrorMessage(error)}
                </Alert>
            )}


            {/* ==================================================
                RECEPTIONIST LIST
            ================================================== */}

            {!isLoading &&
                !error &&
                receptionists.length === 0 && (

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
                                No receptionists found
                                for the selected
                                search/filter criteria.
                            </Typography>

                        </CardContent>

                    </Card>
                )}


            {!isLoading &&
                !error &&
                receptionists.length > 0 && (

                    <Stack spacing={2}>

                        {receptionists.map(
                            (receptionist) => (

                                <Card
                                    key={
                                        receptionist.id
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
                                            spacing={3}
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
                                                    {
                                                        receptionist.fullName ||
                                                        "Receptionist"
                                                    }
                                                </Typography>


                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    {
                                                        receptionist.email ||
                                                        "-"
                                                    }
                                                </Typography>


                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    Phone:{" "}
                                                    {
                                                        receptionist.phone ||
                                                        "-"
                                                    }
                                                </Typography>


                                                <Divider
                                                    sx={{
                                                        my: 2,
                                                    }}
                                                />


                                                <Grid
                                                    container
                                                    spacing={2}
                                                >

                                                    <Grid
                                                        size={{
                                                            xs: 12,
                                                            sm: 6,
                                                            md: 4,
                                                        }}
                                                    >

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Employee ID
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {
                                                                receptionist.employeeId ||
                                                                "-"
                                                            }
                                                        </Typography>

                                                    </Grid>


                                                    <Grid
                                                        size={{
                                                            xs: 12,
                                                            sm: 6,
                                                            md: 4,
                                                        }}
                                                    >

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Department
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {
                                                                receptionist.department ||
                                                                "-"
                                                            }
                                                        </Typography>

                                                    </Grid>


                                                    <Grid
                                                        size={{
                                                            xs: 12,
                                                            sm: 6,
                                                            md: 4,
                                                        }}
                                                    >

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Counter
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={500}
                                                        >
                                                            {
                                                                receptionist.counterNumber ||
                                                                "-"
                                                            }
                                                        </Typography>

                                                    </Grid>


                                                    <Grid
                                                        size={{
                                                            xs: 12,
                                                            sm: 6,
                                                            md: 4,
                                                        }}
                                                    >

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Account Status
                                                        </Typography>

                                                        <Typography
                                                            fontWeight={600}
                                                            sx={{
                                                                color:
                                                                    receptionist.accountStatus ===
                                                                    "ACTIVE"
                                                                        ? "success.main"
                                                                        : "error.main",
                                                            }}
                                                        >
                                                            {formatEnum(
                                                                receptionist.accountStatus
                                                            )}
                                                        </Typography>

                                                    </Grid>

                                                </Grid>

                                            </Box>


                                            {/* ACTIONS */}

                                            <Stack
                                                direction={{
                                                    xs: "column",
                                                    sm: "row",
                                                    md: "column",
                                                }}
                                                spacing={1}
                                                alignSelf={{
                                                    xs: "stretch",
                                                    md: "flex-start",
                                                }}
                                            >

                                                {receptionist.accountStatus ===
                                                    "ACTIVE" && (

                                                        <Button
                                                            color="error"
                                                            variant="outlined"
                                                            startIcon={
                                                                <DeleteIcon />
                                                            }
                                                            disabled={
                                                                deleteMutation.isPending
                                                            }
                                                            onClick={() =>
                                                                handleDelete(
                                                                    receptionist
                                                                )
                                                            }
                                                        >
                                                            {deleteMutation.isPending
                                                                ? "Deactivating..."
                                                                : "Deactivate"}
                                                        </Button>

                                                    )}

                                            </Stack>

                                        </Stack>

                                    </CardContent>

                                </Card>
                            )
                        )}

                    </Stack>
                )}


            {/* ==================================================
                FETCHING INDICATOR
            ================================================== */}

            {!isLoading &&
                isFetching &&
                receptionists.length > 0 && (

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

            {!isLoading &&
                !error &&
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
                            count={totalPages}
                            page={page + 1}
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