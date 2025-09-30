import React, { useState, useEffect, useContext } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContext } from "../../utlities/toast";
import {
    createVerifiedEngineer,
    updateVerifiedEngineer,
} from "../../Apis/verifiedEngineerApi";

const CreateVerifiedEngineer = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const engineerData = location.state?.engineerData;
    const editMode = Boolean(engineerData);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [address, setAddress] = useState("");
    const [designation, setDesignation] = useState("");
    const [bio, setBio] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // Validation errors
    const [errors, setErrors] = useState({});

    const { showSuccess, showError } = useContext(ToastContext);

    useEffect(() => {
        if (editMode && engineerData) {
            setName(engineerData.name || "");
            setEmail(engineerData.email || "");
            setMobile(engineerData.mobile || "");
            setDateOfBirth(engineerData.dateOfBirth || "");
            setAddress(engineerData.address || "");
            setDesignation(engineerData.designation || "");
            setBio(engineerData.bio || "");
            setImagePreview(engineerData.profileImage || null);
        }
    }, [editMode, engineerData]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setProfileImage(file);
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Name is required.";
        if (!email.trim()) newErrors.email = "Email is required.";
        else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Invalid email format.";
        if (!mobile.trim()) newErrors.mobile = "Mobile is required.";
        else if (!/^\d{7,15}$/.test(mobile)) newErrors.mobile = "Invalid mobile number.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("mobile", mobile);
        formData.append("dateOfBirth", dateOfBirth);
        formData.append("address", address);
        formData.append("designation", designation);
        formData.append("bio", bio);
        if (profileImage) formData.append("profileImage", profileImage);

        try {
            setLoading(true);
            let res;
            if (editMode) {
                res = await updateVerifiedEngineer(engineerData.id, formData);
            } else {
                res = await createVerifiedEngineer(formData);
            }

            showSuccess(res.message || (editMode ? "Engineer updated!" : "Engineer created!"));
            setTimeout(() => navigate("/verifiedengineers"), 500);
        } catch (error) {
            const message =
                error.response?.data?.message ||
                (editMode ? "Failed to update engineer." : "Failed to create engineer.");
            showError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Paper sx={{ width: "50%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {editMode ? "Update Verified Engineer" : "Create Verified Engineer"}
                </Typography>

                <form onSubmit={handleSubmit} noValidate>
                    <TextField
                        label="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.name}
                        helperText={errors.name}
                    />
                    <TextField
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.email}
                        helperText={errors.email}
                    />
                    <TextField
                        label="Mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        fullWidth
                        margin="normal"
                        error={!!errors.mobile}
                        helperText={errors.mobile}
                    />
                    <TextField
                        type="date"
                        label="Date of Birth"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        fullWidth
                        margin="normal"
                        InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                        label="Address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Designation"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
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

                    {imagePreview && (
                        <Box sx={{ mt: 2, textAlign: "center" }}>
                            <Typography variant="subtitle2">Profile Image Preview:</Typography>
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
                        {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Engineer" : "Create Engineer"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default CreateVerifiedEngineer;
