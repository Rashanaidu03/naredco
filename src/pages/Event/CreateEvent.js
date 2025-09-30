// src/pages/Event/CreateEvent.jsx
import React, { useState, useEffect, useContext } from "react";
import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { createEvent, updateEvent } from "../../Apis/eventApi";
import { ToastContext } from "../../utlities/toast";

const CreateEvent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const eventData = location.state?.eventData;
  const editMode = Boolean(eventData);

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    aboutEvent: "",
    eventOrganaiser: "",
    address: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useContext(ToastContext);


  useEffect(() => {
    if (editMode && eventData) {
      setFormData({
        name: eventData.name || "",
        date: eventData.date || "",
        time: eventData.time || "",
        aboutEvent: eventData.aboutEvent || "",
        eventOrganaiser: eventData.eventOrganaiser || "",
        address: eventData.address || "",
        image: null,
      });
      setImagePreview(eventData.image || null);
    }
  }, [editMode, eventData]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, image: file }));
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.time) {
      showError("Please fill all required fields");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      setLoading(true);
      let res;
      if (editMode) {
        res = await updateEvent(eventData.id, data);
      } else {
        res = await createEvent(data);
      }
      showSuccess(res.message || (editMode ? "Event updated!" : "Event created!"));
      setTimeout(() => navigate("/getevents"), 500);
    } catch (error) {
      showError(error.response?.data?.message || "Failed to save event");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
      <Paper sx={{ width: "50%", p: 5, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>
          {editMode ? "Update Event" : "Create Event"}
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField label="Event Name" name="name" value={formData.name} onChange={handleChange} fullWidth margin="normal" required />
          <TextField label="Date" type="date" name="date" value={formData.date} onChange={handleChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} required />
          <TextField label="Time" type="time" name="time" value={formData.time} onChange={handleChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} required />
          <TextField label="About Event" name="aboutEvent" value={formData.aboutEvent} onChange={handleChange} fullWidth margin="normal" multiline rows={3} />
          <TextField label="Event Organiser" name="eventOrganaiser" value={formData.eventOrganaiser} onChange={handleChange} fullWidth margin="normal" />
          <TextField label="Address" name="address" value={formData.address} onChange={handleChange} fullWidth margin="normal" />

          <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleFileChange} />
          </Button>

          {imagePreview && (
            <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
              <img src={imagePreview} alt="preview" style={{ maxWidth: "100%", maxHeight: "300px", borderRadius: "8px" }} />
            </Box>
          )}

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3, backgroundColor: "#F37922" }}>
            {loading ? (editMode ? "Updating..." : "Creating...") : editMode ? "Update Event" : "Create Event"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default CreateEvent;
