import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  const isFormFilled = email.length > 0 || password.length > 0;
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  <div className="border-2 border-gray-400 rounded-2xl max-w-xs w-full mx-auto p-6 shadow bg-gray-100" style={{ minHeight: '600px', marginTop: '40px', marginBottom: '40px' }}>
        <h1 className="text-lg font-bold text-gray-900 mb-1">Signin to your<br />PopX account</h1>
        <p className="text-gray-500 mb-4 text-xs">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <form className="space-y-2" onSubmit={handleLogin}>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-violet-600 text-xs font-semibold mb-1" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-violet-500"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className={`w-full bg-violet-600 text-white font-semibold py-2 rounded-lg mt-2 text-xs shadow hover:bg-violet-700 transition ${!isFormFilled ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!isFormFilled}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
