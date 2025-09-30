import axios from "axios";
import apiUrlOne from "../Config";

// 1. Create Gallery
export const createGallery = async (formData) => {
    const res = await axios.post(`${apiUrlOne}/api/v1/gallery`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
};

// 2. Get All Galleries
export const getGalleries = async () => {
    const res = await axios.get(`${apiUrlOne}/api/v1/gallery`);
    return res.data;
};

// 3. Get Single Gallery By ID
export const getGalleryById = async (id) => {
    const res = await axios.get(`${apiUrlOne}/api/v1/gallery/${id}`);
    return res.data;
};

// 4. Delete Gallery By ID
export const deleteGallery = async (id) => {
    const res = await axios.delete(`${apiUrlOne}/api/v1/gallery/${id}`);
    return res.data;
};

// 5. Add Images to Existing Gallery
export const addImagesToGallery = async (id, formData) => {
    const res = await axios.post(`${apiUrlOne}/api/v1/gallery/${id}/images`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
};

// 6. Delete Single Gallery Image By Image ID
export const deleteGalleryImage = async (imageId) => {
    const res = await axios.delete(`${apiUrlOne}/api/v1/gallery/image/${imageId}`);
    return res.data;
};
