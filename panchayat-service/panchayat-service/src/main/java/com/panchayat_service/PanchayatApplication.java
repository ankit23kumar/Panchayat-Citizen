package com.panchayat_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.panchayat_service")
public class PanchayatApplication {

	public static void main(String[] args) {
		SpringApplication.run(PanchayatApplication.class, args);
	}

}
