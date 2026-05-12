import './Usuarios.css'

function Usuarios() {
  return (
    <>
      <main>
        <div className='login'>
          <div className='borda'>
            <h1>Instagram</h1>
            <p className='subtitle'>Cadastre-se para explorar o feed</p>
            <input type="text" className="nome" placeholder="Nome completo" />
            <input type="email" className="email" placeholder="E-mail" />
            <input type="password" className="senha1" placeholder="Senha" />
            <input type="password" className="senha2" placeholder="Confirmar senha" />
            <button className="entrar">Criar conta</button>
          </div>
        </div>
      </main>
    </>
  )
}

export default Usuarios
