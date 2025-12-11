// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {isTimeRunning: false, minutes: 25, seconds: 0}

  timerId = null

  onClickStartOrPause = () => {
    this.setState(prevState => {
      if (prevState.isTimeRunning) {
        clearInterval(this.timerId)
        this.timerId = null
        return {isTimeRunning: false}
      }
      if (!this.timerId) {
        this.timerId = setInterval(this.tick, 1000)
      }
      return {isTimeRunning: true}
    })
  }

  onClickReset = () => {
    clearInterval(this.timerId)
    this.timerId = null
    this.setState({isTimeRunning: false, minutes: 25, seconds: 0})
  }

  onClickMinus = () => {
    const {isTimeRunning} = this.state
    if (isTimeRunning) {
      return null
    }
    return this.setState(prevState => {
      if (prevState.minutes > 1) {
        return {minutes: prevState.minutes - 1}
      }
      return null
    })
  }

  onClickPlus = () => {
    const {isTimeRunning} = this.state
    if (isTimeRunning) {
      return null
    }
    return this.setState(prevState => ({
      minutes: prevState.minutes + 1,
      seconds: 0,
    }))
  }

  tick = () => {
    this.setState(prevState => {
      const {minutes, seconds} = prevState
      if (seconds > 0) {
        return {seconds: seconds - 1}
      }
      if (minutes > 0) {
        return {minutes: minutes - 1, seconds: 59}
      }
      clearInterval(this.timerId)
      return {isTimeRunning: false, minutes: 25, seconds: 0}
    })
  }

  render() {
    const {isTimeRunning, minutes, seconds} = this.state
    const stringifiedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const stringifiedSeconds = seconds > 9 ? seconds : `0${seconds}`

    console.log('render called')

    const playOrPauseImage = isTimeRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    const playOrPauseAltText = isTimeRunning ? 'pause icon' : 'play icon'

    return (
      <div className="bg-container">
        <div>
          <h1>Digital Timer</h1>
        </div>
        <div className="sub-container">
          <div className="sub-container-1">
            <div className="circle-container">
              <h1 className="the-time">
                {stringifiedMinutes}:{stringifiedSeconds}
              </h1>
              <p className="is-running-or-paused">
                {isTimeRunning ? 'Running' : 'Paused'}
              </p>
            </div>
          </div>

          <div className="sub-container-2">
            <div className="toggle-container">
              <button
                className="btn play-pause-container"
                type="button"
                onClick={this.onClickStartOrPause}
              >
                <img
                  src={playOrPauseImage}
                  alt={playOrPauseAltText}
                  className="play-pause-img"
                />
                <p className="start-reset">
                  {isTimeRunning ? 'Pause' : 'Start'}
                </p>
              </button>

              <button type="button" className="btn" onClick={this.onClickReset}>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png "
                  alt="reset icon"
                  className="play-pause-img "
                />
                <p className="start-reset">Reset</p>
              </button>
            </div>

            <p className="para">set timer limit</p>

            <div className="btn-container">
              <div>
                <button
                  type="button"
                  className="increment-decrement"
                  onClick={this.onClickMinus}
                >
                  <p className="para">-</p>
                </button>
              </div>

              <div className="fixed-number-container">
                <p className="para">{minutes}</p>
              </div>

              <div>
                <button
                  type="button"
                  className="increment-decrement"
                  onClick={this.onClickPlus}
                >
                  <p className="para">+</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
