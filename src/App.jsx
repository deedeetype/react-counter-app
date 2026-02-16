import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-6">
          react-counter-app
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          Interactive counter app built with React and Vite
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Count: {count}
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-8 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
