import { useState } from "react"

function ListaTareas() {
  const [tarea, setTarea] = useState("")
  const [tareas, setTareas] = useState([])
  const [mensajeExito, setMensajeExito] = useState("")
  const [ordenAsc, setOrdenAsc] = useState(true)

  const limiteCaracteres = 50

  // Agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() === "") return

    const fecha = new Date().toLocaleDateString()

    const nuevaTarea = {
      id: Date.now(),
      texto: `${tarea.toUpperCase()} (AGREGADA ${fecha})`,
      completada: false
    }

    setTareas(prev => [...prev, nuevaTarea])
    setTarea("")

    setMensajeExito("✅ Tarea agregada con éxito!")
    setTimeout(() => {
      setMensajeExito("")
    }, 2000)
  }

  // Eliminar tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id))
  }

  // Marcar como completada
  const toggleCompletada = (id) => {
    setTareas(
      tareas.map(t =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    )
  }

  // Borrar todas
  const borrarTodo = () => {
    setTareas([])
  }

  // Contador completadas
  const tareasCompletadas = tareas.filter(t => t.completada).length

  // Ordenar por estado
  const tareasOrdenadas = [...tareas].sort((a, b) => {
    if (a.completada === b.completada) return 0
    return a.completada ? 1 : -1
  })

  // Ordenar alfabéticamente
  const ordenarAlfabeticamente = () => {
    const ordenadas = [...tareas].sort((a, b) =>
      ordenAsc
        ? a.texto.localeCompare(b.texto)
        : b.texto.localeCompare(a.texto)
    )

    setTareas(ordenadas)
    setOrdenAsc(!ordenAsc)
  }

  return (
    <div>
      <h2>Lista de Tareas</h2>

      <input
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        placeholder="Escribe una tarea"
        maxLength={limiteCaracteres}
      />

      {/* CONTADOR + BARRA */}
      <div style={{ marginTop: "5px", marginBottom: "10px" }}>
        <p
          style={{
            fontSize: "12px",
            marginBottom: "4px",
            color:
              tarea.length > limiteCaracteres * 0.8
                ? "red"
                : "gray"
          }}
        >
          {tarea.length} / {limiteCaracteres} caracteres
        </p>

        <div
          style={{
            height: "6px",
            backgroundColor: "#ddd",
            borderRadius: "5px",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              width: `${(tarea.length / limiteCaracteres) * 100}%`,
              height: "100%",
              backgroundColor:
                tarea.length > limiteCaracteres * 0.8
                  ? "red"
                  : "#4CAF50",
              transition: "0.3s ease"
            }}
          />
        </div>
      </div>

      <button
        onClick={agregarTarea}
        disabled={
          tarea.trim() === "" ||
          tarea.length >= limiteCaracteres
        }
      >
        Agregar
      </button>

      <button onClick={ordenarAlfabeticamente}>
        Ordenar {ordenAsc ? "A-Z" : "Z-A"}
      </button>

      <button onClick={borrarTodo}>
        Borrar todo
      </button>

      {mensajeExito && (
        <p style={{ color: "green", marginTop: "10px" }}>
          {mensajeExito}
        </p>
      )}

      <p>Total de tareas: {tareas.length}</p>
      <p>Tareas completadas: {tareasCompletadas}</p>

      {tareas.length === 0 ? (
        <p>No hay tareas aún</p>
      ) : (
        <ul>
          {tareasOrdenadas.map((t) => (
            <li key={t.id} style={{ marginBottom: "10px" }}>

              <input
                type="checkbox"
                checked={t.completada}
                onChange={() => toggleCompletada(t.id)}
              />

              <span
                style={{
                  textDecoration: t.completada ? "line-through" : "none",
                  color: t.completada ? "red" : "black",
                  marginLeft: "8px"
                }}
              >
                {t.texto}
              </span>

              <button
                onClick={() => eliminarTarea(t.id)}
                style={{ marginLeft: "10px" }}
              >
                Eliminar
              </button>

            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ListaTareas