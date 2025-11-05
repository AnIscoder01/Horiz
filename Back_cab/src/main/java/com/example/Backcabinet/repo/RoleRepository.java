package com.example.Backcabinet.repo;



import com.example.Backcabinet.entities.Role;
import com.example.Backcabinet.entities.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(RoleName name);
    Role findRoleByName(RoleName name);

}
