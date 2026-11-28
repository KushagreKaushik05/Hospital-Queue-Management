import {
    Navigate,
    Route,
    Routes,
} from "react-router-dom";


// ============================================================
// AUTH
// ============================================================

import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";


// ============================================================
// LAYOUT
// ============================================================

import MainLayout from "@/components/layout/MainLayout";


// ============================================================
// ROUTES
// ============================================================

import ProtectedRoute from "@/routes/ProtectedRoute";
import ROUTES from "@/constants/routes";


// ============================================================
// COMMON
// ============================================================

import NotFound from "@/pages/NotFound";


// ============================================================
// ADMIN
// ============================================================

import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminUsersPage from "@/pages/admin/AdminUsersPage";
import AdminDoctorsPage from "@/pages/admin/AdminDoctorsPage";
import AdminReceptionistsPage from "@/pages/admin/AdminReceptionistsPage";


// ============================================================
// DOCTOR
// ============================================================

import DoctorDashboard from "@/pages/doctor/DoctorDashboard";
import DoctorAppointmentsPage from "@/pages/doctor/DoctorAppointmentsPage";
import DoctorProfilePage from "@/pages/doctor/DoctorProfilePage";
import DoctorLeavesPage from "@/pages/doctor/DoctorLeavesPage";
import DoctorSchedulePage from "@/pages/doctor/DoctorSchedulePage";


// ============================================================
// PATIENT
// ============================================================

import PatientDashboard from "@/pages/patient/PatientDashboard";
import ProfilePage from "@/pages/patient/ProfilePage";
import BookAppointmentPage from "@/pages/patient/BookAppointmentPage";
import AppointmentHistoryPage from "@/pages/patient/AppointmentHistoryPage";
import UpcomingAppointmentsPage from "@/pages/patient/UpcomingAppointmentsPage";
import AppointmentDetailsPage from "@/pages/patient/AppointmentDetailsPage";


// ============================================================
// RECEPTIONIST
// ============================================================

import ReceptionistDashboard from "@/pages/receptionist/ReceptionistDashboard";
import ReceptionistAppointmentsPage from "@/pages/receptionist/ReceptionistAppointmentsPage";
import ReceptionistQueuePage from "@/pages/receptionist/ReceptionistQueuePage";


function AppRouter() {

    return (

        <Routes>

            {/* =====================================================
                ROOT
            ===================================================== */}

            <Route
                path={ROUTES.ROOT}
                element={
                    <Navigate
                        to={ROUTES.LOGIN}
                        replace
                    />
                }
            />


            {/* =====================================================
                PUBLIC
            ===================================================== */}

            <Route
                path={ROUTES.LOGIN}
                element={
                    <LoginPage />
                }
            />


            <Route
                path={ROUTES.REGISTER}
                element={
                    <RegisterPage />
                }
            />


            {/* =====================================================
                ADMIN
            ===================================================== */}

            <Route
                path={ROUTES.ADMIN}
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "ADMIN",
                        ]}
                    >
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={
                        <AdminDashboard />
                    }
                />


                <Route
                    path="users"
                    element={
                        <AdminUsersPage />
                    }
                />


                <Route
                    path="doctors"
                    element={
                        <AdminDoctorsPage />
                    }
                />


                <Route
                    path="receptionists"
                    element={
                        <AdminReceptionistsPage />
                    }
                />

            </Route>


            {/* =====================================================
                DOCTOR
            ===================================================== */}

            <Route
                path={ROUTES.DOCTOR}
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "DOCTOR",
                        ]}
                    >
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={
                        <DoctorDashboard />
                    }
                />


                <Route
                    path="appointments"
                    element={
                        <DoctorAppointmentsPage />
                    }
                />


                <Route
                    path="profile"
                    element={
                        <DoctorProfilePage />
                    }
                />


                <Route
                    path="schedule"
                    element={
                        <DoctorSchedulePage />
                    }
                />


                <Route
                    path="leaves"
                    element={
                        <DoctorLeavesPage />
                    }
                />

            </Route>


            {/* =====================================================
                PATIENT
            ===================================================== */}

            <Route
                path={ROUTES.PATIENT}
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "PATIENT",
                        ]}
                    >
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={
                        <PatientDashboard />
                    }
                />


                <Route
                    path="profile"
                    element={
                        <ProfilePage />
                    }
                />


                <Route
                    path="book"
                    element={
                        <BookAppointmentPage />
                    }
                />


                <Route
                    path="history"
                    element={
                        <AppointmentHistoryPage />
                    }
                />


                <Route
                    path="upcoming"
                    element={
                        <UpcomingAppointmentsPage />
                    }
                />


                <Route
                    path="appointments/:appointmentNumber"
                    element={
                        <AppointmentDetailsPage />
                    }
                />

            </Route>


            {/* =====================================================
                RECEPTIONIST
            ===================================================== */}

            <Route
                path={ROUTES.RECEPTIONIST}
                element={
                    <ProtectedRoute
                        allowedRoles={[
                            "RECEPTIONIST",
                        ]}
                    >
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={
                        <ReceptionistDashboard />
                    }
                />


                <Route
                    path="appointments"
                    element={
                        <ReceptionistAppointmentsPage />
                    }
                />


                <Route
                    path="queue"
                    element={
                        <ReceptionistQueuePage />
                    }
                />

            </Route>


            {/* =====================================================
                NOT FOUND
            ===================================================== */}

            <Route
                path="*"
                element={
                    <NotFound />
                }
            />

        </Routes>

    );
}


export default AppRouter;