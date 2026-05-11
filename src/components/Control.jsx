import './Control.css'

function Control({clickBotonIzqCallBack, clickBotonArrCallBack, clickBotonDerCallBack, clickBotonAbjCallBack}) {
    return (
        <div className="Botones">
            <button onClick={clickBotonIzqCallBack}>←</button>
            <button onClick={clickBotonArrCallBack}>↑</button>
            <button onClick={clickBotonDerCallBack}>→</button>
            <button onClick={clickBotonAbjCallBack}>↓</button>
        </div>
    )

}
export default Control
