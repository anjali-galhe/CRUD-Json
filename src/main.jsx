
import { createRoot } from 'react-dom/client'
import './index.css'
import {StrictMode, useState} from 'react'
import MyForm from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyForm/>
  </StrictMode>,
)
