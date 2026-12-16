
import './App.css'

function App() {
  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h2>My Whiteboard</h2>
        <button>Share</button>
      </header>

      {/* Main section */}
      <div className="main">

        {/* Toolbar */}
        <div className="toolbar">
          <button>Select</button>
          <button>Pencil</button>
          <button>Eraser</button>
          <button>Rectangle</button>
          <button>Circle</button>
         <button>Line</button>
        </div>

        {/* Whiteboard area */}
        <div className="canvas">
         <canvas className="drawing-board"></canvas>
        </div>

      </div>

    </div>
  )
}

export default App
