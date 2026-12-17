
import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [isDrawing, setIsDrawing] = useState(false)
  const [pencilColor, setPencilColor] = useState('#332b68')
  const [pencilSize, setPencilSize] = useState(3)
  const canvasRef = useRef(null)

  function startDrawing(e) {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    const x = (e.clientX - rect.left) * (canvas.width / rect.width)
    const y = (e.clientY - rect.top) * (canvas.height / rect.height)

    ctx.beginPath()
    ctx.moveTo(x, y)

    setIsDrawing(true)
  }

  function draw(e) {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    const x = (e.clientX - rect.left) * (canvas.width / rect.width)
    const y = (e.clientY - rect.top) * (canvas.height / rect.height)

    ctx.lineTo(x, y)
    ctx.strokeStyle = pencilColor
    ctx.lineWidth = pencilSize
    ctx.lineCap = 'round'
    ctx.stroke()
  }

  function stopDrawing() {
    setIsDrawing(false)
  }

  return (
    <div className="app">
      <header className="header">
        <h2>My Whiteboard</h2>
        <button>Share</button>
      </header>

      <div className="main">
        <div className="toolbar">
          <button>Pencil</button>
          <label className="color-label">
  Pencil Color

  <input
    type="color"
    value={pencilColor}
    onChange={(e) => setPencilColor(e.target.value)}
  />
</label>

<label className="color-label">
  Pencil Size: {pencilSize}px

  <input
    type="range"
    min="1"
    max="20"
    value={pencilSize}
    onChange={(e) => setPencilSize(Number(e.target.value))}
  />
</label>
          <button>Eraser</button>
          <button>Rectangle</button>
          <button>Circle</button>
          <button>Line</button>
        </div>

        <div className="canvas">
          <canvas
            ref={canvasRef}
            width={1000}
            height={700}
            className="drawing-board"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>
      </div>
    </div>
  )
}

export default App
