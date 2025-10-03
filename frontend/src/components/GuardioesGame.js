import React, { useEffect, useRef, useState } from 'react';
import './GuardioesGame.css';

const GuardioesGame = () => {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('menu');
  const [score, setScore] = useState(0);
  const [currentCharacter, setCurrentCharacter] = useState('curupira');
  const gameLoopRef = useRef(null);

  // Game objects
  const gameObjects = useRef({
    player: {
      x: 100,
      y: 300,
      width: 32,
      height: 48,
      velocityX: 0,
      velocityY: 0,
      isGrounded: false,
      health: 3,
      energy: 100,
      character: 'curupira'
    },
    enemies: [],
    collectibles: [],
    platforms: [
      { x: 0, y: 500, width: 1280, height: 220 }, // Ground
      { x: 300, y: 400, width: 150, height: 20 },
      { x: 500, y: 300, width: 150, height: 20 },
      { x: 800, y: 350, width: 150, height: 20 }
    ],
    particles: []
  });

  const keys = useRef({});
  const gameConfig = {
    gravity: 0.8,
    jumpForce: -15,
    moveSpeed: 5,
    canvasWidth: 1280,
    canvasHeight: 720
  };

  // Character data
  const characters = {
    curupira: {
      name: 'Curupira',
      color: '#8B4513',
      abilities: {
        special: 'Chamado Animal',
        description: 'Invoca animais da floresta para ajudar'
      }
    },
    iara: {
      name: 'Iara',
      color: '#4682B4',
      abilities: {
        special: 'Canto Hipnótico',
        description: 'Para inimigos com seu canto mágico'
      }
    },
    saci: {
      name: 'Saci-Pererê',
      color: '#DC143C',
      abilities: {
        special: 'Teletransporte',
        description: 'Aparece instantaneamente em outro local'
      }
    }
  };

  // Initialize game
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = gameConfig.canvasWidth;
    canvas.height = gameConfig.canvasHeight;

    // Generate initial collectibles
    generateCollectibles();

    // Start game loop
    gameLoopRef.current = requestAnimationFrame(gameLoop);

    // Event listeners
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  const handleKeyDown = (e) => {
    keys.current[e.code] = true;
    
    if (e.code === 'Space') {
      e.preventDefault();
      if (gameState === 'playing') {
        jump();
      }
    }
    
    if (e.code === 'KeyQ') {
      switchCharacter();
    }
    
    if (e.code === 'KeyE') {
      useSpecialAbility();
    }
  };

  const handleKeyUp = (e) => {
    keys.current[e.code] = false;
  };

  const generateCollectibles = () => {
    const collectibles = [];
    const culturalItems = [
      { name: 'Folha Mágica', points: 10, color: '#228B22' },
      { name: 'Cristal da Natureza', points: 25, color: '#FFD700' },
      { name: 'Pena de Uirapuru', points: 50, color: '#FF6347' }
    ];

    for (let i = 0; i < 15; i++) {
      const item = culturalItems[Math.floor(Math.random() * culturalItems.length)];
      collectibles.push({
        x: 200 + (i * 100) + Math.random() * 50,
        y: 200 + Math.random() * 200,
        width: 20,
        height: 20,
        ...item,
        collected: false
      });
    }

    gameObjects.current.collectibles = collectibles;
  };

  const jump = () => {
    const player = gameObjects.current.player;
    if (player.isGrounded) {
      player.velocityY = gameConfig.jumpForce;
      player.isGrounded = false;
      
      // Create jump particles
      addParticles(player.x + player.width / 2, player.y + player.height, characters[player.character].color, 5);
    }
  };

  const switchCharacter = () => {
    const characterNames = Object.keys(characters);
    const currentIndex = characterNames.indexOf(currentCharacter);
    const nextIndex = (currentIndex + 1) % characterNames.length;
    const newCharacter = characterNames[nextIndex];
    
    setCurrentCharacter(newCharacter);
    gameObjects.current.player.character = newCharacter;
    
    // Visual effect for character change
    const player = gameObjects.current.player;
    addParticles(player.x + player.width / 2, player.y + player.height / 2, characters[newCharacter].color, 10);
  };

  const useSpecialAbility = () => {
    const player = gameObjects.current.player;
    
    if (player.energy >= 30) {
      player.energy -= 30;
      
      switch (player.character) {
        case 'curupira':
          // Animal call - create friendly creatures
          addParticles(player.x, player.y, '#228B22', 15);
          setScore(prev => prev + 20);
          break;
        case 'iara':
          // Hypnotic song - area effect
          addParticles(player.x + player.width / 2, player.y + player.height / 2, '#4682B4', 20);
          setScore(prev => prev + 25);
          break;
        case 'saci':
          // Teleport
          player.x = Math.min(player.x + 200, gameConfig.canvasWidth - player.width);
          addParticles(player.x, player.y, '#DC143C', 12);
          setScore(prev => prev + 15);
          break;
      }
    }
  };

  const addParticles = (x, y, color, count) => {
    for (let i = 0; i < count; i++) {
      gameObjects.current.particles.push({
        x: x,
        y: y,
        velocityX: (Math.random() - 0.5) * 6,
        velocityY: (Math.random() - 0.5) * 6,
        life: 60,
        maxLife: 60,
        color: color,
        size: Math.random() * 4 + 2
      });
    }
  };

  const updateGame = () => {
    if (gameState !== 'playing') return;

    const player = gameObjects.current.player;
    
    // Handle input
    if (keys.current['KeyA'] || keys.current['ArrowLeft']) {
      player.velocityX = -gameConfig.moveSpeed;
    } else if (keys.current['KeyD'] || keys.current['ArrowRight']) {
      player.velocityX = gameConfig.moveSpeed;
    } else {
      player.velocityX = 0;
    }

    // Apply gravity
    player.velocityY += gameConfig.gravity;

    // Update position
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Platform collision
    player.isGrounded = false;
    gameObjects.current.platforms.forEach(platform => {
      if (player.x < platform.x + platform.width &&
          player.x + player.width > platform.x &&
          player.y + player.height > platform.y &&
          player.y + player.height < platform.y + platform.height + 10) {
        
        if (player.velocityY > 0) {
          player.y = platform.y - player.height;
          player.velocityY = 0;
          player.isGrounded = true;
        }
      }
    });

    // Boundaries
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > gameConfig.canvasWidth) player.x = gameConfig.canvasWidth - player.width;
    if (player.y > gameConfig.canvasHeight) {
      // Player fell - reset position
      player.x = 100;
      player.y = 300;
      player.velocityY = 0;
      player.health = Math.max(0, player.health - 1);
    }

    // Collectibles collision
    gameObjects.current.collectibles.forEach(collectible => {
      if (!collectible.collected &&
          player.x < collectible.x + collectible.width &&
          player.x + player.width > collectible.x &&
          player.y < collectible.y + collectible.height &&
          player.y + player.height > collectible.y) {
        
        collectible.collected = true;
        setScore(prev => prev + collectible.points);
        addParticles(collectible.x + collectible.width / 2, collectible.y + collectible.height / 2, collectible.color, 8);
      }
    });

    // Update particles
    gameObjects.current.particles = gameObjects.current.particles.filter(particle => {
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;
      particle.life--;
      return particle.life > 0;
    });

    // Regenerate energy
    if (player.energy < 100) {
      player.energy += 0.5;
    }

    // Check game over
    if (player.health <= 0) {
      setGameState('gameOver');
    }
  };

  const drawGame = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Clear canvas with gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB'); // Sky blue
    gradient.addColorStop(0.7, '#98FB98'); // Light green
    gradient.addColorStop(1, '#228B22'); // Forest green
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameState === 'menu') {
      drawMenu(ctx);
      return;
    } else if (gameState === 'gameOver') {
      drawGameOver(ctx);
      return;
    }

    // Draw platforms
    ctx.fillStyle = '#8B4513';
    gameObjects.current.platforms.forEach(platform => {
      ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    });

    // Draw collectibles
    gameObjects.current.collectibles.forEach(collectible => {
      if (!collectible.collected) {
        ctx.fillStyle = collectible.color;
        ctx.fillRect(collectible.x, collectible.y, collectible.width, collectible.height);
        
        // Add glow effect
        ctx.shadowColor = collectible.color;
        ctx.shadowBlur = 10;
        ctx.fillRect(collectible.x + 2, collectible.y + 2, collectible.width - 4, collectible.height - 4);
        ctx.shadowBlur = 0;
      }
    });

    // Draw player
    const player = gameObjects.current.player;
    ctx.fillStyle = characters[player.character].color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw particles
    gameObjects.current.particles.forEach(particle => {
      const alpha = particle.life / particle.maxLife;
      ctx.fillStyle = particle.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw UI
    drawUI(ctx);
  };

  const drawMenu = (ctx) => {
    const canvas = canvasRef.current;
    
    // Title
    ctx.fillStyle = '#2F4F2F';
    ctx.font = 'bold 48px serif';
    ctx.textAlign = 'center';
    ctx.fillText('GUARDIÕES DO FOLCLORE', canvas.width / 2, 150);
    
    ctx.fillStyle = '#8B4513';
    ctx.font = '24px serif';
    ctx.fillText('Preservando a magia da cultura brasileira', canvas.width / 2, 190);

    // Character selection
    ctx.font = 'bold 32px serif';
    ctx.fillText('ESCOLHA SEU GUARDIÃO:', canvas.width / 2, 280);

    let startX = canvas.width / 2 - 200;
    Object.entries(characters).forEach(([key, character], index) => {
      const x = startX + (index * 133);
      const y = 350;
      
      // Character box with border for selected
      if (key === currentCharacter) {
        // Selected border
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x - 5, y - 5, 130, 170);
        ctx.fillStyle = character.color;
        ctx.fillRect(x, y, 120, 160);
        
        // Glow effect for selected
        ctx.shadowColor = character.color;
        ctx.shadowBlur = 15;
        ctx.fillRect(x + 10, y + 10, 100, 140);
        ctx.shadowBlur = 0;
      } else {
        // Unselected
        ctx.fillStyle = '#D3D3D3';
        ctx.fillRect(x, y, 120, 160);
      }
      
      // Character sprite placeholder
      ctx.fillStyle = key === currentCharacter ? '#FFFFFF' : '#999999';
      ctx.font = 'bold 48px serif';
      ctx.textAlign = 'center';
      let emoji = key === 'curupira' ? '🧙‍♂️' : key === 'iara' ? '🧜‍♀️' : '👹';
      ctx.fillText(emoji, x + 60, y + 80);
      
      // Character name
      ctx.fillStyle = key === currentCharacter ? '#FFFFFF' : '#666666';
      ctx.font = 'bold 16px serif';
      ctx.textAlign = 'center';
      ctx.fillText(character.name, x + 60, y + 140);
      
      // Hover instruction for selected
      if (key === currentCharacter) {
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 12px serif';
        ctx.fillText('SELECIONADO', x + 60, y + 155);
      }
    });

    // Show selected character ability
    ctx.fillStyle = '#2F4F2F';
    ctx.font = '18px serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Habilidade: ${characters[currentCharacter].abilities.special}`, canvas.width / 2, 530);
    ctx.font = '14px serif';
    ctx.fillText(characters[currentCharacter].abilities.description, canvas.width / 2, 550);

    // Instructions
    ctx.fillStyle = '#2F4F2F';
    ctx.font = '16px serif';
    ctx.textAlign = 'center';
    ctx.fillText('Clique nos personagens para selecionar | ESPAÇO: Pular | A/D: Mover | Q: Trocar | E: Habilidade', canvas.width / 2, 570);
    
    // Start button with hover effect
    const isStartHovered = false; // Você pode implementar hover detection se quiser
    ctx.fillStyle = isStartHovered ? '#32CD32' : '#228B22';
    ctx.fillRect(canvas.width / 2 - 100, 600, 200, 50);
    
    // Button border
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 3;
    ctx.strokeRect(canvas.width / 2 - 100, 600, 200, 50);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px serif';
    ctx.fillText('INICIAR AVENTURA', canvas.width / 2, 635);
  };

  const drawGameOver = (ctx) => {
    const canvas = canvasRef.current;
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FF6B6B';
    ctx.font = 'bold 48px serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 100);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '24px serif';
    ctx.fillText(`Pontuação Final: ${score}`, canvas.width / 2, canvas.height / 2 - 50);
    ctx.fillText('A floresta perdeu sua magia...', canvas.width / 2, canvas.height / 2 - 20);
    
    // Restart button
    ctx.fillStyle = '#228B22';
    ctx.fillRect(canvas.width / 2 - 100, canvas.height / 2 + 20, 200, 50);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px serif';
    ctx.fillText('TENTAR NOVAMENTE', canvas.width / 2, canvas.height / 2 + 55);
  };

  const drawUI = (ctx) => {
    const player = gameObjects.current.player;
    
    // Health
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(20, 20, 200, 30);
    for (let i = 0; i < player.health; i++) {
      ctx.fillStyle = '#FF69B4';
      ctx.fillRect(25 + (i * 30), 25, 25, 20);
    }
    
    // Energy
    ctx.fillStyle = '#191970';
    ctx.fillRect(20, 60, 200, 15);
    ctx.fillStyle = characters[player.character].color;
    ctx.fillRect(22, 62, (player.energy / 100) * 196, 11);
    
    // Score
    ctx.fillStyle = '#2F4F2F';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Pontos: ${score}`, 20, 110);
    
    // Current character
    ctx.fillText(`Guardião: ${characters[player.character].name}`, 20, 140);
    
    // Ability description
    ctx.font = '16px serif';
    ctx.fillText(`Habilidade: ${characters[player.character].abilities.special}`, 20, 165);
  };

  const gameLoop = () => {
    updateGame();
    drawGame();
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  };

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    // Ajustar coordenadas para o redimensionamento do canvas
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    if (gameState === 'menu') {
      // Check start button
      if (x >= canvas.width / 2 - 100 && x <= canvas.width / 2 + 100 &&
          y >= 600 && y <= 650) {
        setGameState('playing');
        // Reset game
        gameObjects.current.player.health = 3;
        gameObjects.current.player.energy = 100;
        gameObjects.current.player.x = 100;
        gameObjects.current.player.y = 300;
        gameObjects.current.player.character = currentCharacter;
        setScore(0);
        generateCollectibles();
      }
      
      // Check character selection
      let startX = canvas.width / 2 - 200;
      Object.keys(characters).forEach((key, index) => {
        const charX = startX + (index * 133);
        if (x >= charX && x <= charX + 120 && y >= 350 && y <= 510) {
          setCurrentCharacter(key);
          gameObjects.current.player.character = key;
          
          // Visual feedback - adicionar partículas
          addParticles(charX + 60, 420, characters[key].color, 8);
        }
      });
    } else if (gameState === 'gameOver') {
      // Check restart button
      if (x >= canvas.width / 2 - 100 && x <= canvas.width / 2 + 100 &&
          y >= canvas.height / 2 + 20 && y <= canvas.height / 2 + 70) {
        setGameState('menu');
      }
    }
  };

  return (
    <div className="guardioes-game">
      <div className="game-container">
        <canvas 
          ref={canvasRef}
          onClick={handleCanvasClick}
          style={{ 
            border: '2px solid #8B4513',
            borderRadius: '8px',
            maxWidth: '100%',
            height: 'auto'
          }}
        />
      </div>
      
      <div className="game-info">
        <h2>🌳 Guardiões do Folclore 🌳</h2>
        <p><strong>Missão:</strong> Colete itens culturais e proteja a floresta!</p>
        
        <div className="controls-info">
          <h3>Controles:</h3>
          <ul>
            <li><kbd>A</kbd> / <kbd>←</kbd> - Mover para esquerda</li>
            <li><kbd>D</kbd> / <kbd>→</kbd> - Mover para direita</li>
            <li><kbd>Espaço</kbd> - Pular</li>
            <li><kbd>Q</kbd> - Trocar personagem</li>
            <li><kbd>E</kbd> - Habilidade especial</li>
          </ul>
        </div>

        <div className="characters-info">
          <h3>Personagens:</h3>
          <ul>
            <li><strong>Curupira:</strong> Protetor da floresta com pés virados</li>
            <li><strong>Iara:</strong> Guardiã das águas com canto hipnótico</li>
            <li><strong>Saci-Pererê:</strong> Espírito travesso com teletransporte</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GuardioesGame;