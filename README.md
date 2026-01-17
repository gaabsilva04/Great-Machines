# Great Machines - Tier List Automotivo

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js)](https://nodejs.org/)
[![Google Gemini API](https://img.shields.io/badge/Google%20Gemini%20API-v1-blue)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

## 📋 Visão Geral

**Great Machines** é uma aplicação web de tier list automotivo que utiliza **Inteligência Artificial** para gerar dinamicamente conteúdo sobre supercarros, hypercars e veículos de luxo de alta performance. A aplicação integra a **Google Gemini API** com **Node.js** no backend para processamento de IA e **JavaScript** no frontend para apresentação interativa.

### Características Principais

- ✅ **Geração Dinâmica de Conteúdo**: Utiliza Google Gemini 2.5 Flash para criar descrições e informações de carros
- ✅ **Busca Inteligente de Imagens**: Integração com Wikipedia e Wikimedia Commons para imagens de alta qualidade
- ✅ **Interface Responsiva**: Design moderno com suporte para desktop, tablet e mobile
- ✅ **Sistema de Cache**: Otimização de performance com cache de imagens
- ✅ **Busca e Filtragem**: Pesquisa em tempo real sobre modelos de carros

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Propósito | Link Oficial |
|-----------|--------|----------|--------------|
| **Node.js** | 18+ | Runtime JavaScript server-side | [nodejs.org](https://nodejs.org/) |
| **Google Gemini API** | v1 (Flash 2.5) | Geração de conteúdo com IA | [ai.google.dev](https://ai.google.dev/) |
| **JavaScript (ES6+)** | 2020+ | Linguagem de programação | [tc39.es](https://tc39.es/) |
| **JSON** | RFC 7158 | Formato de dados estruturado | [json.org](https://www.json.org/) |
| **Wikipedia API** | Latest | Busca e extração de imagens | [wikipedia.org/api](https://www.mediawiki.org/wiki/API:Main_page) |
| **Wikimedia Commons** | Latest | Repositório de imagens | [commons.wikimedia.org](https://commons.wikimedia.org/) |
| **CSS3** | Latest | Estilização de interface | [w3.org/Style/CSS](https://www.w3.org/Style/CSS/) |

---

## 📦 Pré-requisitos

### Requisitos Mínimos do Sistema

- **Node.js**: v18.0.0 ou superior
- **npm**: v8.0.0 ou superior (incluso com Node.js)
- **Navegador**: Chrome, Firefox, Safari, Edge (versões recentes)
- **Conexão com Internet**: Necessária para APIs externas

### Chave API do Google Gemini

Para usar o gerador de conteúdo, você precisa obter uma chave API gratuita do Google:

1. Acesse [Google AI Studio](https://aistudio.google.com/)
2. Clique em **Get API Key** (Obter Chave de API)
3. Escolha seu projeto ou crie um novo
4. Copie a chave API gerada

⚠️ **IMPORTANTE**: Nunca compartilhe sua chave API em repositórios públicos!

---

## 🚀 Instalação

### Passo 1: Instalar Node.js

#### Windows
```powershell
# Usando Chocolatey
choco install nodejs

# Ou baixar do site oficial
# https://nodejs.org/ → Download LTS
```

#### macOS
```bash
# Usando Homebrew
brew install node

# Ou usar NVM (recomendado)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install nodejs npm

# Ou usando NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
```

Verificar instalação:
```bash
node --version  # v18.x.x ou superior
npm --version   # 8.x.x ou superior
```

### Passo 2: Clonar/Baixar o Projeto

```bash
cd seu_diretorio
git clone https://github.com/seu-usuario/projeto-great-machines.git
cd projeto-great-machines
```

### Passo 3: Instalar Dependências

```bash
npm install
```

Isso instalará todas as dependências definidas em `package.json`:
- `dotenv` - Gerenciamento de variáveis de ambiente
- Outras dependências conforme necessário

### Passo 4: Configurar Variáveis de Ambiente

Criar arquivo `.env` na raiz do projeto:

```bash
# Linux/macOS
touch .env

# Windows (PowerShell)
New-Item -ItemType File -Name ".env"
```

Adicionar sua chave API do Google Gemini:

```env
GEMINI_API_KEY=sua_chave_api_aqui_nao_compartilhe_em_git
```

⚠️ **Segurança**: O arquivo `.env` está incluído em `.gitignore` e NÃO deve ser commitado ao repositório!

---

## � Geração de Conteúdo com IA

### Workflow de Inicialização

Quando você clona ou baixa o projeto pela primeira vez, o arquivo `data.json` está **completamente vazio**. Este é o comportamento esperado! O conteúdo será gerado dinamicamente através da integração com a **Google Gemini API**.

### Ciclo de Vida da Geração

```
┌─────────────────────────────────────────────────────────┐
│ 1️⃣  data.json (VAZIO)                                    │
│    ┌────────────────────────────────────────────────┐  │
│    │ []  ← Apenas array vazio no início             │  │
│    └────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ 2️⃣  Executar: node gerador.js                          │
│    ├─ Lê chave API de .env                            │
│    ├─ Envia prompt para Google Gemini                 │
│    ├─ Recebe 25 modelos de carros gerados            │
│    └─ Valida estrutura JSON                          │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ 3️⃣  data.json (PREENCHIDO)                              │
│    ┌────────────────────────────────────────────────┐  │
│    │ [                                              │  │
│    │   {carro, descricao, ano, ...},               │  │
│    │   {carro, descricao, ano, ...},               │  │
│    │   ...25 carros gerados                        │  │
│    │ ]                                              │  │
│    └────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ 4️⃣  Acessar: http://localhost:8000                      │
│    └─ Página renderiza cards com dados gerados        │
└─────────────────────────────────────────────────────────┘
```

### Passo a Passo Completo: Da Instalação à Visualização

#### 🔧 Etapa 1: Preparar o Ambiente

```bash
# 1. Navegue até o diretório do projeto
cd "C:\Users\Gabriel\OneDrive\Documentos\Projetos\Projeto Great Machines"

# 2. Verifique se Node.js está instalado
node --version
npm --version

# 3. Instale as dependências (se não tiver feito)
npm install
```

**Resultado esperado:**
```
added X packages in X.XXs
```

#### 📝 Etapa 2: Configurar Chave API

```bash
# 1. Crie arquivo .env (se não existir)
echo GEMINI_API_KEY=sua_chave_aqui > .env

# Ou edite manualmente:
# - Abra arquivo .env na raiz do projeto
# - Adicione: GEMINI_API_KEY=sua_chave_aqui
```

**Verificar configuração:**
```bash
# Linux/macOS
cat .env

# Windows (PowerShell)
Get-Content .env
```

#### 🤖 Etapa 3: Gerar Conteúdo com Gemini

```bash
# Na raiz do projeto, execute:
node gerador.js
```

**O que vai acontecer:**

```
✅ Lendo arquivo .env...
✅ Carregando dados existentes de data.json...
✅ Conectando à Google Gemini API...
✅ Enviando prompt para geração de 25 carros...
⏳ Processando resposta da IA (pode levar 5-10 segundos)...
✅ Validando estrutura JSON...
✅ Salvando 25 novos carros em public/data.json
✅ Processo concluído com sucesso!

Visualize em: http://localhost:8000
```

#### 📊 Etapa 4: Verificar Dados Gerados

```bash
# Abra data.json para conferir os dados gerados
# Windows (PowerShell)
type public\data.json | more

# Ou no seu editor (VSCode)
code public/data.json
```

**Estrutura dos dados gerados:**
```json
[
  {
    "carro": "McLaren 765LT",
    "descricao": "Versão Longtail com foco em performance em pista...",
    "ano": "2020",
    "link_reportagem": "https://www.mclaren.com/",
    "imagem": "",
    "tags": ["Supercarro", "Performance Extrema"]
  },
  {
    "carro": "Ferrari SF90 Stradale",
    "descricao": "Primeiro híbrido plug-in de produção da Ferrari...",
    "ano": "2019",
    "link_reportagem": "https://www.ferrari.com/",
    "imagem": "",
    "tags": ["Hypercar", "Híbrido"]
  }
  // ... mais 23 carros gerados
]
```

#### 🌐 Etapa 5: Servir a Aplicação Localmente

```bash
# Navegue até o diretório público
cd public

# Opção A: Usar Python (mais comum)
python -m http.server 8000

# Opção B: Usar Node.js
npx http-server . -p 8000

# Opção C: Usar Node.js via npm (se configurado)
npm start
```

**Saída esperada:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

#### ✅ Etapa 6: Acessar a Aplicação

```
Abra seu navegador e acesse: http://localhost:8000
```

**O que você verá:**
- ✅ Página principal com título "Great Machines"
- ✅ 25 cards com imagens de carros
- ✅ Barra de pesquisa funcional
- ✅ Tags de categorização
- ✅ Layout responsivo

### Comandos npm Disponíveis

```bash
# Listar todos os scripts configurados
npm run

# Executar o gerador de conteúdo
npm run generate   # (se configurado em package.json)
# OU simplesmente:
node gerador.js

# Iniciar servidor local (se configurado)
npm start

# Instalar novo pacote
npm install nome-do-pacote

# Desinstalar pacote
npm uninstall nome-do-pacote
```

### Arquivo `package.json` - Configuração de Scripts

Para facilitar ainda mais, você pode adicionar scripts ao `package.json`:

```json
{
  "scripts": {
    "generate": "node gerador.js",
    "serve": "cd public && python -m http.server 8000",
    "dev": "npm run generate && npm run serve"
  }
}
```

Então executar seria mais simples:
```bash
npm run generate    # Gerar conteúdo
npm run serve       # Servir aplicação
npm run dev         # Gerar E servir
```

### Por Que data.json Começa Vazio?

| Aspecto | Razão |
|---------|-------|
| **Dinâmico** | Conteúdo é gerado por IA, não hardcoded |
| **Personalizável** | Cada execução pode gerar diferentes carros |
| **Segurança** | Chave API não é commitada, apenas configurada localmente |
| **Escalabilidade** | Permite adicionar, remover ou regenerar carros facilmente |
| **Versionamento Git** | Dados não poluem o repositório, apenas lógica |

### ⚠️ Importante: Primeira Execução

Na **primeira execução** do `node gerador.js`:

1. ✅ data.json está vazio `[]`
2. ✅ Script conecta à Google Gemini API
3. ✅ API gera 25 carros completamente novos
4. ✅ Arquivo é SUBSTITUÍDO (não incrementado)
5. ✅ Próximas execuções COMBINAM com existentes

```javascript
// Comportamento no gerador.js
const dadosExistentes = await carregarDados(); // [] na primeira vez
const novosDados = await gerarComGemini();     // 25 carros
const dadosCombinados = [...dadosExistentes, ...novosDados];
await salvarDados(dadosCombinados);
```

### Troubleshooting - Geração de Conteúdo

#### ❌ Erro: "Falha ao conectar à API"

```bash
# Solução 1: Verificar chave API
cat .env

# Solução 2: Regenerar chave em https://aistudio.google.com/
# Solução 3: Verificar limite de requisições (aguarde alguns minutos)
```

#### ❌ Erro: "data.json continua vazio"

```bash
# Verificar se houve erro silencioso
node gerador.js > debug.log 2>&1
type debug.log  # Revisar log

# Verificar se arquivo tem permissão de escrita
ls -la public/data.json  # Linux/macOS
Get-Item -Force public\data.json  # Windows PowerShell
```

#### ❌ Erro: ".env não encontrado"

```bash
# Criar arquivo .env vazio
touch .env  # Linux/macOS
New-Item -Name ".env" -ItemType File  # Windows PowerShell

# Adicionar chave API
echo "GEMINI_API_KEY=sua_chave_aqui" >> .env
```

---

## �📝 Como Usar

### Estrutura de Arquivos

```
projeto-great-machines/
├── public/
│   ├── index.html          # Interface principal
│   ├── script.js           # Lógica de busca e renderização (frontend)
│   ├── style.css           # Estilos da interface
│   ├── data.json           # Banco de dados de carros (gerado)
│   └── .gitkeep
├── gerador.js              # Script gerador de conteúdo (backend)
├── package.json            # Definição de dependências
├── .env                     # Variáveis de ambiente (não commitar)
├── .gitignore              # Arquivo de exclusão Git
└── README.md               # Este arquivo
```

### Gerar Novo Conteúdo

O script `gerador.js` consome a API do Google Gemini para criar novas entradas de carros:

```bash
node gerador.js
```

**O que acontece:**

1. ✅ Script lê chave API de `.env` (protegida)
2. ✅ Carrega dados existentes de `public/data.json`
3. ✅ Envia prompt ao Google Gemini 2.5 Flash
4. ✅ Gemini gera 25 novos modelos de carros únicos
5. ✅ Script valida estrutura JSON retornada
6. ✅ Combina com dados existentes
7. ✅ Salva atualizado em `public/data.json`

**Estrutura gerada (exemplo):**

```json
{
  "carro": "McLaren 765LT",
  "descricao": "Versão Longtail focada em pista, ultraleve e potente...",
  "ano": "2020",
  "link_reportagem": "https://...",
  "imagem": "",
  "tags": ["Supercarro", "Performance Extrema", "Edição Limitada"]
}
```

### Executar Aplicação Web

```bash
cd public
python -m http.server 8000
# Ou usando Node.js
npx http-server .
```

Acessar em seu navegador: `http://localhost:8000`

---

##  Fluxo de Funcionamento

### Backend (Node.js + Gemini API)

```
┌─────────────────────────────────────────────────────┐
│  gerador.js                                          │
│  ┌──────────────────────────────────────────────┐  │
│  │ 1. Ler .env → GEMINI_API_KEY                 │  │
│  │ 2. Carregar data.json existente              │  │
│  │ 3. Criar prompt com nomes evitados           │  │
│  │ 4. Chamar Google Gemini 2.5 Flash API        │  │
│  │ 5. Receber JSON com 25 novos carros          │  │
│  │ 6. Validar schema JSON                       │  │
│  │ 7. Combinar com dados existentes             │  │
│  │ 8. Salvar em public/data.json                │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
         ↓
    Google Gemini API
    (Processamento IA)
         ↓
    Retorna JSON estruturado
```

### Frontend (JavaScript)

```
┌──────────────────────────────────────────────────────┐
│  script.js                                            │
│  ┌───────────────────────────────────────────────┐  │
│  │ 1. Carregar data.json do servidor            │  │
│  │ 2. Renderizar cards com dados                │  │
│  │ 3. Para cada card:                           │  │
│  │    a. Buscar imagem na Wikipedia API         │  │
│  │    b. Fallback para Wikimedia Commons        │  │
│  │    c. Cache de imagens já buscadas           │  │
│  │ 4. Implementar busca/filtragem em tempo real │  │
│  │ 5. Destaque de termos encontrados            │  │
│  └───────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
         ↓
    Interfaz Interativa
    (Responsiva e Dinâmica)
```

---

## 🔐 Segurança

### Proteção da Chave API

**✅ O que está protegido:**

- Chave API armazenada em `.env` (não versionada no Git)
- `package.json` não expõe credenciais
- Frontend não acessa a chave diretamente

**⚠️ Boas práticas:**

```bash
# ✅ Correto - Arquivo .gitignore
.env
.env.local
*.key
node_modules/

# ✅ Correto - Usar variável de ambiente
const apiKey = process.env.GEMINI_API_KEY;

# ❌ Nunca fazer isso
const apiKey = "sua_chave_aqui"; // PERIGOSO!
```

**Se sua chave foi exposta:**

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Regenere a chave ou delete a comprometida
3. Atualize `.env` com nova chave
4. Nunca commite a chave antiga

---

## 📊 Estrutura de Dados

### data.json

Arquivo estruturado em JSON contendo informações dos carros:

```json
[
  {
    "carro": "string (nome oficial do modelo)",
    "descricao": "string (descrição detalhada)",
    "ano": "string (ano de lançamento)",
    "link_reportagem": "string (URL da fonte)",
    "imagem": "string (URL da imagem - vazio para busca automática)",
    "tags": ["array", "de", "categorias"]
  }
]
```

### Exemplo Completo

```json
{
  "carro": "Ferrari SF90 Stradale",
  "descricao": "O primeiro carro híbrido plug-in (PHEV) de produção em série da Ferrari. Combina um motor V8 turbo com três motores elétricos, totalizando 1.000 cv.",
  "ano": "2019",
  "link_reportagem": "https://www.ferrari.com/sf90-stradale",
  "imagem": "",
  "tags": ["Hypercar", "Híbrido", "V8"]
}
```

---

## 🖼️ Sistema de Imagens

### Hierarquia de Busca

O frontend implementa busca inteligente de imagens em múltiplas fontes:

```
1. Campo "imagem" em data.json (se preenchido)
           ↓
2. Wikipedia API - Artigo PT/EN
           ↓
3. Wikimedia Commons
           ↓
4. Unsplash API (fallback)
           ↓
5. Placeholder SVG
```

### Endpoints Utilizados

```javascript
// Wikipedia API
https://pt.wikipedia.org/w/api.php?action=query&titles={carName}&prop=pageimages&format=json

// Wikimedia Commons
https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch={carName}

// Unsplash (fallback)
https://source.unsplash.com/1200x800/?{carName}+car
```

---

## 🧪 Teste da Aplicação

### Teste Local

```bash
# Terminal 1: Iniciar servidor HTTP
cd public
python -m http.server 8000

# Terminal 2: Testar gerador (opcional)
cd .. && node gerador.js
```

Acessar: `http://localhost:8000`

### Verificar Funcionamento

1. **Página carrega**: ✅ Verifica conexão com servidor
2. **Cards aparecem**: ✅ Verifica carregamento de `data.json`
3. **Imagens carregam**: ✅ Verifica busca em Wikipedia/Unsplash
4. **Busca funciona**: ✅ Digite no campo de pesquisa
5. **Console limpo**: ✅ F12 → Console sem erros críticos

---

## 🔧 Troubleshooting

### Problema: "GEMINI_API_KEY não definido"

```bash
# Solução:
1. Verificar se .env existe
2. Confirmar GEMINI_API_KEY está lá
3. Reiniciar terminal/VSCode

# Debug:
echo $GEMINI_API_KEY  # Linux/macOS
echo %GEMINI_API_KEY%  # Windows
```

### Problema: Imagens não carregam

```javascript
// Verificar DevTools (F12) → Console
// Procure por:
- "Erro ao buscar imagem real"
- Status de requisições para Wikipedia API
- Logs de fallback para Unsplash
```

### Problema: Gerador falha após executar

```bash
# Possíveis causas:
1. Chave API expirada/inválida
2. Limite de requisições da API atingido
3. Formato JSON malformado em data.json

# Debug:
node gerador.js > debug.log 2>&1
cat debug.log
```

---

## 📈 Limites da API Google Gemini

| Limite | Valor | Observação |
|--------|-------|-----------|
| Requisições/minuto | 60 | Camada gratuita |
| Tokens/minuto | 32,000 | Aproximadamente |
| Modelos disponíveis | Flash, Pro | Free + Paid |
| Custo | Gratuito | Até certo uso |

Para aumentar limites: [Google Cloud Console](https://console.cloud.google.com/)

---

## 🎓 Conceitos-Chave

### Inteligência Artificial (Gemini API)

A **Google Gemini API** é um modelo de linguagem multimodal que:
- ✅ Compreende e gera texto
- ✅ Segue estruturas JSON específicas
- ✅ Realiza tarefas criativas e técnicas
- ✅ Oferece API REST simples

**Documentação**: [Google AI Documentation](https://ai.google.dev/docs)

### Node.js

**Node.js** permite executar JavaScript fora do navegador:
- ✅ Acesso a sistema de arquivos
- ✅ Requisições HTTP via `fetch` nativa
- ✅ Variáveis de ambiente via `process.env`
- ✅ Processamento server-side

**Documentação**: [Node.js Docs](https://nodejs.org/docs/)

### JSON Schema

O gerador valida respostas contra um schema JSON:

```javascript
const responseSchema = {
  type: "ARRAY",
  items: {
    type: "OBJECT",
    properties: {
      carro: { type: "STRING" },
      descricao: { type: "STRING" },
      ano: { type: "STRING" },
      link_reportagem: { type: "STRING" },
      tags: { type: "ARRAY", items: { type: "STRING" } }
    },
    required: ["carro", "descricao", "ano", "link_reportagem"]
  }
};
```

---

## 📚 Recursos Adicionais

### Documentação Oficial

- **Google Gemini API**: https://ai.google.dev/
- **Node.js**: https://nodejs.org/
- **Wikipedia API**: https://www.mediawiki.org/wiki/API:Main_page
- **JavaScript (MDN)**: https://developer.mozilla.org/

### Exemplos e Tutoriais

```bash
# Testar chamada direta à API
curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{"parts": [{"text": "Seu prompt aqui"}]}]
  }' \
  -H "x-goog-api-key: SUA_CHAVE_AQUI"
```

---

## 📝 Licença

Este projeto está sob licença [MIT](LICENSE).

---

## 👥 Autor

**Gabriel R. Silva**
- LinkedIn: [linkedin.com/in/gabriel-r-52420222b](https://www.linkedin.com/in/gabriel-r-52420222b)
- GitHub: [github.com/Gaabsilva04Dev](https://github.com/Gaabsilva04Dev)

---

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📞 Suporte

Para dúvidas ou problemas:

1. Consulte a seção [Troubleshooting](#-troubleshooting)
2. Verifique [Issues no GitHub](https://github.com/seu-usuario/projeto-great-machines/issues)
3. Abra uma nova issue com descrição detalhada

---

## 🔄 Atualização de Conteúdo

Para atualizar o banco de dados de carros com novo conteúdo gerado por IA:

```bash
# 1. Garantir que .env está configurado
cat .env  # Verificar GEMINI_API_KEY

# 2. Executar gerador
node gerador.js

# 3. Verificar output
ls -la public/data.json

# 4. Testar aplicação
cd public && python -m http.server 8000
```

---

**Última atualização**: 17 de Janeiro de 2026

**Status**: ✅ Production Ready
