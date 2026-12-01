import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Menu from './Menu.jsx'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Pag2 from './Pag2.jsx'
import Pag3 from './Pag3.jsx'
import Pag4 from './Pag4.jsx'
import Pag5 from './Pag5.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>

    <Routes>
      <Route path='/' element={<Menu/>}>Menu</Route>
      <Route path='/Pag1' element></Route>
      <Route path='/Pag2' element={<Pag2/>}></Route>
      <Route path='/Pag3' element={<Pag3/>}></Route>
      <Route path='/Pag4' element={<Pag4/>}></Route>
      <Route path='/Pag5' element={<Pag5/>}></Route>
      <Route path='*' element={<h1>Pagina no encontrada</h1>}></Route>
    </Routes>
  </BrowserRouter>,
)