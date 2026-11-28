import axiosClient from "@/api/axiosClient";

/**
 * Get the currently authenticated patient's queue position.
 *
 * Backend:
 * GET /api/queue/my
 *
 * Returns:
 * {
 *   appointmentNumber,
 *   patientId,
 *   patientName,
 *   queuePosition,
 *   appointmentTime,
 *   estimatedWaitingMinutes,
 *   reasonForVisit
 * }
 */
export const getMyQueuePosition = async () => {
    const response = await axiosClient.get(
        "/queue/my"
    );

    return response.data;
};