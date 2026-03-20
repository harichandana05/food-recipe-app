import React, { useState, useEffect } from "react";
import "../styles/CookingTimer.css";

const CookingTimer = ({ initialMinutes }) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Reset timer when initialMinutes prop changes
    setTimeLeft(initialMinutes * 60);
    setIsRunning(false);
    setIsFinished(false);
  }, [initialMinutes]);

  useEffect(() => {
    let intervalId;
    if (isRunning && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      setIsFinished(true);
      // Optional: Add a simple beep sound here if needed.
    }
    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft]);

  const handleStartStop = () => {
    if (isFinished) {
      // Reset if finished
      setTimeLeft(initialMinutes * 60);
      setIsFinished(false);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(initialMinutes * 60);
  };

  const addTime = (minutes) => {
    setTimeLeft((prev) => prev + minutes * 60);
    setIsFinished(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Calculate progress percentage
  const totalSeconds = initialMinutes * 60;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - timeLeft) / totalSeconds) * 100 : 0;

  return (
    <div className={`cooking-timer-container ${isFinished ? "finished" : ""}`}>
      <div className="timer-header">
        <h3>⏱️ Smart Cooking Timer</h3>
      </div>
      
      <div className="timer-display-wrapper">
        <svg className="timer-progress-ring" viewBox="0 0 120 120">
          <circle
            className="timer-progress-bg"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="timer-progress-bar"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            strokeWidth="8"
            strokeDasharray="339.29"
            strokeDashoffset={339.29 - (progressPercent / 100) * 339.29}
            strokeLinecap="round"
          />
        </svg>
        <div className={`timer-time ${isRunning ? "active" : ""}`}>
          {formatTime(timeLeft)}
        </div>
      </div>

      {isFinished && <div className="timer-alert">Time's up! Your dish is ready! 🍽️</div>}

      <div className="timer-controls">
        <button className={`timer-btn ${isRunning ? "pause" : "start"}`} onClick={handleStartStop}>
          {isRunning ? "⏸ Pause" : isFinished ? "🔄 Restart" : "▶ Start"}
        </button>
        <button className="timer-btn reset" onClick={handleReset} disabled={timeLeft === totalSeconds && !isFinished}>
          ⏹ Reset
        </button>
      </div>

      <div className="timer-quick-adds">
        <button onClick={() => addTime(1)}>+1 Min</button>
        <button onClick={() => addTime(5)}>+5 Mins</button>
      </div>
    </div>
  );
};

export default CookingTimer;
