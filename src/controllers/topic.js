const { geminiApiKey } = require('../../config/config');

const getAIResponse = (req, res) => {
  const { topic } = req.body;

  if (!topic) {
    return res.status(400).json({ error: 'Topic is required' });
  }

  fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' +
      geminiApiKey,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: topic }] }],
      }),
    }
  )
    .then((response) => response.json())
    .then((data) => {
      if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        res.json({
          topic: topic,
          aiResponse: data.candidates[0].content.parts[0].text,
        });
      } else {
        res.status(500).json({ error: 'No AI response returned' });
      }
    })
    .catch((error) => {
      console.error('Error fetching from Gemini API:', error);
      res.status(500).json({ error: 'Failed to fetch AI response' });
    });
};

module.exports = { getAIResponse };
