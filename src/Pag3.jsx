import "./style.css"
import { Link } from "react-router-dom";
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

function Pag3() {
    return (
        <div className="padre">
            <div className="c1"><h1>Decoracion y luces navideñas</h1></div>
            <div className="c2"><Links /></div>
            <div className="c3 ">
                <section>
                <div className="a1"><img src="/imagen7.webp" alt="" style={{height:"100%",width:"100%"}}/></div>
                <div className="a2"><img src="/imagen8.webp" alt="" style={{height:"100%",width:"100%"}} /></div>
                <div className="a3"><img src="/imagen9.webp" alt="" style={{height:"100%",width:"100%"}}/></div>
                <div className="a4"><img src="/imagen10.webp" alt="" style={{height:"100%",width:"100%"}}/></div>
                <div className="a5"><img src="/imagen11.webp" alt="" style={{height:"100%",width:"100%"}}/></div>
                <div className="a6"><img src="/imagen12.webp" alt="" style={{height:"100%",width:"100%"}}/></div>
                </section>
            </div>
            <div className="c4">
                <ul>
                    <li><h3>Decora tu casa hasta el ultimo rincon con nuestras luces en descuento por navidad</h3></li>
                    <li><h3>Tambien tenemos luces minimalistas y arboles sencillos 
                        solo en lucesyarboles.com </h3>
                    </li>
                </ul>
            </div>
            <div className="c5"><footer><h2>Jose Imanol Guarachi</h2></footer></div>
        </div>
    )
}

export default Pag3;
