// src/Apis/BannersApi.js
import axios from "axios";
import apiUrlOne from "../Config";

// Create Banner
export const createBanner = async (formData) => {
    const res = await axios.post(`${apiUrlOne}/api/v1/banner/banner`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
};

// Get Banners
export const getBanners = async () => {
    const res = await axios.get(`${apiUrlOne}/api/v1/banner/banner`);
    return res.data;
};

// Delete Banner
export const deleteBanner = async (id) => {
    if (!id) throw new Error("Banner ID is required for delete");
    const res = await axios.delete(`${apiUrlOne}/api/v1/banner/${id}`);
    return res.data;
};
