import React, { useState, useEffect } from "react";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    MenuItem,
    Avatar,
    FormControlLabel,
    Switch,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createUser } from "../../Apis/usersApi";
// import { updateUser } from "../../Apis/usersApi"; // later if API ready

const membershipOptions = [
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: "Annual" },
    { value: "lifetime", label: "Lifetime" },
];

const UserForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const userData = location.state?.user || null; // for edit

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        membershipType: "",
        profile: "",
        isActive: true,
    });

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (userData) {
            setFormData({
                name: userData.name || "",
                email: userData.email || "",
                mobile: userData.mobile || "",
                membershipType: userData.membershipType || "",
                profile: userData.profile || "",
                isActive: userData.isActive ?? true,
            });
        }
    }, [userData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFile(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formPayload = new FormData();
            formPayload.append("name", formData.name);
            formPayload.append("email", formData.email);
            formPayload.append("mobile", formData.mobile);
            formPayload.append("membershipType", formData.membershipType);
            formPayload.append("isActive", formData.isActive);

            if (file) {
                formPayload.append("profile", file);
            }

            if (userData) {
                // No update API given, so just log
                console.log("Update user:", userData.id, Object.fromEntries(formPayload));
            } else {
                await createUser(formPayload);
            }

            navigate("/GetAdminUsers");
        } catch (error) {
            console.error("Error saving user:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 3,
                py: 4,
            }}
        >
            <Paper sx={{ width: "40%", p: 5, borderRadius: 3, boxShadow: 6 }}>
                <Typography variant="h5" gutterBottom>
                    {userData ? "Update User" : "Create User"}
                </Typography>

                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <TextField
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiInputBase-input": { padding: "8px 14px" },
                            },
                        }}
                    />

                    {/* Email */}
                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiInputBase-input": { padding: "8px 14px" },
                            },
                        }}
                    />

                    {/* Mobile */}
                    <TextField
                        label="Mobile"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiInputBase-input": { padding: "8px 14px" },
                            },
                        }}
                    />

                    {/* Membership */}
                    <TextField
                        select
                        label="Membership Type"
                        name="membershipType"
                        value={formData.membershipType}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        required
                        InputProps={{
                            sx: {
                                height: 40,
                                "& .MuiSelect-select": { padding: "8px 14px" },
                            },
                        }}
                    >
                        {membershipOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    {/* Profile Upload */}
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
                            onChange={handleFileChange}
                        />
                    </Button>
                    {(file || formData.profile) && (
                        <Avatar
                            src={file ? URL.createObjectURL(file) : formData.profile}
                            alt="Profile"
                            sx={{ width: 100, height: 100, mt: 3, mx: "auto" }}
                        />
                    )}

                    {/* Status Toggle */}
                    <FormControlLabel
                        control={
                            <Switch
                                checked={formData.isActive}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        isActive: e.target.checked,
                                    }))
                                }
                                color="primary"
                            />
                        }
                        label={formData.isActive ? "Active" : "Inactive"}
                        sx={{ mt: 2 }}
                    />

                    {/* Submit */}
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3 }}
                    >
                        {loading
                            ? userData
                                ? "Updating..."
                                : "Creating..."
                            : userData
                                ? "Update User"
                                : "Create User"}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
};

export default UserForm;
