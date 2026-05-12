import './Listagem.css'

function Listagem() {
  return (
    <>
      <main>
        <h1>Feed</h1>
        <table>
          <tr>
            <td>Usuário</td>
            <td>Legenda</td>
            <td>Likes</td>
            <td>Comentários</td>
            <td>Favorito</td>
          </tr>
          <tr>
            <td>@amigo</td>
            <td>Nascer do sol na praia</td>
            <td>4.2k</td>
            <td>123</td>
            <td>❤️</td>
          </tr>
          <tr>
            <td>@viajante</td>
            <td>Cidade antiga à noite</td>
            <td>3.8k</td>
            <td>98</td>
            <td>❤️</td>
          </tr>
          <tr>
            <td>@cafe</td>
            <td>Brunch perfeito</td>
            <td>1.2k</td>
            <td>34</td>
            <td>❤️</td>
          </tr>
        </table>
      </main>
    </>
  )
}

export default Listagem
