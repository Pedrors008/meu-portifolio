import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
import GuardioesGame from "./components/GuardioesGame";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className="home-container">
      <header className="App-header">
        <div className="logo-section">
          <a
            className="App-link"
            href="https://emergent.sh"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" alt="Emergent Logo" />
          </a>
          <p className="mt-5">TDE - Desenvolvimento de Jogos 2D</p>
          <p className="subtitle">UNIFAN - Prof. Júlio César Andrade</p>
        </div>
        
        <div className="project-info">
          <h1>🌳 Guardiões do Folclore 🌳</h1>
          <p className="description">
            Um jogo 2D que celebra a rica cultura do folclore brasileiro. 
            Jogue como Curupira, Iara e Saci-Pererê para proteger a floresta!
          </p>
          
          <div className="navigation-buttons">
            <Link to="/jogo" className="play-button">
              🎮 JOGAR AGORA
            </Link>
            <Link to="/documentacao" className="docs-button">
              📖 DOCUMENTAÇÃO
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
};

const Documentacao = () => {
  return (
    <div className="documentacao-container">
      <div className="docs-content">
        <header className="docs-header">
          <Link to="/" className="back-button">← Voltar</Link>
          <h1>📚 Documentação do Projeto</h1>
        </header>
        
        <div className="docs-grid">
          <div className="doc-card">
            <h2>🎯 Game Canvas Design</h2>
            <p>Conceito completo do jogo, personagens, jogabilidade e mecânicas.</p>
            <a href="#game-canvas" className="doc-link">Ver Detalhes</a>
          </div>
          
          <div className="doc-card">
            <h2>🎨 Pesquisa Visual</h2>
            <p>Referências artísticas, paleta de cores e direção estética.</p>
            <a href="#pesquisa-visual" className="doc-link">Ver Referências</a>
          </div>
          
          <div className="doc-card">
            <h2>📱 Protótipos de Telas</h2>
            <p>Wireframes e mockups das 5 telas principais do jogo.</p>
            <a href="#prototipos" className="doc-link">Ver Protótipos</a>
          </div>
          
          <div className="doc-card">
            <h2>🇧🇷 Cultura Brasileira</h2>
            <p>Como o jogo valoriza e preserva o folclore nacional.</p>
            <a href="#cultura" className="doc-link">Ver Elementos</a>
          </div>
        </div>
        
        <div className="project-details">
          <h2>📋 Informações do Projeto</h2>
          <div className="info-grid">
            <div className="info-item">
              <strong>Disciplina:</strong> Desenvolvimento de Jogos
            </div>
            <div className="info-item">
              <strong>Instituição:</strong> UNIFAN
            </div>
            <div className="info-item">
              <strong>Professor:</strong> Júlio César Andrade
            </div>
            <div className="info-item">
              <strong>Trilha:</strong> Entretenimento com Educação Cultural
            </div>
            <div className="info-item">
              <strong>Plataforma:</strong> Web (HTML5 Canvas)
            </div>
            <div className="info-item">
              <strong>Gênero:</strong> Aventura/Plataforma 2D
            </div>
          </div>
        </div>
        
        <div className="cultural-elements">
          <h2>🌟 Elementos Culturais Brasileiros</h2>
          <div className="cultural-grid">
            <div className="cultural-item">
              <h3>🧙‍♂️ Curupira</h3>
              <p>Protetor da floresta com pés virados para trás. Representa a preservação ambiental.</p>
            </div>
            <div className="cultural-item">
              <h3>🧜‍♀️ Iara</h3>
              <p>Sereia dos rios brasileiros. Simboliza a conexão com as águas e natureza.</p>
            </div>
            <div className="cultural-item">
              <h3>👹 Saci-Pererê</h3>
              <p>Espírito travesso do folclore. Representa a esperteza e malandragem brasileira.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jogo" element={<GuardioesGame />} />
          <Route path="/documentacao" element={<Documentacao />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
