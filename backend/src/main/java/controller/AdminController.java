
package com.shivgarjan.backend.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(
    origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    },
    allowCredentials = "true"
)
public class AdminController {

    private final AuthenticationManager authenticationManager;

    private final SecurityContextRepository securityContextRepository =
            new HttpSessionSecurityContextRepository();

    public AdminController(
            AuthenticationManager authenticationManager) {
        this.authenticationManager = authenticationManager;
    }

    // Check Admin Authentication
    @GetMapping("/test")
    public String testAdminApi() {
        return "Admin API Working Successfully!";
    }

    // Admin Login
    @PostMapping("/login")
    public ResponseEntity<?> loginAdmin(
            @RequestBody Map<String, String> loginData,
            HttpServletRequest request,
            HttpServletResponse response) {

        String username = loginData.get("username");
        String password = loginData.get("password");

        if (username == null || password == null) {
            return ResponseEntity.badRequest()
                    .body("Username and password required");
        }

        try {
            Authentication authentication =
                    authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                            username, password
                        )
                    );

            SecurityContext context =
                    SecurityContextHolder.createEmptyContext();

            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);

            securityContextRepository.saveContext(
                    context, request, response
            );

            return ResponseEntity.ok("Login Successful!");

        } catch (Exception exception) {
            SecurityContextHolder.clearContext();

            return ResponseEntity.status(401)
                    .body("Invalid Username or Password!");
        }
    }

    // Admin Logout
    @PostMapping("/logout")
    public ResponseEntity<?> logoutAdmin(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) {

        new SecurityContextLogoutHandler()
                .logout(request, response, authentication);

        return ResponseEntity.ok("Logout Successful!");
    }
}
