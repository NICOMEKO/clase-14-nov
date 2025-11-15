import Biblioteca from "../services/main.service.js";
import Autos from "../services/autos.service.js";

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
  const automoviles = [
    {
      id: 1,
      nombre: "Sedán LX",
      precio: 18000,
      categoria: {
        nombre: "Sedán",
        descripcion: "Automóviles compactos de cuatro puertas",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Híbrido", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "AutoDealer Uno",
        entregas: [
          { fecha: "2023-10-01", cantidad: 12 },
          { fecha: "2023-09-25", cantidad: 8 },
          { fecha: "2023-09-20", cantidad: 10 },
          { fecha: "2023-09-15", cantidad: 6 },
          { fecha: "2023-09-10", cantidad: 9 },
        ],
        estado: "activo",
      },
      inventario: {
        disponible: 25,
        reservado: 5,
        total: 30,
      },
    },
    {
      id: 2,
      nombre: "SUV Terra X",
      precio: 32000,
      categoria: {
        nombre: "SUV",
        descripcion: "Vehículos utilitarios deportivos",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Diésel", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "MotorsGroup",
        entregas: [
          { fecha: "2025-10-02", cantidad: 6 },
          { fecha: "2025-09-28", cantidad: 4 },
          { fecha: "2025-09-22", cantidad: 7 },
          { fecha: "2025-09-18", cantidad: 5 },
          { fecha: "2025-09-12", cantidad: 9 },
        ],
      },
      inventario: {
        disponible: 18,
        reservado: 6,
        total: 24,
      },
      estado: "inactivo",
    },
    {
      id: 3,
      nombre: "Hatchback Swift",
      precio: 15000,
      categoria: {
        nombre: "Hatchback",
        descripcion: "Modelos urbanos compactos",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Eléctrico", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "CityCars",
        entregas: [
          { fecha: "2023-10-03", cantidad: 10 },
          { fecha: "2023-09-29", cantidad: 12 },
          { fecha: "2023-09-24", cantidad: 8 },
          { fecha: "2023-09-19", cantidad: 14 },
          { fecha: "2023-09-14", cantidad: 10 },
        ],
      },
      inventario: {
        disponible: 22,
        reservado: 4,
        total: 26,
      },
      estado: "activo",
    },
    {
      id: 4,
      nombre: "Pickup Ranger XL",
      precio: 28000,
      categoria: {
        nombre: "Pickup",
        descripcion: "Vehículos de carga ligera",
        formatos: [
          { formato: "Diésel", cantidad: 1 },
          { formato: "Gasolina", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "TruckSupply",
        entregas: [
          { fecha: "2023-10-04", cantidad: 5 },
          { fecha: "2023-09-30", cantidad: 7 },
          { fecha: "2023-09-26", cantidad: 6 },
          { fecha: "2023-09-20", cantidad: 4 },
          { fecha: "2023-09-15", cantidad: 9 },
        ],
      },
      inventario: {
        disponible: 15,
        reservado: 3,
        total: 18,
      },
      estado: "inactivo",
    },
    {
      id: 5,
      nombre: "Coupé Sport GT",
      precio: 42000,
      categoria: {
        nombre: "Coupé",
        descripcion: "Autos deportivos de dos puertas",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Turbo", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "PerformanceCars",
        entregas: [
          { fecha: "2023-10-05", cantidad: 3 },
          { fecha: "2023-09-29", cantidad: 4 },
          { fecha: "2023-09-23", cantidad: 5 },
          { fecha: "2023-09-19", cantidad: 6 },
          { fecha: "2023-09-14", cantidad: 2 },
        ],
      },
      inventario: {
        disponible: 10,
        reservado: 2,
        total: 12,
      },
      estado: "activo",
    },
    {
      id: 6,
      nombre: "Miniván FamilyDrive",
      precio: 27000,
      categoria: {
        nombre: "Miniván",
        descripcion: "Vehículos familiares amplios",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Híbrido", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "FamilyAuto",
        entregas: [
          { fecha: "2024-11-05", cantidad: 7 },
          { fecha: "2024-10-29", cantidad: 9 },
          { fecha: "2024-09-23", cantidad: 6 },
          { fecha: "2024-08-19", cantidad: 8 },
          { fecha: "2024-07-14", cantidad: 5 },
        ],
      },
      inventario: {
        disponible: 14,
        reservado: 3,
        total: 17,
      },
      estado: "inactivo",
    },
    {
      id: 7,
      nombre: "Convertible Breeze",
      precio: 35000,
      categoria: {
        nombre: "Convertible",
        descripcion: "Autos descapotables para uso recreativo",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Turbo", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "LuxuryMotors",
        entregas: [
          { fecha: "2022-12-05", cantidad: 4 },
          { fecha: "2022-11-23", cantidad: 5 },
          { fecha: "2022-10-21", cantidad: 3 },
          { fecha: "2022-09-15", cantidad: 7 },
          { fecha: "2022-08-10", cantidad: 2 },
        ],
      },
      inventario: {
        disponible: 9,
        reservado: 2,
        total: 11,
      },
      estado: "activo",
    },
    {
      id: 8,
      nombre: "Eléctrico VoltX",
      precio: 39000,
      categoria: {
        nombre: "Eléctrico",
        descripcion: "Modelos impulsados 100% por electricidad",
        formatos: [
          { formato: "Batería 60kWh", cantidad: 1 },
          { formato: "Batería 80kWh", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "EcoDrive",
        entregas: [
          { fecha: "2025-01-09", cantidad: 5 },
          { fecha: "2025-02-22", cantidad: 4 },
          { fecha: "2025-03-26", cantidad: 6 },
          { fecha: "2025-04-11", cantidad: 8 },
          { fecha: "2025-06-19", cantidad: 7 },
        ],
      },
      inventario: {
        disponible: 20,
        reservado: 4,
        total: 24,
      },
      estado: "activo",
    },
    {
      id: 9,
      nombre: "Camioneta CargoMax",
      precio: 45000,
      categoria: {
        nombre: "Camioneta",
        descripcion: "Vehículos para trabajo pesado",
        formatos: [
          { formato: "Diésel", cantidad: 1 },
          { formato: "Gasolina", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "WorkTrucks",
        entregas: [
          { fecha: "2024-10-03", cantidad: 4 },
          { fecha: "2024-06-15", cantidad: 6 },
          { fecha: "2024-07-21", cantidad: 7 },
          { fecha: "2024-08-12", cantidad: 8 },
          { fecha: "2024-09-29", cantidad: 5 },
        ],
      },
      inventario: {
        disponible: 18,
        reservado: 2,
        total: 20,
      },
      estado: "inactivo",
    },
    {
      id: 10,
      nombre: "Deportivo Thunder RS",
      precio: 52000,
      categoria: {
        nombre: "Deportivo",
        descripcion: "Modelos de alto rendimiento",
        formatos: [
          { formato: "Gasolina", cantidad: 1 },
          { formato: "Turbo", cantidad: 1 },
        ],
      },
      proveedor: {
        nombre: "RacingImports",
        entregas: [
          { fecha: "2025-02-05", cantidad: 3 },
          { fecha: "2025-03-30", cantidad: 2 },
          { fecha: "2025-05-28", cantidad: 4 },
          { fecha: "2025-06-11", cantidad: 3 },
          { fecha: "2025-07-18", cantidad: 6 },
        ],
      },
      inventario: {
        disponible: 12,
        reservado: 1,
        total: 13,
      },
      estado: "activo",
    },
  ];

  //Aquí valido que el controlador esté funcionando
  //console.log("Ingresé al controller de Autos");
  const objAutos = new Autos();
  const rtaNombres = objAutos.obtenerNombre(automoviles);
  //console.log("🚀 ~ consultarAutos ~ rtaNombres:", rtaNombres)
  const rtaMayoresPrecios = objAutos.mayoresPrecios(automoviles);
  console.log("🚀 ~ consultarAutos ~ rtaMayoresPrecios:", rtaMayoresPrecios);
  //res.status(201).json({ mssge: rtaNombres });
  res.status(201).json({ mssge: rtaMayoresPrecios });
};
