import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";

const Switch = () => {
    const [isDark, setIsDark] = useState(false);

    // Apply body background
    useEffect(() => {
        document.body.style.backgroundColor = isDark ? "#121212" : "#f0f0f0";
        document.body.style.transition = "background-color 0.5s";
        document.body.style.color = isDark ? "#fff" : "#000";
    }, [isDark]);

    const handleToggle = () => {
        setIsDark(!isDark);
    };

    return (
        <StyledSwitch>
            <label className="switch">
                <input type="checkbox" checked={isDark} onChange={handleToggle} />
                <div className={`slider ${isDark ? "dark" : "light"}`}>
                    <div className="sun-moon"></div>
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="star"></span>
                        ))}
                    </div>
                </div>
            </label>
        </StyledSwitch>
    );
};

const twinkle = keyframes`
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
`;

const StyledSwitch = styled.div`
  .switch {
    position: relative;
    display: inline-block;
    width: 60px;
    height: 34px;
  }

  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: relative;
    cursor: pointer;
    border-radius: 34px;
    height: 100%;
    transition: 0.4s;
    overflow: hidden;
  }

  .slider.light {
    background-color: #87ceeb; /* light blue sky */
  }

  .slider.dark {
    background-color: #0b0b45; /* dark night sky */
  }

  .sun-moon {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background-color: yellow;
    transition: 0.5s;
  }

  .slider.dark .sun-moon {
    transform: translateX(26px);
    background-color: #fdfdfd;
  }

  .stars {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .star {
    position: absolute;
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
    opacity: 0;
    animation: ${twinkle} 2s infinite;
  }

  .slider.dark .star {
    opacity: 1;
  }

  .star:nth-child(1) { top: 10%; left: 20%; animation-delay: 0s; }
  .star:nth-child(2) { top: 30%; left: 60%; animation-delay: 0.5s; }
  .star:nth-child(3) { top: 50%; left: 40%; animation-delay: 1s; }
  .star:nth-child(4) { top: 70%; left: 80%; animation-delay: 1.5s; }
  .star:nth-child(5) { top: 20%; left: 70%; animation-delay: 2s; }
`;

export default Switch;
