import { useMemo } from "react";

import {
    useMyAppointments,
} from "@/hooks/patient/useMyAppointments";


// ============================================================
// QUEUE STATUSES
// ============================================================

const QUEUE_STATUSES = [
    "CHECKED_IN",
    "WAITING",
    "IN_QUEUE",
    "IN_CONSULTATION",
];


// ============================================================
// GET TODAY
// ============================================================

function getTodayLocalDate() {

    const today = new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// ============================================================
// GET APPOINTMENT DATE TIME
// ============================================================

function getAppointmentDateTime(
    appointment
) {

    if (
        !appointment.appointmentDate ||
        !appointment.appointmentTime
    ) {
        return Number.MAX_SAFE_INTEGER;
    }

    return new Date(
        `${appointment.appointmentDate}T${appointment.appointmentTime}`
    ).getTime();
}


// ============================================================
// HOOK
// ============================================================

export function useMyQueue() {

    const {
        data: appointments = [],
        isLoading,
        isError,
    } = useMyAppointments();


    const queue = useMemo(() => {

        const today =
            getTodayLocalDate();


        // ====================================================
        // FIND TODAY'S ACTIVE QUEUE
        // ====================================================

        const queueAppointments =
            appointments
                .filter(
                    (appointment) =>
                        appointment.appointmentDate ===
                        today
                        &&
                        QUEUE_STATUSES.includes(
                            appointment.status
                        )
                )
                .sort(
                    (a, b) =>
                        getAppointmentDateTime(a) -
                        getAppointmentDateTime(b)
                );


        // ====================================================
        // FIND CURRENT PATIENT
        // ====================================================

        const currentAppointment =
            queueAppointments.find(
                (appointment) =>
                    QUEUE_STATUSES.includes(
                        appointment.status
                    )
            );


        /*
         * The patient may have appointments today
         * which are still BOOKED but has not checked in.
         *
         * In that case they are NOT in the queue yet.
         */

        if (!currentAppointment) {

            return null;

        }


        // ====================================================
        // POSITION
        // ====================================================

        const queuePosition =
            queueAppointments.findIndex(
                (appointment) =>
                    appointment.appointmentNumber ===
                    currentAppointment.appointmentNumber
            ) + 1;


        if (queuePosition <= 0) {

            return null;

        }


        const patientsAhead =
            queuePosition - 1;


        return {

            appointmentNumber:
            currentAppointment.appointmentNumber,

            doctorId:
            currentAppointment.doctorId,

            doctorName:
            currentAppointment.doctorName,

            status:
            currentAppointment.status,

            appointmentDate:
            currentAppointment.appointmentDate,

            appointmentTime:
            currentAppointment.appointmentTime,

            queuePosition,

            patientsAhead,

            totalInQueue:
            queueAppointments.length,

        };

    }, [appointments]);


    return {

        data: queue,

        isLoading,

        isError,

    };
}