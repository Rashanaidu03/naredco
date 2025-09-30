import React, { useState, useEffect, useContext } from "react";
import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createVendor, updateVendor } from "../../Apis/vendorApi";
import { ToastContext } from "../../utlities/toast";

const CreateVendor = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const vendorData = location.state?.vendorData;
    const editMode = Boolean(vendorData);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [totalSuppliers, setTotalSuppliers] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && vendorData) {
            setName(vendorData.name || "");
            setPrice(vendorData.price || "");
            setTotalSuppliers(vendorData.totalSuppliers || "");
            setImagePreview(vendorData.image || null);
        }
    }, [editMode, vendorData]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        if (file) setImagePreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !price || !totalSuppliers) {
            showError("All fields are required");
            return;
        }

        const formData = new FormData();
        formData.append("name", name);
        formData.append("price", price);
        formData.append("totalSuppliers", totalSuppliers);
        if (image) formData.append("image", image);

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updateVendor(vendorData.id, formData);
            } else {
                res = await createVendor(formData);
            }
            showSuccess(res.message || (editMode ? "Vendor updated!" : "Vendor created!"));
            setTimeout(() => navigate("/getvendors"), 500);
        } catch (err) {
            showError(err.response?.data?.message || "Failed to save vendor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Vendor" : "Create Vendor"}
                </Typography>
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth margin="normal" />

                    <TextField
                        label="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        fullWidth margin="normal" />
                    <TextField label="Total Suppliers" value={totalSuppliers} onChange={(e) => setTotalSuppliers(e.target.value)} fullWidth margin="normal" />
                    <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Upload Profile
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </Button>


                    {imagePreview && (
                        <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
                            <img
                                src={imagePreview}
                                alt="preview"
                                style={{ maxWidth: "100%", maxHeight: "300px", borderRadius: "8px" }}
                            />
                        </Box>
                    )}                    <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, backgroundColor: "#F37922", }}>
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Vendor" : "Create Vendor"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateVendor;
