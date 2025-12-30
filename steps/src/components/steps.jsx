export function Steps({ step }) {
  return (
    <>
      <div className="numbers">
        {step > 3 ? (
          <>
            <div className="step-1">1</div>
            <div className="step-2">2</div>
            <div className="step-3">3</div>
          </>
        ) : (
          <>
            <div className={`step-1 ${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`step-2 ${step >= 2 ? "active" : ""}`}>2</div>
            <div className={`step-3 ${step === 3 ? "active" : ""}`}>3</div>
          </>
        )}
      </div>
    </>
  );
}
