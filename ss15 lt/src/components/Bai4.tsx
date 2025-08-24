import React, { Component } from 'react'

export default class Bai4 extends Component {
    state = {
        done: '',
        show: ''
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({
            done: e.target.value
        })
    }
    handleSubmit = (e:React.FormEvent) =>{
        e.preventDefault();
        this.setState({
            show: this.state.done
        })
    }
  render() {
    return (
      <div>
        <label htmlFor="">Tiến độ hoàn thành: {this.state.show} %</label> <br />
        <input type="range" onChange={this.handleChange}/> <br />
        <button onClick={this.handleSubmit}>Submit</button>
      </div>
    )
  }
}
