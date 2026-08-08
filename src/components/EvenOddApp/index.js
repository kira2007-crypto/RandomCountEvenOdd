// Write your code here
import {Component} from 'react'
import './index.css'

class EvenOddApp extends Component {
  state = {count: 0}

  IncrementBtn = () => {
    this.setState(prevState => ({
      count: prevState.count + Math.ceil(Math.random() * 100),
    }))
  }

  oddEvenfn = () => {
    const {count} = this.state

    if (count % 2 === 0) {
      return 'Even'
    } else {
      return 'Odd'
    }
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg">
        <div className="container">
          <h1 className="heading"> Count {count} </h1>
          <p className="para"> Count is {this.oddEvenfn()}</p>

          <button className="button" onClick={this.IncrementBtn}>
            {' '}
            Increment{' '}
          </button>
          <p className="des">*Increase By Random Number Between 0 to 100</p>
        </div>
      </div>
    )
  }
}

export default EvenOddApp
