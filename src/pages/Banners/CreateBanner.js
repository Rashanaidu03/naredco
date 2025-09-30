// src/pages/Banner/CreateBanner.jsx
import React, { useState, useContext } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { createBanner } from "../../Apis/BannersApi";
import { ToastContext } from "../../utlities/toast";

const CreateBanner = () => {
    const navigate = useNavigate();
    const { showSuccess, showError } = useContext(ToastContext);

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // Handle file selection
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            showError("Please upload a banner image");
            return;
        }

        const formData = new FormData();
        formData.append("image", image);

        try {
            setLoading(true);
            const res = await createBanner(formData);
            showSuccess(res.message || "Banner created successfully!");
            setTimeout(() => navigate("/getbannertable"), 500);
        } catch (err) {
            showError(err.response?.data?.message || "Failed to create banner");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3 }}>
                <Typography variant="h5" gutterBottom>
                    Create Banner
                </Typography>

                <form onSubmit={handleSubmit}>
                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Upload Banner
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </Button>

                    {imagePreview && (
                        <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
                            <img
                                src={imagePreview}
                                alt="banner-preview"
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "300px",
                                    borderRadius: "8px",
                                }}
                            />
                        </Box>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{ mt: 3, backgroundColor: "#F37922" }}
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Banner"}
                    </Button>

                    <Button
                        variant="outlined"
                        fullWidth
                        sx={{ mt: 2 }}
                        onClick={() => navigate("/getbannertable")}
                    >
                        Back
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateBanner;
