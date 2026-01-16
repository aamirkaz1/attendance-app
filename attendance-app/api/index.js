const fetch = require('node-fetch');

// This is your Backend Server
module.exports = async (req, res) => {
  
  // 1. Your Google Script URL (Keep this safe on the server)
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw7A_7pqmscBkZco_5rpeX-8fE33jOFU0oLN6j3hHS3z1cjPq0Zn5VN3dSlebRUMzIg5Q/exec";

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
