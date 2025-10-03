function Cientifico({ nombre, imagenUrl, profesion, premios, descubrio }) {
  return (
    <div className="card">
      <h2>{nombre}</h2>
      <img
        src={imagenUrl}
        alt={'Foto de ' + nombre}
        width={100}
        height={100}
      />
      <ul>
        <li><b>Profesión:</b> {profesion}</li>
        <li><b>Premios:</b> {premios}</li>
        <li><b>Descubrió:</b> {descubrio}</li>
      </ul>
    </div>
  );
}

export default Cientifico;