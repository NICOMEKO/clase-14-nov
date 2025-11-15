import Biblioteca from "../services/main.service.js";

export const consultarBiblioteca = (req, res, next) => {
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

/* ESTE ES EL CONTROLLER DE AUTOS - INVOCA AL SERVICE Y
DEVUELVE UN ESTADO HTTP DE RESPUESTA */
export const consultarAutos = (req, res, next) => {
  //Aquí valido que el controlador esté funcionando
  console.log("Ingresé al controller de Autos");
  req.status(201).json({ mssge: "Ingresé al controller de Autos" });
};
