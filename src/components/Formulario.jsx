import { useState } from "react"

function Formulario() {
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [altura, setEDAD] = useState("")


  return (
    <div>
      <h2>Manejo de Input</h2>
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br /><br />
      <input type="number"
      placeholder="escribe tu edad"
      value={apellido}
      onChange={(e) => setApellido(e.target.value)} />
      <br /><br />
      <input type="number"
      placeholder="escribe tu altura"
      value={altura}
      onChange={(e) => setEDAD(e.target.value)} />

      <h2>Hola {nombre}</h2>
      <h2>Edad: {apellido}</h2>
      <h2>Altura: {altura}</h2>
    </div>
  )
}

export default Formulario