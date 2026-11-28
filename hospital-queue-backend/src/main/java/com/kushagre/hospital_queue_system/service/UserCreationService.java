package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.entity.User;

public interface UserCreationService {

    User createUser(UserCreationRequest request);

}