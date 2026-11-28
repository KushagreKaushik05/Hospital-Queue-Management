package com.kushagre.hospital_queue_system.dto.receptionist;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateReceptionistRequest {

    @NotBlank(message = "Full name is required")
    @Size(
            min = 2,
            max = 100,
            message = "Full name must be between 2 and 100 characters"
    )
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(
            min = 8,
            max = 100,
            message = "Password must be between 8 and 100 characters"
    )
    private String password;

    @NotBlank(message = "Phone number is required")
    @Size(
            min = 10,
            max = 15,
            message = "Phone number must be between 10 and 15 characters"
    )
    private String phone;

    @Size(
            max = 100,
            message = "Department cannot exceed 100 characters"
    )
    private String department;

    @Size(
            max = 20,
            message = "Counter number cannot exceed 20 characters"
    )
    private String counterNumber;
}