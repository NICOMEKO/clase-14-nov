export default class Autos {
  constructor() {
    return (this.mssge = "Ingresé al constructor de autos");
  }

  //MÉTODOS DEFINIDOS DE LA CLASE
  obtenerNombre(a) {
    return a.map((x) => x.nombre);
  }
  mayoresPrecios(b) {
    return b.filter((p) => p.precio >= 25000);
  }
}
