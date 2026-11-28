package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.entity.Admin;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;

public interface CurrentUserService {

    User getCurrentUser();

    Patient getCurrentPatient();

    Doctor getCurrentDoctor();

    Receptionist getCurrentReceptionist();

    Admin getCurrentAdmin();

}