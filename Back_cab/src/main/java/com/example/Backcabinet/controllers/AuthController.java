package com.example.Backcabinet.controllers;

import com.example.Backcabinet.dtos.LoginRequest;
import com.example.Backcabinet.dtos.RegisterRequest;
import com.example.Backcabinet.entities.Role;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.entities.enums.RoleName;
import com.example.Backcabinet.repo.RoleRepository;
import com.example.Backcabinet.repo.UserRepository;
import com.example.Backcabinet.service.JwtUtil;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/auth")
@EnableAsync
//@CrossOrigin(origins ="*")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(AuthenticationManager authenticationManager, JwtUtil jwtUtil,
                          UserRepository userRepository, RoleRepository roleRepository,
                          PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) {
        try {
            String username = loginRequest.getUsername();
            String password = loginRequest.getPassword();
            Users user = userRepository.findByUsername(username).orElse(null);
            if (user == null ) {
                return ResponseEntity.badRequest().body("Votre compte  n'existe pas.");
            }

            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password)
            );

            String token = jwtUtil.generateToken(username);
            String refreshToken = jwtUtil.generateRefreshToken(username);
            Cookie cookie = new Cookie("jwt", token);
            cookie.setHttpOnly(true);
            cookie.setSecure(false);
            cookie.setPath("/");
            cookie.setMaxAge(60 * 60 * 24);

            response.addCookie(cookie);

            return ResponseEntity.ok(Map.of(
                    "accessToken", token,
                    "roles",user.getRoles(),
                    "refreshToken", refreshToken
            ));
        } catch (AuthenticationException e) {
            return ResponseEntity.status(401).body("Invalid username or password");
        }
    }
    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletResponse response) {
        Cookie cookie = new Cookie("jwt", "");
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);

        response.addCookie(cookie);
        return ResponseEntity.ok("Déconnexion réussie !");
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username is already taken");
        }
        if (userRepository.findByIdentifiant(request.getIdentifiant()).isPresent()) {
            return ResponseEntity.badRequest().body("Identifiant is already taken");
        }
        RoleName roleName;
        try {
            roleName = RoleName.valueOf(request.getRole());
        } catch (IllegalArgumentException | NullPointerException e) {
            roleName = RoleName.ROLE_AGENT;
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        Users user = new Users();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRoles(Set.of(role));
        user.setNom(request.getNom());
        user.setCnrps(request.getCnrps());
        user.setPrenom(request.getPrenom());
        user.setPhone(request.getPhone());
        user.setEmail(request.getUsername());
        user.setIdentifiant(request.getIdentifiant());
        user.setAge(request.getAge());
        user.setMchronique(request.getMchronique());

        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully. Please check your email for verification.");
    }







    @GetMapping("/logout-success")
    public ResponseEntity<String> logoutSuccess() {
        return ResponseEntity.ok("Déconnexion réussie !");
    }
}
