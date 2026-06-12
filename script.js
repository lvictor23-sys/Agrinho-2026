// Aguarda o usuário clicar no botão de calcular
document.getElementById('btnCalcular').addEventListener('click', function() {
    
    // Capturando os dados inseridos pelos alunos/produtores
    const plantasPorMetro = parseFloat(document.getElementById('populacao').value);
    const espacamento = parseFloat(document.getElementById('espacamento').value);
    const germinacao = parseFloat(document.getElementById('germinacao').value);
    const area = parseFloat(document.getElementById('area').value);

    // Validação rápida: impede campos vazios
    if (!plantasPorMetro || !espacamento || !germinacao || !area) {
        alert("Por favor, preencha todos os campos do formulário!");
        return;
    }

    // 1. Calcula quantas sementes teóricas por hectare (considerando espaçamento)
    // 10.000 corresponde aos metros quadrados de 1 hectare
    let sementesNormaisHa = (plantasPorMetro / espacamento) * 10000;

    // 2. Ajusta o valor baseado na taxa de germinação real da semente
    let sementesNecessariasHa = sementesNormaisHa * (100 / germinacao);

    // 3. Calcula o total multiplicando pelo tamanho da área do produtor
    let totalSementesArea = sementesNecessariasHa * area;

    // Exibindo os resultados formatados na tela
    document.getElementById('resSementesHa').innerText = Math.round(sementesNecessariasHa).toLocaleString('pt-BR');
    document.getElementById('resSementesTotal').innerText = Math.round(totalSementesArea).toLocaleString('pt-BR');

    // Faz a caixinha verde de resultado aparecer na tela
    const painelResultado = document.getElementById('resultado');
    painelResultado.className = "resultado-visivel";
});