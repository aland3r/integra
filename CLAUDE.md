# Integra — TCPR

Sistema de gestão de auditorias do Tribunal de Contas do Paraná (TCPR). Organiza todas as etapas e documentos das fiscalizações dos 399 municípios do Estado do Paraná — desde o planejamento até o encerramento das auditorias. A principio, para o escopo deste protótipo vamos tratar apenas da fase de planejamento.

Atualmente o sistema legado INTEGRA possui Demanda de Fiscalização e Auditoria como se fossem um só objeto, mas estamos dividindo em dois distintos para que seja possível corrigir um problema do sistema atual, que não possui o objeto auditoria, apenas demanda, onde todo o planejamento é gerenciado e documentado. Muitos auditores reclamaram na pesquisa de usuário que um planejamento é usado para diversas ações de fiscalização, em diversos municípios. Porém, mesmo que vários objetos se repitam em diferentes auditorias, um planejamento especifico com riscos e questões levantadas especificamnete para um município é o que torna aquela auditoria efetiva. O sistema legado também não possui o objeto Município e os usuários/servidores/auditores reclamaram que os planejamentos são feitos de forma genérica, antes que saibam quais municípios serão fiscalizados, e eles gostariam de ter dados demográficos do município e outros fatores objetivos, como a maturidade do município naquele tema auditado. Uma hipotese de solução que quero testar é a possibilidade de sugestões de riscos, mesmo que diversas auditorias sejam parecidas, a auditoria pode ser ainda do tipo genérica, mas depoiss quero ter a possibilidade de replicar essa auditoria para customizar seu planejamento de acordo com o município, independente do momento em que o município venha a ser definido.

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

### Usuário
Servidor público em cargo de auditor no TCPR/CAUD. Atua como coordenador de projeto ou membro de equipe de auditoria. Tem responsabilidade direta sobre a qualidade técnica do planejamento e da execução das fiscalizações.

---

### PAF — Plano Anual de Fiscalização
Documento estratégico bienal (anual antes de 2023) que estabelece as diretrizes prioritárias de fiscalização do TCE-PR. É o principal instrumento de planejamento institucional, transparência e consolidação das ações fiscalizatórias.

O PAF direciona os objetos e temas da Administração Pública estadual e municipal que serão fiscalizados nos próximos 2 anos, servindo tanto à gestão interna das equipes de fiscalização quanto ao princípio de transparência perante a sociedade civil e os órgãos fiscalizados. Esse planejamento contempla as fiscalizações previstas, o que não impede que novas fiscalizações sejam realizadas conforme a necessidade e os riscos identificados.

---

### Diretriz de Fiscalização
Tema ou área de política pública que o TCE-PR priorizará para auditorias dentro de um PAF. Cada diretriz é classificada como **prioritária** ou **suplementar** e organizada por função de governo (ex.: saúde, educação, infraestrutura). Uma diretriz pode gerar múltiplas auditorias ao longo do período do PAF.

---

### Demanda
Solicitação ou origem de uma fiscalização. Uma demanda pode ou não se tornar uma auditoria. Geralmente as diretrizes do PAF geram demandas de fiscalização, mas elas podem ter outras origens (denúncias, determinações do plenário, auditorias coordenadas nacionais, etc.), por isso sua importância como objeto distinto.

---

### Auditoria / Fiscalização
Processo sistemático de análise e verificação de conformidade, legalidade e eficiência da gestão de recursos públicos, baseado em evidências, que compara a condição existente (o que é) com critérios estabelecidos (o que deveria ser).

**Propósito:** Avaliar o desempenho da administração pública e a aplicação dos recursos, verificando a eficiência, a eficácia e a efetividade na execução dos programas e no alcance dos resultados esperados.

Uma auditoria pode ser **genérica** (escopo definido antes de saber quais municípios serão fiscalizados) ou **replicada** (adaptação de uma auditoria anterior para novos municípios ou ciclos do PAF). O planejamento genérico pode ser posteriormente customizado para o contexto específico de cada município.

**Fases:** Planejamento → Execução → Relatório → Encerramento. O escopo deste protótipo cobre a fase de Planejamento.

---

### Município
Um dos 399 municípios do Estado do Paraná sujeitos à fiscalização do TCE-PR. O contexto do município — porte populacional, maturidade de gestão no tema auditado, indicadores socioeconômicos — influencia diretamente a avaliação de riscos e a definição do escopo da auditoria. A probabilidade de um risco se materializar pode variar significativamente de acordo com as especificidades de cada município.

---

### Estudos Preliminares
Fase de pesquisa e imersão no tema auditado. A equipe divide textos (artigos, legislação, manuais, boas práticas de outros tribunais, trabalhos acadêmicos) entre seus membros, que estudam e apresentam os temas ao grupo. Com base nessa discussão coletiva, já se iniciam os primeiros levantamentos de possíveis riscos, questões e critérios — o processo não é estritamente sequencial.

Os documentos dos estudos preliminares são armazenados no INTEGRA em uma pasta associada à auditoria. Auditorias replicadas podem reaproveitar estudos de ciclos anteriores como ponto de partida.

---

### Risco
Evento ou condição adversa que pode comprometer a execução adequada de uma política pública no município fiscalizado, baseado em evidências dos estudos preliminares. É necessário que os auditores avaliem se o risco se materializa de alguma forma naquele município específico.

Cada risco é avaliado por **probabilidade** (chance de ocorrer) e **impacto** (gravidade das consequências). Essa ponderação é atualmente feita de forma subjetiva — auditores gostariam de métricas mais objetivas. Os potenciais riscos ficam consolidados em um produto único e são então filtrados pelo coordenador. Os riscos priorizados compõem a Matriz de Planejamento. Nem todo risco levantado se torna questão ou item de verificação.

---

### Critério de Auditoria
Parâmetro ou padrão usado para julgar se uma situação é adequada ou não. Pode ser derivado de legislação, boas práticas de outros municípios ou países, normas técnicas, trabalhos acadêmicos, ou achados de auditorias anteriores do TCPR ou de outros tribunais de contas.

A solidez do critério determina a qualidade da recomendação: um risco sem critério forte não pode gerar recomendação defensável. Auditores relatam dificuldade em encontrar critérios objetivos, especialmente em temas de política pública emergentes.

---

### Questão de Auditoria
Pergunta a nível macro que a auditoria precisa responder. É derivada dos riscos priorizados e define o foco principal do trabalho de campo. Uma auditoria pode ter múltiplas questões. Cada questão pode ser desdobrada em **subquestões**, que por sua vez são respondidas pelos itens de verificação.

---

### Item de Verificação (IV)
Subquestão de auditoria que operacionaliza uma questão principal. Define o que precisa ser verificado (documento, dado, pessoa a entrevistar, ponto de inspeção física) para que a questão de auditoria seja respondida. É o nível mais granular do planejamento, diretamente ligado ao trabalho de campo.

---

### Matriz de Planejamento
Documento formal obrigatório que consolida os riscos priorizados, questões de auditoria, subquestões e itens de verificação em uma estrutura coerente. Garante que não haja "pontas soltas" — cada item de verificação deve estar vinculado a uma questão, que por sua vez é suportada por critérios. É o principal artefato do planejamento no INTEGRA.

---

### Formulário de Fiscalização
Detalhamento dos itens de verificação para uso na fase de execução da auditoria. Especifica quais documentos solicitar, quais pessoas entrevistar e quais pontos inspecionar fisicamente. É construído em paralelo com a Matriz de Planejamento — o processo é simultâneo, não sequencial.

---

## Convenções

- Componentes como funções nomeadas exportadas (`export function Foo`)
- Lógica de negócio e chamadas Supabase em hooks (`src/hooks/`)
- Cliente Supabase importado sempre de `src/lib/supabaseClient.js` — nunca instanciar diretamente nos componentes
- Sem TypeScript — não sugerir migração
- Todo texto de interface em **português brasileiro**
