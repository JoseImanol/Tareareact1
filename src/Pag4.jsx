import "./style.css"
import { Link } from "react-router-dom";
import { useState } from "react";
function Links() {
    return (
        <nav>
            <Link to="/"><h2>Principal</h2></Link>
            <Link to="/pag2"><h2>Tradiciones</h2></Link>
            <Link to="/pag3"><h2>Decoracion y luces</h2></Link>
            <Link to="/pag4"><h2>Regalos</h2></Link>
            <Link to="/pag5"><h2>pag5</h2></Link>
        </nav>
    )
}
function Compopropio()
{
    const[estado,setEstado] = useState(false);

    function Cambiarestado(){
        setEstado(!estado)
    }

    return(
        <button onClick={Cambiarestado}>
            {estado?"Ya no me gusta":"Me gusta"}
        </button>
    )
}

function Pag4() {
    return (
        <div className="padre">
            <div className="c1"><h1>Regalos de navidad</h1></div>
            <div className="c2"><Links /></div>
            <div className="c3 ">
                <img src="/imagen13.webp" alt=""style={{height:"90%",width:"33%"}}/><Compopropio/>
                <img src="/imagen14.webp" alt="" style={{height:"90%",width:"33%"}}/><Compopropio/>

            </div>
            <div className="c4">
                <ul>
                    <li><h3>Que tipo de regalos prefieres algun peluche o algo decoracion?</h3></li>
                    <li><h3>O algo mas para jugar todo el rato? Encuentra todo tipo de regalos en la pagina: regalosdivertidos.com</h3></li>
                </ul>
            </div>
            <div className="c5"><footer><h2>Jose Imanol Guarachi</h2></footer></div>
        </div>
    )
}

export default Pag4;