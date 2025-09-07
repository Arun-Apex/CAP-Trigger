const axios = require('axios');

async function triggerPiSignage(group, playlist, host, username, password) {
  // Ensure host does not end with a slash
  const cleanHost = host.replace(/\/+$/, '');
  const url = `${cleanHost}/api/groups/${group}/schedule`;

  const payload = {
    schedule: [{
      name: 'CAP Trigger',
      playlist,
      start: '00:00',
      end: '23:59',
      days: [0, 1, 2, 3, 4, 5, 6],
      enabled: true
    }]
  };

  try {
    await axios.post(url, payload, {
      auth: { username, password }
    });
    console.log(`? PiSignage triggered: Group=${group}, Playlist=${playlist}`);
  } catch (err) {
    console.error('? PiSignage trigger failed:', err.message);
  }
}

module.exports = { triggerPiSignage };
