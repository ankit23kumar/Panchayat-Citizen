package com.panchayat_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.MessageSource;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import java.util.Locale;
@CrossOrigin(origins = "http://localhost:5173")  
@RestController
public class WelcomeController {

    @Autowired
    private MessageSource messageSource;

    @GetMapping("/welcome")
    public String getWelcomeMessage(@RequestHeader(name = "Accept-Language", required = false) Locale locale) {
        return messageSource.getMessage("greeting", null, locale);
    }
}
