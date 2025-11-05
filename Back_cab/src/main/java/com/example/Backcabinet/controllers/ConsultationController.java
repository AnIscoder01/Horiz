package com.example.Backcabinet.controllers;
import com.example.Backcabinet.entities.Consultation;
import com.example.Backcabinet.service.ConsultationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/consultations")
@Controller
public class ConsultationController {

    @Autowired
    private ConsultationService consultationService;

    @GetMapping
    public List<Consultation> getAllConsultations() {
        return consultationService.getAllConsultations();
    }

    @GetMapping("/user/{email}")
    public Page<Consultation> getConsultationsByUser(
            @PathVariable String email,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return consultationService.getAllConsultationsByMedecin(email, page, size);
    }
    @GetMapping("/userpatient/{email}")
    public Page<Consultation> getConsultationsBypatient(
            @PathVariable String email,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return consultationService.getAllConsultationsBypatient(email, page, size);
    }


    @PostMapping("/create/{email}/{emailmed}/{idreservation}")
    public ResponseEntity<Consultation> createConsultation(@RequestBody Consultation consultation, @PathVariable String email, @PathVariable String emailmed,@PathVariable Long idreservation) {
        Consultation createdConsultation = consultationService.createConsultation(consultation, email,emailmed,idreservation);
        if (createdConsultation == null) {
            return ResponseEntity.badRequest().body(null);
        }
        return ResponseEntity.ok(createdConsultation);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Consultation> updateConsultation(@RequestBody Consultation consultation, @PathVariable Long id) {
        Consultation createdConsultation = consultationService.update(consultation, id);

        return ResponseEntity.ok(createdConsultation);
    }

    @GetMapping("/{id}/certification")
    public ResponseEntity<byte[]> getCertification(@PathVariable Long id) throws IOException {
        Consultation consultation = consultationService.getConsultationById(id);
        if (consultation == null) {
            return ResponseEntity.notFound().build();
        }

        String filePath = IMAGE_DIRECTORY+consultation.getCertification();
        File file = new File(filePath);

        if (file.exists()) {
            Path path = Paths.get(filePath);
            byte[] data = Files.readAllBytes(path);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_TYPE, "application/pdf")
                    .body(data);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @GetMapping("/{id}/ordonance")
    public ResponseEntity<byte[]> getOrdonance(@PathVariable Long id) throws IOException {
        Consultation consultation = consultationService.getConsultationById(id);
        if (consultation == null) {
            return ResponseEntity.notFound().build();
        }

        String filePath = IMAGE_DIRECTORY+consultation.getOrdonnance();
        File file = new File(filePath);

        if (file.exists()) {
            Path path = Paths.get(filePath);
            byte[] data = Files.readAllBytes(path);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_TYPE, "application/pdf")
                    .body(data);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    private static final String IMAGE_DIRECTORY = "src/main/resources/images/";

    @GetMapping("/images/{imageName:.+}")
    public ResponseEntity<Resource> getImage(@PathVariable String imageName) {
        try {
            Path imagePath = Paths.get(IMAGE_DIRECTORY, imageName);
            Resource resource = new UrlResource(imagePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                return ResponseEntity.ok()
                        .contentType(MediaType.IMAGE_JPEG)
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (MalformedURLException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
