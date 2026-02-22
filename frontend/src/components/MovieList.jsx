import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const MovieList = () => {
  const [filmCollection, setFilmCollection] = useState([])

  useEffect(() => {
    loadFilmCollection()
  }, [])

  const loadFilmCollection = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/movies')
      setFilmCollection(response.data)
    } catch (error) {
      console.error('Error fetching films:', error)
    }
  }

  const handleRemoval = async (id) => {
    if (window.confirm('Delete this film from your collection?')) {
      try {
        await axios.delete(`http://localhost:3000/api/movies/${id}`)
        loadFilmCollection()
      } catch (error) {
        console.error('Error removing film:', error)
      }
    }
  }

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f172a]/80 to-[#0f172a] z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter">
            DISCOVER <span className="text-gradient">MAGIC.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 font-medium">
            Your personal cinematic vault. Track, rate, and organize your favorite films in one premium workspace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/add"
              className="premium-btn px-10 py-4 rounded-2xl font-bold text-white shadow-2xl text-lg"
            >
              + Build Your Collection
            </Link>
            <a
              href="#collection"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-4 rounded-2xl font-bold transition-all text-lg border border-white/10"
            >
              View Library
            </a>
          </div>
        </div>
      </section>

      <div id="collection" className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">My Library</h2>
            <div className="h-1.5 w-16 bg-red-600 rounded-full"></div>
          </div>
          <Link
            to="/add"
            className="hidden md:flex items-center gap-2 text-red-500 hover:text-red-400 font-bold transition-all group"
          >
            <span>ADD NEW FILM</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filmCollection.map((film) => (
            <div key={film._id} className="glass-card rounded-2xl overflow-hidden flex flex-col group">
              <div className="relative aspect-[2/3] overflow-hidden">
                {film.images && film.images.length > 0 ? (
                  <img
                    src={`http://localhost:3000/${film.images[0].replace(/\\/g, '/')}`}
                    alt={film.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex justify-center items-center bg-slate-800 h-full text-slate-500 italic">
                    No Preview
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-amber-400 px-3 py-1 rounded-full text-sm font-bold border border-white/10">
                  ★ {film.rating}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-1 truncate">{film.title}</h3>
                <p className="text-slate-400 text-sm mb-6">
                  {new Date(film.releaseDate).getFullYear()} • Action & Drama
                </p>

                <div className="mt-auto flex items-center gap-3">
                  <Link
                    to={`/movie/${film._id}`}
                    className="flex-1 text-center bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg transition-all border border-white/5 font-medium"
                  >
                    View Detail
                  </Link>
                  <div className="flex gap-2">
                    <Link
                      to={`/edit/${film._id}`}
                      className="p-2 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors border border-blue-500/20"
                      title="Edit Film"
                    >
                      ✏️
                    </Link>
                    <button
                      onClick={() => handleRemoval(film._id)}
                      className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors border border-red-500/20"
                      title="Remove Film"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filmCollection.length === 0 && (
          <div className="text-center py-24 bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
            <div className="text-6xl mb-6">🎬</div>
            <p className="text-slate-400 text-xl font-medium">Your collection is empty.</p>
            <Link to="/add" className="premium-btn px-8 py-3 rounded-xl font-bold text-white mt-8 inline-block shadow-2xl">
              Start adding films
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default MovieList
