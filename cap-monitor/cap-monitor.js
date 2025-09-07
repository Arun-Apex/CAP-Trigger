const axios = require('axios');
const xml2js = require('xml2js');
const mysql = require('mysql2/promise');
const { triggerPiSignage } = require('./utils/pisignage');

// CAP Atom feed
const capFeedUrl = 'https://www.tmd.go.th/api/xml/CAP';

// PiSignage credentials and host
const pisignageHost = 'http://apex-pisignage-1:3000';
const pisignageUsername = 'octopus';
const pisignagePassword = 'octopus';

// MySQL config (Docker service name for host)
const dbConfig = {
  host: 'cap-db',
  user: 'root',
  password: 'cap@1234',
  database: 'capdb'
};

async function fetchCAPFeed() {
  try {
    const response = await axios.get(capFeedUrl);
    const xml = response.data;
    const parsed = await xml2js.parseStringPromise(xml, { explicitArray: false });

    const entries = parsed.feed?.entry;
    if (!entries || entries.length === 0) {
      console.log('? No entries found in CAP feed.');
      return;
    }

    const latest = Array.isArray(entries) ? entries[0] : entries;
    const capLink = latest?.link?.['$']?.href;

    if (!capLink) {
      console.log('? No CAP XML link found in latest entry.');
      return;
    }

    console.log(`?? CAP Alert XML found: ${capLink}`);
    await fetchCAPAlert(capLink);
  } catch (err) {
    console.error('? Error fetching CAP feed:', err.message);
  }
}

async function fetchCAPAlert(xmlUrl) {
  try {
    const response = await axios.get(xmlUrl);
    const xml = response.data;
    const result = await xml2js.parseStringPromise(xml, { explicitArray: false });

    const alert = result.alert;
    const info = alert?.info;
    const severity = info?.severity;
    const area = info?.area?.areaDesc || 'Unknown';

    if (!severity) {
      console.log('?? No severity found in alert.');
      return;
    }

    console.log(`?? Alert Severity: ${severity}, Area: ${area}`);
    await checkTriggers(severity);
  } catch (err) {
    console.error('? Error fetching CAP XML:', err.message);
  }
}

async function checkTriggers(severity) {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      'SELECT * FROM triggers WHERE severity = ?',
      [severity]
    );

    if (rows.length === 0) {
      console.log(`?? No triggers matched for severity: ${severity}`);
    }

    for (const row of rows) {
      const { group_name, playlist } = row;
      console.log(`? Trigger matched: Group=${group_name}, Playlist=${playlist}`);
      await triggerPiSignage(group_name, playlist, pisignageHost, pisignageUsername, pisignagePassword);
    }

    await connection.end();
  } catch (err) {
    console.error('? MySQL error:', err.message);
  }
}

// Start monitoring every 60 seconds
console.log('??? CAP Monitor started...');
setInterval(fetchCAPFeed, 60000);
