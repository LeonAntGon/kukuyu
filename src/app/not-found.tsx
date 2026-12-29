export default function NoEncontrada() {
  return (
    <main id="contenido" tabIndex={-1} className="seccion">
      <div className="ancho intro">
        <h1>Esta página no existe</h1>
        <p>Volvé al inicio para ver las cabañas y elegir tus fechas.</p>
        <p><a className="boton" href="/">Ir al inicio</a></p>
      </div>
    </main>
  );
}
