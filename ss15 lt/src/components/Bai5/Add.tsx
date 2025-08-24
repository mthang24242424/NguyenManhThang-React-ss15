import  { Component } from 'react'
import './Add.css'
export default class Add extends Component {
  render() {
    return (
      <div className='header'>
        <div className='title'>Quản lý sinh viên</div>
        <button className='btnAdd'>Thêm mới sinh viên</button>
      </div>
    )
  }
}
