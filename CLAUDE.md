# Integra — TCPR

Sistema de gestão de auditorias do Tribunal de Contas do Paraná (TCPR). Organiza todas as etapas e documentos das fiscalizações dos 399 municípios do Estado do Paraná — desde o planejamento até o encerramento das auditorias.

## Objetivo deste protótipo

Este projeto é uma **réplica fiel do sistema INTEGRA atual**, com um único ponto de inovação: a integração de uma ferramenta de IA na etapa de **Estudos Preliminares** do planejamento de auditorias.

O sistema legado está em uso há décadas, é estável e muito complexo — modificá-lo é delicado e arriscado. Por isso, **a interface deve ser idêntica ao sistema atual** em todas as telas, fluxos e terminologia. Não propor melhorias de UX, reorganizações de fluxo ou novos objetos de domínio além dos já existentes no legado. Os auditores conhecem a interface e qualquer desvio geraria resistência à adoção.

A pesquisa de usuário realizada (entrevistas 001–009) identificou problemas reais no sistema atual — subjetividade na avaliação de riscos, falta do objeto Município, planejamentos genéricos sem contexto municipal, retrabalho entre Matriz e Formulário, entre outros. Estamos cientes desses problemas, mas a solução deles está fora do escopo deste protótipo e não deve influenciar decisões de design ou implementação agora.

**O único novo comportamento** é a camada de IA inserida dentro da etapa de Estudos Preliminares: o restante do sistema se comporta exatamente como o INTEGRA atual.

O escopo cobre apenas a fase de Planejamento.

## Stack

- **React 18** + **Vite 5** (JavaScript, sem TypeScript)
- **Supabase** — autenticação (email/password) e banco de dados
- Sem Tailwind, sem biblioteca de UI — estilos inline por enquanto
- Sem suite de testes configurada

## Comandos

```bash
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run preview  # preview do build
```

## Variáveis de ambiente

Arquivo `.env` obrigatório na raiz:

```
VITE_SUPABASE_URL=https://cttglpnantimzhkedzih.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_Q467LSeY2DioJOQN2KQtmw_mIa7YxYy
```

## Estrutura src/

```
src/
  App.jsx                          # raiz: controle de sessão e roteamento global
  main.jsx                         # entry point
  lib/supabaseClient.js            # instância única do cliente Supabase
  hooks/useAuth.js                 # signIn / signOut com loading e error
  components/
    auth/LoginForm.jsx             # formulário de login
    ui/                            # componentes genéricos de UI
  pages/
    Login.jsx                      # página de login (wrapper visual)
    auditorias.jsx                 # listagem e gestão de auditorias
    demandas.jsx                   # demandas de fiscalização
    planos-de-fiscalizacao.jsx     # planos de fiscalização por município
```

## Objetos de Domínio

Ver [docs/domain.md](docs/domain.md).

## Convenções

- Componentes como funções nomeadas exportadas (`export function Foo`)
- Lógica de negócio e chamadas Supabase em hooks (`src/hooks/`)
- Cliente Supabase importado sempre de `src/lib/supabaseClient.js` — nunca instanciar diretamente nos componentes
- Sem TypeScript — não sugerir migração
- Todo texto de interface em **português brasileiro**
