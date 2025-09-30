import React, { useEffect, useState } from "react";
import {
    Box, Typography, Table, TableHead, TableBody, TableRow, TableCell,
    TableContainer, Paper, Button, CircularProgress, IconButton, Menu, MenuItem,
    Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
    Snackbar
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import { getAllDocuments, deleteDocument } from "../../Apis/DocumentsApi";

const GetDocumentsTable = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const navigate = useNavigate();

    const fetchDocuments = async () => {
        try {
            setLoading(true);
            const res = await getAllDocuments();
            setDocuments(res.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchDocuments(); }, []);

    const handleMenuOpen = (e, doc) => { setAnchorEl(e.currentTarget); setSelectedDocument(doc); };
    const handleMenuClose = () => { setAnchorEl(null); setSelectedDocument(null); };
    const confirmDelete = (id) => { setSelectedId(id); setOpenConfirm(true); handleMenuClose(); };

    const handleDelete = async () => {
        try {
            await deleteDocument(selectedId);
            setDocuments(prev => prev.filter(doc => doc.id !== selectedId));
            setSnackbar({ open: true, message: "Document deleted!", severity: "success" });
        } catch (err) {
            setSnackbar({ open: true, message: "Failed to delete document", severity: "error" });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Documents</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createdocument")}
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
                    + Add Document
                </Button>
            </Box>

            {loading ? <CircularProgress /> : documents.length === 0 ? <Typography>No documents found.</Typography> :
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922", color: "#ffffff" }}>
                                <TableCell>S.no</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Files</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {documents.map((doc, idx) => (
                                <TableRow key={doc.id}>
                                    <TableCell>{idx + 1}</TableCell>
                                    <TableCell>{doc.name}</TableCell>
                                    <TableCell>
                                        {Array.isArray(doc.url) ? (
                                            doc.url.map((file, i) => (
                                                <img
                                                    key={i}
                                                    src={file}
                                                    alt={doc.name}
                                                    style={{
                                                        width: 50,
                                                        height: 50,
                                                        marginRight: 5,
                                                        borderRadius: 8,
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            ))
                                        ) : doc.url ? (
                                            <img
                                                src={doc.url}
                                                alt={doc.name}
                                                style={{
                                                    width: 50,
                                                    height: 50,
                                                    marginRight: 5,
                                                    borderRadius: 8,
                                                    objectFit: "cover",
                                                }}
                                            />
                                        ) : (
                                            <span>No file</span>
                                        )}
                                    </TableCell>

                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, doc)}><MoreVertIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            }

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { navigate("/createdocument", { state: { documentData: selectedDocument } }); handleMenuClose(); }}>Edit</MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedDocument.id)}>Delete</MenuItem>
            </Menu>

            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>Are you sure you want to delete this document?</DialogContentText>
                </DialogContent>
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

export default GetDocumentsTable;
