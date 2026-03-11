import Header from "./components/Header";
import Song from "./components/Song";
import './components/App.css'


function App() {
  return (
    <div className="App">
      <Header appName = "Practica 27 Songs"/>
      <main>
        <Song
          tittle = 'Innerbloom'
          artist = 'RUFUS DU SOL' 
          duration = '9:37'
        />
        <Song
          tittle = 'Creep'
          artist = 'Radiohead' 
          duration = '3:56'
        />
        <Song
          tittle = 'God`s Plan '
          artist = 'Drake' 
          duration = '3:16'
        />
      </main>
    </div>

  );
}

export default App;


