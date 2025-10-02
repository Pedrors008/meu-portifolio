# 📱 PROTOTIPAÇÃO DE TELAS - "Guardiões do Folclore"

## WIREFRAMES E MOCKUPS DAS TELAS PRINCIPAIS

---

## 🏠 **TELA 1: ABERTURA / SPLASH SCREEN**

### **Layout Visual:**
```
┌─────────────────────────────────────────┐
│                                         │
│          🌳 GUARDIÕES DO FOLCLORE 🌳      │
│                                         │
│              [Logo Animado]             │
│                                         │
│        ⚡ Carregando... [████▒▒▒] ⚡      │
│                                         │
│                                         │
│         "Preservando a magia            │
│          da cultura brasileira"         │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

### **Elementos Visuais:**
- **Fundo:** Gradiente verde-floresta com partículas mágicas flutuantes
- **Logo:** Tipografia xilogravura com elementos folclóricos integrados
- **Animação:** Folhas caindo suavemente, brilhos dourados pulsantes
- **Música:** Tema principal com viola caipira e sons da natureza
- **Transição:** Fade para o menu principal após carregamento

### **Funcionalidades:**
- Carregamento de assets do jogo
- Apresentação da marca/identidade
- Ambientação musical e visual
- Toque/clique para pular (após carregamento)

---

## 🎮 **TELA 2: MENU PRINCIPAL**

### **Layout Visual:**
```
┌─────────────────────────────────────────┐
│  🌟 GUARDIÕES DO FOLCLORE 🌟             │
│                                   [🔊]  │
│                                         │
│    [▶️ NOVA AVENTURA]                   │
│                                         │
│    [📖 GALERIA DO FOLCLORE]             │
│                                         │
│    [⚙️ CONFIGURAÇÕES]                   │
│                                         │
│    [❓ SOBRE O PROJETO]                 │
│                                         │
│                                         │
│  👤 Curupira  👤 Iara  👤 Saci         │
│   [Sprite]   [Sprite] [Sprite]         │
│                                         │
└─────────────────────────────────────────┘
```

### **Elementos Visuais:**
- **Fundo:** Paisagem brasileira em pixel art (floresta, rio, vila)
- **Botões:** Estilo madeira entalhada com hover effects
- **Personagens:** Sprites animados fazendo idle animations
- **Partículas:** Folhas, gotículas e fagulhas de cada personagem
- **UI:** Elementos decorativos com padrões folclóricos

### **Funcionalidades:**
- Navegação principal do jogo
- Acesso à galeria educativa
- Configurações de som e controles
- Preview dos personagens jogáveis
- Salvamento de progresso visível

---

## 🎯 **TELA 3: GAMEPLAY PRINCIPAL**

### **Layout Visual:**
```
┌─────────────────────────────────────────┐
│ ❤️❤️❤️ [Curupira] 🔮🔮🔮     Score: 1250 │
│                                         │
│     🌳    🌳         🏔️                 │
│       🐵     🦜                        │
│   👤              🚛                   │
│ ▓▓▓▓    ▓▓▓▓▓    ▓▓▓▓▓▓                │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                                         │
│   [A] Pular  [S] Especial  [D] Atacar  │
│                               [Pause] ⏸️│
└─────────────────────────────────────────┘
```

### **Elementos da Interface:**
- **HUD Superior:**
  - Vida: Corações em forma de folha
  - Personagem ativo com ícone
  - Energia mágica: Cristais coloridos
  - Pontuação em tempo real

- **Área de Jogo:**
  - Cenário side-scrolling em camadas
  - Personagem controlável centralmente posicionado
  - Inimigos, obstáculos e coletáveis
  - Efeitos visuais dinâmicos (partículas, luz)

- **Controles (Mobile):**
  - Botões virtuais transparentes
  - Indicações visuais de ações disponíveis
  - Feedback tátil para interações

### **Funcionalidades:**
- Movimentação fluida do personagem
- Sistema de combate e habilidades especiais
- Coleta de itens culturais
- Progressão horizontal com parallax
- Pause menu acessível a qualquer momento

---

## 🎒 **TELA 4: INVENTÁRIO / GALERIA CULTURAL**

### **Layout Visual:**
```
┌─────────────────────────────────────────┐
│           GALERIA DO FOLCLORE           │
│   [Lendas] [Itens] [Música] [Conquistas]│
│                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│  │   🧙‍♂️     │ │    🎭    │ │    🏺    │ │
│  │ Curupira │ │  Iara    │ │ Saci     │ │
│  │ ✅ 100%  │ │ ✅ 100%  │ │ 🔒 60%   │ │
│  └──────────┘ └──────────┘ └──────────┘ │
│                                         │
│  ┌──────────────────────────────────────┐ │
│  │ 📜 LENDA DO CURUPIRA                 │ │
│  │                                      │ │
│  │ "Protetor da floresta com pés       │ │
│  │ voltados para trás, confunde        │ │
│  │ caçadores que destroem a natureza..." │ │
│  │                                      │ │
│  │ [🔊 Ouvir Narração] [📚 Ler Mais]    │ │
│  └──────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

### **Elementos Visuais:**
- **Navegação por Abas:** Diferentes categorias de conteúdo
- **Cards de Personagens:** Status de desbloqueio visual
- **Área de Detalhes:** Informações expandidas sobre item selecionado
- **Progressão Visual:** Barras e indicadores de completude
- **Elementos Educativos:** Textos, áudios e imagens culturais

### **Funcionalidades:**
- Biblioteca de lendas desbloqueáveis
- Galeria de itens coletados no jogo
- Arquivo de músicas encontradas
- Sistema de conquistas culturais
- Narração em áudio das lendas
- Quiz interativo sobre folclore

---

## 🏆 **TELA 5: GAME OVER / VITÓRIA**

### **Layout Visual - VITÓRIA:**
```
┌─────────────────────────────────────────┐
│                                         │
│           🎉 PARABÉNS! 🎉               │
│                                         │
│        A FLORESTA ESTÁ SALVA!           │
│                                         │
│     👤   👤   👤                       │
│   Curupira Iara Saci                   │
│                                         │
│          Score Final: 5,420             │
│          Tempo: 15:30                   │
│          Lendas Descobertas: 8/10       │
│                                         │
│    [🔄 JOGAR NOVAMENTE] [📊 ESTATÍSTICAS] │
│                                         │
│    [🏠 MENU PRINCIPAL] [📤 COMPARTILHAR]  │
│                                         │
└─────────────────────────────────────────┘
```

### **Layout Visual - GAME OVER:**
```
┌─────────────────────────────────────────┐
│                                         │
│              😔 OH NÃO! 😔               │
│                                         │
│       A MAGIA DA FLORESTA SE FOI...     │
│                                         │
│           💔 Missão Falhada 💔          │
│                                         │
│        "Não desista, guardião!         │
│       A floresta ainda precisa de       │
│            sua proteção."               │
│                                         │
│     [🔄 TENTAR NOVAMENTE] [💡 DICA]      │
│                                         │
│     [🏠 MENU PRINCIPAL] [📖 GALERIA]     │
│                                         │
└─────────────────────────────────────────┘
```

### **Elementos Visuais:**
**Tela de Vitória:**
- Animação de celebração com confetes verdes e dourados
- Personagens fazendo animações de comemoração
- Estatísticas detalhadas da partida
- Sistema de pontuação e ranking
- Opções de compartilhamento social

**Tela de Game Over:**
- Animação melancólica com chuva de folhas secas
- Personagens com expressões tristes
- Mensagem motivacional para continuar
- Dicas contextuais baseadas na causa da derrota
- Acesso rápido ao aprendizado cultural

### **Funcionalidades:**
- Salvar progresso e estatísticas
- Reiniciar fase ou jogo completo
- Navegação para outras seções
- Sistema de conquistas e recordes
- Feedback educativo sobre performance
- Integração com redes sociais

---

## 📐 **ESPECIFICAÇÕES TÉCNICAS DOS PROTÓTIPOS**

### **Resolução Base:**
- **Desktop:** 1280x720 (16:9) escalável
- **Mobile:** 360x640 (9:16) responsivo
- **Tablet:** 1024x768 (4:3) adaptativo

### **Sistema de Grid:**
- Layout responsivo com breakpoints
- Elementos UI proporcionais
- Margem de segurança para diferentes telas
- Tipografia escalável

### **Acessibilidade:**
- Contraste alto para textos
- Botões com área mínima de toque (44px)
- Suporte a navegação por teclado
- Opções de tamanho de fonte

### **Performance:**
- Otimização de sprites e texturas
- Sistema de pooling para objetos
- Carregamento progressivo de assets
- Modo offline para conteúdo básico

---

*Estes protótipos servem como guia visual para o desenvolvimento, garantindo que a experiência do usuário seja intuitiva e que os elementos culturais brasileiros sejam apresentados de forma atrativa e educativa.*