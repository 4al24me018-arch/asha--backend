const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let SYNC_DB = []; // In hackathon, this is your cloud DB

// Health Check
app.get('/', (req, res) => res.json({ status: "ASHA Saathi Online", syncedRecords: SYNC_DB.length }));

// Sync from Phone -> Server (Offline to Online)
app.post('/api/sync', (req, res) => {
  const { visits, referrals } = req.body;
  SYNC_DB.push({ time: new Date(), visits, referrals });
  console.log("SYNCED:", visits?.length, "visits");
  res.json({ success: true, message: "Synced Successfully", total: SYNC_DB.length });
});

// Get all data for PHC Doctor Dashboard
app.get('/api/dashboard', (req, res) => {
  res.json(SYNC_DB);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Backend Running on port ' + PORT)
})
