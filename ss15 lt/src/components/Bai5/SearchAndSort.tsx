import  { Component } from 'react'
import './SearchAndSort.css'
export default class SearchAndSort extends Component {
  render() {
    return (
      <div className='sas'>
        <select name="" id="" className='choose'>
          <option value="">Sắp xếp theo tuổi</option>
          <option value="asc">Tăng dần</option>
          <option value="desc">Giảm dần</option>
        </select>
        <input type="text" placeholder='Tìm từ khóa theo tên hoặc email' className='find'/>
      </div>
    )
  }
}
