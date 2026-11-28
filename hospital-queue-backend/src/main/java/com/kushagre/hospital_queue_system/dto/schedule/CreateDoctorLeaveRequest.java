        package com.kushagre.hospital_queue_system.dto.schedule;

        import jakarta.validation.constraints.FutureOrPresent;
        import jakarta.validation.constraints.NotBlank;
        import jakarta.validation.constraints.NotNull;
        import jakarta.validation.constraints.Size;

        import java.time.LocalDate;

        public record CreateDoctorLeaveRequest(

                @NotNull(message = "Leave date is required.")
                @FutureOrPresent(message = "Leave date cannot be in the past.")
                LocalDate leaveDate,

                @NotBlank(message = "Reason is required.")
                @Size(max = 255, message = "Reason cannot exceed 255 characters.")
                String reason
        ) {
        }