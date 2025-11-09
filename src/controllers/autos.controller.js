import Biblioteca from "../services/main.service.js";

export const consultarAutos = (req, res, next) => {
  //console.log("..revise la terminal---");

  const librosDigitales = new Biblioteca("1984", "George Orwell", 1949);
  const rtaDescripcion = librosDigitales.obtenerDescripcion();
  console.log("🚀 ~ consultarAutos ~ rtaDescripcion:", rtaDescripcion);

  const nuevoTitulo = librosDigitales.actualizarTitulo("Rebelión en la granja");
  console.log(
    "🚀 ~ consultarAutos ~ nuevoTitulo:",
    librosDigitales.obtenerDescripcion()
  );
  res.status(201).json({
    mssge: librosDigitales.obtenerDescripcion(),
  });
};
