
import { useActionState, useEffect, useState } from "react";
import SubmitButton from "../components/SubmitButton";

const initialState = {
  success: false,
  message: "",
  errors: {},
};

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const registerUser = async (previousState, formData) => {
  const fullName = formData.get("fullName")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const phone = formData.get("phone")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";
  const confirmPassword = formData.get("confirmPassword")?.toString() || "";
  const terms = formData.get("terms") === "on";

  const errors = {};

  if (fullName.length < 3) {
    errors.fullName = "Name must contain at least 3 characters";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone number must contain exactly 10 digits";
  }

  if (password.length < 8) {
    errors.password = "Password must contain at least 8 characters";
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!terms) {
    errors.terms = "Please accept the terms and conditions";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return {
    success: true,
    message: `Welcome ${fullName}! Your registration was successful.`,
    errors: {},
  };
};

const Registration = () => {
  const [formData, setFormData] = useState(initialFormData);

  const [state, formAction, isPending] = useActionState(
    registerUser,
    initialState
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  useEffect(() => {
    if (state.success) {
      setFormData(initialFormData);
    }
  }, [state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100">

        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
            👤
          </div>

          <h1 className="text-3xl font-extrabold text-gray-800">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Register to get started
          </p>
        </div>

        {state.message && (
          <div
            className={`mb-5 rounded-lg p-4 text-sm font-medium ${
              state.success
                ? "bg-green-100 text-green-700 border border-green-200"
                : "bg-red-100 text-red-700 border border-red-200"
            }`}
          >
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
            />

            {state.errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
            />

            {state.errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10 digit phone number"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
            />

            {state.errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.phone}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
            />

            {state.errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
            />

            {state.errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Terms */}
          <div>
            <label className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="h-4 w-4 accent-blue-600 cursor-pointer"
              />

              I accept the Terms and Conditions
            </label>

            {state.errors.terms && (
              <p className="mt-1 text-sm text-red-500">
                {state.errors.terms}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <SubmitButton />

        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 Registration Form. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Registration;
