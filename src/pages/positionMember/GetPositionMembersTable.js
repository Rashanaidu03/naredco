// src/pages/PositionMembers/GetPositionMembersTable.jsx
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
    Alert,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import {
    getAllPositionMembers,
    deletePositionMember,
} from "../../Apis/positionMemberApi";

const GetPositionMembersTable = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedMember, setSelectedMember] = useState(null);

    const navigate = useNavigate();

    const fetchMembers = async () => {
        try {
            setLoading(true);
            const response = await getAllPositionMembers();
            setMembers(response?.data || []);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch position members.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleMenuOpen = (event, member) => {
        setAnchorEl(event.currentTarget);
        setSelectedMember(member);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedMember(null);
    };

    const confirmDelete = (id) => {
        setSelectedId(id);
        setOpenConfirm(true);
        handleMenuClose();
    };

    const handleDelete = async () => {
        try {
            await deletePositionMember(selectedId);
            setMembers((prev) => prev.filter((m) => m.id !== selectedId));
            setSnackbar({
                open: true,
                message: "Assignment deleted successfully!",
                severity: "success",
            });
        } catch (err) {
            console.error(err);
            setSnackbar({
                open: true,
                message: "Failed to delete assignment",
                severity: "error",
            });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{ padding: 3, width: "95%" }}>
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    Position Assignments
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createpositionmember")}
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
                    + Assign Position
                </Button>
            </Box>

            {/* Loading / Error / Data */}
            {loading && (
                <Box display="flex" justifyContent="center" alignItems="center" height="200px">
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Box sx={{ textAlign: "center", mb: 2 }}>
                    <Alert severity="error">{error}</Alert>
                </Box>
            )}

            {!loading && members.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922" }}>
                                <TableCell sx={{ color: "#fff" }}>S.no</TableCell>
                                {/* <TableCell sx={{ color: "#fff" }}>User</TableCell> */}
                                <TableCell sx={{ color: "#fff" }}>Position</TableCell>
                                <TableCell sx={{ color: "#fff" }}>Start Date</TableCell>
                                <TableCell sx={{ color: "#fff" }}>End Date</TableCell>
                                {/* <TableCell sx={{ color: "#fff" }}>Status</TableCell> */}
                                <TableCell sx={{ color: "#fff" }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {members.map((member, index) => (
                                <TableRow key={member.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    {/* <TableCell>{member.user?.name}</TableCell> */}
                                    <TableCell>{member.position?.name}</TableCell>
                                    <TableCell>{member.startDate}</TableCell>
                                    <TableCell>{member.endDate || "-"}</TableCell>
                                    {/* <TableCell>
                                        {member.isActive ? "Active" : "Inactive"}
                                    </TableCell> */}
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, member)}>
                                            <MoreVertIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && members.length === 0 && !error && (
                <Typography sx={{ textAlign: "center", mt: 3 }}>
                    No assignments found.
                </Typography>
            )}

            {/* Menu Actions */}
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => {
                    navigate("/createpositionmember", { state: { assignmentData: selectedMember } });
                    handleMenuClose();
                }}>Edit</MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedMember?.id)}>Delete</MenuItem>
            </Menu>

            {/* Confirm Delete */}
            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this assignment? This action cannot
                        be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default GetPositionMembersTable;
