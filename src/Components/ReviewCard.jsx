import React from 'react'
import { MdDelete } from "react-icons/md";

export const ReviewCard = ({ text = "This is a sample data" ,clear}) => {
  return (
    <>
      <div className="p-3 mt-3 bg-blue-500 rounded-lg text-white text-lg relative">
        <p className="text-center">
          {text}
        </p>

        <button onClick={clear}
          className="absolute top-2 right-3 bg-transparent cursor-pointer hover:bg-red-200 p-1 rounded-md transition"
        >
          <MdDelete size={20} color="red" />
        </button>
      </div>
    </>
  )
}
