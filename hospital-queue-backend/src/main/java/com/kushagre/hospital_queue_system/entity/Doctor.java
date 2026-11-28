package com.kushagre.hospital_queue_system.entity;


import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="doctors")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Doctor extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false ,unique = true)
    private String employeeId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Specialization specialization;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Department department;

    @Column(nullable = false)
    private String qualification;

    @Column(nullable = false)
    private Integer experienceYears;

    @Column(nullable = false , precision = 10, scale = 2)
    private BigDecimal consultationFee;

//    @Column(nullable = false)
//    private LocalDateTime createdAt;
//
//    @Column(nullable = false)
//    private LocalDateTime updatedAt;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id",nullable = false,unique = true)
    private User user;

//    @OneToMany(
//            mappedBy = "doctor",
//            fetch = FetchType.LAZY
//    )
//    private List<Appointment> appointments = new ArrayList<>();

//    @PrePersist
//    public void onCreate(){
//        createdAt=LocalDateTime.now();
//        updatedAt=LocalDateTime.now();
//    }
//
//    @PreUpdate
//    public void onUpdate(){
//        updatedAt=LocalDateTime.now();
//    }

}
