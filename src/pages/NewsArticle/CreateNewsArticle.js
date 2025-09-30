import React, { useState, useEffect, useContext } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    FormControlLabel,
    Switch,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createNewsArticle, updateNewsArticle } from "../../Apis/newsArticleApi";
import { ToastContext } from "../../utlities/toast";

const CreateNewsArticle = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const articleData = location.state?.articleData;
    const editMode = Boolean(articleData);


    const [heading, setHeading] = useState("");
    const [description, setDescription] = useState("");
    const [imageOverlayText, setImageOverlayText] = useState("");
    const [isTrending, setIsTrending] = useState(false);
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && articleData) {
            setHeading(articleData.heading || "");
            setDescription(articleData.description || "");
            setImageOverlayText(articleData.imageText || "");
            setIsTrending(articleData.isTrending ?? false);
            setImagePreview(articleData.image || null);
        }
    }, [editMode, articleData]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!heading || !description) {
            showError("Heading and description are required.");
            return;
        }

        const formData = new FormData();
        formData.append("heading", heading);
        formData.append("description", description);
        formData.append("imageText", imageOverlayText);
        formData.append("isTrending", isTrending ? "true" : "false");
        if (image) formData.append("image", image);

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updateNewsArticle(articleData.id, formData);
            } else {
                res = await createNewsArticle(formData);
            }

            showSuccess(res.message || (editMode ? "Article updated!" : "Article created!"));
            setTimeout(() => navigate("/getnewsarticles"), 500);
        } catch (error) {
            const message =
                error.response?.data?.message ||
                (editMode ? "Failed to update article." : "Failed to create article.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update News Article" : "Create News Article"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Heading"
                        value={heading}
                        onChange={(e) => setHeading(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                    />
                    <TextField
                        label="Image Overlay Text"
                        value={imageOverlayText}
                        onChange={(e) => setImageOverlayText(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={isTrending}
                                onChange={(e) => setIsTrending(e.target.checked)}
                                color="primary"
                            />
                        }
                        label={isTrending ? "Trending" : "Not Trending"}
                    />
                    {/* <TextField
                        type="file"
                        onChange={handleImageChange}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                    /> */}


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
                    {/* {(file || formData.profile) && (
                        <Avatar
                            src={file ? URL.createObjectURL(file) : formData.profile}
                            alt="Profile"
                            sx={{ width: 100, height: 100, mt: 3 , mx: "auto"}}
                        />
                    )} */}

                    {/* Image Preview */}
                    {imagePreview && (
                        <Box sx={{ mt: 2, textAlign: "center" }}>
                            <Typography variant="subtitle2">Image Preview:</Typography>
                            <img
                                src={imagePreview}
                                alt="preview"
                                style={{ maxWidth: "100%", maxHeight: "300px", marginTop: "10px" }}
                            />
                        </Box>
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3 ,   backgroundColor: "#F37922",}}
                    >
                        {loading
                            ? editMode
                                ? "Updating..."
                                : "Creating..."
                            : editMode
                                ? "Update Article"
                                : "Create Article"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateNewsArticle;
