import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

 const [usuarios, setUsuarios] = useState([]) 

 useEffect(() => {
  async function buscarUsuarios() {
   const resposta = await fetch('https://jsonplaceholder.typicode.com/users')
   const dados = await resposta.json()
   setUsuarios(dados)
  }
  buscarUsuarios()
 }, [])

 console.log(usuarios);
 return (
  <section id="center">
   <h1>Lista de Usuários</h1>
   <ul>
    {usuarios.map((usuario) => (
     <li key={usuario.id}>
      <h2>{usuario.name}</h2>
      <p>Email: {usuario.email}</p>
      <p>Telefone: {usuario.phone}</p>
      <p>Website: {usuario.website}</p>
     </li>
    ))}
   </ul>  
  </section>
 )
}
export default App
