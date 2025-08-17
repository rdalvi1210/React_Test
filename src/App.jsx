import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);

  function switchComponent(step) {
    switch (step) {
      case 1:
        return <Step1 />;
      case 2:
        return <Step2 />;
      case 3:
        return <Step3 />;
      default:
        return <Step1 />;
    }
  }

  return (
    <>
      {switchComponent(currentStep)}

      {currentStep > 1 && (
        <button onClick={() => setCurrentStep(currentStep - 1)}>Back</button>
      )}
      {currentStep < 3 && (
        <button onClick={() => setCurrentStep(currentStep + 1)}>Next</button>
      )}
    </>
  );
};

export default App;
