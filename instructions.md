# 📋 Instruções de Configuração - Drivers Finance

Guia completo para configurar a versão completa com Google Sheets.

## 🎯 Pré-requisitos
- Conta Google
- Google Sheets
- Google Apps Script

## 📊 Passo 1: Configurar Planilha Google Sheets

### 1.1 Criar Nova Planilha
Acesse [sheets.google.com](https://sheets.google.com)
Clique em **"+"** para nova planilha
Nomeie como **"Drivers Finance"**

### 1.2 Configurar Aba "Dados"
Na primeira linha, adicione os cabeçalhos:

A	B	C	D	E	F	G	H	I	J
Data	Mês	GanhosBrutos	Km	Litros	ValorCombustivel	GanhosLiquidos	Km/Litro	Preço/Litro	Reais/KM


### 1.3 Adicionar Fórmulas na Linha 2
- **B2**: `=TEXTO(A2; "mmmm/aaaa")`
- **G2**: `=SE(F2<>""; C2-F2; C2)`
- **H2**: `=SE(E(D2<>""; E2<>""); D2/E2; "")`
- **I2**: `=SE(E(E2<>""; F2<>""); F2/E2; "")`
- **J2**: `=SE(D2<>""; C2/D2; "")`

### 1.4 Criar Aba "Mensal"
Adicione os cabeçalhos:

A	B	C	D	E	F	G	H	I	J	K
Mês	GanhosBrutos	GanhosLiquidos	TotalKm	TotalLitros	GastosCombustivel	MediaKmLitro	MediaPrecoLitro	MediaReaisKm	DiasTrabalhados	DiasAbastecimento


### 1.5 Adicionar Fórmulas na Aba "Mensal"
- **A2**: `=ARRAYFORMULA(SORT(UNIQUE(FILTER(Dados!B2:B; Dados!B2:B<>""))))`
- **B2**: `=ARRAYFORMULA(SE(A2:A<>""; SOMASE(Dados!B:B; A2:A; Dados!C:C); ""))`
- **C2**: `=ARRAYFORMULA(SE(A2:A<>""; SOMASE(Dados!B:B; A2:A; Dados!G:G); ""))`
- **D2**: `=ARRAYFORMULA(SE(A2:A<>""; SOMASE(Dados!B:B; A2:A; Dados!D:D); ""))`
- **E2**: `=ARRAYFORMULA(SE(A2:A<>""; SOMASE(Dados!B:B; A2:A; Dados!E:E); ""))`
- **F2**: `=ARRAYFORMULA(SE(A2:A<>""; SOMASE(Dados!B:B; A2:A; Dados!F:F); ""))`
- **G2**: `=ARRAYFORMULA(SE(A2:A<>""; SE(E(D2:D>0; E2:E>0); D2:D/E2:E; ""); ""))`
- **H2**: `=ARRAYFORMULA(SE(A2:A<>""; SE(E(E2:E>0; F2:F>0); F2:F/E2:E; ""); ""))`
- **I2**: `=ARRAYFORMULA(SE(A2:A<>""; SE(D2:D>0; B2:B/D2:D; ""); ""))`
- **J2**: `=ARRAYFORMULA(SE(A2:A<>""; CONT.SE(Dados!B:B; A2:A); ""))`
- **K2**: `=ARRAYFORMULA(SE(A2:A<>""; CONT.SES(Dados!B:B; A2:A; Dados!D:D; "<>"; Dados!E:E; "<>"); ""))`

## 🔌 Passo 2: Configurar Google Apps Script

### 2.1 Criar Script
Na sua planilha: **Extensões > Apps Script**
Nomeie como **"DriversFinanceAPI"**

### 2.2 Adicionar Código
Cole este código completo:

```javascript
function doPost(e) {
  try {
    console.log('Recebendo dados POST:', e.postData.contents);
    
    const dados = JSON.parse(e.postData.contents);
    
    if (!dados.data || !dados.ganhosBrutos) {
      throw new Error('Data e Ganhos Brutos são obrigatórios');
    }
    
    const planilha = SpreadsheetApp.openById('SEU_ID_DA_PLANILHA_AQUI');
    const abaDados = planilha.getSheetByName('Dados');
    
    const novaLinha = [
      dados.data,
      '',
      dados.ganhosBrutos,
      dados.km || '',
      dados.litros || '',
      dados.valorCombustivel || '',
      '', '', '', ''
    ];
    
    abaDados.appendRow(novaLinha);
    
    console.log('Dados salvos com sucesso para:', dados.data);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: 'Dados salvos com sucesso!',
        dataSalva: dados.data
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    console.error('Erro ao salvar:', error.message);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    console.log('Recebendo dados GET:', e.parameter);
    
    if (e.parameter.acao === 'metricas') {
      return getMetricasMensais();
    }
    
    if (e.parameter.data) {
      const dados = JSON.parse(e.parameter.data);
      
      if (!dados.data || !dados.ganhosBrutos) {
        throw new Error('Data e Ganhos Brutos são obrigatórios');
      }
      
      const planilha = SpreadsheetApp.openById('SEU_ID_DA_PLANILHA_AQUI');
      const abaDados = planilha.getSheetByName('Dados');
      
      const novaLinha = [
        dados.data,
        '',
        dados.ganhosBrutos,
        dados.km || '',
        dados.litros || '',
        dados.valorCombustivel || '',
        '', '', '', ''
      ];
      
      abaDados.appendRow(novaLinha);
      
      console.log('Dados salvos via GET para:', dados.data);
      
      return ContentService.createTextOutput(
        JSON.stringify({ success: true, message: 'Dados salvos via GET!' })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        message: 'API Drivers Finance está funcionando!',
        status: 'OK',
        instrucoes: 'Use ?data={"data":"2024-11-18","ganhosBrutos":250} para salvar dados ou ?acao=metricas para buscar métricas'
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    console.error('Erro no GET:', error.message);
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function getMetricasMensais() {
  try {
    const planilha = SpreadsheetApp.openById('SEU_ID_DA_PLANILHA_AQUI');
    const abaMensal = planilha.getSheetByName('Mensal');
    
    const dados = abaMensal.getDataRange().getValues();
    
    const metricas = [];
    for (let i = 1; i < dados.length; i++) {
      const linha = dados[i];
      if (linha[0] && linha[0] !== '') {
        metricas.push({
          mes: linha[0],
          ganhosBrutos: linha[1] || 0,
          ganhosLiquidos: linha[2] || 0,
          totalKm: linha[3] || 0,
          totalLitros: linha[4] || 0,
          gastosCombustivel: linha[5] || 0,
          mediaKmLitro: linha[6] || 0,
          mediaPrecoLitro: linha[7] || 0,
          mediaReaisKm: linha[8] || 0,
          diasTrabalhados: linha[9] || 0,
          diasAbastecimento: linha[10] || 0
        });
      }
    }
    
    console.log('Métricas encontradas:', metricas.length);
    
    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        metricas: metricas
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    console.error('Erro ao buscar métricas:', error.message);
    
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: error.message
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

```

### 2.3 Configurar ID da Planilha
Na URL da sua planilha, copie o ID entre /d/ e /edit

Substitua SEU_ID_DA_PLANILHA_AQUI pelo seu ID real

### 2.4 Implantar API
Implantar > Nova implantação

Tipo: Aplicativo Web

Executar como: Eu mesmo

Acesso: Qualquer pessoa

Copie a URL da implantação

## 🌐 Passo 3: Configurar Frontend

### 3.1 Atualizar JavaScript
No arquivo main.js, substitua a URL:

```javascript
this.scriptURL = 'SUA_URL_DO_APPS_SCRIPT_AQUI';
```
### 3.2 Remover Modo Demo
Comente ou remova a linha:

```javascript
// this.isDemo = true; // Remover esta linha
```

## Passo 4: Testes Finais

### 4.1 Testar Salvamento de Dados
Preencha o formulário no site

Clique em "Salvar no Meu Controle"

Verifique se aparece mensagem de sucesso

Confirme na planilha se os dados foram salvos

### 4.2 Testar Dashboard
No site, vá para a seção "Dashboard Mensal"

Selecione uma métrica e um ano

Clique em "Carregar Métricas"

Verifique se a tabela é preenchida

### 4.3 Testar Responsividade
Teste o site no celular

Verifique se o layout se adapta corretamente

## 🐛 Solução de Problemas Comuns
### ❌ Dados não salvam na planilha
Verifique se a URL do Apps Script está correta

Confirme as permissões do Apps Script

Verifique os logs em Execuções no Apps Script

### ❌ Dashboard não carrega métricas
Confirme se a aba "Mensal" tem fórmulas configuradas

Verifique se há dados na aba "Dados"

Teste a URL manualmente: SUA_URL?acao=metricas

### ❌ Erros de CORS
Use apenas método GET no frontend

Verifique as configurações de implantação do Apps Script

### ❌ Fórmulas não calculam
Confirme se as fórmulas array estão na linha 2

Verifique se as referências de coluna estão corretas

## 🔄 Manutenção

### Limpar Dados de Teste
Na aba "Dados", delete as linhas de teste

Mantenha apenas a linha 1 (cabeçalho) e linha 2 (fórmulas)

### Atualizar API
Faça alterações no Apps Script

Implantar > Gerenciar implantações > Editar > Nova versão

## Precisa de ajuda?

Verifique os logs no Google Apps Script

Confirme todas as URLs e IDs

Teste cada etapa individualmente