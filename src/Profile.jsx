import React from "react";

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  <div className="border-2 border-gray-400 rounded-2xl max-w-xs w-full mx-auto bg-gray-100" style={{ minHeight: '600px', marginTop: '40px', marginBottom: '40px' }}>
        {/* Header */}
            <div className="px-4 pt-4 pb-2 border-b border-gray-200 bg-white rounded-t-2xl">
              <span className="text-xs font-semibold text-gray-700">Account Settings</span>
        </div>
        {/* Profile Info */}
            <div className="flex items-center px-4 py-3 border-b border-dashed border-gray-300">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center mr-3 relative overflow-hidden">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Profile" className="w-full h-full object-cover rounded-full" />
                <span className="absolute bottom-0 right-0 bg-violet-600 rounded-full p-1 border-2 border-white">
                  <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </span>
          </div>
          <div className="flex flex-col">
                <span className="font-bold text-gray-900 leading-tight text-xs">Marry Doe</span>
                <span className="text-gray-500 text-xs leading-tight">Marry@Gmail.Com</span>
          </div>
        </div>
        {/* Description */}
            <div className="px-4 pt-2 pb-1">
              <p className="text-gray-700 text-xs leading-snug">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
          </p>
        </div>
        {/* Bottom dashed border */}
        <div className="w-full border-t border-dashed border-gray-300 mt-32" />
      </div>
    </div>
  );
}
