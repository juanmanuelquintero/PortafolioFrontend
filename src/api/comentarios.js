import axios from "axios";

export const Comentarios = () => {
  return axios.get(
    "https://portafolio-production-ee20.up.railway.app/comentarios"
  );
};

export const HacerComentarios = (datos) => {
  return axios.post(
    "https://portafolio-production-ee20.up.railway.app/comentarios/",
    datos
  );
};
