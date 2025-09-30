import React, { useState, useEffect, useContext } from "react";
import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContext } from "../../utlities/toast";
import { createDocument, updateDocument } from "../../Apis/DocumentsApi";

const CreateDocument = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const documentData = location.state?.documentData;
    const editMode = Boolean(documentData);

    const [formData, setFormData] = useState({ name: "", files: [] });
    const [filePreviews, setFilePreviews] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && documentData) {
            setFormData({ name: documentData.name, files: [] });
            setFilePreviews(documentData.files || []);
        }
    }, [editMode, documentData]);

    const handleChange = (e) => {
        setFormData({ ...formData, name: e.target.value });
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        setFormData((prev) => ({ ...prev, files }));
        setFilePreviews(files.map((file) => URL.createObjectURL(file)));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name) {
            showError("Please enter document name");
            return;
        }

        const data = new FormData();
        data.append("name", formData.name);
        formData.files.forEach((file) => data.append("files", file));

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updateDocument(documentData.id, data);
            } else {
                res = await createDocument(data);
            }
            showSuccess(res.message || (editMode ? "Document updated!" : "Document created!"));
            setTimeout(() => navigate("/GetDocumentsTable"), 500);
        } catch (error) {
            showError(error.response?.data?.message || "Failed to save document");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Document" : "Create Document"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Document Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                    />

                    <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
                        Upload Files
                        <input type="file" hidden multiple onChange={handleFileChange} />
                    </Button>

                    {filePreviews.length > 0 && (
                        <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
                            {filePreviews.map((file, idx) => (
                                <Box key={idx} sx={{ border: "1px solid #ccc", p: 1, borderRadius: 2 }}>
                                    <img
                                        src={file}
                                        alt={`preview-${idx}`}
                                        style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 4 }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{ mt: 3, backgroundColor: "#F37922" }}
                    >
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Document" : "Create Document"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateDocument;
