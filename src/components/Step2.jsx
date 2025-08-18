const Step2 = ({ userData, handleChange, errors, currentStep }) => {
  return (
    <div className="w-md mx-auto bg-white border p-6 mt-6 rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Step {currentStep}: Account Information
      </h2>

      <div className="space-y-4">
        {/* Username */}
        <div>
          <label className="block text-sm font-medium mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={userData?.username}
            onChange={handleChange}
            placeholder="Enter your username"
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.username && (
            <p className="text-red-500 text-sm mt-1">{errors.username}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={userData?.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={userData?.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            className="w-full px-3 py-2 border rounded"
          />
          {errors?.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step2;
