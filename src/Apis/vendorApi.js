// src/Apis/vendorApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// ✅ Create a vendor
export const createVendor = async (formData) => {
    try {
        const response = await axios.post(
            `${apiUrlOne}/api/v1/category/vendors`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error creating vendor:", error);
        throw error;
    }
};

// ✅ Get all vendors
export const getAllVendors = async () => {
    try {
        const response = await axios.get(`${apiUrlOne}/api/v1/category/vendors`);
        return response.data;
    } catch (error) {
        console.error("Error fetching vendors:", error);
        throw error;
    }
};

// ✅ Update vendor
export const updateVendor = async (id, formData) => {
    try {
        const response = await axios.put(
            `${apiUrlOne}/api/v1/category/vendors/${id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating vendor:", error);
        throw error;
    }
};

// ✅ Delete vendor
export const deleteVendor = async (id) => {
    try {
        const response = await axios.delete(`${apiUrlOne}/api/v1/category/vendors/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting vendor:", error);
        throw error;
    }
};
