import axios from 'axios';  

// ======================
// BASE API URL
// ======================
const API_URL = 'http://localhost:9494/api';

// ======================
// COMMON AUTH HEADERS
// ======================
export const getAuthHeaders = (username, password) => ({
  Authorization: `Basic ${btoa(`${username}:${password}`)}`,
  'Content-Type': 'application/json',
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
export const registerUser = async (userData ) => {
  try {
    const response = await axios.post(
      `${API_URL}/${userData.role}/register`,
      userData
    );
    return response.data;
  } catch (error) {
    handleApiError(error, `${userData.role} registration`);
  }
};

export const loginUser = async (loginData ) => {
  try {
    const response = await axios.post(
      `${API_URL}/${loginData.role}/login`,
      loginData
    );
    return response.data;
  } catch (error) {
    handleApiError(error, `${loginData.role} login`);
  }
};

// ======================
// USER PROFILE APIs
// ======================
export const getProfile = async (username, password, role) => {
  try {
    const response = await axios.get(
      `${API_URL}/${role}/profile`,
      {
        headers: getAuthHeaders(username, password),
      }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching profile data');
  }
};

export const updateProfile = async (userDetails, username, password, role) => {
  try {
    const response = await axios.put(
      `${API_URL}/${role}/update-profile`,
      userDetails,
      {
        headers: getAuthHeaders(username, password),
      }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, `${role} profile update`);
  }
};

export const deleteUser = async (username, password, role) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${role}/delete`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, `${role} account deletion`);
  }
};

export const getAllCitizens = async (username, password) => {
  try {
    const response = await axios.get(
      `${API_URL}/admin/citizens`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching citizen logs');
  }
};

// ======================
// NOTIFICATION APIs
// ======================
export const getNotifications = async (username, password, isAdmin = false) => {
  try {
    const headers = isAdmin ? getAuthHeaders(username, password) : {};
    const response = await axios.get(
      `${API_URL}/notifications`,
      { headers }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching notifications');
  }
};

export const createNotification = async (notificationData, username, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/notifications`,
      notificationData,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'creating notification');
  }
};

export const markAsRead = async (id, username, password) => {
  try {
    const response = await axios.put(
      `${API_URL}/notifications/${id}/read`,
      {},
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'marking notification as read');
  }
};

export const deleteNotification = async (id, username, password) => {
  try {
    const response = await axios.delete(
      `${API_URL}/notifications/${id}`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'deleting notification');
  }
};

// ======================
// DOCUMENT APIs
// ======================
export const getDocumentsByUser = async (userId, username, password) => {
  try {
    const response = await axios.get(
      `${API_URL}/documents/user/${userId}`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching documents');
  }
};

export const downloadDocument = async (docId, username, password) => {
  try {
    const response = await axios.get(
      `${API_URL}/documents/download/${docId}`,
      { headers: getAuthHeaders(username, password), responseType: 'blob' }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'downloading document');
  }
};

export const deleteDocument = async (docId, username, password) => {
  try {
    const response = await axios.delete(
      `${API_URL}/documents/delete/${docId}`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'deleting document');
  }
};

export const uploadDocument = async (file, userId, documentName, username, password) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);
    formData.append('documentName', documentName);

    const response = await axios.post(
      `${API_URL}/documents/upload`,
      formData,
      { headers: { ...getAuthHeaders(username, password), 'Content-Type': 'multipart/form-data' } }
    );    
    return response.data;
  } catch (error) {
    handleApiError(error, 'uploading document');
  }
};

// ======================
// SERVICE REQUEST APIs
// ======================

// Create a Service Request (Citizen)
export const createServiceRequest = async (requestData, username, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/services/create`,
      requestData,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'creating service request');
  }
};

// Get Service Requests by User ID (Citizen)
export const getServiceRequestsByUserId = async (userId, username, password) => {
  try {
    const response = await axios.get(
      `${API_URL}/services/user/${userId}`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching service requests by user ID');
  }
};

// Get All Service Requests (Admin)
export const getAllServiceRequests = async (username, password) => {
  try {
    const response = await axios.get(
      `${API_URL}/services/all`,
      { headers: getAuthHeaders(username, password) }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'fetching all service requests');
  }
};

// Respond to a Service Request (Admin)
export const respondToRequest = async (id, responseMessage, status, username, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/services/respond/${id}`,
      null,
      {
        params: { response: responseMessage, status },
        headers: getAuthHeaders(username, password),
      }
    );
    return response.data;
  } catch (error) {
    handleApiError(error, 'responding to service request');
  }
};
