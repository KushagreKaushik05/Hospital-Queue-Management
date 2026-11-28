package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.entity.User;

public interface UserAccountService {

    void deactivateAccount(User user);

    void reactivateAccount(User user);

}