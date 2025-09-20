import React, { useState, useEffect, useRef } from "react";

const Clock = () => {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerLabel, setTimerLabel] = useState("Session");
  const timerRef = useRef(null);
  const beepRef = useRef(null);

  // Format MM:SS
  const formatTime = (time) => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    return (
      (minutes < 10 ? "0" + minutes : minutes) +
      ":" +
      (seconds < 10 ? "0" + seconds : seconds)
    );
  };

  // Timer countdown
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 0) {
            // play beep
            beepRef.current.currentTime = 0;
            beepRef.current.play();

            // switch timer
            if (timerLabel === "Session") {
              setTimerLabel("Break");
              return breakLength * 60;
            } else {
              setTimerLabel("Session");
              return sessionLength * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning, timerLabel, breakLength, sessionLength]);

  // Reset button
  const handleReset = () => {
    clearInterval(timerRef.current);
    setTimerRunning(false);
    setBreakLength(5);
    setSessionLength(25);
    setTimeLeft(25 * 60);
    setTimerLabel("Session");
    beepRef.current.pause();
    beepRef.current.currentTime = 0;
  };

  // Start/Stop button
  const handleStartStop = () => {
    setTimerRunning((prev) => !prev);
  };

  // Handle session changes (update display if stopped)
  const handleSessionChange = (newLength) => {
    setSessionLength(newLength);
    if (!timerRunning && timerLabel === "Session") {
      setTimeLeft(newLength * 60);
    }
  };

  return (
    <div className="App">
      <h1>25 + 5 Clock</h1>

      <div className="length-controls">
        <div>
          <h2 id="break-label">Break Length</h2>
          <button
            id="break-decrement"
            onClick={() =>
              !timerRunning && breakLength > 1 && setBreakLength(breakLength - 1)
            }
            disabled={timerRunning}
          >
            ⬇
          </button>
          <span id="break-length">{breakLength}</span>
          <button
            id="break-increment"
            onClick={() =>
              !timerRunning && breakLength < 60 && setBreakLength(breakLength + 1)
            }
            disabled={timerRunning}
          >
            ⬆
          </button>
        </div>

        <div>
          <h2 id="session-label">Session Length</h2>
          <button
            id="session-decrement"
            onClick={() =>
              !timerRunning && sessionLength > 1 && handleSessionChange(sessionLength - 1)
            }
            disabled={timerRunning}
          >
            ⬇
          </button>
          <span id="session-length">{sessionLength}</span>
          <button
            id="session-increment"
            onClick={() =>
              !timerRunning && sessionLength < 60 && handleSessionChange(sessionLength + 1)
            }
            disabled={timerRunning}
          >
            ⬆
          </button>
        </div>
      </div>

      <div id="timer">
        <h2 id="timer-label">{timerLabel}</h2>
        <h1 id="time-left">{formatTime(timeLeft)}</h1>
      </div>

      <div className="controls">
        <button id="start_stop" onClick={handleStartStop}>
          {timerRunning ? "⏸" : "▶"}
        </button>
        <button id="reset" onClick={handleReset}>
          ⟳
        </button>
      </div>

      <audio
        id="beep"
        preload="auto"
        ref={beepRef}
        src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      />
    </div>
  );
};

export default Clock;
