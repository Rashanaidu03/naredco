// src/pages/Event/GetEventsTable.jsx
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
import { getAllEvents, deleteEvent } from "../../Apis/eventApi";

const GetEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
    const navigate = useNavigate();

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const res = await getAllEvents();
            setEvents(res.events || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchEvents(); }, []);

    const handleMenuOpen = (e, event) => { setAnchorEl(e.currentTarget); setSelectedEvent(event); };
    const handleMenuClose = () => { setAnchorEl(null); setSelectedEvent(null); };
    const confirmDelete = (id) => { setSelectedId(id); setOpenConfirm(true); handleMenuClose(); };

    const handleDelete = async () => {
        try {
            await deleteEvent(selectedId);
            setEvents(prev => prev.filter(ev => ev.id !== selectedId));
            setSnackbar({ open: true, message: "Event deleted!", severity: "success" });
        } catch (err) {
            setSnackbar({ open: true, message: "Failed to delete event", severity: "error" });
        } finally {
            setOpenConfirm(false);
            setSelectedId(null);
        }
    };

    return (
        <Box sx={{}}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" fontWeight="bold">Events</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate("/createevent")}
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
                    + Add Event
                </Button>
            </Box>

            {loading ? <CircularProgress /> : events.length === 0 ? <Typography>No events found.</Typography> :
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#F37922", color: "#ffffffff" }}>
                                <TableCell>S.no</TableCell>
                                <TableCell>Image</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Time</TableCell>
                                <TableCell>Organiser</TableCell>
                                <TableCell>Address</TableCell>
                                <TableCell>About Event</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {events.map((ev, idx) => (
                                <TableRow key={ev.id}>
                                    <TableCell>{idx + 1}</TableCell>
                                    <TableCell>
                                        {ev.image && (
                                            <img src={ev.image} alt={ev.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: "cover" }} />
                                        )}
                                    </TableCell>
                                    <TableCell>{ev.name}</TableCell>
                                    <TableCell>{ev.date}</TableCell>
                                    <TableCell>{ev.time}</TableCell>
                                    <TableCell>{ev.eventOrganaiser}</TableCell>
                                    <TableCell>{ev.address}</TableCell>
                                    <TableCell>{ev.aboutEvent}</TableCell>
                                    <TableCell>
                                        <IconButton onClick={(e) => handleMenuOpen(e, ev)}><MoreVertIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            }

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={() => { navigate("/createevent", { state: { eventData: selectedEvent } }); handleMenuClose(); }}>Edit</MenuItem>
                <MenuItem onClick={() => confirmDelete(selectedEvent.id)}>Delete</MenuItem>
            </Menu>

            <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent><DialogContentText>Are you sure you want to delete this event?</DialogContentText></DialogContent>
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

export default GetEvents;
