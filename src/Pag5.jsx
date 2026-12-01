import "./style.css"
import { Link } from "react-router-dom";
function Links() {
    return (
        <nav>
            <Link to="/"><h2>Principal</h2></Link>
            <Link to="/pag2"><h2>Tradiciones</h2></Link>
            <Link to="/pag3"><h2>Decoracion y luces</h2></Link>
            <Link to="/pag4"><h2>Regalos</h2></Link>
            <Link to="/pag5"><h2>Ofertas de Diciembre</h2></Link>
        </nav>
    )
}

function Pag5() {
    return (
        <div className="padre">
            <div className="c1"><h1>Ya empieza diciembre</h1></div>
            <div className="c2"><Links /></div>
            <div className="c3">
                <img src="/imagen15.webp" alt="" style={{height:"100%",width:"100%"}}/>
            </div>
            <div className="c4">
                <ul>
                    <li><h3>Aprovecha los descuentos de diciembre en nuestras diferentes tiendas</h3></li>
                    <li><h3>Solo por el mes de diciembre llevate todo a 50% de  descuento</h3>
                    </li>
                    <li><h3>No te lo pierdas.Oferta hasta agotar stock</h3></li>
                </ul>
            </div>
            <div className="c5"><footer><h2>Jose Imanol Guarachi</h2></footer></div>
        </div>
    )
}

export default Pag5;