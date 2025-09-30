import React, { useEffect, useState } from "react";
import { Box, Typography, Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Paper, Button, CircularProgress, IconButton, Menu, MenuItem, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Snackbar } from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { getAllVendors, deleteVendor } from "../../Apis/vendorApi";

const GetVendorsTable = () => {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedVendor, setSelectedVendor] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const navigate = useNavigate();

    const fetchVendors = async () => {
        try {
            setLoading(true);
            const res = await getAllVendors();
            setVendors(res.vendors || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchVendors(); }, []);

    const handleMenuOpen = (e, vendor) => { setAnchorEl(e.currentTarget); setSelectedVendor(vendor); };
    const handleMenuClose = () => { setAnchorEl(null); setSelectedVendor(null); };
    const confirmDelete = (id) => { setSelectedId(id); setOpenConfirm(true); handleMenuClose(); };
    const handleDelete = async () => {
        try { await deleteVendor(selectedId); setVendors(prev => prev.filter(v => v.id !== selectedId)); setSnackbar({ open: true, message: "Vendor deleted!", severity: "success" }); }
        catch (err) { setSnackbar({ open: true, message: "Failed to delete vendor", severity: "error" }); }
        finally { setOpenConfirm(false); setSelectedId(null); }
    };

    return (
        <Box sx={{ padding: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Vendors</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createvendor")}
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
                    + Add Vendor
                </Button>
            </Box>
            {loading ? <CircularProgress /> : vendors.length === 0 ? <Typography>No vendors found.</Typography> :
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922", color: "#ffffffff" }}>
                                <TableCell>S.no</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Price</TableCell>
                                <TableCell>Total Suppliers</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {vendors.map((v, idx) => (
                                <TableRow key={v.id}>
                                    <TableCell>{idx + 1}</TableCell>
                                    <TableCell>{v.name}</TableCell>
                                    <TableCell>{v.price}</TableCell>
                                    <TableCell>{v.totalSuppliers}</TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, v)}><MoreVertIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            }

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { navigate("/createvendor", { state: { vendorData: selectedVendor } }); handleMenuClose(); }}>Edit</MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedVendor.id)}>Delete</MenuItem>
            </Menu>

            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent><DialogContentText>Are you sure to delete this vendor?</DialogContentText></DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
                </DialogActions>
            </Dialog>

            <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                <MuiAlert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} variant="filled">{snackbar.message}</MuiAlert>
            </Snackbar>
        </Box>
    );
};

export default GetVendorsTable;
