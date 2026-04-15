const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const DB_FILE = path.join(__dirname, 'data', 'shipments.json');

if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

if (!fs.existsSync(DB_FILE)) {
    const initialData = {
        shipments: [
            {
                id: "1",
                trackingNumber: "DHL987654",
                status: "Out for Delivery",
                location: "Miami, FL",
                lat: 25.7617,
                lng: -80.1918,
                eta: "Today, 6:00 PM",
                customerEmail: "customer1@example.com",
                lastUpdated: new Date().toISOString(),
                history: [{ status: "Package picked up", location: "Miami, FL", timestamp: new Date().toISOString() }]
            },
            {
                id: "2",
                trackingNumber: "1234567890",
                status: "In Transit",
                location: "Chicago, IL",
                lat: 41.8781,
                lng: -87.6298,
                eta: "April 18, 2026",
                customerEmail: "customer2@example.com",
                lastUpdated: new Date().toISOString(),
                history: []
            }
        ],
        adminEmails: ["your-email@gmail.com"]
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}

function readDB() {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/my-shipments', (req, res) => {
    const db = readDB();
    const customerEmail = req.query.email;
    if (!customerEmail) {
        return res.status(400).json({ error: 'Email required' });
    }
    const shipments = db.shipments.filter(s => s.customerEmail === customerEmail);
    res.json(shipments);
});

app.get('/api/all-shipments', (req, res) => {
    const db = readDB();
    res.json(db.shipments);
});

app.get('/api/track/:trackingNumber', (req, res) => {
    const db = readDB();
    const shipment = db.shipments.find(s => s.trackingNumber === req.params.trackingNumber);
    if (shipment) {
        res.json(shipment);
    } else {
        res.status(404).json({ error: 'Tracking number not found' });
    }
});

app.post('/api/shipments', (req, res) => {
    const db = readDB();
    const newShipment = {
        id: Date.now().toString(),
        trackingNumber: req.body.trackingNumber,
        status: req.body.status || "Processing",
        location: req.body.location,
        lat: parseFloat(req.body.lat),
        lng: parseFloat(req.body.lng),
        eta: req.body.eta,
        customerEmail: req.body.customerEmail,
        lastUpdated: new Date().toISOString(),
        history: [{ status: "Shipment created", location: req.body.location, timestamp: new Date().toISOString() }]
    };
    db.shipments.push(newShipment);
    writeDB(db);
    res.json(newShipment);
});

app.put('/api/shipments/:id', (req, res) => {
    const db = readDB();
    const index = db.shipments.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        db.shipments[index] = {
            ...db.shipments[index],
            status: req.body.status,
            location: req.body.location,
            lat: parseFloat(req.body.lat),
            lng: parseFloat(req.body.lng),
            eta: req.body.eta,
            lastUpdated: new Date().toISOString(),
            history: [
                { status: req.body.status, location: req.body.location, timestamp: new Date().toISOString() },
                ...(db.shipments[index].history || [])
            ]
        };
        writeDB(db);
        res.json(db.shipments[index]);
    } else {
        res.status(404).json({ error: 'Shipment not found' });
    }
});

app.delete('/api/shipments/:id', (req, res) => {
    const db = readDB();
    db.shipments = db.shipments.filter(s => s.id !== req.params.id);
    writeDB(db);
    res.json({ message: 'Shipment deleted' });
});

app.post('/api/generate-tracking', (req, res) => {
    const randomNum = Math.floor(Math.random() * 9000000000) + 1000000000;
    const trackingNumber = `DHL${randomNum}`;
    res.json({ trackingNumber });
});

app.get('/api/is-admin/:email', (req, res) => {
    const db = readDB();
    const isAdmin = db.adminEmails.includes(req.params.email);
    res.json({ isAdmin });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
