import React from 'react'
import { ReviewCard } from './ReviewCard'

const CardDestruct = ({elements, delete: onDelete}) => {
  return (
    <>
     {
        /*elements.map((element) => console.log(element.text))*/
        elements.map(({id,text}) => <ReviewCard key={id} text={text} clear={() => onDelete(id)}/>)


     }
    </>
  )
}

export default CardDestruct