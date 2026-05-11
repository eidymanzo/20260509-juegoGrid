import Control from "./components/Control"
// Importar el componente Control desde la carpeta components.
import { useState } from "react";
// Importamos el useState para poder manejar estados dentro del componente.
//UseState para que al renderizarse cambie la variable su valor

function App() {
  const gridArr = Array(100).fill(null)
  // Creamos un array de 100 posiciones (10x10)

  const [FilaSelect, setFilaSelect] = useState(0);
  //  Guardamos la fila seleccionada y que comienza en 0
  const [ColSelect, setColSelect] = useState(0);
  // Para guardar la columna seleccionada y que comienza en 0

  function clickBotonDer() {
    // Este botón para mover hacia la derecha
    ColSelect < 9 ? setColSelect(ColSelect + 1) : alert("Estás en el límite")
  }

  function clickBotonIzq() {
    // Para moverse hacia la izquierda
    ColSelect > 0 && ColSelect < 10 ? setColSelect(ColSelect - 1) : alert("Estás en el límite")
  }

  function clickBotonArr() {
    // Para moverse hacia arriba
    FilaSelect > 0 ? setFilaSelect(FilaSelect - 1) : alert("Estás en el límite")
  }

  function clickBotonAbj() {
    // Para moverse hacia abajo
    FilaSelect < 9 ? setFilaSelect(FilaSelect + 1) : alert("Estás en el límite")
  }
  // Indicamos que si la fila es menor que 9 se va a incrementar
  // Si llega a la última celda nos va a mostrar un aviso de que esta en el límite
  // const[colSelect, setColSelect] = useState (0);
  return (
    <>
      <div className="contenedor">

        {gridArr.map((ObjCelda, i) => {
          // Usamos map para recorrer el array gridArr de 100 elementos

          const fila = Math.floor(i / 10)
          //Math.floor para decir que la fila sea un entero.
          const col = i % 10

          return <div
            className={fila === FilaSelect && col === ColSelect ? "celda-seleccionada" : "celda"}
            key={i}
          //key para identificar cada celda
          //Comparamos la posición actual (fila, col) con la posición seleccionada (FilaSelect, ColSelect)
          // Si coinciden se aplica a la clase celda-seleccionada
          // Si no coinciden se aplica a la clase celda
          >
          </div>
        })}

      </div>
      <Control clickBotonIzqCallBack={clickBotonIzq} clickBotonDerCallBack={clickBotonDer}
        clickBotonArrCallBack={clickBotonArr} clickBotonAbjCallBack={clickBotonAbj} />
    </>

    //     Aquí se está renderizando el componente Control
    // Al componente Control le pasamos cuatro props, cada una contiene una función.
    // Estas funciones (clickBotonIzq, clickBotonDer, etc.) están definidas en el componente padre que es App
    // El componente Control va a poder ejecutarlas cuando el usuario presione los botones
  )
}
export default App