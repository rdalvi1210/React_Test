import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";

const App = () => {
  const [currentStep, setCurrentStep] = useState(() => {
    return JSON.parse(localStorage.getItem("currentStep")) || 1;
  });

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...userData, [name]: value };
    setUserData(updatedData);
    localStorage.setItem("userData", JSON.stringify(updatedData));
  };

  const validateStep = () => {
    let errors = {};

    if (currentStep === 1) {
      if (!userData.name.trim()) errors.name = "Name is required";
      if (!userData.email.trim()) errors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email))
        errors.email = "Invalid email format";
      if (!userData.mobile.trim()) errors.mobile = "Mobile is required";
    } else if (currentStep === 2) {
      if (!userData.username.trim()) errors.username = "Username is required";
      if (!userData.password.trim()) errors.password = "Password is required";
      if (!userData.confirmPassword.trim())
        errors.confirmPassword = "Confirm Password is required";
      else if (userData.confirmPassword !== userData.password)
        errors.confirmPassword = "Passwords do not match";
    }

    return errors;
  };

  const handleNext = () => {
    const errors = validateStep();
    if (Object.keys(errors).length === 0) {
      setCurrentStep((prev) => prev + 1);
    } else {
      toast.error(Object.values(errors).join(" | "));
    }
  };

  const handleSubmit = () => {
    let errors = {};

    if (!userData.name.trim()) errors.name = "Name is required";
    if (!userData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email))
      errors.email = "Invalid email format";
    if (!userData.mobile.trim()) errors.mobile = "Mobile is required";
    if (!userData.username.trim()) errors.username = "Username is required";
    if (!userData.password.trim()) errors.password = "Password is required";
    if (!userData.confirmPassword.trim())
      errors.confirmPassword = "Confirm Password is required";
    else if (userData.confirmPassword !== userData.password)
      errors.confirmPassword = "Passwords do not match";

    if (Object.keys(errors).length === 0) {
      toast.success("Form submitted successfully!");

      setUserData({
        name: "",
        email: "",
        mobile: "",
        username: "",
        password: "",
        confirmPassword: "",
      });

      localStorage.removeItem("userData");
      localStorage.removeItem("currentStep");

      setCurrentStep(1);
    } else {
      toast.error(Object.values(errors).join(" | "));
    }
  };

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("userData"));
    if (storedData) {
      setUserData(storedData);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("currentStep", JSON.stringify(currentStep));
  }, [currentStep]);

  const switchComponent = () => {
    if (currentStep === 1)
      return (
        <Step1
          userData={userData}
          handleChange={handleChange}
          currentStep={currentStep}
        />
      );
    else if (currentStep === 2)
      return (
        <Step2
          userData={userData}
          handleChange={handleChange}
          currentStep={currentStep}
        />
      );
    else
      return (
        <Step3
          userData={userData}
          handleChange={handleChange}
          currentStep={currentStep}
        />
      );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <Toaster />
      <h1 className="text-3xl font-bold mb-6">Registration Form</h1>
      {switchComponent()}

      <div className="flex justify-between max-w-md w-full mt-6">
        {currentStep > 1 && (
          <button
            onClick={() => setCurrentStep((prev) => prev - 1)}
            className="px-6 py-2 bg-gray-300 text-gray-800 cursor-pointer hover:bg-gray-400 transition"
          >
            Back
          </button>
        )}

        {currentStep < 3 && (
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-blue-500 text-white cursor-pointer hover:bg-blue-600 transition"
          >
            Next
          </button>
        )}

        {currentStep === 3 && (
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-green-500 cursor-pointer text-white hover:bg-green-600 transition"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
