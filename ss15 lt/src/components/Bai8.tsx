import { Component } from 'react'

interface State {
  count: number
}

export default class Bai8 extends Component<object, State> {
    timer?: number
  constructor(props: object) {
    super(props)
    this.state = {
      count: 0,
    }
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count === 10 ? 0 : prevState.count + 1,
      }))
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  render() {
    return (
      <div>
        <h2>Giá trị đếm: {this.state.count}</h2>
      </div>
    )
  }
}
