// src/services/api.js

import axios from 'axios';

// ======================
// AXIOS INSTANCE WITH CREDENTIALS
// ======================
const api = axios.create({
  baseURL: 'http://localhost:9494/api',
  withCredentials: true,
});

// ======================
// ERROR HANDLING
// ======================
const handleApiError = (error, context) => {
  console.error(`Error during ${context}:`, error.response?.data || error.message);
  throw error;
};

// ======================
// AUTHENTICATION APIs
// ======================
export const registerUser = async (userData) => {
  try {
    const response = await api.post(`/${userData.role}/register`, userData);
    return response.data;
  } catch (error) {
    handleApiError(error, `${userData.role} registration`);
  }
};

export const loginUser = async (loginData) => {
  try {
    const authHeader = `Basic ${btoa(`${loginData.username}:${loginData.password}`)}`;
    const response = await api.post(`/${loginData.role}/login`, null, {
      headers: { Authorization: authHeader },
    });
    return response.data;
  } catch (error) {
    handleApiError(error, `${loginData.role} login`);
  }
};

export const logoutUser = async () => {
  try {
    const response = await api.post('/logout');
    return response.data;
  } catch (error) {
    console.log("Logout API call finished.");
  }
};


// ======================
// USER PROFILE APIs
// ======================
export const getProfile = async (role) => {
  try {
    // UPDATED: Ensure role is lowercase in the URL
    const response = await api.get(`/${role.toLowerCase()}/profile`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching profile data');
  }
};

export const updateProfile = async (userDetails, role) => {
  try {
    // Ensure role is lowercase in the URL
    const response = await api.put(`/${role.toLowerCase()}/update-profile/${userDetails.id}`, userDetails);
    return response.data;
  } catch (error) {
    handleApiError(error, `${role} profile update`);
  }
};

export const deleteUser = async (role) => {
  try {
    // UPDATED: Ensure role is lowercase in the URL
    const response = await api.delete(`/${role.toLowerCase()}/delete`);
    return response.data;
  } catch (error) {
    handleApiError(error, `${role} account deletion`);
  }
};

export const getAllCitizens = async () => {
  try {
    const response = await api.get('/admin/citizens');
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching citizen logs');
  }
};

// ======================
// NOTIFICATION APIs
// ======================
export const getNotifications = async () => {
  try {
    const response = await api.get('/notifications');
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching notifications');
  }
};

export const createNotification = async (notificationData) => {
  try {
    const response = await api.post('/notifications', notificationData);
    return response.data;
  } catch (error) {
    handleApiError(error, 'creating notification');
  }
};

export const deleteNotification = async (id) => {
  try {
    const response = await api.delete(`/notifications/${id}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'deleting notification');
  }
};

// ======================
// DOCUMENT APIs
// ======================
export const getDocumentsByUser = async (userId) => {
  try {
    const response = await api.get(`/documents/user/${userId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching documents');
  }
};

export const downloadDocument = async (docId) => {
  try {
    const response = await api.get(`/documents/download/${docId}`, { responseType: 'blob' });
    return response.data;
  } catch (error) {
    handleApiError(error, 'downloading document');
  }
};

export const deleteDocument = async (docId) => {
  try {
    const response = await api.delete(`/documents/delete/${docId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'deleting document');
  }
};

export const uploadDocument = async (file, documentName) => { // userId is no longer needed
  try {
    const formData = new FormData();
    formData.append('file', file);
    // The backend will get the user ID from the session, so we don't send it.
    formData.append('documentName', documentName);

    const response = await api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'uploading document');
  }
};

export const updateDocument = async (docId, newName, file) => {
  try {
    const formData = new FormData();
    formData.append('newName', newName);

    // Only append the file if one was selected
    if (file) {
      formData.append('file', file);
    }

    const response = await api.post(`/documents/update/${docId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data', // Required for file uploads
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'updating document');
  }
};

// ADD THIS NEW FUNCTION
export const getAllDocuments = async () => {
  try {
    const response = await api.get('/documents/all');
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching all documents');
  }
};

// ======================
// SERVICE REQUEST APIs
// ======================
export const createServiceRequest = async (requestData) => {
  try {
    const response = await api.post('/services/create', requestData);
    return response.data;
  } catch (error) {
    handleApiError(error, 'creating service request');
  }
};

export const getServiceRequestsByUserId = async (userId) => {
  try {
    const response = await api.get(`/services/user/${userId}`);
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching service requests by user ID');
  }
};

export const getAllServiceRequests = async () => {
  try {
    const response = await api.get('/services/all');
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching all service requests');
  }
};

export const respondToRequest = async (id, responseMessage, status) => {
  try {
    const response = await api.put(`/services/respond/${id}`, null, {
      params: { response: responseMessage, status },
    });
    return response.data;
  } catch (error) {
    handleApiError(error, 'responding to service request');
  }
};