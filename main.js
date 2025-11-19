    // ===== CONFIGURAÇÕES =====
    class DriversFinanceApp {
    constructor() {
        this.isDemo = true; // ← MODO DEMO ATIVADO
        this.historico = JSON.parse(localStorage.getItem("historicoUber")) || [];

        this.init();
    }

    // ===== INICIALIZAÇÃO =====
    init() {
        this.configurarDataAutomatica();
        this.configurarEventListeners();
        this.carregarHistoricoLocal();
        this.carregarAnosDisponiveis();
    }

    configurarDataAutomatica() {
        const dataInput = document.getElementById("data");
        dataInput.valueAsDate = new Date();
    }

    configurarEventListeners() {
        const form = document.getElementById("dailyForm");
        const btnCarregarMetricas = document.getElementById("btnCarregarMetricas");

        form.addEventListener("submit", (e) => this.handleSubmit(e));
        btnCarregarMetricas.addEventListener("click", () =>
        this.carregarMetricas()
        );
    }

    // ===== MANIPULAÇÃO DO FORMULÁRIO =====
    async handleSubmit(e) {
        e.preventDefault();

        const dados = this.coletarDadosFormulario();

        if (!this.validarDados(dados)) {
        this.mostrarMensagem(
            "⚠️ Preencha pelo menos Data e Ganhos Brutos!",
            "aviso"
        );
        return;
        }

        this.mostrarMensagem("⏳ Salvando dados (Modo Demo)...", "aviso");

        try {
        const resultado = await this.enviarParaPlanilha(dados);

        if (resultado.success) {
            this.mostrarMensagem(
            "✅ Dados salvos com sucesso! (Modo Demo)",
            "sucesso"
            );
            this.adicionarAoHistorico(dados);
            this.limparFormulario();
        } else {
            throw new Error(resultado.error);
        }
        } catch (error) {
        console.error("Erro:", error);
        this.mostrarMensagem("❌ Erro ao salvar. Tente novamente.", "erro");
        }
    }

    coletarDadosFormulario() {
        return {
        data: document.getElementById("data").value,
        ganhosBrutos:
            parseFloat(document.getElementById("ganhosBrutos").value) || 0,
        km: parseInt(document.getElementById("km").value) || "",
        litros: parseFloat(document.getElementById("litros").value) || "",
        valorCombustivel:
            parseFloat(document.getElementById("valorCombustivel").value) || "",
        };
    }

    validarDados(dados) {
        return dados.data && dados.ganhosBrutos > 0;
    }

    async enviarParaPlanilha(dados) {
        try {
        // MODO DEMO - simula envio para API
        console.log("📝 [DEMO] Dados recebidos:", dados);

        // Simula delay de rede
        await new Promise((resolve) => setTimeout(resolve, 800));

        return {
            success: true,
            message: "Dados salvos (Modo Demo)",
        };
        } catch (error) {
        console.error("Erro na requisição:", error);
        return { success: false, error: "Erro de conexão: " + error.message };
        }
    }

    async carregarAnosDisponiveis() {
        // MODO DEMO - anos fixos
        const anos = ["2024", "2025"];
        this.preencherSelectAnos(anos);
    }

    preencherSelectAnos(anos) {
        const selectAno = document.getElementById("selectAno");
        selectAno.innerHTML = '<option value="todos">Todos os Anos</option>';

        anos.forEach((ano) => {
        selectAno.innerHTML += `<option value="${ano}">${ano}</option>`;
        });
    }

    // ===== DASHBOARD E MÉTRICAS DEMO =====
    async carregarMetricas() {
        const metrica = document.getElementById("selectMetrica").value;
        const ano = document.getElementById("selectAno").value;

        this.mostrarMensagem("⏳ Carregando métricas (Modo Demo)...", "aviso");

        try {
        const metricasDemo = await this.buscarMetricasDemo();
        this.exibirTabelaMetricas(metricasDemo, metrica, ano);
        this.mostrarMensagem(
            "✅ Métricas carregadas! (Dados de Exemplo)",
            "sucesso"
        );
        } catch (error) {
        console.error("Erro ao carregar métricas:", error);
        this.mostrarMensagem("❌ Erro ao carregar métricas", "erro");
        }
    }

    async buscarMetricasDemo() {
        // MODO DEMO - retorna dados de exemplo realistas
        return [
        {
            mes: "novembro/2024",
            ganhosBrutos: 2850,
            ganhosLiquidos: 2400,
            totalKm: 1250,
            totalLitros: 110,
            gastosCombustivel: 650,
            mediaKmLitro: 11.4,
            mediaPrecoLitro: 5.91,
            mediaReaisKm: 2.28,
            diasTrabalhados: 18,
            diasAbastecimento: 8,
        },
        {
            mes: "outubro/2024",
            ganhosBrutos: 3200,
            ganhosLiquidos: 2750,
            totalKm: 1400,
            totalLitros: 125,
            gastosCombustivel: 720,
            mediaKmLitro: 11.2,
            mediaPrecoLitro: 5.76,
            mediaReaisKm: 2.29,
            diasTrabalhados: 20,
            diasAbastecimento: 9,
        },
        {
            mes: "setembro/2024",
            ganhosBrutos: 2950,
            ganhosLiquidos: 2550,
            totalKm: 1350,
            totalLitros: 120,
            gastosCombustivel: 680,
            mediaKmLitro: 11.3,
            mediaPrecoLitro: 5.67,
            mediaReaisKm: 2.19,
            diasTrabalhados: 19,
            diasAbastecimento: 8,
        },
        ];
    }

    exibirTabelaMetricas(metricas, metricaSelecionada, anoSelecionado) {
        const container = document.getElementById("tabelaMetricas");
        const tituloMetrica =
        document.getElementById("selectMetrica").options[
            document.getElementById("selectMetrica").selectedIndex
        ].text;

        // Filtrar por ano se necessário
        let metricasFiltradas = metricas;
        if (anoSelecionado !== "todos") {
        metricasFiltradas = metricas.filter(
            (m) => m.mes && m.mes.includes(`/${anoSelecionado}`)
        );
        }

        // Ordenar por mês (mais recente primeiro)
        metricasFiltradas.sort((a, b) => {
        const mesA = this.obterNumeroMes(a.mes);
        const mesB = this.obterNumeroMes(b.mes);
        return mesB - mesA;
        });

        if (metricasFiltradas.length === 0) {
        container.innerHTML = `
                    <div class="sem-dados">
                        <p>📊 Nenhum dado encontrado</p>
                        <p><small>Modo Demo - dados de exemplo aparecerão ao usar o dashboard</small></p>
                    </div>
                `;
        return;
        }

        let html = `
                <div class="demo-banner">
                    🚗 <strong>Modo Demo</strong> - Dados de exemplo
                </div>
                <h4>${tituloMetrica} - ${
        anoSelecionado === "todos" ? "Todos os Anos" : anoSelecionado
        }</h4>
                <div class="tabela-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Mês</th>
                                <th>Valor</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

        metricasFiltradas.forEach((item) => {
        const valor = this.obterValorMetrica(item, metricaSelecionada);
        const valorFormatado = this.formatarValor(valor, metricaSelecionada);

        html += `
                    <tr>
                        <td>${item.mes}</td>
                        <td>${valorFormatado}</td>
                    </tr>
                `;
        });

        html += `
                        </tbody>
                    </table>
                </div>
            `;

        container.innerHTML = html;
    }

    obterNumeroMes(mesString) {
        const meses = {
        janeiro: 1,
        fevereiro: 2,
        março: 3,
        abril: 4,
        maio: 5,
        junho: 6,
        julho: 7,
        agosto: 8,
        setembro: 9,
        outubro: 10,
        novembro: 11,
        dezembro: 12,
        };

        if (!mesString) return 0;

        const mes = mesString.split("/")[0].toLowerCase();
        return meses[mes] || 0;
    }

    obterValorMetrica(item, metrica) {
        switch (metrica) {
        case "ganhosBrutos":
            return item.ganhosBrutos;
        case "ganhosLiquidos":
            return item.ganhosLiquidos;
        case "kmLitro":
            return item.mediaKmLitro;
        case "reaisKm":
            return item.mediaReaisKm;
        case "precoLitro":
            return item.mediaPrecoLitro;
        case "gastosCombustivel":
            return item.gastosCombustivel;
        case "totalKm":
            return item.totalKm;
        case "diasTrabalhados":
            return item.diasTrabalhados;
        case "diasAbastecimento":
            return item.diasAbastecimento;
        default:
            return 0;
        }
    }

    formatarValor(valor, metrica) {
        if (valor === 0 || valor === "" || valor === null || valor === undefined) {
        return "-";
        }

        if (
        metrica.includes("ganhos") ||
        metrica.includes("gastos") ||
        metrica.includes("preco") ||
        metrica.includes("reais")
        ) {
        return `R$ ${parseFloat(valor).toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
        } else if (metrica.includes("Km") || metrica.includes("km")) {
        return `${parseFloat(valor).toLocaleString("pt-BR", {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
        })}`;
        } else {
        return valor.toString();
        }
    }

    // ===== HISTÓRICO LOCAL =====
    adicionarAoHistorico(dados) {
        this.historico.unshift({
        data: dados.data,
        ganhosBrutos: dados.ganhosBrutos,
        timestamp: new Date().toISOString(),
        });

        this.historico = this.historico.slice(0, 10);
        localStorage.setItem("historicoUber", JSON.stringify(this.historico));
        this.carregarHistoricoLocal();
    }

    carregarHistoricoLocal() {
        const container = document.getElementById("historico");

        if (this.historico.length === 0) {
        container.innerHTML = "<p>Nenhum registro local encontrado.</p>";
        return;
        }

        let html = "";
        this.historico.forEach((item) => {
        const data = new Date(item.data).toLocaleDateString("pt-BR");
        html += `
                    <div class="historico-item">
                        <span class="historico-data">${data}</span>
                        <span class="historico-ganhos">R$ ${item.ganhosBrutos.toFixed(
                        2
                        )}</span>
                    </div>
                `;
        });

        container.innerHTML = html;
    }

    // ===== UTILITÁRIOS =====
    mostrarMensagem(texto, tipo) {
        const mensagem = document.getElementById("mensagem");
        mensagem.textContent = texto;
        mensagem.className = `mensagem ${tipo}`;

        setTimeout(() => {
        mensagem.textContent = "";
        mensagem.className = "mensagem";
        }, 5000);
    }

    limparFormulario() {
        document.getElementById("dailyForm").reset();
        this.configurarDataAutomatica();
    }
    }

    // ===== INICIALIZAR APP QUANDO PÁGINA CARREGAR =====
    document.addEventListener("DOMContentLoaded", () => {
    new DriversFinanceApp();
    });
