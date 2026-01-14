import '../Styles/UI.css'

export default function UI() {
  return (
    <div className="ui-overlay">
      <div className="ui-container">
        <h1 className="title">Welcome to My 3D Website</h1>
        <p className="subtitle">Built with React + Three.js</p>
        
        <div className="controls">
          <button 
            className="ui-button"
            onClick={() => alert('Hello from 3D World!')}
          >
            Click Me
          </button>
          
          <div className="instructions">
            <p>🎮 Controls:</p>
            <ul>
              <li>Left Click + Drag: Rotate</li>
              <li>Right Click + Drag: Pan</li>
              <li>Scroll: Zoom</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}