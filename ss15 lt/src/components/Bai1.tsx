import React, { Component } from 'react'
interface Form {
  email: string
}
type StateType = {
    accout: Form
}
export default class Bai1 extends Component<object,StateType> {
    constructor (props: object){
        super(props);
        this.state = {
            accout: {
              email: ""
            }
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      accout: {
        ...this.state.accout,
        [name]: value,
      }
    });
  };
    handleSubmit = (e: React.FormEvent) =>{
      e.preventDefault();
      console.log(this.state.accout);
      
    }
  render() {
    return (
      <div>
        <h2>Form</h2>
        <form action="" onSubmit={this.handleSubmit}>
            <label htmlFor="">Email</label>
            <br />
            <input type="text"  onChange = {this.handleChange} name = "email"/>
            <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
