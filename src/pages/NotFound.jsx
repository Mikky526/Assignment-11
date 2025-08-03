import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-white opacity-20 mb-4">404</h1>
          <div className="relative">
            <svg
              className="mx-auto w-64 h-64 text-blue-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467.881-6.092 2.291M12 3c5.522 0 10 4.477 10 10 0 5.522-4.478 10-10 10S2 18.522 2 13C2 7.477 6.478 3 12 3z"
              ></path>
            </svg>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="text-6xl">🔍</div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-white mb-4">Oops! Page Not Found</h2>
          <p className="text-xl text-blue-200 mb-2">
            The page you're looking for doesn't exist.
          </p>
          <p className="text-lg text-blue-300">
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Link
            to="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            🏠 Go to Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            ⬅️ Go Back
          </button>
          
          <Link
            to="/about"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            ℹ️ About Us
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-blue-800">
          <p className="text-blue-300 mb-4">Or explore these pages:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="text-blue-400 hover:text-white underline transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-blue-400 hover:text-white underline transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/user"
              className="text-blue-400 hover:text-white underline transition-colors duration-200"
            >
              User Profile
            </Link>
          </div>
        </div>

        {/* Fun Error Code */}
        <div className="mt-8 text-blue-400 text-sm">
          <p>Error Code: PAGE_NOT_FOUND_404</p>
          <p>Time: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
