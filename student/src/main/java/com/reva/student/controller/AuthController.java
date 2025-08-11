package com.reva.student.controller;

import com.reva.student.model.User;
import com.reva.student.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:5173") 
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signup")
    public String register(@RequestBody User user) {
        boolean success = authService.register(user);
        return success ? "Signup successful" : "User already exists";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        boolean success = authService.login(user);
        return success ? "Login successful" : "Invalid credentials";
    }
}
