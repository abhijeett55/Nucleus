import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import './TimerWidget.css';

export function TimerWidget() {
  const [mode, setMode] = useState<'stopwatch' | 'timer'>('stopwatch');
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  
  // Timer specific states
  const [targetSeconds, setTargetSeconds] = useState<number>(300); // Default 5 mins
  const [inputMinutes, setInputMinutes] = useState<string>('05');
  const [inputSeconds, setInputSeconds] = useState<string>('00');

  const containerRef = useRef<HTMLDivElement>(null);

  // Interval timer handler
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (mode === 'stopwatch') {
            return prev + 1;
          } else {
            // Timer mode
            if (prev <= 1) {
              setIsRunning(false); // Stop when it hits 0
              return 0;
            }
            return prev - 1;
          }
        });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, mode]);

  // Click outside listener to close popover
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleModeChange = (newMode: 'stopwatch' | 'timer') => {
    if (mode === newMode) return;
    setMode(newMode);
    setIsRunning(false);
    if (newMode === 'stopwatch') {
      setSeconds(0);
    } else {
      setSeconds(targetSeconds);
    }
  };

  const handleSetTimer = () => {
    const mins = parseInt(inputMinutes || '0', 10);
    const secs = parseInt(inputSeconds || '0', 10);
    const total = (mins * 60) + secs;
    setTargetSeconds(total);
    setSeconds(total);
    setIsRunning(false);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRunning(false);
    setSeconds(mode === 'stopwatch' ? 0 : targetSeconds);
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRunning((prev) => !prev);
  };

  return (
    <div className="timer-widget-wrapper" ref={containerRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="timer-trigger-btn"
        title="Practice Stopwatch / Timer"
      >
        <Clock 
          size={14} 
          className={isRunning ? 'timer-icon-running' : 'timer-icon-idle'} 
        />
        <span className="timer-display-text">{formatTime(seconds)}</span>
      </button>

      {/* Popover Card */}
      {isOpen && (
        <div className="timer-popover-card">
          
          {/* Mode Tabs */}
          <div className="timer-tabs">
            <button 
              className={`timer-tab ${mode === 'stopwatch' ? 'active' : ''}`}
              onClick={() => handleModeChange('stopwatch')}
            >
              Stopwatch
            </button>
            <button 
              className={`timer-tab ${mode === 'timer' ? 'active' : ''}`}
              onClick={() => handleModeChange('timer')}
            >
              Timer
            </button>
          </div>

          {/*<div className="timer-digits-large" style={{ color: mode === 'timer' && seconds === 0 && targetSeconds > 0 ? '#ff7b72' : 'inherit' }}>
            {formatTime(seconds)}
          </div>*/}
          <div className={`timer-digits-large ${mode === 'timer' && seconds === 0 && targetSeconds > 0 ? 'time-up' : ''}`}>
            {formatTime(seconds)}
          </div>

          {/* Set Timer Inputs (Only show if mode is timer and not running) */}
          {mode === 'timer' && !isRunning && (
            <div className="timer-set-row">
              <input
                type="number"
                min="0"
                max="99"
                value={inputMinutes}
                onChange={(e) => setInputMinutes(e.target.value)}
                className="timer-input"
              />
              <span>:</span>
              <input
                type="number"
                min="0"
                max="59"
                value={inputSeconds}
                onChange={(e) => setInputSeconds(e.target.value)}
                className="timer-input"
              />
              <button onClick={handleSetTimer} className="btn-timer-set">Set</button>
            </div>
          )}

          <div className="timer-actions-row">
            <button
              onClick={handleToggle}
              disabled={mode === 'timer' && seconds === 0}
              className={`btn-timer-toggle ${isRunning ? 'btn-timer-pause' : 'btn-timer-start'}`}
            >
              {isRunning ? (
                <>
                  <Pause size={13} />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play size={13} fill="currentColor" />
                  <span>Start</span>
                </>
              )}
            </button>

            <button
              onClick={handleReset}
              className="btn-timer-reset"
              title="Reset"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TimerWidget;