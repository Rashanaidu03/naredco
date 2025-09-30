// src/pages/VerifiedEngineers/GetVerifiedEngineersTable.jsx
import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Table,
    TableHead,
    TableBody,
    TableCell,
    TableRow,
    TableContainer,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Snackbar,
    Menu,
    MenuItem,
    IconButton,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import {
    getAllVerifiedEngineers,
    deleteVerifiedEngineer,
} from "../../Apis/verifiedEngineerApi";

const GetVerifiedEngineersTable = () => {
    const [engineers, setEngineers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedEngineer, setSelectedEngineer] = useState(null);

    const navigate = useNavigate();

    const fetchEngineers = async () => {
        try {
            setLoading(true);
            const response = await getAllVerifiedEngineers();
            setEngineers(response?.data || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch engineers.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEngineers();
    }, []);

    const handleMenuOpen = (event, engineer) => {
        setAnchorEl(event.currentTarget);
        setSelectedEngineer(engineer);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedEngineer(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deleteVerifiedEngineer(selectedId);
            setEngineers(prev => prev.filter(e => e.id !== selectedId));
            setSnackbar({ open: true, message: "Engineer deleted successfully!", severity: "success" });
        } catch (err) {
            console.error(err);
            setSnackbar({ open: true, message: "Failed to delete engineer", severity: "error" });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{ padding: 3, width: "95%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Verified Engineers</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createverifiedengineer")}
                    sx={{
                        backgroundColor: "#F37922",
                        color: "#fff",
                        fontWeight: "bold",
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        py: 1.2,
                    }}
                >
                    + Add Engineer
                </Button>
            </Box>

            {loading && <Box display="flex" justifyContent="center" alignItems="center" height="200px"><CircularProgress /></Box>}
            {error && <Box sx={{ textAlign: "center", mb: 2 }}><MuiAlert severity="error">{error}</MuiAlert></Box>}

            {!loading && engineers.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922", color: "#ffffffff" }}>
                                <TableCell>S.no</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Mobile</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {engineers.map((engineer, index) => (
                                <TableRow key={engineer.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{engineer.name}</TableCell>
                                    <TableCell>{engineer.email}</TableCell>
                                    <TableCell>{engineer.mobile}</TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, engineer)}><MoreVertIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && engineers.length === 0 && !error && <Typography sx={{ textAlign: "center", mt: 3 }}>No engineers found.</Typography>}

            {/* Menu Actions */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { navigate("/createverifiedengineer", { state: { engineerData: selectedEngineer } }); handleMenuClose(); }}>Edit</MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedEngineer?.id)}>Delete</MenuItem>
            </Menu>

            {/* Confirm Delete */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>Are you sure you want to delete this engineer? This action cannot be undone.</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                <MuiAlert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled" sx={{ width: "100%" }}>
                    {snackbar.message}
                </MuiAlert>
            </Snackbar>
        </Box>
    );
};

export default GetVerifiedEngineersTable;
