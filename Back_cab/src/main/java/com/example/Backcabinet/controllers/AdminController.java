package com.example.Backcabinet.controllers;



import com.example.Backcabinet.dtos.PasswordChangeRequest;
import com.example.Backcabinet.dtos.RegisterRequest;
import com.example.Backcabinet.dtos.UsersPageResponse;
import com.example.Backcabinet.entities.Role;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.entities.enums.RoleName;
import com.example.Backcabinet.repo.RoleRepository;
import com.example.Backcabinet.repo.UserRepository;
import com.example.Backcabinet.service.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.*;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    public AdminController( JwtUtil jwtUtil,
                            UserRepository userRepository, RoleRepository roleRepository,
                            PasswordEncoder passwordEncoder) {
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }
    @GetMapping("/me")
    public ResponseEntity<String> getUserEmail(HttpServletRequest request) {
        return Arrays.stream(request.getCookies())
                .filter(cookie -> "jwt".equals(cookie.getName()))
                .findFirst()
                .map(cookie -> ResponseEntity.ok(jwtUtil.extractUsername(cookie.getValue())))
                .orElse(ResponseEntity.status(401).body("Non authentifié"));
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username is already taken");
        }

        RoleName roleName;
        try {
            roleName = RoleName.valueOf(request.getRole());
        } catch (IllegalArgumentException | NullPointerException e) {
            roleName = RoleName.ROLE_AGENT;
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found"));
        if (roleName == RoleName.ROLE_AGENT) {
            if (request.getIdentifiant() == null || request.getIdentifiant().isEmpty()) {
                return ResponseEntity.badRequest().body("Identifiant is required for ROLE_AGENT");
            }
            if (userRepository.findByIdentifiant(request.getIdentifiant()).isPresent()) {
                return ResponseEntity.badRequest().body("Identifiant is already taken");
            }
        } else {
            if (request.getIdentifiant() != null && !request.getIdentifiant().isEmpty()) {
                return ResponseEntity.badRequest().body("Identifiant is only allowed for ROLE_AGENT");
            }
        }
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
    @GetMapping("/users")
    @Transactional
    public ResponseEntity<UsersPageResponse> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Role role = roleRepository.findByName(RoleName.ROLE_AGENT).orElseThrow();
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        Page<Users> usersPage = userRepository.findAllByRoles(role, pageable);

        UsersPageResponse response = new UsersPageResponse();
        response.setContent(usersPage.getContent());
        response.setCurrentPage(usersPage.getNumber());
        response.setTotalPages(usersPage.getTotalPages());
        response.setTotalElements(usersPage.getTotalElements());

        return ResponseEntity.ok(response);
    }
    @GetMapping("/userspatient")
    @Transactional
    public ResponseEntity<List<Users>> getAllUserspatient() {

        Role role = roleRepository.findByName(RoleName.ROLE_AGENT).orElseThrow();

        List<Users> usersPage = userRepository.findUsersByRoles(role);



        return ResponseEntity.ok(usersPage);
    }
    @GetMapping("/usersmedecin")
    @Transactional
    public ResponseEntity<UsersPageResponse> getAllUsersBYROLE(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        Role role = roleRepository.findByName(RoleName.ROLE_MEDECIN).orElseThrow();
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        Page<Users> usersPage = userRepository.findAllByRoles(role, pageable);

        UsersPageResponse response = new UsersPageResponse();
        response.setContent(usersPage.getContent());
        response.setCurrentPage(usersPage.getNumber());
        response.setTotalPages(usersPage.getTotalPages());
        response.setTotalElements(usersPage.getTotalElements());

        return ResponseEntity.ok(response);
    }
    @GetMapping("/users/{email}")
    public ResponseEntity<?> getUserById(@PathVariable String email) {
        return userRepository.findByUsername(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody RegisterRequest request) {
        return userRepository.findById(id).map(user -> {
            user.setNom(request.getNom());
            user.setPrenom(request.getPrenom());
            user.setPhone(request.getPhone());
            user.setAge(request.getAge());
            user.setMchronique(request.getMchronique());
            user.setCnrps(request.getCnrps());
            userRepository.save(user);
            return ResponseEntity.ok("User updated successfully.");
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        return userRepository.findById(id).map(user -> {
            userRepository.delete(user);
            return ResponseEntity.ok("User deleted successfully.");
        }).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping("/users/change-password")
    public ResponseEntity<?> changePassword(@RequestBody PasswordChangeRequest request, Principal principal) {
        Optional<Users> users = userRepository.findByUsername(principal.getName());
        if (!passwordEncoder.matches(request.getCurrentPassword(), users.get().getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Mot de passe actuel incorrect");
        }

        users.get().setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(users.get());
        return ResponseEntity.ok("Mot de passe changé avec succès");
    }
}

