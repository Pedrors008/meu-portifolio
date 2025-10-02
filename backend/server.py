from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
from models import (
    StatusCheck, StatusCheckCreate, 
    LendaBrasileira, LendaCreate,
    ProgressoJogo, ProgressoCreate,
    ItemCultural, ItemCreate,
    Conquista, ConquistaCreate
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Guardiões do Folclore API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Routes básicas
@api_router.get("/")
async def root():
    return {"message": "API dos Guardiões do Folclore"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Routes para Lendas
@api_router.get("/lendas", response_model=List[LendaBrasileira])
async def get_lendas():
    """Buscar todas as lendas brasileiras"""
    lendas = await db.lendas.find().to_list(1000)
    return [LendaBrasileira(**lenda) for lenda in lendas]

@api_router.get("/lendas/{personagem}", response_model=List[LendaBrasileira])
async def get_lendas_by_personagem(personagem: str):
    """Buscar lendas por personagem (curupira, iara, saci)"""
    lendas = await db.lendas.find({"personagem": personagem}).to_list(1000)
    return [LendaBrasileira(**lenda) for lenda in lendas]

@api_router.post("/lendas", response_model=LendaBrasileira)
async def create_lenda(input: LendaCreate):
    """Criar nova lenda"""
    lenda_dict = input.dict()
    lenda_obj = LendaBrasileira(**lenda_dict)
    await db.lendas.insert_one(lenda_obj.dict())
    return lenda_obj

# Routes para Progresso do Jogo
@api_router.post("/progresso", response_model=ProgressoJogo)
async def save_progresso(input: ProgressoCreate):
    """Salvar progresso do jogador"""
    progresso_dict = input.dict()
    progresso_obj = ProgressoJogo(**progresso_dict)
    await db.progressos.insert_one(progresso_obj.dict())
    return progresso_obj

@api_router.get("/progresso/{player_name}", response_model=List[ProgressoJogo])
async def get_progresso_player(player_name: str):
    """Buscar progresso de um jogador"""
    progressos = await db.progressos.find({"player_name": player_name}).to_list(1000)
    return [ProgressoJogo(**progresso) for progresso in progressos]

@api_router.get("/ranking", response_model=List[ProgressoJogo])
async def get_ranking():
    """Ranking dos melhores jogadores"""
    ranking = await db.progressos.find().sort("score", -1).limit(10).to_list(10)
    return [ProgressoJogo(**progresso) for progresso in ranking]

# Routes para Itens Culturais
@api_router.get("/itens", response_model=List[ItemCultural])
async def get_itens():
    """Buscar todos os itens culturais"""
    itens = await db.itens.find().to_list(1000)
    return [ItemCultural(**item) for item in itens]

@api_router.post("/itens", response_model=ItemCultural)
async def create_item(input: ItemCreate):
    """Criar novo item cultural"""
    item_dict = input.dict()
    item_obj = ItemCultural(**item_dict)
    await db.itens.insert_one(item_obj.dict())
    return item_obj

# Routes para Conquistas
@api_router.get("/conquistas", response_model=List[Conquista])
async def get_conquistas():
    """Buscar todas as conquistas"""
    conquistas = await db.conquistas.find().to_list(1000)
    return [Conquista(**conquista) for conquista in conquistas]

@api_router.post("/conquistas", response_model=Conquista)
async def create_conquista(input: ConquistaCreate):
    """Criar nova conquista"""
    conquista_dict = input.dict()
    conquista_obj = Conquista(**conquista_dict)
    await db.conquistas.insert_one(conquista_obj.dict())
    return conquista_obj

# Endpoint especial para inicializar dados
@api_router.post("/inicializar-dados")
async def inicializar_dados():
    """Inicializar banco com dados padrão das lendas brasileiras"""
    
    # Verificar se já existem dados
    existing_lendas = await db.lendas.count_documents({})
    if existing_lendas > 0:
        return {"message": "Dados já inicializados"}
    
    # Lendas padrão
    lendas_default = [
        {
            "nome": "O Protetor da Floresta",
            "personagem": "curupira",
            "origem": "Folclore indígena brasileiro",
            "descricao": "Curupira é um ser mítico do folclore brasileiro, descrito como um menino de cabelos vermelhos e pés virados para trás. Ele protege as florestas e os animais dos caçadores e lenhadores.",
            "moral": "A importância da preservação ambiental e respeito à natureza",
            "regiao": "Amazônia e florestas brasileiras"
        },
        {
            "nome": "A Sereia dos Rios",
            "personagem": "iara",
            "origem": "Lenda indígena adaptada",
            "descricao": "Iara é uma sereia dos rios brasileiros, metade mulher, metade peixe. Com sua beleza e canto hipnótico, ela encanta pescadores, mas também protege as águas da poluição.",
            "moral": "Preservação dos rios e respeito às águas",
            "regiao": "Rios da Amazônia e interior do Brasil"
        },
        {
            "nome": "O Espírito Travesso",
            "personagem": "saci",
            "origem": "Folclore afro-brasileiro",
            "descricao": "Saci-Pererê é um menino negro de uma perna só, que usa gorro vermelho e cachimbo. Ele é travesso, mas também representa a esperteza e malandragem brasileira.",
            "moral": "A importância da esperteza e criatividade para superar dificuldades",
            "regiao": "Interior do Brasil, especialmente São Paulo e Minas Gerais"
        }
    ]
    
    # Inserir lendas
    for lenda_data in lendas_default:
        lenda_obj = LendaBrasileira(**lenda_data)
        await db.lendas.insert_one(lenda_obj.dict())
    
    # Itens culturais padrão
    itens_default = [
        {
            "nome": "Folha Mágica",
            "tipo": "folha_magica",
            "descricao": "Folha encantada que contém a sabedoria ancestral da floresta",
            "valor_pontos": 10,
            "raridade": "comum",
            "origem_cultural": "Tradição indígena brasileira"
        },
        {
            "nome": "Cristal da Natureza",
            "tipo": "cristal_natureza",
            "descricao": "Cristal que brilha com a energia pura da Mãe Natureza",
            "valor_pontos": 25,
            "raridade": "raro",
            "origem_cultural": "Misticismo amazônico"
        },
        {
            "nome": "Pena de Uirapuru",
            "tipo": "pena_uirapuru",
            "descricao": "Pena do pássaro da sorte, considerada sagrada pelos povos indígenas",
            "valor_pontos": 50,
            "raridade": "epico",
            "origem_cultural": "Lenda do Uirapuru amazônico"
        }
    ]
    
    # Inserir itens
    for item_data in itens_default:
        item_obj = ItemCultural(**item_data)
        await db.itens.insert_one(item_obj.dict())
    
    # Conquistas padrão
    conquistas_default = [
        {
            "titulo": "Guardião Iniciante",
            "descricao": "Complete sua primeira aventura",
            "criterio": "Terminar qualquer fase",
            "recompensa": "Acesso à galeria de lendas",
            "categoria": "gameplay",
            "icon": "🌱"
        },
        {
            "titulo": "Colecionador Cultural",
            "descricao": "Colete 50 itens culturais",
            "criterio": "50 itens coletados",
            "recompensa": "Narração especial das lendas",
            "categoria": "cultural",
            "icon": "📚"
        },
        {
            "titulo": "Explorador da Amazônia",
            "descricao": "Explore todas as regiões do jogo",
            "criterio": "Visitar todas as fases",
            "recompensa": "Mapa completo da floresta",
            "categoria": "exploracao",
            "icon": "🗺️"
        }
    ]
    
    # Inserir conquistas
    for conquista_data in conquistas_default:
        conquista_obj = Conquista(**conquista_data)
        await db.conquistas.insert_one(conquista_obj.dict())
    
    return {"message": "Dados inicializados com sucesso!", "lendas": 3, "itens": 3, "conquistas": 3}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
