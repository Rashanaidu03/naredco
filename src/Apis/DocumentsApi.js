import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a Document
export const createDocument = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/documents`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating document:", error);
        throw error;
    }
};

// ✅ Get All Documents
export const getAllDocuments = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/documents`);
        return response.data;
    } catch (error) {
        console.error("Error fetching documents:", error);
        throw error;
    }
};

// ✅ Update a Document
export const updateDocument = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/documents/${id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating document:", error);
        throw error;
    }
};


// ✅ Delete a Document
export const deleteDocument = async (id) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/documents/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting document:", error);
        throw error;
    }
};
