import React, { useState } from "react";

function Signup({ setIsLoggedIn }) {
  const [accountType, setAccountType] = useState("Student"); // default Student
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // handle input change
  const changeHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // handle submit
  const submitHandler = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }


    console.log("Account Type:", accountType);
    console.log("Form Data:", formData);

    setIsLoggedIn(true); // log in user after signup
  };

  return (
    <div className="text-white w-[400px] bg-richblack-800 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-2">
        Join the millions learning to code with StudyNotion for free
      </h2>
      <p className="text-sm text-gray-400 mb-6">
        Build skills for today, tomorrow, and beyond.{" "}
        <span className="italic text-blue-300">
          Education to future-proof your career.
        </span>
      </p>

      {/* Toggle Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          type="button"
          onClick={() => setAccountType("Student")}
          className={`px-4 py-2 rounded-full font-medium transition 
            ${
              accountType === "Student"
                ? "bg-yellow-400 text-black"
                : "bg-gray-700 text-white"
            }`}
        >
          Student
        </button>
        <button
          type="button"
          onClick={() => setAccountType("Instructor")}
          className={`px-4 py-2 rounded-full font-medium transition 
            ${
              accountType === "Instructor"
                ? "bg-yellow-400 text-black"
                : "bg-gray-700 text-white"
            }`}
        >
          Instructor
        </button>
      </div>

      {/* Signup Form */}
      <form onSubmit={submitHandler} className="flex flex-col gap-4">
        <div className="flex gap-3">
          <input
            type="text"
            name="firstName"
            placeholder="Enter First Name"
            value={formData.firstName}
            onChange={changeHandler}
            required
            className="w-1/2 p-2 rounded-md bg-gray-900 border border-gray-600"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Enter Last Name"
            value={formData.lastName}
            onChange={changeHandler}
            required
            className="w-1/2 p-2 rounded-md bg-gray-900 border border-gray-600"
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={changeHandler}
          required
          className="p-2 rounded-md bg-gray-900 border border-gray-600"
        />

        <div className="flex gap-3">
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={changeHandler}
            required
            className="w-1/2 p-2 rounded-md bg-gray-900 border border-gray-600"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={changeHandler}
            required
            className="w-1/2 p-2 rounded-md bg-gray-900 border border-gray-600"
          />
        </div>

        <button
          type="submit"
          className="bg-yellow-400 text-black font-bold py-2 rounded-md mt-4 hover:bg-yellow-300"
        >
          Create Account
        </button>
      </form>

      <div className="flex items-center gap-2 my-6">
      </div>
    </div>
  );
}

export default Signup;
