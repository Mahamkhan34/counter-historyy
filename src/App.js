import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const increment = () => {
    const newValue = count + 1;
    setCount(newValue);
    setHistory([...history, newValue]);
  };

  const decrement = () => {
    const newValue = count - 1;
    setCount(newValue);
    setHistory([...history, newValue]);
  };

  const reset = () => {
    setCount(0);
    setHistory([...history, 0]);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>✨ Counter App</h1>

        <h2 style={styles.count}>{count}</h2>

        <div style={styles.buttonContainer}>
          <button style={styles.button} onClick={increment}>➕</button>
          <button style={styles.button} onClick={decrement}>➖</button>
          <button style={styles.resetButton} onClick={reset}>🔄</button>
        </div>

        <h3 style={styles.historyTitle}>📜 History</h3>

        <ul style={styles.historyList}>
          {history.length === 0 ? (
            <p>No history yet</p>
          ) : (
            history.map((item, index) => (
              <li key={index} style={styles.historyItem}>
                {item}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
  },
  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "300px",
  },
  title: {
    marginBottom: "10px",
  },
  count: {
    fontSize: "40px",
    margin: "20px 0",
    color: "#333",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "20px",
  },
  button: {
    fontSize: "20px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#4CAF50",
    color: "white",
  },
  resetButton: {
    fontSize: "20px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#f44336",
    color: "white",
  },
  historyTitle: {
    marginTop: "10px",
  },
  historyList: {
    listStyle: "none",
    padding: 0,
    maxHeight: "120px",
    overflowY: "auto",
  },
  historyItem: {
    background: "#f1f1f1",
    margin: "5px 0",
    padding: "5px",
    borderRadius: "5px",
  },
};

export default App;