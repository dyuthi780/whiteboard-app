
import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [isDrawing, setIsDrawing] = useState(false)
  const [pencilColor, setPencilColor] = useState('#332b68')
  const [pencilSize, setPencilSize] = useState(3)
  const [selectedTool, setSelectedTool] = useState('pencil')

  const canvasRef = useRef(null)
  const startPoint = useRef(null)
  const savedCanvas = useRef(null)

  // Get the mouse position on the canvas
  function getPosition(e) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()

    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    }
  }

  // When mouse is pressed
  function startDrawing(e) {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const position = getPosition(e)

    startPoint.current = position

    ctx.beginPath()
    ctx.moveTo(position.x, position.y)

    // Save the canvas before drawing a shape
    if (['rectangle', 'circle', 'line'].includes(selectedTool)) {
      savedCanvas.current = ctx.getImageData(
        0, 0, canvas.width, canvas.height
      )
    }

    setIsDrawing(true)
  }

  // Draw while moving the mouse
  function draw(e) {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const position = getPosition(e)

    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    if (selectedTool === 'pencil') {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = pencilColor
      ctx.lineWidth = pencilSize

      ctx.lineTo(position.x, position.y)
      ctx.stroke()
    }

    else if (selectedTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = pencilSize * 5

      ctx.lineTo(position.x, position.y)
      ctx.stroke()
    }

    else {
      // Restore the canvas to its state before the shape
      if (savedCanvas.current) {
        ctx.putImageData(savedCanvas.current, 0, 0)
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = pencilColor
      ctx.lineWidth = pencilSize

      const start = startPoint.current

      if (selectedTool === 'rectangle') {
        ctx.strokeRect(
          start.x,
          start.y,
          position.x - start.x,
          position.y - start.y
        )
      }

      else if (selectedTool === 'circle') {
        const radius = Math.sqrt(
          Math.pow(position.x - start.x, 2) +
          Math.pow(position.y - start.y, 2)
        )

        ctx.beginPath()
        ctx.arc(start.x, start.y, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      else if (selectedTool === 'line') {
        ctx.beginPath()
        ctx.moveTo(start.x, start.y)
        ctx.lineTo(position.x, position.y)
        ctx.stroke()
      }
    }
  }

  // When mouse is released
  function stopDrawing() {
    setIsDrawing(false)
    startPoint.current = null
    savedCanvas.current = null

    const canvas = canvasRef.current
    if (canvas) {
      canvas.getContext('2d').globalCompositeOperation = 'source-over'
    }
  }

  // Clear the complete whiteboard
  function clearBoard() {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  // Copy the current app link
  async function shareBoard() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      alert('App link copied!')
    } catch {
      alert('Could not copy the link. Please copy it from your browser address bar.')
    }
  }

  return (
    <div className="app">

      <header className="header">
        <h2>My Whiteboard</h2>
        <button onClick={shareBoard}>Share</button>
      </header>

      <div className="main">

        <div className="toolbar">

          <button
            className={selectedTool === 'pencil' ? 'active-tool' : ''}
            onClick={() => setSelectedTool('pencil')}
          >
            Pencil
          </button>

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

          <button
            className={selectedTool === 'eraser' ? 'active-tool' : ''}
            onClick={() => setSelectedTool('eraser')}
          >
            Eraser
          </button>

          <button
            className={selectedTool === 'rectangle' ? 'active-tool' : ''}
            onClick={() => setSelectedTool('rectangle')}
          >
            Rectangle
          </button>

          <button
            className={selectedTool === 'circle' ? 'active-tool' : ''}
            onClick={() => setSelectedTool('circle')}
          >
            Circle
          </button>

          <button
            className={selectedTool === 'line' ? 'active-tool' : ''}
            onClick={() => setSelectedTool('line')}
          >
            Line
          </button>

          <button onClick={clearBoard}>
            Clear Board
          </button>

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
