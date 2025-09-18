// Armazena os dados inseridos pelo usuário
    let data = [];

    // Função para adicionar dados
    function addData() {
      const temp = parseFloat(document.getElementById('tempInput').value);
      const like = parseInt(document.getElementById('likeInput').value);
      data.push({ temp, like });
      document.getElementById('output').innerText = "Dados adicionados!";
    }

    // Variável para armazenar o modelo treinado (média simples)
    let threshold = null;

    // Função para treinar o "modelo"
    function trainModel() {
      // Calcula a média das temperaturas onde o usuário gostou do sorvete
      const likedTemps = data.filter(d => d.like === 1).map(d => d.temp);
      if (likedTemps.length === 0) {
        document.getElementById('output').innerText = "Adicione dados positivos para treinar!";
        return;
      }
      threshold = likedTemps.reduce((a, b) => a + b, 0) / likedTemps.length;
      document.getElementById('output').innerText = `Modelo treinado! Temperatura média de gosto: ${threshold.toFixed(1)}°C`;
    }

    // Função para prever se alguém vai gostar do sorvete
    function predict() {
      const temp = parseFloat(document.getElementById('predictInput').value);
      if (threshold === null) {
        document.getElementById('output').innerText = "Treine o modelo primeiro!";
        return;
      }
      const result = temp >= threshold ? "Provavelmente SIM" : "Provavelmente NÃO";
      document.getElementById('output').innerText = `Com ${temp}°C: ${result}`;
    }