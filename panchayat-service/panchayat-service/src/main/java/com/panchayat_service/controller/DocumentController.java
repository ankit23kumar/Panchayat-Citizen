package com.panchayat_service.controller;

import com.panchayat_service.model.Document;
import com.panchayat_service.service.DocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    /**
     * Upload document.
     * @param file The document file to be uploaded.
     * @param userId The ID of the user uploading the document.
     * @param documentName The name of the document.
     * @return ResponseEntity indicating success or failure.
     */
    @PostMapping("/upload")
    public ResponseEntity<String> uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam("userId") Long userId,
            @RequestParam("documentName") String documentName) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is missing");
        }
        try {
            documentService.uploadDocument(file, userId, documentName);
            return ResponseEntity.ok("Document uploaded successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(400).body("Error uploading document: " + e.getMessage());
        }
    }

    /**
     * Get documents uploaded by a user.
     * @param userId The ID of the user.
     * @return ResponseEntity containing a list of documents.
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Document>> getDocumentsByUser(@PathVariable Long userId) {
        List<Document> documents = documentService.getDocumentsByUser(userId);
        // Limit documents to first 10 for testing
        return ResponseEntity.ok(documents.stream().limit(10).toList());
    }

    /**
     * Download a document by its ID.
     * @param docId The ID of the document.
     * @return ResponseEntity containing the document data.
     */
    @GetMapping("/download/{docId}")
    public ResponseEntity<byte[]> downloadDocument(@PathVariable Long docId) {
        try {
            byte[] documentData = documentService.downloadDocument(docId);
            return ResponseEntity.ok(documentData);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(null); // Return 404 if document is not found
        }
    }

    /**
     * Delete a document by its ID.
     * @param docId The ID of the document to be deleted.
     * @return ResponseEntity indicating success or failure.
     */
    @DeleteMapping("/delete/{docId}")
    public ResponseEntity<String> deleteDocument(@PathVariable Long docId) {
        try {
            documentService.deleteDocument(docId);
            return ResponseEntity.ok("Document deleted successfully!");
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body("Document not found: " + e.getMessage());
        }
    }
}
