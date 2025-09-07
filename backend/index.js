import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const PISIGNAGE_URL = 'http://apex-pisignage-1:3000';
const AUTH_HEADER = 'Basic ' + Buffer.from('octopus:octopus').toString('base64');

// Get list of groups
app.get('/api/groups', async (req, res) => {
  try {
    const response = await fetch(`${PISIGNAGE_URL}/api/groups`, {
      headers: { Authorization: AUTH_HEADER },
    });
    const text = await response.text();
    const json = JSON.parse(text);

    const groups = json.data.map(g => g.name);
    res.json(groups);
  } catch (err) {
    console.error('Error fetching groups:', err);
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
});

// Get list of playlists
app.get('/api/playlists', async (req, res) => {
  try {
    const response = await fetch(`${PISIGNAGE_URL}/api/playlists`, {
      headers: { Authorization: AUTH_HEADER },
    });
    const text = await response.text();
    const json = JSON.parse(text);

    const playlists = json.data.map(p => p.name);
    res.json(playlists);
  } catch (err) {
    console.error('Error fetching playlists:', err);
    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
});

// Get players by group name
app.get('/api/group-players/:groupName', async (req, res) => {
  const { groupName } = req.params;
  try {
    const response = await fetch(`${PISIGNAGE_URL}/api/players`, {
      headers: { Authorization: AUTH_HEADER },
    });

    const text = await response.text();
    const json = JSON.parse(text);

    if (!Array.isArray(json.data?.objects)) {
      console.error('Unexpected player format:', json);
      return res.status(500).json({ error: 'Unexpected player format' });
    }

    const filteredPlayers = json.data.objects
      .filter(p => p.group?.name === groupName)
      .map(p => ({
        id: p._id,
        name: p.name,
        ip: p.myIpAddress,
        playlist: p.currentPlaylist,
      }));

    res.json(filteredPlayers);
  } catch (err) {
    console.error('Error fetching players:', err);
    res.status(500).json({ error: 'Failed to fetch players' });
  }
});

app.listen(port, () => {
  console.log(`? Backend running on port ${port}`);
});
