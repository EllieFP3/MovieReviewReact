import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Home from './components/Home'
import MovieDetails from './components/MovieDetails'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/movies/:id' element={<MovieDetails/>} />
    </Routes>
  </BrowserRouter>
  </StrictMode>,
)
