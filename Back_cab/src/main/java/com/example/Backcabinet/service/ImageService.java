package com.example.Backcabinet.service;


import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.repo.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class ImageService {


    private static final String IMAGE_DIRECTORY = "src/main/resources/images/";
    private final UserRepository userRepository;

    public ImageService(
                        UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public void saveImage(MultipartFile[] files, Long userId) throws IOException {
        if (files == null || files.length == 0) {
            throw new IllegalArgumentException("Aucun fichier n'a été fourni.");
        }

        Users user = null;
        if (userId != null) {
            user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("Utilisateur avec ID " + userId + " non trouvé."));
        }

        File directory = new File(IMAGE_DIRECTORY);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        StringBuilder fileNames = new StringBuilder();
        for (MultipartFile imageFile : files) {
            String imagePath = saveImageToStorage(IMAGE_DIRECTORY, imageFile);
            if (fileNames.length() > 0) fileNames.append(",");
            fileNames.append(imagePath);
        }


        if (user != null) {
            user.setImageurl(fileNames.toString());
            userRepository.save(user);
        }


    }

    public String saveImageToStorage(String uploadDirectory, MultipartFile imageFile) throws IOException {
        String uniqueFileName = UUID.randomUUID().toString() + "_" + imageFile.getOriginalFilename();

        Path uploadPath = Path.of(uploadDirectory);
        Path filePath = uploadPath.resolve(uniqueFileName);

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        Files.copy(imageFile.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        return uniqueFileName;
    }
    public void deleteImage(Long id) {
        Users user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User avec ID " + id + " non trouvée."));

        File imageFile = new File(IMAGE_DIRECTORY + user.getImageurl());
        if (imageFile.exists()) {
            imageFile.delete();
        }
        user.setImageurl("");
        userRepository.save(user);
    }





}
