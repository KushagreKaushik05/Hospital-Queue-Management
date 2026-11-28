package com.kushagre.hospital_queue_system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HospitalQueueSystemApplication {
	static {
		System.out.println("<<<<<<<<<<<< NEW APPLICATION >>>>>>>>>>>>");
	}


	public static void main(String[] args) {
		SpringApplication.run(HospitalQueueSystemApplication.class, args);
	}

}
