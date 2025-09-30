// src/pages/UsefulLinks/CreateUsefulLink.jsx
import React, { useState, useEffect, useContext } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createUsefulLink, updateUsefulLink } from "../../Apis/usefulLinksApi";
import { ToastContext } from "../../utlities/toast";

const CreateUsefulLink = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const linkData = location.state?.linkData;
    const editMode = Boolean(linkData);

    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const [loading, setLoading] = useState(false);

    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && linkData) {
            setName(linkData.name || "");
            setLink(linkData.link || "");
        }
    }, [editMode, linkData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !link) {
            showError("Name and Link are required.");
            return;
        }

        const data = { name, link };

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updateUsefulLink(linkData.id, data);
            } else {
                res = await createUsefulLink(data);
            }
            showSuccess(res.message || (editMode ? "Link updated!" : "Link created!"));
            setTimeout(() => navigate("/getusefullinks"), 500);
        } catch (error) {
            const message =
                error.response?.data?.message || (editMode ? "Failed to update link." : "Failed to create link.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Useful Link" : "Create Useful Link"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Link"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3 ,   backgroundColor: "#F37922",}}
                    >
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Link" : "Create Link"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateUsefulLink;
