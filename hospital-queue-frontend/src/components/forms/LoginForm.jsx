import {
    Button,
    Card,
    CardContent,
    CircularProgress,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    email: z.string().email("Invalid email"),

    password: z
        .string()
        .min(6, "Password must contain at least 6 characters"),
});

function LoginForm({ onSubmit, loading }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });

    return (
        <Card sx={{ width: 420 }}>
            <CardContent>

                <Typography
                    variant="h4"
                    align="center"
                    mb={4}
                >
                    Hospital Queue System
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <Stack spacing={3}>

                        <TextField
                            label="Email"
                            fullWidth
                            {...register("email")}
                            error={!!errors.email}
                            helperText={errors.email?.message}
                        />

                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            {...register("password")}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                        />

                        <Button
                            variant="contained"
                            type="submit"
                            disabled={loading}
                            size="large"
                        >
                            {loading ? (
                                <CircularProgress
                                    color="inherit"
                                    size={22}
                                />
                            ) : (
                                "Login"
                            )}
                        </Button>

                    </Stack>

                </form>

            </CardContent>
        </Card>
    );
}

export default LoginForm;