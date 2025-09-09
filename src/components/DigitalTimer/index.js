// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  render() {
    return (
      <div className="bg-container">
        <div>
          <h1>Digital Timer</h1>
        </div>
        <div className="sub-container-1">
          <div className="circle-container">
            <h1>The Time</h1>
          </div>
        </div>

        <div className="sub-container-2">
          <div className="toggle-container">
            <h1>Start</h1>
            <h1>Reset</h1>
          </div>
          <p>set timer limit</p>
          <div className="btn-container">
            <button type="button">-</button>
            <div></div>
            <button type="button">+</button>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
