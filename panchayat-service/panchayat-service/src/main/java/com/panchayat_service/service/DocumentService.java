package com.panchayat_service.service;

import com.panchayat_service.model.Document;
import com.panchayat_service.repository.DocumentRepository;
import com.panchayat_service.model.User;
import com.panchayat_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Upload document (Admin and Citizen)
     * @param file The document file to be uploaded.
     * @param userId The ID of the user uploading the document.
     * @param documentName The name of the document.
     * @throws RuntimeException if the user is not found or document upload fails.
     */
    public void uploadDocument(MultipartFile file, Long userId, String documentName) {
        try {
            Optional<User> user = userRepository.findById(userId);
            if (user.isPresent()) {
                Document document = new Document();
                document.setDocumentName(documentName);
                document.setDocumentData(file.getBytes()); // Store file as BLOB
                document.setUser(user.get());
                documentRepository.save(document);
            } else {
                throw new RuntimeException("User not found");
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload document", e);
        }
    }

    /**
     * Retrieve all documents uploaded by a user.
     * @param userId The ID of the user.
     * @return List of documents uploaded by the user.
     */
    public List<Document> getDocumentsByUser(Long userId) {
        return documentRepository.findByUserId(userId);
    }

    /**
     * Download document data.
     * @param docId The ID of the document to be downloaded.
     * @return The document data.
     * @throws RuntimeException if the document is not found.
     */
    public byte[] downloadDocument(Long docId) {
        Optional<Document> document = documentRepository.findById(docId);
        if (document.isPresent()) {
            return document.get().getDocumentData();
        } else {
            throw new RuntimeException("Document not found");
        }
    }

    /**
     * Delete document by its ID.
     * @param docId The ID of the document to be deleted.
     * @throws RuntimeException if the document is not found.
     */
    public void deleteDocument(Long docId) {
        Optional<Document> document = documentRepository.findById(docId);
        if (document.isPresent()) {
            documentRepository.delete(document.get());
        } else {
            throw new RuntimeException("Document not found");
        }
    }
}
