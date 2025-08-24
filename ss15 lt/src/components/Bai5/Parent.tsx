import { Component } from 'react'
import Add from './Add'
import SearchAndSort from './SearchAndSort'
import Table from './Table'
import Page from './Page'

export default class Parent extends Component {
  student = [
    {
      id: "SV001",
      name: "Nguyễn Văn A",
      dob: "21/12/2023",
      email: "nva@gmail.com",
      status: "Đang hoạt động"
    },
    {
      id: "SV002",
      name: "Nguyễn Thị B",
      dob: "21/11/2022",
      email: "ntb@gmail.com",
      status: "Ngừng hoạt động"
    },
  ]
  render() {
    return (
      <div>
        <Add/>
        <SearchAndSort/>
        <Table students={this.student}/>
        <Page/>
      </div>
    )
  }
}
