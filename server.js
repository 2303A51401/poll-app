const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🟢 In-memory storage
let polls = [];

// Create Poll
app.post("/poll", (req, res) => {
  const newPoll = {
    id: Date.now().toString(),
    question: req.body.question,
    options: req.body.options.map(o => ({
      text: o.text,
      votes: 0
    }))
  };

  polls.push(newPoll);
  res.json(newPoll);
});

// Get Polls
app.get("/polls", (req, res) => {
  res.json(polls);
});

// Vote
app.post("/vote/:id/:index", (req, res) => {
  const poll = polls.find(p => p.id === req.params.id);

  if (poll) {
    poll.options[req.params.index].votes++;
    res.json(poll);
  } else {
    res.status(404).json({ error: "Poll not found" });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));