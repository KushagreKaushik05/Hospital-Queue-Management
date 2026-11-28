package com.kushagre.hospital_queue_system.service.workflow;

import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.InvalidAppointmentTransitionException;
import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.EnumSet;
import java.util.Map;
import java.util.Set;

@Component
public class AppointmentStateMachine {

    private final Map<
            AppointmentStatus,
            Set<AppointmentStatus>
            > transitions =
            new EnumMap<>(AppointmentStatus.class);


    public AppointmentStateMachine() {

        // ========================================================
        // BOOKED
        // ========================================================

        /*
         * BOOKED is the confirmed/active booking state.
         *
         * There is NO separate CONFIRMED status in this system.
         */
        transitions.put(
                AppointmentStatus.BOOKED,
                EnumSet.of(
                        AppointmentStatus.CHECKED_IN,
                        AppointmentStatus.CANCELLED,
                        AppointmentStatus.NO_SHOW
                )
        );


        // ========================================================
        // CHECKED IN
        // ========================================================

        transitions.put(
                AppointmentStatus.CHECKED_IN,
                EnumSet.of(
                        AppointmentStatus.WAITING,
                        AppointmentStatus.CANCELLED,
                        AppointmentStatus.NO_SHOW
                )
        );


        // ========================================================
        // WAITING
        // ========================================================

        transitions.put(
                AppointmentStatus.WAITING,
                EnumSet.of(
                        AppointmentStatus.IN_CONSULTATION,
                        AppointmentStatus.CANCELLED,
                        AppointmentStatus.NO_SHOW
                )
        );


        // ========================================================
        // IN CONSULTATION
        // ========================================================

        transitions.put(
                AppointmentStatus.IN_CONSULTATION,
                EnumSet.of(
                        AppointmentStatus.COMPLETED
                )
        );


        // ========================================================
        // TERMINAL STATES
        // ========================================================

        transitions.put(
                AppointmentStatus.COMPLETED,
                EnumSet.noneOf(
                        AppointmentStatus.class
                )
        );

        transitions.put(
                AppointmentStatus.CANCELLED,
                EnumSet.noneOf(
                        AppointmentStatus.class
                )
        );

        transitions.put(
                AppointmentStatus.NO_SHOW,
                EnumSet.noneOf(
                        AppointmentStatus.class
                )
        );
    }


    // ============================================================
    // VALIDATE TRANSITION
    // ============================================================

    public void validateTransition(
            AppointmentStatus currentStatus,
            AppointmentStatus newStatus
    ) {

        if (currentStatus == null) {

            throw new InvalidAppointmentTransitionException(
                    "Current appointment status cannot be null."
            );
        }

        if (newStatus == null) {

            throw new InvalidAppointmentTransitionException(
                    "New appointment status cannot be null."
            );
        }

        Set<AppointmentStatus> allowed =
                transitions.get(currentStatus);

        if (
                allowed == null
                        || !allowed.contains(newStatus)
        ) {

            throw new InvalidAppointmentTransitionException(
                    "Invalid appointment status transition from "
                            + currentStatus
                            + " to "
                            + newStatus
            );
        }
    }
}