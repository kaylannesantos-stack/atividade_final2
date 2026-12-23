import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import ClientesPage from './pages/ClientesPage'
import CadastrarClientesPage from './pages/CadastrarClientesPage'
import CadastrarProdutosPage from './pages/CadastrarProdutosPage'
import ProdutosPage from './pages/ProdutosPage'



function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar-usuarios' element={<CadastrarPage />} />

            <Route path='/lista-clientes' element={<ClientesPage />} />
            <Route path='/cadastrar-clientes' element={<CadastrarClientesPage />} />

            <Route path='/lista-produtos' element={<ProdutosPage />} />
            <Route path='/cadastrar-produtos' element={<CadastrarProdutosPage />} />

          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
