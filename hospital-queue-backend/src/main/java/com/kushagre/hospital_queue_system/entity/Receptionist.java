package com.kushagre.hospital_queue_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "receptionists",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_receptionist_user",
                        columnNames = "user_id"
                ),
                @UniqueConstraint(
                        name = "uk_receptionist_employee_id",
                        columnNames = "employee_id"
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Receptionist extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "user_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_receptionist_user")
    )
    private User user;

    @Column(
            name = "employee_id",
            nullable = false,
            unique = true,
            length = 30
    )
    private String employeeId;

    @Column(
            name = "department",
            length = 100
    )
    private String department;

    @Column(
            name = "counter_number",
            length = 20
    )
    private String counterNumber;
}