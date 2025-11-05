package com.example.Backcabinet.service;

import com.example.Backcabinet.entities.Role;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.entities.enums.RoleName;
import com.example.Backcabinet.repo.RoleRepository;
import com.example.Backcabinet.repo.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;

@Service
public class ServiceUser {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public ServiceUser(RoleRepository roleRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Role createRoleIfNotExist(RoleName roleName) {
        return roleRepository.findByName(roleName).orElseGet(() -> {
            Role role = new Role(roleName);
            return roleRepository.save(role);
        });
    }

    public void createAdminIfNotExist() {
        if (userRepository.findByUsername("admin@gmail.com").isEmpty()) {
            Users admin = new Users();
            admin.setUsername("admin@gmail.com");
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN)
                    .orElseThrow(() -> new RuntimeException("Rôle ADMIN non trouvé"));
            Set<Role> roles = new HashSet<>();
            roles.add(adminRole);
            admin.setRoles(roles);
            userRepository.save(admin);
            System.out.println("Admin user created successfully");

        }else {
            System.out.println("Admin user already exists");

        }
    }

}
