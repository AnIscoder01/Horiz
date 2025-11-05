package com.example.Backcabinet.configs;

import com.example.Backcabinet.entities.enums.RoleName;
import com.example.Backcabinet.service.ServiceUser;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer implements CommandLineRunner {
    private final ServiceUser userService;


    public DataInitializer(ServiceUser userService) {
        this.userService = userService;
    }

    @Override
    public void run(String... args) {
        userService.createRoleIfNotExist(RoleName.ROLE_ADMIN);
        userService.createRoleIfNotExist(RoleName.ROLE_AGENT);
        userService.createRoleIfNotExist(RoleName.ROLE_MEDECIN);
        userService.createRoleIfNotExist(RoleName.ROLE_VISITEUR);
        userService.createAdminIfNotExist();
    }
}
