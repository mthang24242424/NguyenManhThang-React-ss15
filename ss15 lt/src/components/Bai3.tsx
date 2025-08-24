import React, { Component } from 'react';

export default class Bai3 extends Component {
  state = {
    birthDate: '',
    displayDate: '', 
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthDate: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    this.setState({ displayDate: this.state.birthDate }); 
  };

  render() {
    return (
      <div>
        <label htmlFor="">Ngày sinh: {this.state.displayDate}</label> <br />
        <input
          type="date"
          style={{ margin: '10px 0' }}
          value={this.state.birthDate}
          onChange={this.handleChange}
        /> <br />
        <button onClick={this.handleSubmit}>Submit</button>
      </div>
    );
  }
}