const { geminiApiKey } = require('../../config/config');
const topicQueries = require('../../models/queries/topic');

const createTopic = (req, res) => {
  const { user_id, title, description, status, topic_type } = req.body;

  if (topic_type === 'need_clarification') {
    const prompt = `you are content writer explane me about this topics : ${title}`;

    fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    )
      .then((response) => response.json())
      .then((data) => {
        const aiDescription =
          data.candidates?.[0]?.content?.parts?.[0]?.text || description;

        return topicQueries.createTopic(
          user_id,
          title,
          aiDescription,
          status,
          topic_type
        );
      })
      .then((newTopic) => res.status(201).json(newTopic))
      .catch((err) => res.status(500).json({ error: err.message }));
  } else {
    topicQueries
      .createTopic(user_id, title, description, status, topic_type)
      .then((newTopic) => res.status(201).json(newTopic))
      .catch((err) => res.status(500).json({ error: err.message }));
  }
};

const getTopicsByUserId = (req, res) => {
  const { userId } = req.params;

  topicQueries
    .getTopicsByUserId(userId)
    .then((topics) => res.json(topics))
    .catch((err) => res.status(500).json({ error: err.message }));
};

const updateTopic = (req, res) => {
  const { id } = req.params;
  const { title, description, status, topic_type } = req.body;

  topicQueries
    .updateTopic(id, title, description, status, topic_type)
    .then((updated) => res.json(updated))
    .catch((err) => res.status(500).json({ error: err.message }));
};

const deleteTopic = (req, res) => {
  const { id } = req.params;

  topicQueries
    .deleteTopic(id)
    .then((deleted) => res.json(deleted))
    .catch((err) => res.status(500).json({ error: err.message }));
};

module.exports = {
  createTopic,
  getTopicsByUserId,
  updateTopic,
  deleteTopic,
};
