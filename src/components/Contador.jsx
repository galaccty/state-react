import { useState } from "react"

function Contador() {
  const [numero, setNumero] = useState(0)

  // estas funciones actualizan el estado cuando se clickea el botón
  const aumentar = () => {
    setNumero(numero + 1)
  }

  const disminuir = () => {
  if (numero > 0) {  //esto hace que no baje menos de 0 solo suma 
      setNumero(numero - 1)
  }
  }

  // calculamos estilo dinámico según el valor de "numero";
  // sólo manejamos el color aquí; el borde viene desde App.css
  const estiloNumero = {
    color: numero > 5 ? "blue" : numero < 0 ? "red" : "black",
  }

  const resetear = () => {
  
    setNumero(0)
  }

  const aumentarX2 = () => {
    setNumero(numero + 1)
  }

  const disminuirX2 = () => {
    //if (numero > 1) esto sirve para que no baje menos de 0 pero si quiero que baje a números negativos no lo necesito
    setNumero(numero - 1)
  }

  const aumentarX5 = () => {
    setNumero(numero + 5)
  }

  return (
    <div>
      
          <h2 className="contador" style={estiloNumero}>{numero}</h2>
        
        {numero === 10 && <p>¡Llegaste al límite!</p>}
        
      <button onClick={aumentarX2}>Aumentar</button>
      <button onClick={disminuirX2}>Disminuir</button> 
      <button onClick={resetear}>Resetear</button>
      <button onClick={aumentarX5}>Aumentar x5</button>
    </div>
  )

  
}



export default Contador