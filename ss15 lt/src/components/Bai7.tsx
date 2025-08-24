import  { Component } from 'react';

interface StateType {
  currentTime: string;
}

export default class Bai7 extends Component<object, StateType> {
  private timerID?: number;
  constructor(props: object) {
    super(props);
    this.state = {
      currentTime: new Date().toLocaleTimeString('vi-VN')
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState({
        currentTime: new Date().toLocaleTimeString('vi-VN')
      });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        Thời gian hiện tại: {this.state.currentTime}
      </div>
    );
  }
}