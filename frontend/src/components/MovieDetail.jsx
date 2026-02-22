import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, Link, useNavigate } from 'react-router-dom'

const MovieDetail = () => {
  const { id } = useParams()
  const [filmItem, setFilmItem] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    loadFilmDetails()
  }, [id])

  const loadFilmDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/movies/${id}`)
      setFilmItem(response.data)
    } catch (error) {
      console.error('Error loading film details:', error)
    }
  }

  const handlePurge = async () => {
    if (window.confirm('Permanently remove this film from the database?')) {
      try {
        await axios.delete(`http://localhost:3000/api/movies/${id}`)
        navigate('/')
      } catch (error) {
        alert('Action failed')
      }
    }
  }

  if (!filmItem) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-slate-200">
      <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
        <span className="mr-2">←</span> Back to Collection
      </Link>

      <div className="glass-card rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/3 xl:w-1/4 aspect-[2/3] lg:aspect-auto">
            {filmItem.images && filmItem.images.length > 0 ? (
              <img
                src={`http://localhost:3000/${filmItem.images[0].replace(/\\/g, '/')}`}
                alt={filmItem.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex justify-center items-center bg-slate-800 h-full text-slate-500">
                No Preview Available
              </div>
            )}
          </div>

          <div className="flex-1 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">{filmItem.title}</h1>
                <div className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-1 rounded-full text-lg font-bold">
                  ★ {filmItem.rating}
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-400 mb-8">
                <span className="bg-slate-800 px-3 py-1 rounded-md text-sm font-semibold">HD</span>
                <span>•</span>
                <span>{new Date(filmItem.releaseDate).getFullYear()}</span>
                <span>•</span>
                <span>Action, Fantasy</span>
              </div>

              <h4 className="text-white font-bold text-xl mb-4">The Story</h4>
              <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">{filmItem.description}</p>
            </div>

            <div className="flex flex-wrap gap-4 mt-12 pt-8 border-t border-white/5">
              <Link
                to={`/edit/${id}`}
                className="premium-btn px-8 py-3 rounded-xl font-bold text-white shadow-xl flex items-center gap-2"
              >
                ✏️ Edit Details
              </Link>

              <button
                onClick={handlePurge}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
              >
                🗑️ Remove Film
              </button>
            </div>
          </div>
        </div>
      </div>

      {filmItem.images && filmItem.images.length > 1 && (
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 border-l-4 border-red-600 pl-4">
            Gallery Scenes
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filmItem.images.slice(1).map((img, idx) => (
              <div key={idx} className="glass-card rounded-xl overflow-hidden aspect-video">
                <img
                  src={`http://localhost:3000/${img.replace(/\\/g, '/')}`}
                  alt={`${filmItem.title} scene ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetail
