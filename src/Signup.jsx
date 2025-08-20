import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "Marry Doe",
    phone: "Marry Doe",
    email: "Marry@gmail.com",
    password: "Marry Doe",
    company: "Marry Doe",
    agency: "yes"
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  const isFormFilled = Object.values(form).some(val => val && val.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  <div className="border-2 border-gray-400 rounded-2xl max-w-xs w-full mx-auto p-4 shadow flex flex-col bg-gray-100" style={{ minHeight: '600px', marginTop: '40px', marginBottom: '40px' }}>
        <h1 className="text-lg font-bold text-gray-900 mb-1">Create your<br />PopX account</h1>
        <div className="flex-1 overflow-y-auto">
          <form className="space-y-2 mt-1" onSubmit={handleSignup}>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="fullName">Full Name<span className="text-red-500">*</span></label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="phone">Phone number<span className="text-red-500">*</span></label>
            <input
              id="phone"
              name="phone"
              type="text"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="email">Email address<span className="text-red-500">*</span></label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="password">Password <span className="text-red-500">*</span></label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="company">Company name</label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-xs font-semibold mb-1">Are you an Agency?<span className="text-red-500">*</span></label>
            <div className="flex items-center space-x-4 mt-1">
              <label className="flex items-center text-xs">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={form.agency === "yes"}
                  onChange={handleChange}
                  className="form-radio text-violet-600 focus:ring-violet-500 h-3 w-3"
                />
                <span className="ml-1">Yes</span>
              </label>
              <label className="flex items-center text-xs">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={form.agency === "no"}
                  onChange={handleChange}
                  className="form-radio text-violet-600 focus:ring-violet-500 h-3 w-3"
                />
                <span className="ml-1">No</span>
              </label>
            </div>
          </div>
            <button
              type="submit"
              className={`w-full bg-violet-600 text-white font-semibold py-2 rounded-lg mt-2 text-xs shadow hover:bg-violet-700 transition ${!isFormFilled ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!isFormFilled}
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
