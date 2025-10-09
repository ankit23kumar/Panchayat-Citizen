package com.panchayat_service.controller;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.panchayat_service.model.Document;
import com.panchayat_service.service.DocumentService;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    // This method is correct and remains unchanged.
    @PostMapping("/upload")
    public ResponseEntity<String> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam("documentName") String documentName,
            Authentication authentication) {
        
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is missing");
        }
        try {
            String username = authentication.getName();
            documentService.uploadDocument(file, username, documentName);
            return ResponseEntity.ok("Document uploaded successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(400).body(e.getMessage());
        }
    }

    // This method is correct and remains unchanged.
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Document>> getDocumentsByUser(@PathVariable Long userId) {
        List<Document> documents = documentService.getDocumentsByUser(userId);
        return ResponseEntity.ok(documents);
    }
    
    // REWRITTEN AND ENHANCED DOWNLOAD METHOD
    @GetMapping("/download/{docId}")
    public ResponseEntity<byte[]> downloadDocument(@PathVariable Long docId) {
        try {
            Document document = documentService.findDocumentById(docId);
            byte[] documentData = document.getDocumentData();

            HttpHeaders headers = new HttpHeaders();
            
            // This header tells the browser to try to display the file inline, but also provides the original filename.
            headers.setContentDispositionFormData("inline", document.getDocumentName());
            
            // This header tells the browser the file's actual type (e.g., image/png), so it can render it correctly.
            headers.setContentType(getMediaTypeForFileName(document.getDocumentName()));

            return ResponseEntity.ok()
                    .headers(headers)
                    .body(documentData);
                    
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(null);
        }
    }

    // This method is correct and remains unchanged.
    @DeleteMapping("/delete/{docId}")
    public ResponseEntity<String> deleteDocument(@PathVariable Long docId) {
        try {
            documentService.deleteDocument(docId);
            return ResponseEntity.ok("Document deleted successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body("Document not found: " + e.getMessage());
        }
    }
    
    // HELPER METHOD to determine the MIME type from the filename.
    private MediaType getMediaTypeForFileName(String fileName) {
        String extension = Optional.ofNullable(fileName)
                .filter(f -> f.contains("."))
                .map(f -> f.substring(f.lastIndexOf(".") + 1).toLowerCase())
                .orElse("");

        return switch (extension) {
            case "pdf" -> MediaType.APPLICATION_PDF;
            case "png" -> MediaType.IMAGE_PNG;
            case "jpg", "jpeg" -> MediaType.IMAGE_JPEG;
            case "gif" -> MediaType.IMAGE_GIF;
            default -> // A safe fallback for unknown file types that forces download.
                    MediaType.APPLICATION_OCTET_STREAM;
        };
    }

    // REPLACED THE OLD @PutMapping
    @PostMapping("/update/{docId}")
    public ResponseEntity<Document> updateDocument(
            @PathVariable Long docId,
            @RequestParam("newName") String newName,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            Document updatedDocument = documentService.updateDocument(docId, newName, file);
            return ResponseEntity.ok(updatedDocument);
        } catch (IOException e) {
            // Handle potential file processing errors
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (RuntimeException e) {
            // Handle "Document not found" errors
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Admin: Get all documents from all users.
     */
    @GetMapping("/all")
    public ResponseEntity<List<Document>> getAllDocuments() {
        List<Document> documents = documentService.getAllDocuments();
        return ResponseEntity.ok(documents);
    }
}