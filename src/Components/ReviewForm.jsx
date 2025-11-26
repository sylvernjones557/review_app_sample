import React, { useState } from 'react'

const ReviewForm = ({add}) => {

    const [text, settext] = useState("")
    const [btndisable, setbtndisable] = useState(true)
    const [errorMsg, seterrorMsg] = useState("")

    const handleText = (e) => {
        if (text === "") {
            setbtndisable(true)
            seterrorMsg(null)
        }
        else if (text !== "" && text.trim().length < 10) {
            setbtndisable(true)
            seterrorMsg("Review should be more than 10 charecters")
        }
        else {
            setbtndisable(false)
            seterrorMsg("")
        }
        settext(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim().length > 10) {
            const newitem = {text:text}
            add(newitem)
            settext("")
            setbtndisable(true)
        }
    }
    return (
        <>
            <form onSubmit={handleSubmit} className=' bg-gray-400 p-2 rounded-md my-3'>
                <div className='flex items-center justify-center gap-3'>
                    <input value={text} onChange={handleText} type="text" className='rounded-md border p-3 w-[80%] bg-blue-400 text-white' />
                    <button 
                    type="submit"
                    className={
                        `p-2 rounded-full w-[20%] ` +
                        (btndisable
                            ? "bg-gray-300 cursor-not-allowed text-black"
                            : "bg-green-400 hover:bg-green-300 transition text-white")
                    }

                    > SEND</button>

                </div>
                <p className='text-red-600 w-[80%] text-right'>{errorMsg}</p>
            </form>
        </>
    )
}

export default ReviewForm