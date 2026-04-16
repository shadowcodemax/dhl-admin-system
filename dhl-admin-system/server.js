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
                history: []
            },
            {
                id: "2",
                             r: "1234567890",
                status: "In Transit",
                location: "Chicago, IL",
                lat: 41.8781,
                lng: -87.6298,
                eta                eta                etust               to                eta                lastUpdated: new Date().toISOString(),
                history: []
            }
        ],
        adminEmails: ["adedokunmuhammed@gmail.com"]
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
    const    const    const    const    const  if (!customerEmail) return res.status(400).json({ error: 'Email required' });
    const shipments = db.shipments.filter(s => s.customerEmail === customerEmail);
    res.json(shipments);
});

app.get('/api/all-shipments', (req, res) => {
    const db = readDB();
    res.json(db.shipments);
});

app.get('/api/track/:traapp.gNumber', (req, res) => {
app.get('/api/track/:traapp.gconst shipment = db.shipments.find(s => s.trackingNumber === req.params.trackingNumber);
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
        trackingNumber: req.body.trackingNumber        tracatus: req.body.statu        trackingNumber:    location: req.body.location,
        lat: parseFloat(req.body.lat),
        lng: parseFloat(req.body.lng),
                        a,
        customerEmail: req.body.customerEmail,
        lastUpdated: new Date().toISOString(),
        history: [{ status: "Shipment created", location: req.body.location, timestamp: new Date().toISOString() }]
    };
    db.shipments.pus    db.shipments.pus    db.shipments.pus    n(    db.shipments.pus   put('/api/shipments/:id', (req, res) => {
    const db = readDB();
    const index = db.s    const index = db.s    const index = db.s    const index = db.s    const index = db.s    const index = db.s    co .    const index = ex    const index = db.: req.body.status,
                                                                     req.body  at),
            lng: parseFloat(req.body.lng),
            eta: req.bo      ,
            lastUp           Date().toISOString(),
                                                                                                                                       nd                                                                            me                         
                                             nt                                              ipments/:id', (req, res) => {
    const db = readDB();
    db.shipments = db.shipments.filter(s => s.id !== req.params.id);
    writeDB(db);
    res.json({ message: 'Shipment deleted' });
});

app.post('/api/generate-tracking', (req, res) => {
    const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    const ra       const randomNum = Math.floor(Math    const randomNum = Math.floor(Math    cons})    const randomNum = Math.floor(Math    le    const randomNum = Math.fl//localhost:${PORT}`);
});
