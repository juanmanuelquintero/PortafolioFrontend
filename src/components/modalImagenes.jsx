import { useState } from "react";
import "../styles/Modal.css";

function Modal({ id, onClick }) {
  const IdModal = id == 1 ? "RIUV" : "SRP";

  return (
    <div className="FondoModal">
      <div className="ModalImagenes">
        <h2>Imagenes Proyecto {IdModal}</h2>
        <label className="salir" onClick={onClick}>
          x
        </label>
        <div>
          <img
            src={IdModal == "RIUV" ? "RIUV.png" : "SRP.png"}
            className="ModalImagenes2"
          />
        </div>
      </div>
    </div>
  );
}

export default Modal;
