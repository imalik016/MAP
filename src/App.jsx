import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Mobile from './assets/pages/mobile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Mobile/>
    </>
  )
}

export default App
