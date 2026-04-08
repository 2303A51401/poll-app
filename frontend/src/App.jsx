import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const API = "http://localhost:5000";

export default function App() {
  const [polls, setPolls] = useState([]);
  const [question, setQuestion] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");

  const fetchPolls = async () => {
    const res = await axios.get(`${API}/polls`);
    setPolls(res.data);
  };

  useEffect(() => {
    fetchPolls();
  }, []);

  const createPoll = async () => {
    if (!question || !opt1 || !opt2) {
      alert("Please fill all fields");
      return;
    }

    await axios.post(`${API}/poll`, {
      question,
      options: [{ text: opt1 }, { text: opt2 }]
    });

    setQuestion("");
    setOpt1("");
    setOpt2("");

    fetchPolls();
  };

  const vote = async (id, index) => {
    await axios.post(`${API}/vote/${id}/${index}`);
    fetchPolls();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Poll App</h1>

      <input
        value={question}
        onChange={e => setQuestion(e.target.value)}
        placeholder="Question"
      />
      <input
        value={opt1}
        onChange={e => setOpt1(e.target.value)}
        placeholder="Option 1"
      />
      <input
        value={opt2}
        onChange={e => setOpt2(e.target.value)}
        placeholder="Option 2"
      />

      <button onClick={createPoll}>Create</button>

      {polls.map(p => {
        const data = {
          labels: p.options.map(o => o.text),
          datasets: [
            {
              label: "Votes",
              data: p.options.map(o => o.votes),
              backgroundColor: ["#4CAF50", "#2196F3"]
            }
          ]
        };

        return (
          <div key={p.id} style={{ marginTop: "20px" }}>
            <h3>{p.question}</h3>

            {p.options.map((o, i) => (
              <button key={i} onClick={() => vote(p.id, i)}>
                {o.text} ({o.votes})
              </button>
            ))}

            {/* 📊 Graph */}
            <div style={{ width: "300px", marginTop: "10px" }}>
              <Bar data={data} />
            </div>
          </div>
        );
      })}
    </div>
  );
}