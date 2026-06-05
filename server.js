// Node.js/Express Backend - Database Interaction
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Define Contact Schema
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

// Create Contact Model
const Contact = mongoose.model('Contact', contactSchema);

// API Routes

// GET - Retrieve all contacts
app.get('/api/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching contacts', error });
    }
});

// GET - Retrieve single contact by ID
app.get('/api/contacts/:id', async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }
        res.json(contact);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching contact', error });
    }
});

// POST - Create new contact
app.post('/api/contacts', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();
        res.status(201).json({ 
            message: 'Contact saved successfully', 
            contact: newContact 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error saving contact', error });
    }
});

// PUT - Update contact
app.put('/api/contacts/:id', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            { name, email, message },
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        res.json({ 
            message: 'Contact updated successfully', 
            contact 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error updating contact', error });
    }
});

// DELETE - Remove contact
app.delete('/api/contacts/:id', async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        res.json({ 
            message: 'Contact deleted successfully', 
            contact 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting contact', error });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
