const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [timer, setTimer] = useState(5);
  const [isTimer, setIsTimer] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [sixNumbers, setSixNumbers] = useState(null);
  const [pIsEnabled, setPIsEnabled] = useState(false);

  const h2Display = useRef(null);
  const pTimer = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (isTimer && timer >= 0) {
      setPIsEnabled(true);
      let timerClock = setTimeout(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      if (h2Display.current) {
        h2Display.current.textContent = sixNumbers;
      }
      if (pTimer.current) {
        pTimer.current.textContent = `Expires in: ${timer} seconds`;
      }
      if (timer === 0) {
        setIsTimer(false);
        setTimer(5);
        setIsDisabled(false);
        if (pTimer.current) {
          pTimer.current.textContent = `OTP expired. Click the button to generate a new OTP.`;
        }
      }
      return () => clearTimeout(timerClock);
    }
  }, [timer, isTimer]);

  function generateOTP() {
    let number = "";
    for (let i = 0; i < 6; i++) {
      number += Math.floor(Math.random() * 10);
    }
    setSixNumbers(Number(number));
  }

  function displayOTP(e) {
    e.preventDefault();
    setIsTimer(!isTimer);
    setIsDisabled(true);
    generateOTP();
  }

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 ref={h2Display} id="otp-display">
        Click 'Generate OTP' to get a code
      </h2>
      {pIsEnabled && <p ref={pTimer} id="otp-timer"></p>}
      <button
        disabled={isDisabled}
        ref={button}
        onClick={(e) => displayOTP(e)}
        id="generate-otp-button"
      >
        Generate OTP
      </button>
    </div>
  );
};
