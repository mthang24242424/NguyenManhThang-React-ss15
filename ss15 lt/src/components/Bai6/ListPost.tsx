import  { Component } from 'react'
import './DetailPost '
import DetailPost from './DetailPost '

interface List  {
    id: number,
    title: string,
    content: string,
    author: string
}
type StateType = {
    list: List[]
}
export default class ListPost extends Component<object, StateType> {
    constructor (props: object){
        super(props);
        this.state = {
            list: [
                {id: 1, title: "Tại sao nên học ReactJS", content: "Học ReactJS để đi làm", author: "David"},
                {id: 2, title: "Props tròn ReactJS", content: "Props giúp truyền dữ liệu từ component con xuống component cha", author: "Linda"},
                {id: 3, title: "State trong ReactJS", content: "State giúp lưu trữ trạng thái dữ liệu bên trong 1 component", author: "David"},
            ]
        }
    }
  render() {
    return (
      <div>
        <DetailPost list = {this.state.list}/>
      </div>
    )
  }
}
