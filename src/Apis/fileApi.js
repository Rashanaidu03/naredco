import axios from "axios";
import apiUrlOne from "../Config";

// 1. Create a File
export const createFile = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/file/file`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating file:", error);
        throw error;
    }
};

// 2. Update a File
export const updateFile = async (fileId, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/file/file/${fileId}`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating file:", error);
        throw error;
    }
};


export const deleteFile = async (fileId) => {
    try {
        const response = await axios.delete(
            `${apiUrlOne}/api/v1/file/file/${fileId}`
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting file:", error);
        throw error;
    }
};

// 4. Get Files by Folder (Admin)
export const getFilesByFolder = async (folderId) => {
    try {
        const response = await axios.get(
            `${apiUrlOne}/api/v1/file/file/folder/${folderId}/admin`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching files by folder:", error);
        throw error;
    }
};
