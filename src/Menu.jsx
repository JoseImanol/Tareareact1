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
function Menu() {
  return (
    <div className="padre">
      <div className="c1"><h1>ESTA NAVIDAD</h1></div>
      <div className="c2"><Links /></div>
      <div className="c3">
        <div className="row row-cols-1 md:row-cols-3 g-4">
          <div className="col">
            <div className="card h-100">
              <img src="/imagen1.webp" className="card-img-top" alt="..." style={{height:"100%"}} />
              <div className="card-body">
                <h4 className="card-title">Pasala en familia</h4>
                <p className="card-text"></p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <img src="/imagen2.webp" className="card-img-top" alt="..." style={{height:"100%"}}/>
              <div className="card-body">
                <h4 className="card-title">Decora tu hogar</h4>
                <p className="card-text"></p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <img src="/imagen3.webp" className="card-img-top" alt="..." style={{height:"100%"}}/>
              <div className="card-body">
                <h4 className="card-title">Disfruta de los regalos</h4>
                <p className="card-text"></p>
              </div>
            </div>
          </div>
          <div className="col">
          </div>
        </div>
      </div>
      <div className="c4">
        <ul>
          <li><h3>Esta navidad pasala en familia adquiere un viaje en viajesbaratos.com</h3></li>
          <li><h3>Decora tu casa</h3></li>
          <li><h3>Compra tus regalos favoritos</h3></li>
        </ul>
      </div>
      <div className="c5"><footer><h2>Jose Imanol Guarachi</h2></footer></div>
    </div>
  )
}

export default Menu;