"""
Importa os CSVs exportados do Supabase para o SQL Server (schema proto).
Rode: python scripts/migrate_csv.py
"""

import csv
import os
import pyodbc
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

DATA_DIR = Path(__file__).parent.parent / "supabase data"


def get_conn():
    return pyodbc.connect(
        f"DRIVER={{ODBC Driver 17 for SQL Server}};"
        f"SERVER={os.getenv('DB_SERVER')};"
        f"DATABASE={os.getenv('DB_DATABASE')};"
        f"UID={os.getenv('DB_USER')};"
        f"PWD={os.getenv('DB_PASSWORD')};"
        f"Encrypt=no;TrustServerCertificate=yes;"
    )


def read_csv(filename):
    path = DATA_DIR / filename
    with open(path, encoding="utf-8") as f:
        return list(csv.DictReader(f))


def val(row, key):
    """Retorna None se o campo estiver vazio, senão o valor."""
    v = row.get(key, "")
    return None if v == "" else v


def to_int(row, key):
    v = val(row, key)
    return int(v) if v is not None else None


def to_bit(row, key):
    v = val(row, key)
    if v is None:
        return 0
    return 1 if str(v).lower() == "true" else 0


def migrate():
    conn = get_conn()
    cursor = conn.cursor()

    # ── Plano ──────────────────────────────────────────────────────────────
    rows = read_csv("Plano_rows.csv")
    print(f"Plano: {len(rows)} registros")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Plano WHERE idPlano=?) "
            "INSERT INTO proto.Plano (idPlano, dsPlano, anoExercicio) VALUES (?,?,?)",
            to_int(r, "idPlano"),
            to_int(r, "idPlano"), val(r, "dsPlano"), to_int(r, "anoExercicio"),
        )

    # ── Funcao ─────────────────────────────────────────────────────────────
    rows = read_csv("Funcao_rows.csv")
    print(f"Funcao: {len(rows)} registros")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Funcao WHERE idFuncao=?) "
            "INSERT INTO proto.Funcao (idFuncao, dsFuncao) VALUES (?,?)",
            to_int(r, "idFuncao"),
            to_int(r, "idFuncao"), val(r, "dsFuncao") or "",
        )

    # ── TipoOrigemDemanda (tem IDENTITY — precisa de SET IDENTITY_INSERT) ──
    rows = read_csv("TipoOrigemDemanda_rows.csv")
    print(f"TipoOrigemDemanda: {len(rows)} registros")
    cursor.execute("SET IDENTITY_INSERT proto.TipoOrigemDemanda ON")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.TipoOrigemDemanda WHERE idTipoOrigemDemanda=?) "
            "INSERT INTO proto.TipoOrigemDemanda (idTipoOrigemDemanda, dsTipoOrigemDemanda, flExigeDiretriz) VALUES (?,?,?)",
            to_int(r, "idTipoOrigemDemanda"),
            to_int(r, "idTipoOrigemDemanda"), val(r, "dsTipoOrigemDemanda"), to_bit(r, "flExigeDiretriz"),
        )
    cursor.execute("SET IDENTITY_INSERT proto.TipoOrigemDemanda OFF")

    # ── Grupo ──────────────────────────────────────────────────────────────
    rows = read_csv("Grupo_rows.csv")
    print(f"Grupo: {len(rows)} registros")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Grupo WHERE idGrupo=?) "
            "INSERT INTO proto.Grupo (idGrupo, dsGrupo) VALUES (?,?)",
            to_int(r, "idGrupo"),
            to_int(r, "idGrupo"), val(r, "dsGrupo"),
        )

    # ── TipoFase ───────────────────────────────────────────────────────────
    rows = read_csv("TipoFase_rows.csv")
    print(f"TipoFase: {len(rows)} registros")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.TipoFase WHERE idTipoFase=?) "
            "INSERT INTO proto.TipoFase (idTipoFase, dsTipoFase) VALUES (?,?)",
            to_int(r, "idTipoFase"),
            to_int(r, "idTipoFase"), val(r, "dsTipoFase"),
        )

    # ── Demanda (tem IDENTITY — precisa de SET IDENTITY_INSERT) ───────────
    rows = read_csv("Demanda_rows.csv")
    print(f"Demanda: {len(rows)} registros")
    cursor.execute("SET IDENTITY_INSERT proto.Demanda ON")
    for r in rows:
        cursor.execute(
            "IF NOT EXISTS (SELECT 1 FROM proto.Demanda WHERE idDemanda=?) "
            "INSERT INTO proto.Demanda ("
            "  idDemanda, dsDemanda, idTipoOrigemDemanda, idMatrizPlanejamento,"
            "  idEquipeResponsavel, idVisibilidade, flUtilizaPlanejamento,"
            "  dtConclusao, idPlano, idFuncao, dthrExclusao, nmResponsaveis, nrAnoExercicio"
            ") VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
            to_int(r, "idDemanda"),
            to_int(r, "idDemanda"), val(r, "dsDemanda"),
            to_int(r, "idTipoOrigemDemanda"), to_int(r, "idMatrizPlanejamento"),
            to_int(r, "idEquipeResponsavel"), to_int(r, "idVisibilidade"),
            to_int(r, "flUtilizaPlanejamento"),
            val(r, "dtConclusao"), to_int(r, "idPlano"), to_int(r, "idFuncao"),
            val(r, "dthrExclusao"), val(r, "nmResponsaveis"), to_int(r, "nrAnoExercicio"),
        )
    cursor.execute("SET IDENTITY_INSERT proto.Demanda OFF")

    conn.commit()
    conn.close()
    print("\nMigração concluída com sucesso.")


if __name__ == "__main__":
    migrate()
