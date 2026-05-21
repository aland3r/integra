from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
import bcrypt
import pyodbc
import os
import jwt
import datetime
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Integra API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = os.getenv("SECRET_KEY", "integra-tcpr-dev-secret")
ALGORITHM = "HS256"


def get_conn():
    server = os.getenv("DB_SERVER")
    database = os.getenv("DB_DATABASE")
    user = os.getenv("DB_USER")
    password = os.getenv("DB_PASSWORD")
    encrypt = "yes" if os.getenv("DB_ENCRYPT", "false").lower() == "true" else "no"
    trust = "yes" if os.getenv("DB_TRUST_CERTIFICATE", "true").lower() == "true" else "no"
    conn_str = (
        f"DRIVER={{ODBC Driver 17 for SQL Server}};"
        f"SERVER={server};"
        f"DATABASE={database};"
        f"UID={user};"
        f"PWD={password};"
        f"Encrypt={encrypt};"
        f"TrustServerCertificate={trust};"
    )
    return pyodbc.connect(conn_str)


def rows_to_dicts(cursor):
    cols = [col[0] for col in cursor.description]
    return [
        {col: (val.isoformat() if hasattr(val, "isoformat") else val)
         for col, val in zip(cols, row)}
        for row in cursor.fetchall()
    ]


class LoginRequest(BaseModel):
    matricula: str
    senha: str


@app.post("/auth/login")
def login(body: LoginRequest):
    try:
        conn = get_conn()
    except Exception as e:
        raise HTTPException(status_code=503, detail=f"Erro de conexão: {e}")

    cursor = conn.cursor()
    cursor.execute(
        "SELECT nrmatricula, senha_hash FROM dbo.audia_autenticacao WHERE nrmatricula = ? AND ativo = 1",
        body.matricula,
    )
    row = cursor.fetchone()
    conn.close()

    if not row or not bcrypt.checkpw(body.senha.encode(), row.senha_hash.encode()):
        raise HTTPException(status_code=401, detail="Matrícula ou senha incorretos")

    token = jwt.encode(
        {
            "sub": str(body.matricula),
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=8),
        },
        SECRET_KEY,
        algorithm=ALGORITHM,
    )
    return {"token": token, "matricula": body.matricula}


security = HTTPBearer()


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["sub"]
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Sessão expirada")
    except Exception:
        raise HTTPException(status_code=401, detail="Token inválido")


@app.get("/demandas")
def get_demandas(user: str = Depends(get_current_user)):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT
            d.idDemanda, d.dsDemanda, d.idEquipeResponsavel,
            d.flUtilizaPlanejamento, d.dtConclusao, d.idPlano, d.idFuncao,
            d.dthrExclusao, d.nmResponsaveis, d.nrAnoExercicio,
            d.idTipoOrigemDemanda,
            f.dsFuncao,
            t.dsTipoOrigemDemanda
        FROM proto.Demanda d
        LEFT JOIN proto.Funcao f ON d.idFuncao = f.idFuncao
        LEFT JOIN proto.TipoOrigemDemanda t ON d.idTipoOrigemDemanda = t.idTipoOrigemDemanda
        WHERE d.dthrExclusao IS NULL
        ORDER BY d.idDemanda DESC
    """)
    result = rows_to_dicts(cursor)
    conn.close()
    return result


@app.get("/demandas/{id_demanda}")
def get_demanda(id_demanda: int, user: str = Depends(get_current_user)):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT
            d.idDemanda, d.dsDemanda, d.idEquipeResponsavel,
            d.flUtilizaPlanejamento, d.dtConclusao, d.idPlano, d.idFuncao,
            d.dthrExclusao, d.nmResponsaveis, d.nrAnoExercicio,
            d.idTipoOrigemDemanda,
            f.dsFuncao,
            t.dsTipoOrigemDemanda,
            p.dsPlano,
            g.dsGrupo,
            mp.dsObjeto, mp.dsObjetivo, mp.dhEncerramento
        FROM proto.Demanda d
        LEFT JOIN proto.Funcao            f  ON d.idFuncao              = f.idFuncao
        LEFT JOIN proto.TipoOrigemDemanda t  ON d.idTipoOrigemDemanda   = t.idTipoOrigemDemanda
        LEFT JOIN proto.Plano             p  ON d.idPlano               = p.idPlano
        LEFT JOIN proto.Grupo             g  ON d.idEquipeResponsavel   = g.idGrupo
        LEFT JOIN proto.MatrizPlanejamento mp ON d.idMatrizPlanejamento = mp.idmatrizplanejamento
        WHERE d.idDemanda = ? AND d.dthrExclusao IS NULL
    """, id_demanda)
    rows = rows_to_dicts(cursor)
    conn.close()
    if not rows:
        raise HTTPException(status_code=404, detail="Demanda não encontrada")
    return rows[0]


@app.get("/grupos")
def get_grupos(user: str = Depends(get_current_user)):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute("SELECT idGrupo, dsGrupo FROM proto.Grupo")
    result = rows_to_dicts(cursor)
    conn.close()
    return result


@app.get("/planos")
def get_planos(user: str = Depends(get_current_user)):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT idPlano, dsPlano, anoExercicio FROM proto.Plano ORDER BY anoExercicio DESC"
    )
    result = rows_to_dicts(cursor)
    conn.close()
    return result
