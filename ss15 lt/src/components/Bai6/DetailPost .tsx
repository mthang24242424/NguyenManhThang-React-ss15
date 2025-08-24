import  { Component } from 'react'
interface List  {
    id: number,
    title: string,
    content: string,
    author: string
}
type Prop = {
    list: List[]
}
export default class DetailPost  extends Component<Prop> {
    
  render() {
    return (
      <div>
        <h2>Danh sách bài viết</h2>
        {this.props.list.map((item) => (
          <div>
            <b>ID: {item.id} <br /></b>
            <b>Title: {item.title} <br /></b>
            <b>Content: {item.content} <br /></b>
            <b>Author: {item.author} <br /></b>
            <hr style={{ margin: "10px 0" }} />
          </div>
        ))}
      </div>
    )
  }
}
