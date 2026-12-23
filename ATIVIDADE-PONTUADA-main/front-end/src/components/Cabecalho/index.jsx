import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
  return (
    <div className='site-header'>
      <header>
        <Link className='site-brand' to='/'>Gestão SENAI</Link>
        <nav>
          <NavLink to='/lista-usuarios'>Usuários</NavLink>
          <NavLink to='/cadastrar-usuarios'>Cadastrar Usuários</NavLink>
          <NavLink to='/lista-clientes'>Clientes</NavLink>
          <NavLink to='/cadastrar-clientes'>Cadastrar Clintes</NavLink>
          <NavLink to='/lista-produtos'>Produtos</NavLink>
          <NavLink to='/cadastrar-produtos'>Cadastrar Produtos</NavLink>
        </nav>
      </header>
    </div>
  )
}