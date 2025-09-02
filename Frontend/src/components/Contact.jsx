import React from 'react'

const Contact = () => {
  return (
    <div className='items-center justify-center flex mx-auto h-screen'>
         <div className='border p-7  w-1/3 shadow-lg'>
            <h1 className='font-bold text-3xl mb-4'>Contact us</h1>
            <span className='mb-8'>Name</span>
            <br/>
            <input
            className='border  w-full px-3 py-1 mb-2  '
            type="text" placeholder='Enter Your Name' name='name'
            />
            <br/>
            <span className='mt-4'>Email</span>
            <br/>
            <input
            className='border w-full px-3 py-1 mb-2 '
            type="email"
            placeholder='Email Address'
            name='email'
            />
            <br/>
            <span>Message</span>
            <br/>
            <textarea
            className='border w-full px-3 py-1 mb-2'
            rows={4}
            cols={30}
            placeholder='Type your message'
            name='message' 
            />
            <br></br>
            <button className='bg-blue-600 text-white rounded-lg p-2 mt-3'>Submit</button>
         </div>
    </div>
  )
}

export default Contact