# 🚗 Drivers Finance - Controle Financeiro para Motoristas

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=google-sheets&logoColor=white)

Sistema web para controle financeiro de motoristas de aplicativo (Uber, 99, etc.) que se integra com Google Sheets para armazenamento e análise de dados.

## 🎯 Demonstração

**Modo Demo**: Todos os dados são simulados - perfeito para testar as funcionalidades!


## ✨ Funcionalidades

- 📅 **Registro Diário Automático** - Data preenchida automaticamente
- 💰 **Controle de Ganhos** - Brutos, líquidos e métricas por KM/hora
- ⛽ **Gestão de Combustível** - KM/Litro, preço por litro, gastos
- 📊 **Dashboard Interativo** - Métricas mensais com filtros por ano
- 📱 **Design Responsivo** - Funciona perfeitamente no celular
- ☁️ **Armazenamento em Nuvem** - Google Sheets como backend

## 🛠️ Tecnologias

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Google Apps Script + Google Sheets API
- **Hospedagem**: GitHub Pages
- **Estilo**: CSS Variables, Grid, Flexbox

## 🎯 Métricas Calculadas

- Ganhos Líquidos
- Média KM/Litro
- Preço por Litro
- R$/KM rodado
- Dias trabalhados
- Comparativo mensal

## 🚀 Como Usar

1. **Preencha os dados diários**
2. **Consulte métricas mensais** no dashboard

## 🔧 Desenvolvimento

```bash
# Estrutura do projeto
drivers-apps-finance/
├── index.html          # Página principal
├── main.css            # Estilos e design system
├── main.js             # Lógica e integração API
└── README.md           # Esta documentação
```
## 🔧 API Backend (Google Apps Script)

O backend utiliza Google Apps Script para integração com Google Sheets.

- **Arquivo**: `google-apps-script.js`
- **Funções**:
  - `doPost()` - Recebe dados do formulário
  - `doGet()` - Salva dados e busca métricas  
  - `getMetricasMensais()` - Busca dados da aba Mensal


## 👨‍💻 Autor

**Wellyson Lopes Carneiro "MlksWell"** - [GitHub](https://github.com/MlksWell)