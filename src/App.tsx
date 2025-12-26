import { useState } from 'react'

import './App.css'
import FileUpload from './components/FileUpload'
import ChatWindow from './components/ChatWindow'

function App() {
 

  return (
    <div className='container'>
      <h1 className='app-title'>Knowledge Base</h1>


      <div className='grid'>
         <FileUpload />
         <ChatWindow />
      </div>
    </div>
  )
}

export default App