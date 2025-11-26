import { useState } from 'react'
import './App.css'
import { ReviewCard } from './Components/ReviewCard'
import { Header } from './Components/Header'
import CardDestruct from './Components/CardDestruct'
import ReviewForm from './Components/ReviewForm'




function App() {
  const [count, setCount] = useState(0)

  const [list,setlist] = useState(
    [
      {id:1,text:"sample 1 text"},
      {id:2,text:"sample 2 text"},
      {id:3,text:"sample 3 text"},
      {id:4,text:"sample 4 text"},
    ]
  )
  const HandleDel = (id) => {
    console.log(id)
  }

  const addReview = (newFeedback) =>{
    const newitem = {id:crypto.randomUUID(), ...newFeedback}
    setlist([newitem,...list])
  }
  return (
    <>
      <Header text="Review App"/>
      <div className="container">
        <ReviewForm add = {addReview}/>
        <CardDestruct elements = {list} delete={HandleDel}/>
      </div>
    </>
  )
}

export default App
