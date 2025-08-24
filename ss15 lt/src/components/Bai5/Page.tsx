import { Component } from 'react'
import './Page.css'
export default class Page extends Component {
  render() {
    return (
      <div className='page'>
        <button className='btnPage '>&lt;</button>
        <button className='btnPage btnChoose'>1</button>
        <button className='btnPage'>2</button>
        <button className='btnPage'>3</button>
        <button className='btnPage'>4</button>
        <button className='btnPage'>&gt;</button>
      </div>
    )
  }
}
