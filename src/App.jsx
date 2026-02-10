import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HelloWorld from './HelloWorld'
import MovieList from './componets/MoviesList'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MovieList />
      <MovieList />
      <MovieList />
      <MovieList />
    </>
  )
}

export default App
