import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams, Link } from 'react-router-dom'

const MovieForm = () => {
  const { id } = useParams()
  const appInEditMode = Boolean(id)

  const [inputScheme, setInputScheme] = useState({
    title: '',
    description: '',
    releaseDate: '',
    rating: '',
  })
  const [mediaFiles, setMediaFiles] = useState([])
  const [submissionProgress, setSubmissionProgress] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    if (appInEditMode) {
      retrieveFilmData()
    }
  }, [id])

  const retrieveFilmData = async () => {
    const res = await axios.get(`http://localhost:3000/api/movies/${id}`)
    const data = res.data
    setInputScheme({
      title: data.title,
      description: data.description,
      releaseDate: data.releaseDate
        ? new Date(data.releaseDate).toISOString().split('T')[0]
        : '',
      rating: data.rating,
    })
  }

  const handleInputChange = (e) => {
    setInputScheme({ ...inputScheme, [e.target.name]: e.target.value })
  }

  const handleMediaUpload = (e) => {
    setMediaFiles(e.target.files)
  }

  const commitFilmChanges = async (e) => {
    e.preventDefault()
    setSubmissionProgress(true)

    const payload = new FormData()
    Object.entries(inputScheme).forEach(([key, value]) =>
      payload.append(key, value)
    )

    for (let i = 0; i < mediaFiles.length; i++) {
      payload.append('images', mediaFiles[i])
    }

    try {
      if (appInEditMode) {
        await axios.put(`http://localhost:3000/api/movies/${id}`, payload)
      } else {
        await axios.post('http://localhost:3000/api/movies', payload)
      }
      navigate('/')
    } finally {
      setSubmissionProgress(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-10 transition-colors font-medium">
        <span className="mr-2 text-xl">←</span> Cancel and Exit
      </Link>

      <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl border-white/5">
        <div className="bg-gradient-to-r from-red-600/20 to-transparent border-b border-white/5 p-10 lg:p-14">
          <h3 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tighter">
            {appInEditMode ? 'EDIT FILM' : 'NEW ENTRY'}
          </h3>
          <p className="text-slate-400 text-lg font-medium">Keep your database polished and up to date.</p>
        </div>

        <div className="p-10 lg:p-14">
          <form onSubmit={commitFilmChanges} className="space-y-10">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Production Title</label>
              <input
                type="text"
                name="title"
                value={inputScheme.title}
                onChange={handleInputChange}
                className="w-full bg-slate-800/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-lg font-medium"
                placeholder="Name of the film"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Cinematic Overview</label>
              <textarea
                name="description"
                value={inputScheme.description}
                onChange={handleInputChange}
                rows="5"
                className="w-full bg-slate-800/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-lg font-medium leading-relaxed"
                placeholder="What is this masterpiece about?"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Premiere Date</label>
                <input
                  type="date"
                  name="releaseDate"
                  value={inputScheme.releaseDate}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-lg font-medium"
                  required
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Audience Score</label>
                <div className="relative">
                  <input
                    type="number"
                    name="rating"
                    min="0"
                    max="10"
                    step="0.1"
                    value={inputScheme.rating}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-lg font-medium pr-12"
                    placeholder="0.0 - 10.0"
                    required
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-amber-500 font-bold">★</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">
                POSTER & VISUALS {appInEditMode && <span className="text-slate-600 font-bold ml-2"> (UPDATE)</span>}
              </label>
              <div className="relative group">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleMediaUpload}
                  className="w-full bg-slate-800/20 border-2 border-dashed border-white/10 rounded-3xl px-6 py-12 text-slate-500 focus:outline-none focus:border-red-500 transition-all cursor-pointer hover:bg-slate-800/40 hover:border-white/20"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-all">
                  <span className="text-3xl mb-3">🖼️</span>
                  <span className="font-bold text-slate-400">
                    {mediaFiles.length > 0 ? `${mediaFiles.length} files attached` : 'Click to upload premium visuals'}
                  </span>
                  <span className="text-sm text-slate-600 mt-1">Supports High Resolution Images</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submissionProgress}
              className={`w-full py-5 rounded-2xl font-black text-white shadow-2xl transition-all text-xl tracking-tight ${submissionProgress ? 'bg-slate-700 cursor-not-allowed' : 'premium-btn group shadow-red-500/20'
                }`}
            >
              {submissionProgress ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="animate-spin h-5 w-5 border-2 border-white/30 border-t-white rounded-full"></div>
                  SYNCHRONIZING...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  {appInEditMode ? 'UPDATE FILM RECORD' : 'ESTABLISH NEW ENTRY'}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MovieForm
