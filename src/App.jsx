import { useState } from 'react'
import './App.css'

function App() {
  // State variables
  const [inputValue, setInputValue] = useState('')
  const [tasks, setTasks] = useState([])

  // Add task function
  const addTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, inputValue])
      setInputValue('')
    }
  }

  // Delete task function
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-12 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-10 hover:border-white/30 transition-all duration-300">
          {/* Header */}
          <div className="mb-10 animate-fade-in">
            <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent text-center drop-shadow-lg">
              ✨ Task Master
            </h1>
            <p className="text-center text-cyan-200/70 mt-3 text-lg font-light tracking-wide">
              Stay focused. Stay organized. Stay awesome.
            </p>
          </div>

          {/* Input Box */}
          <div className="mb-10 relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative bg-slate-800/50 rounded-2xl p-6 border border-white/10">
              <label className="block text-cyan-300 font-semibold mb-3 text-sm uppercase tracking-widest">
                What needs to be done?
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add your next task..."
                  className="flex-1 px-6 py-4 bg-slate-700/50 border border-cyan-500/30 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 backdrop-blur-sm"
                />
                <button
                  onClick={addTask}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 uppercase tracking-wider text-sm relative overflow-hidden group/btn"
                >
                  <span className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></span>
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Tasks Container */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></span>
              Active Tasks
            </h2>
            <div className="space-y-3 min-h-80">
              {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-72 text-center">
                  <div className="text-7xl mb-4 animate-bounce">📋</div>
                  <p className="text-2xl font-bold text-white/50 mb-2">No tasks yet</p>
                  <p className="text-white/30 text-lg">Start by adding your first task above</p>
                </div>
              ) : (
                tasks.map((task, index) => (
                  <div
                    key={index}
                    className="group relative"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600/30 to-purple-600/30 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
                    <div className="relative bg-slate-800/40 border border-white/10 rounded-xl p-5 flex items-center justify-between backdrop-blur-sm hover:border-white/20 transition-all duration-300 animate-slide-in">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg">
                          {index + 1}
                        </div>
                        <span className="text-white font-medium text-lg">{task}</span>
                      </div>
                      <button
                        onClick={() => deleteTask(index)}
                        className="ml-4 px-4 py-2 bg-red-600/80 hover:bg-red-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-110 opacity-0 group-hover:opacity-100"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-400/50 transition-all">
              <p className="text-cyan-300/80 text-sm uppercase tracking-wider font-semibold">Total Tasks</p>
              <p className="text-4xl font-black text-cyan-400 mt-3">{tasks.length}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm hover:border-purple-400/50 transition-all">
              <p className="text-purple-300/80 text-sm uppercase tracking-wider font-semibold">Pending</p>
              <p className="text-4xl font-black text-purple-400 mt-3">{tasks.length}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center border-t border-white/10 pt-6">
            <p className="text-white/70 font-medium">
              {tasks.length === 0 
                ? '🎯 Ready to crush your goals?' 
                : `🔥 ${tasks.length} task${tasks.length !== 1 ? 's' : ''} to complete!`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
