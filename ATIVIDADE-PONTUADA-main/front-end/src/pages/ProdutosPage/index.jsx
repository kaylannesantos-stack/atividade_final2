import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await api.get('/produtos')
        setProdutos(response.data)
      } catch (error) {
        console.error('Erro ao buscar produtos:', error)
      }
    }

    fetchProdutos()
  }, [])

  return (
    <div className='produtos-page'>
      <div className='produtos-heading'>
        <div>
          <span className='produtos-eyebrow'>SENAI · BAHIA</span>
          <h1>produtos</h1>
          <p>Consulte os produtos cadastrados no sistema.</p>
        </div>
        <span className='produtos-count'>{produtos.length} {produtos.length === 1 ? 'usuário' : 'usuários'}</span>
      </div>
      <ul className='usuarios-list'>
          {produtos.map(produtos => (
            <li className='usuario-card' key={produtos.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {produtos.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{produtos.nome}</strong>
                <a href={`mailto:${produtos.email}`}>{produtos.email}</a>
              </div>
              <a className='usuario-quantidade' >
                {produtos.quantidade}
              </a>
              <a className='usuario-precounitario'>
                {produtos.precounitario}
              </a>
              <a className='usuario-lote'>
                {produtos.lote}
              </a>


            </li>
          ))}
      </ul>
    </div>
  )
}