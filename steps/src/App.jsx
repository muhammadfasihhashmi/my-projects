import { useState } from "react";
import { Button } from "./components/button";
import { Steps } from "./components/steps";

export function App() {
  const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
  ];

  const [step, setStep] = useState(1);

  const [toggle, setToggle] = useState(true);

  function handleNext() {
    if (step === 4) return;
    setStep((step) => step + 1);
  }

  function handlePrev() {
    if (step === 0) return;
    setStep((step) => step - 1);
  }
  function toggleBtn() {
    setToggle((toggle) => !toggle);
  }
  return (
    <>
      <Button
        buttonText={toggle ? "x" : "+"}
        className={"close"}
        events={toggleBtn}
      />
      {toggle ? (
        <>
          <div className="steps">
            <Steps step={step} />
            <p className="message">
              {step < 4 ? messages[step - 1] : "you have just 3 steps!"}
              {step === 0 ? "invalid !" : ""}
            </p>
            <div className="buttons">
              <Button
                buttonText={"previous"}
                className={"buttons"}
                events={handlePrev}
              />
              <Button
                buttonText={"next"}
                className={"next"}
                events={handleNext}
              />
            </div>
          </div>
        </>
      ) : (
        <h2
          style={{
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "200px",
          }}
        >
          "Press plus to view the board thanks!"
        </h2>
      )}
    </>
  );
}
