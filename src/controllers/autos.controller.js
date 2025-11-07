export const consultarAutos = (req, res, next) => {
  console.log("..revise la terminal---");
  res.status(201).json({
    mssge: "He ingresado al controller de Autos",
  });
};
