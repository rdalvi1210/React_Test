const Step1 = ({ userData, handleChange, errors, currentStep }) => {
  return (
    <div className="w-md mx-auto bg-white border p-6 mt-6 rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Step {currentStep}: Personal Information
      </h2>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={userData?.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userData?.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Mobile Number
          </label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter your mobile number"
            value={userData?.mobile}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.mobile && (
            <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step1;
