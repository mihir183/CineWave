import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieForm from './components/MovieForm';
import MovieDetail from './components/MovieDetail';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/add" element={<MovieForm />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/edit/:id" element={<MovieForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
