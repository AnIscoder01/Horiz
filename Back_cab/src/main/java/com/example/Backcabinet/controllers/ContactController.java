package com.example.Backcabinet.controllers;

import com.example.Backcabinet.entities.Contact;
import com.example.Backcabinet.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping("/add")
    public Contact createContact(@RequestBody Contact contact) {
        return contactService.saveContact(contact);
    }
    @GetMapping
    public Page<Contact> getAllContacts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return contactService.getAllPaginated(page, size);
    }
    @DeleteMapping
    public void delete(
            @RequestParam Long id
    ) {
         contactService.delete(id);
    }

}
