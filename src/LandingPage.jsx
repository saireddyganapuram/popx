import { useNavigate } from "react-router-dom";

export default function LandingPage({ onLoginClick }) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  <div className="border-2 border-gray-400 rounded-2xl max-w-xs w-full mx-auto p-6 flex flex-col justify-end shadow bg-gray-100" style={{ minHeight: '600px', marginTop: '40px', marginBottom: '40px' }}>
        <div className="w-full mt-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
          <p className="text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          <button
            className="w-full bg-violet-600 text-white font-semibold py-3 rounded-lg mb-3 shadow hover:bg-violet-700 transition"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button
            className="w-full bg-violet-100 text-violet-700 font-semibold py-3 rounded-lg shadow hover:bg-violet-200 transition"
            onClick={onLoginClick}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
