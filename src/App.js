import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { DateProvider } from './context/DateContext';
import { DateProviderSimple } from './context/DateContextSimple';
import CorrectApproach from './pages/CorrectApproach';
import IncorrectApproach from './pages/IncorrectApproach';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <nav className="bg-white shadow-lg">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-gray-800">
                  Derived State Demo
                </h1>
              </div>
              <div className="flex space-x-4">
                <Link
                  to="/"
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Correct Approach
                </Link>
                <Link
                  to="/incorrect"
                  className="px-4 py-2 text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
                >
                  Incorrect Approach
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <DateProvider>
                  <CorrectApproach />
                </DateProvider>
              }
            />
            <Route
              path="/incorrect"
              element={
                <DateProviderSimple>
                  <IncorrectApproach />
                </DateProviderSimple>
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
