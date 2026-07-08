import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

export default function MainLayout({title,children}) {
  return (
    <div className="h-screen flex flex-col">
        <Navbar title={title}/>
        <div className="flex">
            <Sidebar/>
            <div className="flex-1">
              {children}  
            </div>
        </div>
    </div>
  )
}
