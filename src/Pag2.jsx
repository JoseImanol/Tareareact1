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

function Pag2() {
    return (
        <div className="padre">
            <div className="c1"><h1>Tradiciones navideñas</h1></div>
            <div className="c2"><Links /></div>
            <div className="c3">
                <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-autoplay="true"
                style={{height:"100%"}}>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="/imagen4.webp" className="d-block w-100 rounded-5" alt="cena navideña" style={{height:"100%"}}/>
                        </div>
                        <div className="carousel-item">
                            <img src="/imagen5.webp" className="d-block w-100 rounded-5" alt="abrir regalos" style={{height:"100%"}}/>
                        </div>
                        <div className="carousel-item">
                            <img src="/imagen6.webp" className="d-block w-100 rounded-5" alt="El pesebre" style={{height:"100%"}}/>
                        </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="carousel-indicators">
                            <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
                            <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" aria-label="Slide 3"></button>
                        </div>
                        <div>
                            <button className="btn-icon btn-sm carousel-control-play-pause" type="button" data-bs-target="#carouselExampleAutoplaying" aria-label="Pause" data-bs-pause-label="Pause" data-bs-play-label="Play">
                                <span className="carousel-icon-pause" aria-hidden="true"></span>
                                <span className="carousel-icon-play" aria-hidden="true"></span>
                            </button>
                            <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                                <span className="carousel-icon-prev" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                                <span className="carousel-icon-next" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="c4">
                <ul>
                    <li><h3>No te pierdas una cena navideña por la distancia ve a viajesbaratos.com</h3></li>
                    <li><h3>Compra regalos para los niños en nuestra seccion de regalos</h3></li>
                    <li><h3>Arma tu pesebre aqui Pesebregrandes.com</h3></li>
                </ul>
            </div>
            <div className="c5"><footer><h2>Jose Imanol Guarachi</h2></footer></div>
        </div>
    )
}

export default Pag2;