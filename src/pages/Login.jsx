import { useState } from 'react'
import './Login.css'
import downloadImg from '../assets/dowload.png'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <>
      <main className="container">

        {/* LADO ESQUERDO (IMAGEM) */}
        <div className="left">
          <img src={downloadImg} alt="Instagram" />
        </div>

        {/* LADO DIREITO (LOGIN) */}
        <div className="right">
          <div className="authCard">

            <h1 className="logo">Instagram</h1>
            <h2>Entre na sua conta</h2>

            <label>Usuário ou e-mail</label>
            <input
              type="email"
              placeholder="Digite seu usuário ou e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button>Entrar</button>

            <a href="#">Precisa de ajuda?</a>

          </div>
        </div>

      </main>
    </>
  )
}

export default Login
