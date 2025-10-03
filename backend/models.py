from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Models básicos
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class LendaBrasileira(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    personagem: str  # curupira, iara, saci
    origem: str
    descricao: str
    moral: str
    regiao: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class LendaCreate(BaseModel):
    nome: str
    personagem: str
    origem: str
    descricao: str
    moral: str
    regiao: str

class ProgressoJogo(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    player_name: str
    score: int
    character: str
    level_completed: int
    items_collected: List[str] = []
    legends_unlocked: List[str] = []
    time_played: int  # em segundos
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProgressoCreate(BaseModel):
    player_name: str
    score: int
    character: str
    level_completed: int
    items_collected: List[str] = []
    legends_unlocked: List[str] = []
    time_played: int

class ItemCultural(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    tipo: str  # folha_magica, cristal_natureza, pena_uirapuru
    descricao: str
    valor_pontos: int
    raridade: str  # comum, raro, epico
    origem_cultural: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ItemCreate(BaseModel):
    nome: str
    tipo: str
    descricao: str
    valor_pontos: int
    raridade: str
    origem_cultural: str

class Conquista(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    titulo: str
    descricao: str
    criterio: str
    recompensa: str
    categoria: str  # cultural, gameplay, exploracao
    icon: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ConquistaCreate(BaseModel):
    titulo: str
    descricao: str
    criterio: str
    recompensa: str
    categoria: str
    icon: str