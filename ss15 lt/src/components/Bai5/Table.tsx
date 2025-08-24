import { Component } from 'react'
import './Table.css'
interface Student {
  id: string
  name: string
  dob: string
  email: string
  status: string
}

type Props = {
  students: Student[]
}

export default class Table extends Component<Props> {
  render() {
    const { students } = this.props
    return (
      <div>
        <table className='tableRender'>
          <thead>
            <tr>
              <td>STT</td>
              <td>Mã sinh viên</td>
              <td>Tên sinh viên</td>
              <td>Ngày sinh</td>
              <td>Email</td>
              <td>Trạng thái</td>
              <td>Chức năng</td>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.dob}</td>
                <td>{student.email}</td>
                <td>
                    <button className={`btnStatus ${student.status === 'Đang hoạt động' ? 'active' : 'inactive'}`}>
                        {student.status}
                    </button>
                </td>
                <td>
                  <button className='btnBlock'>Chặn</button>
                  <button className='btnEdit'>Sửa</button>
                  <button className='btnDelete'>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}
