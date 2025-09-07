// backend/routes/group-players.js
import express from 'express';
import fetch from 'node-fetch';

const router = express.Router();

const PISIGNAGE_URL = 'http://apex-pisignage-1:3000';
const AUTH_HEADER = 'Basic ' + Buffer.from('octopus:octopus').toString('base64');

router.get('/:groupName', async (req, res) => {
  const groupName = req.params.groupName;

  try {
    const response = await fetch(`${PISIGNAGE_URL}/api/players`, {
      headers: { Authorization: AUTH_HEADER }
    });

    if (!response.ok) {
      const text = await response.text(); // grab full error body
      console.error('Fetch failed with status', response.status, text);
      return res.status(500).json({ error: 'Failed to fetch players from piSignage' });
    }

    const data = await response.json();
    const players = data.data.objects || [];

    const filtered = players
      .filter(player => player.group?.name === groupName)
      .map(player => ({
        id: player._id,
        name: player.name,
        ip: player.myIpAddress,
        playlist: player.currentPlaylist
      }));

    res.json(filtered);
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ error: 'Failed to fetch players (unexpected error)' });
  }
});

export default router;
