"""
Migração Supabase → SQL Server (schema proto)
Rode uma vez: python scripts/migrate_supabase.py
"""

import os
import requests
import pyodbc
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("VITE_SUPABASE_URL")
SUPABASE_KEY = os.getenv("VITE_SUPABASE_ANON_KEY")

HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
}

def supabase_get(table, select="*"):
    res = requests.get(
        f"{SUPABASE_URL}/rest/v1/{table}?select={select}",
        headers=HEADERS,
    )
    res.raise_for_status()
    return res.json()

def get_conn():
    return pyodbc.connect(
        f"DRIVER={{ODBC Driver 17 for SQL Server}};"
        f"SERVER={os.getenv('DB_SERVER')};"
        f"DATABASE={os.getenv('DB_DATABASE')};"
        f"UID={os.getenv('DB_USER')};"
        f"PWD={os.getenv('DB_PASSWORD')};"
        f"Encrypt=no;TrustServerCertificate=yes;"
    )

def migrate():
    conn = get_conn()
    cursor = conn.cursor()

    # ── Plano ──────────────────────────────────────────────────────────────
    planos = supabase_get("Plano")
    print(f"Plano: {len(planos)} registros")
    for r in planos:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Plano WHERE idPlano=?) "
            "INSERT INTO proto.Plano (idPlano, dsPlano, anoExercicio) VALUES (?,?,?)",
            r["idPlano"], r["idPlano"], r.get("dsPlano"), r.get("anoExercicio"),
        )

    # ── Funcao ─────────────────────────────────────────────────────────────
    funcoes = supabase_get("Funcao")
    print(f"Funcao: {len(funcoes)} registros")
    for r in funcoes:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Funcao WHERE idFuncao=?) "
            "INSERT INTO proto.Funcao (idFuncao, dsFuncao) VALUES (?,?)",
            r["idFuncao"], r["idFuncao"], r.get("dsFuncao", ""),
        )

    # ── TipoOrigemDemanda ──────────────────────────────────────────────────
    tipos = supabase_get("TipoOrigemDemanda")
    print(f"TipoOrigemDemanda: {len(tipos)} registros")
    for r in tipos:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.TipoOrigemDemanda WHERE idTipoOrigemDemanda=?) "
            "INSERT INTO proto.TipoOrigemDemanda (idTipoOrigemDemanda, dsTipoOrigemDemanda, flExigeDiretriz) VALUES (?,?,?)",
            r["idTipoOrigemDemanda"], r["idTipoOrigemDemanda"],
            r.get("dsTipoOrigemDemanda"), 1 if r.get("flExigeDiretriz") else 0,
        )

    # ── Equipe ─────────────────────────────────────────────────────────────
    equipes = supabase_get("Equipe")
    print(f"Equipe: {len(equipes)} registros")
    for r in equipes:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Equipe WHERE idEquipe=?) "
            "INSERT INTO proto.Equipe (idEquipe) VALUES (?)",
            r["idEquipe"], r["idEquipe"],
        )

    # ── Grupo ──────────────────────────────────────────────────────────────
    grupos = supabase_get("Grupo")
    print(f"Grupo: {len(grupos)} registros")
    for r in grupos:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Grupo WHERE idGrupo=?) "
            "INSERT INTO proto.Grupo (idGrupo, dsGrupo) VALUES (?,?)",
            r["idGrupo"], r["idGrupo"], r.get("dsGrupo"),
        )

    # ── MatrizPlanejamento ─────────────────────────────────────────────────
    matrizes = supabase_get("MatrizPlanejamento")
    print(f"MatrizPlanejamento: {len(matrizes)} registros")
    for r in matrizes:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.MatrizPlanejamento WHERE idmatrizplanejamento=?) "
            "INSERT INTO proto.MatrizPlanejamento (idmatrizplanejamento) VALUES (?)",
            r["idmatrizplanejamento"], r["idmatrizplanejamento"],
        )

    # ── TipoFase ───────────────────────────────────────────────────────────
    fases = supabase_get("TipoFase")
    print(f"TipoFase: {len(fases)} registros")
    for r in fases:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.TipoFase WHERE idTipoFase=?) "
            "INSERT INTO proto.TipoFase (idTipoFase, dsTipoFase) VALUES (?,?)",
            r["idTipoFase"], r["idTipoFase"], r.get("dsTipoFase"),
        )

    # ── Demanda (por último — depende das tabelas acima) ───────────────────
    demandas = supabase_get("Demanda")
    print(f"Demanda: {len(demandas)} registros")
    for r in demandas:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Demanda WHERE idDemanda=?) "
            "INSERT INTO proto.Demanda ("
            "  idDemanda, dsDemanda, idTipoOrigemDemanda, idMatrizPlanejamento,"
            "  idEquipeResponsavel, idVisibilidade, flUtilizaPlanejamento,"
            "  dtConclusao, idPlano, idFuncao, dthrExclusao, nmResponsaveis, nrAnoExercicio"
            ") VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
            r["idDemanda"],
            r["idDemanda"], r.get("dsDemanda"), r.get("idTipoOrigemDemanda"),
            r.get("idMatrizPlanejamento"), r.get("idEquipeResponsavel"),
            r.get("idVisibilidade"), r.get("flUtilizaPlanejamento"),
            r.get("dtConclusao"), r.get("idPlano"), r.get("idFuncao"),
            r.get("dthrExclusao"), r.get("nmResponsaveis"), r.get("nrAnoExercicio"),
        )

    conn.commit()
    conn.close()
    print("\nMigração concluída.")

if __name__ == "__main__":
    migrate()
