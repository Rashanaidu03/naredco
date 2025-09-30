import React, { useState, useEffect, useContext } from "react";
import {
    Box,
    Button,
    Typography,
    Paper,
    TextField,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContext } from "../../utlities/toast";
import { createGallery, getGalleryById } from "../../Apis/GalleryApi";

const CreateGallery = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { galleryData } = location.state || {}; // edit mode
    const { showSuccess, showError } = useContext(ToastContext);

    const [formData, setFormData] = useState({
        name: "",
        date: "",
        coverPicture: null,
        images: [],
    });

    const [previewCover, setPreviewCover] = useState(null);
    const [previewImages, setPreviewImages] = useState([]);
    const [loading, setLoading] = useState(false);

    // If edit, prefill data
    useEffect(() => {
        if (galleryData) {
            setFormData({
                ...formData,
                name: galleryData.name || "",
                date: galleryData.date ? new Date(galleryData.date).toISOString().split("T")[0] : "",
                coverPicture: null, 
                images: [], 
            });

            // Show existing cover & images as previews
            setPreviewCover(galleryData.coverPicture || null);
            setPreviewImages(galleryData.images || []); // must be array of URLs from API
        }
    }, [galleryData]);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCoverChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData((prev) => ({ ...prev, coverPicture: file })); // this line must run
            setPreviewCover(URL.createObjectURL(file));
        }
    };


    const handleImagesChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length) {
            setFormData((prev) => ({ ...prev, images: files }));
            setPreviewImages(files.map((file) => URL.createObjectURL(file)));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.date || (!formData.coverPicture && !previewCover)) {
            showError("Name, Date, and Cover Picture are required!");
            return;
        }

        try {
            setLoading(true);
            const data = new FormData();
            data.append("name", formData.name);
            data.append("date", formData.date);

            // If coverPicture is a File, append it. If it's a string (URL), skip or send accordingly
            if (formData.coverPicture instanceof File) {
                data.append("coverPicture", formData.coverPicture);
            }

            formData.images.forEach((img) => data.append("images", img));

            const res = await createGallery(data);
            showSuccess(res.message || "Gallery saved successfully!");
            navigate("/getgalleries");
        } catch (err) {
            showError(err.response?.data?.message || "Failed to save gallery");
        } finally {
            setLoading(false);
        }
    };


    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <Paper sx={{ width: "60%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {galleryData ? "Edit Gallery" : "Create Gallery"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Gallery Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <TextField
                        label="Date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                        required
                    />

                    <Box sx={{ mt: 2 }}>
                        <Typography variant="body1" sx={{ mb: 1 }}>Upload Cover Picture</Typography>
                        <Button
                            variant="outlined"
                            component="label"
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            Upload Gallery
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={handleCoverChange}
                            />
                        </Button>
                        {previewCover && (
                            <Box sx={{ mt: 2 }}>
                                <img
                                    src={previewCover}
                                    alt="cover preview"
                                    style={{ maxHeight: "150px", borderRadius: "8px", objectFit: "cover", alignItems: "center" }}
                                />
                            </Box>
                        )}
                    </Box>

                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body1" sx={{ mb: 1 }}>Upload Gallery Images</Typography>
                        <Button
                            variant="outlined"
                            component="label"
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            Upload Gallery
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={handleImagesChange}
                            />
                        </Button>
                        {previewImages.length > 0 && (
                            <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
                                {previewImages.map((src, idx) => (
                                    <img
                                        key={idx}
                                        src={src}
                                        alt={`preview-${idx}`}
                                        style={{ width: "100px", height: "100px", borderRadius: "8px", objectFit: "cover" }}
                                    />
                                ))}
                            </Box>
                        )}
                    </Box>

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 4, backgroundColor: "#F37922" }}
                    >
                        {loading ? "Saving..." : galleryData ? "Update Gallery" : "Create Gallery"}
                    </Button>

                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => navigate("/getgalleries")}
                        sx={{ mt: 2 }}
                    >
                        Back
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateGallery;
