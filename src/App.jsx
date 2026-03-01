import { useState, useEffect, useRef } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Start interval when running
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup interval
    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setSeconds(0);
  };

  // Format time as m:ss
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${minutes}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Stopwatch</h1>

      <h2>Time: {formattedTime}</h2>

      {isRunning ? (
        <button onClick={handleStartStop}>Stop</button>
      ) : (
        <button onClick={handleStartStop}>Start</button>
      )}

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;