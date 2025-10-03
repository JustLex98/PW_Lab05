import Cientifico from './components/Cientifico.jsx';

const cientificos = [
  {
    id: 1,
    nombre: 'Maria Skłodowska-Curie',
    imagenUrl: 'https://i.imgur.com/szV5sdG.jpeg',
    profesion: 'física y química',
    premios: '4 (Premio Nobel de Física, Premio Nobel de Química, Medalla Davy, Medalla Matteucci)',
    descubrio: 'polonio (elemento químico)'
  },
  {
    id: 2,
    nombre: 'Katsuko Saruhashi',
    imagenUrl: 'https://i.imgur.com/jWqrL3L.jpeg',
    profesion: 'geoquímica',
    premios: '2 (Premio Miyake de geoquímica, Premio Tanaka)',
    descubrio: 'un método para medir el dióxido de carbono en el agua de mar'
  }
];

function App() {
  return (
    <div className="container">
      <h1>Científicos Notables</h1>
      
      {cientificos.map(cientifico => 
        <Cientifico
          key={cientifico.id}
          nombre={cientifico.nombre}
          imagenUrl={cientifico.imagenUrl}
          profesion={cientifico.profesion}
          premios={cientifico.premios}
          descubrio={cientifico.descubrio}
        />
      )}
    </div>
  );
}

export default App;