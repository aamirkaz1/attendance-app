const fetch = require('node-fetch');

// This is your Backend Server
module.exports = async (req, res) => {
  
  // 1. Your Google Script URL (Keep this safe on the server)
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/library/d/1vUiicwz7eLkSQAV2mWIBaz4qZsrUiORkw9pWmntMM_ExrMX4veBWceKP/19";

  // 2. Get data from the frontend (Student Name, Roll, etc.)
  const queryParams = new URLSearchParams(req.query).toString();
  
  try {
    // 3. The Server calls Google (Google trusts servers!)
    const googleResponse = await fetch(`${GOOGLE_SCRIPT_URL}?${queryParams}`);
    const data = await googleResponse.json();

    // 4. Send the data back to your website
    res.setHeader('Access-Control-Allow-Origin', '*'); // Allow any browser to connect
    res.status(200).json(data);
    
  } catch (error) {
    res.status(500).json({ error: "Failed to connect to Google", details: error.message });
  }
};