import React from 'react'
import { Bookmark } from 'lucide-react';
function App() {
  return (
    <div className="parent">
      <div className='card'>
      <div>
        <div className="top">
        <img src="https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg" alt="amazon" />
        <button>Save  <Bookmark  size={14}/></button>
        

      </div>
      <div className="center">
        <h3>Ammazon <span>5 Days ago</span></h3>
        <h2>Senior UI/UX Developer</h2>
        <div className="tag">
          <h4>Part Time</h4>
          <h4>Senior Level</h4>
        </div>

      </div>
      </div>
      <div className="bottom">
        
          <div>
            <h3>$120/hr</h3>
            <p>Mumbai,India</p>
          </div>
          <div>
          <button>Apply Now</button>
        </div>
        </div>

      </div>

      
      </div>
      
    
    
  )
}

export default App