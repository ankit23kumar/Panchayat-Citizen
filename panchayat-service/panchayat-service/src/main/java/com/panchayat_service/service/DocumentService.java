package com.panchayat_service.service;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.panchayat_service.model.Document;
import com.panchayat_service.model.User;
import com.panchayat_service.repository.DocumentRepository;
import com.panchayat_service.repository.UserRepository;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Uploads a document for the authenticated user.
     */
    public void uploadDocument(MultipartFile file, String username, String documentName) {
        try {
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("Authenticated user not found"));
            
            Document document = new Document();
            document.setDocumentName(documentName);
            document.setDocumentData(file.getBytes());
            document.setUser(user);
            documentRepository.save(document);
            
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file data", e);
        }
    }

    /**
     * Retrieves all documents for a given user ID.
     */
    public List<Document> getDocumentsByUser(Long userId) {
        return documentRepository.findByUserId(userId);
    }
    
    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }
    
    /**
     * Finds a single document entity by its ID.
     * This is used by the controller to get the document's name and data.
     */
    public Document findDocumentById(Long docId) {
        return documentRepository.findById(docId)
                .orElseThrow(() -> new RuntimeException("Document not found with ID: " + docId));
    }

    /**
     * Retrieves the raw byte data of a document.
     */
    public byte[] downloadDocument(Long docId) {
        return findDocumentById(docId).getDocumentData();
    }

    /**
     * Deletes a document by its ID.
     */
    public void deleteDocument(Long docId) {
        if (!documentRepository.existsById(docId)) {
            throw new RuntimeException("Document not found");
        }
        documentRepository.deleteById(docId);
    }

    
    // NEW, MORE POWERFUL UPDATE METHOD
    public Document updateDocument(Long docId, String newNameWithoutExt, MultipartFile file) throws IOException {
        Document document = findDocumentById(docId);
        String finalName;

        if (file != null && !file.isEmpty()) {
            // If a new file is uploaded, update its binary data
            document.setDocumentData(file.getBytes());
            // And use the new file's extension for the final name
            String originalFileName = file.getOriginalFilename();
            String extension = "";
            if (originalFileName != null && originalFileName.contains(".")) {
                extension = originalFileName.substring(originalFileName.lastIndexOf('.'));
            }
            finalName = newNameWithoutExt + extension;
        } else {
            // If no new file, just rename, preserving the old extension
            String originalDocumentName = document.getDocumentName();
            String extension = "";
            if (originalDocumentName != null && originalDocumentName.contains(".")) {
                extension = originalDocumentName.substring(originalDocumentName.lastIndexOf('.'));
            }
            finalName = newNameWithoutExt + extension;
        }
        
        document.setDocumentName(finalName);
        return documentRepository.save(document);
    }
}