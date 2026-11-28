import {
    Box,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
} from "@mui/material";

const STATUS_OPTIONS = [
    { value: "ALL", label: "All Statuses" },
    { value: "BOOKED", label: "Booked" },
    { value: "CONFIRMED", label: "Confirmed" },
    { value: "CHECKED_IN", label: "Checked In" },
    { value: "IN_QUEUE", label: "In Queue" },
    { value: "IN_CONSULTATION", label: "In Consultation" },
    { value: "COMPLETED", label: "Completed" },
    { value: "CANCELLED", label: "Cancelled" },
    { value: "NO_SHOW", label: "No Show" },
];

export default function DoctorAppointmentFilters({
                                                     search,
                                                     status,
                                                     onSearchChange,
                                                     onStatusChange,
                                                 }) {
    return (
        <Box
            sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3,
            }}
        >
            <TextField
                label="Search patient or appointment"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                sx={{
                    minWidth: {
                        xs: "100%",
                        sm: 320,
                    },
                }}
                size="small"
            />

            <FormControl
                size="small"
                sx={{
                    minWidth: {
                        xs: "100%",
                        sm: 200,
                    },
                }}
            >
                <InputLabel>Status</InputLabel>

                <Select
                    value={status}
                    label="Status"
                    onChange={(event) => onStatusChange(event.target.value)}
                >
                    {STATUS_OPTIONS.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
    );
}