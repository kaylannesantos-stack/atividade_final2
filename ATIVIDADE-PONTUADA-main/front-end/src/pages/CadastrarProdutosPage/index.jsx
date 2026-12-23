import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarProdutosPage() {
  const [nome, setNome] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [precounitario, setPrecoUnitario] = useState('')
  const [lote, setLote] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/produtos', { nome, quantidade, precounitario, lote })
      setNome('')
      setQuantidade('')
      setPrecoUnitario('')
      setLote('')
      setMensagem('Produto cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar produto:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar usuário</h1>
        <p>Preencha os dados abaixo para adicionar um usuário à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome completo</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nome}
        />

        <label htmlFor='quantidade'>Quantidade</label>
        <input
          autoComplete='quantidade'
          id='quantidade'
          onChange={event => setQuantidade(event.target.value)}
          placeholder='Ex:. 45, 65...'
          required
          type='number'
          value={quantidade}
        />

        <label htmlFor='precounitario'>Preco Unitario</label>
        <input
          autoComplete='preco'
          id='precounitario'
          onChange={event => setPrecoUnitario(event.target.value)}
          placeholder='Ex:. 18,90'
          required
          type='number'
          value={precounitario}
        />
        <label htmlFor='lote'>Lote</label>
        <input
          autoComplete='lote'
          id='lote'
          onChange={event => setLote(event.target.value)}
          placeholder='L-0412'
          required
          type='text'
          value={lote}
        />

        <button type='submit'>Cadastrar Produto</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}