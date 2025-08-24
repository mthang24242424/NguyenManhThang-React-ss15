import React, { Component } from 'react';

interface Form {
  color: string;
  showColor: boolean;
}

export default class Bai2 extends Component<object, Form> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: '#000000', 
      showColor: false, 
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({ showColor: true });
  };

  render() {
    return (
      <div>
        <h1>Color: {this.state.showColor ? this.state.color : ''}</h1>
        <h2>Form</h2>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="colorInput">Màu sắc</label> <br />
          <input
            type="color"
            id="colorInput"
            value={this.state.color}
            onChange={this.handleChange}
          /> <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}