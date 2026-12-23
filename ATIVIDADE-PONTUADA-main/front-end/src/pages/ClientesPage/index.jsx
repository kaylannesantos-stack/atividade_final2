import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ClientesPage() {
  const [clientes, setClientes] = useState([])

  useEffect(() => {
    async function fetchClientes() {
      try {
        const response = await api.get('/clientes')
        setClientes(response.data)
      } catch (error) {
        console.error('Erro ao buscar clientes:', error)
      }
    }

    fetchClientes()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Usuários</h1>
          <p>Consulte os usuários cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{clientes.length} {clientes.length === 1 ? 'usuário' : 'usuários'}</span>
      </div>
      <ul className='usuarios-list'>
          {clientes.map(cliente => (
            <li className='usuario-card' key={cliente.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {cliente.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{cliente.nome}</strong>
                <a href={`mailto:${cliente.email}`}>{cliente.email}</a>
              </div>
              <a className='usuario-telefone'>
                {cliente.cpf}
              </a>
              <a className='usuario-telefone' >
                {cliente.endereco}
              </a>
              
            </li>
          ))}
      </ul>
    </div>
  )
}