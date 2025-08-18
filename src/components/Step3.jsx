const Step3 = ({ userData, currentStep }) => {
  return (
    <div className="w-md mx-auto bg-white border p-8 mt-10">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        <span>Step {currentStep}</span> :{" "}
        <span>
          {currentStep === 1
            ? "Personal Information"
            : currentStep === 2
            ? "Account Information"
            : "Review & Submit"}
        </span>
      </h1>
      <div className="mt-8 space-y-4">
        <div className="flex justify-between">
          <span className="font-medium text-gray-600">Full Name:</span>
          <span className="text-gray-800">{userData.name}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-600">Email:</span>
          <span className="text-gray-800">{userData.email}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-600">Mobile:</span>
          <span className="text-gray-800">{userData.mobile}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-600">Username:</span>
          <span className="text-gray-800">{userData.username}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-600">Password:</span>
          <span className="text-gray-800">{userData.password}</span>
        </div>
      </div>
    </div>
  );
};

export default Step3;
