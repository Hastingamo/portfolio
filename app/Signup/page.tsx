"use client";
import React from 'react'
import ContactForm from '../component/Contact'
function page() {
  return (
    <div className='bg-slate-950 text-slate-100 min-h-screen p-2'>
      <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center md:mb-10">
              <h1>This is the signup page</h1>

      </div>
      <div>
        <ContactForm/>
      </div>
    </div>
  )
}

export default page
