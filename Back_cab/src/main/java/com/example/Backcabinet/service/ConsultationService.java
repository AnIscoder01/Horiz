package com.example.Backcabinet.service;

import com.example.Backcabinet.entities.Consultation;
import com.example.Backcabinet.entities.Reservation;
import com.example.Backcabinet.entities.Users;
import com.example.Backcabinet.repo.ConsultationRepository;
import com.example.Backcabinet.repo.ReservationRepository;
import com.example.Backcabinet.repo.UserRepository;
import com.itextpdf.io.image.ImageData;
import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.geom.Rectangle;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.PdfCanvas;
import com.itextpdf.kernel.pdf.canvas.draw.DashedLine;
import com.itextpdf.kernel.pdf.canvas.draw.SolidLine;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.borders.Border;
import com.itextpdf.layout.element.*;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class ConsultationService {

    @Autowired
    private ConsultationRepository consultationRepository;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ReservationRepository reservationRepository;

    public List<Consultation> getAllConsultations() {
        return consultationRepository.findAll();
    }
    public Consultation update(Consultation consultation,Long id) {

        Optional<Consultation> consultationex = consultationRepository.findById(id);
        if (!consultationex.isEmpty()) {
            consultationex.get().setMaladie(consultation.getMaladie());
            consultationex.get().setOrdonnance(consultation.getOrdonnance());
            consultationRepository.save(consultationex.get());
        }
        return null;
    }

    public Page<Consultation> getAllConsultationsByMedecin(String email, int page, int size) {
        Users users = userRepository.findByUsername(email).orElse(null);
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return consultationRepository.findAllByMedecins(users, pageable);
    }
    public Page<Consultation> getAllConsultationsBypatient(String email, int page, int size) {
        Users users = userRepository.findByUsername(email).orElse(null);
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return consultationRepository.findAllByUsers(users, pageable);
    }

    public Consultation getConsultationById(Long id) {

        return consultationRepository.findById(id).get();
    }
    public Consultation createConsultation(Consultation consultation, String email, String medecinemail, Long idreservation) {
        Users users = userRepository.findByUsername(email).orElse(null);
        Users medecin = userRepository.findByUsername(medecinemail).orElse(null);
        Reservation reservation = reservationRepository.findById(idreservation).orElse(null);

        if (users == null || reservation == null) {
            return null;
        }

        consultation.setUsers(users);
        consultation.setMedecins(medecin);
        consultation.setOrdonnance(generateOrdonnancePdf(consultation));
        consultation.setCertification(generateCertificatMedical(consultation, medecin));
        Consultation savedConsultation = consultationRepository.save(consultation);
        reservationRepository.delete(reservation);

        return savedConsultation;
    }
    private String generateOrdonnancePdf(Consultation consultation) {
        String fileName = "Ordonnance_" + consultation.getUsers().getId() + "_" + System.currentTimeMillis() + ".pdf";
        String filePath = "src/main/resources/images/" + fileName;

        try {
            PdfWriter writer = new PdfWriter(filePath);
            PdfDocument pdf = new PdfDocument(writer);
            pdf.addNewPage();
            Document document = new Document(pdf, PageSize.A4);
            document.setMargins(50, 50, 50, 50);
            PdfCanvas canvas = new PdfCanvas(pdf.getFirstPage());
            canvas.setStrokeColor(ColorConstants.GRAY);
            canvas.setLineWidth(2);
            canvas.rectangle(40, 40, PageSize.A4.getWidth() - 80, PageSize.A4.getHeight() - 80);
            canvas.stroke();
            Paragraph header = new Paragraph("ORDONNANCE MÉDICALE")
                    .setTextAlignment(TextAlignment.CENTER)
                    .setBold()
                    .setFontSize(18)
                    .setFontColor(ColorConstants.DARK_GRAY);
            document.add(header);

            document.add(new Paragraph("\n"));

            // Infos patient
            document.add(new Paragraph("Patient : " + consultation.getUsers().getNom() + " " + consultation.getUsers().getPrenom()).setFontSize(12));
            document.add(new Paragraph("Date : " + new SimpleDateFormat("dd/MM/yyyy").format(new Date())).setFontSize(12));
            document.add(new Paragraph("\n"));
            document.add(new Paragraph("Diagnostic : " + consultation.getMaladie()).setFontSize(12).setBold());
            document.add(new Paragraph("\n"));
            document.add(new Paragraph("Prescription :").setFontSize(12).setBold());
            document.add(new Paragraph(consultation.getOrdonnance()).setFontSize(12));
            document.add(new Paragraph("\n"));
            document.add(new Paragraph("Dr. " + consultation.getMedecins().getNom() + " " + consultation.getMedecins().getPrenom()).setFontSize(12));
            document.add(new Paragraph("Signature :").setFontSize(12));
            try {
                String imagePath = "src/main/resources/images/signature_medecin.png";
                ImageData sigData = ImageDataFactory.create(imagePath);
                Image sigImg = new Image(sigData).scaleToFit(200, 250).setFixedPosition(100, 120);
                document.add(sigImg);
            } catch (Exception e) {
                System.out.println("Image signature non trouvée (facultative)");
            }

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }

        return fileName;
    }


    private String generateCertificatMedical(Consultation consultation, Users medecin) {
        String fileName = "Certificat_Medical_" + consultation.getUsers().getId() + "_" + System.currentTimeMillis() + ".pdf";
        String filePath = "src/main/resources/images/" + fileName;

        try {
            PdfWriter writer = new PdfWriter(filePath);
            PdfDocument pdf = new PdfDocument(writer);
            pdf.addNewPage();
            Document document = new Document(pdf, PageSize.A4);
            document.setMargins(50, 50, 50, 50);

            PdfCanvas canvas = new PdfCanvas(pdf.getFirstPage());
            canvas.setStrokeColor(ColorConstants.GRAY);
            canvas.setLineWidth(2);
            canvas.rectangle(40, 40, PageSize.A4.getWidth() - 80, PageSize.A4.getHeight() - 80);
            canvas.stroke();


            Paragraph header = new Paragraph("CABINET MÉDICAL - CERTIFICAT MÉDICAL")
                    .setTextAlignment(TextAlignment.CENTER)
                    .setBold()
                    .setFontSize(18)
                    .setFontColor(ColorConstants.BLUE);
            document.add(header);

            document.add(new Paragraph("\n"));

            document.add(new Paragraph("Je, soussigné Dr " + medecin.getNom() + " " + medecin.getPrenom() +
                    ", Docteur en médecine,").setFontSize(12));

            document.add(new Paragraph("Certifie que l’examen de M./Mlle/Mme " +
                    consultation.getUsers().getNom() + " " + consultation.getUsers().getPrenom() + " a été réalisé.").setFontSize(12));

            document.add(new Paragraph("\n"));

            document.add(new Paragraph("Âge : " + consultation.getUsers().getAge()).setFontSize(12));

            document.add(new Paragraph("\n"));

            document.add(new Paragraph("Ne révèle pas de contre-indication à la pratique d'une activité.").setFontSize(12).setBold());

            document.add(new Paragraph("\n"));

            document.add(new Paragraph("Certificat établi à : Tunis").setFontSize(12));

            document.add(new Paragraph("\n"));

            String date = new SimpleDateFormat("dd/MM/yyyy").format(new Date());
            document.add(new Paragraph("Date : " + date).setFontSize(12));
            document.add(new Paragraph("- Repos de " +consultation.getRepos() + " jours").setFontSize(12));

            Table table = new Table(2);
            table.setWidth(UnitValue.createPercentValue(100));

            Cell signatureCell = new Cell().add(new Paragraph("Signature du médecin :").setFontSize(12)).setBorder(Border.NO_BORDER);
            table.addCell(signatureCell);

            Cell sigBox = new Cell().setHeight(60).setBorder(Border.NO_BORDER);
            Cell stampBox = new Cell().setHeight(60).setBorder(Border.NO_BORDER);
            table.addCell(sigBox);
            table.addCell(stampBox);

            document.add(new Paragraph("\n"));
            document.add(table);

            try {
                String imagePath = "src/main/resources/images/signature_medecin.png";
                ImageData sigData = ImageDataFactory.create(imagePath);
                Image sigImg = new Image(sigData).scaleToFit(200, 250).setFixedPosition(100, 120);
                document.add(sigImg);
            } catch (Exception e) {
                System.out.println("Signature non trouvée (image facultative)");
            }

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }

        return fileName;
    }




}
