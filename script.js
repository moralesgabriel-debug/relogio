document.addEventListener('DOMContentLoaded', () => {
    // Data de nascimento: 14/06/2010
    const dataNascimento = new Date('2010-06-14T00:00:00');
    
    const relogioElemento = document.getElementById('relogio-vida');

    function atualizarRelogio() {
        const agora = new Date();
        const diferenca = agora - dataNascimento;

        // Calcula anos, meses, dias, horas, minutos e segundos
        const segundosTotais = Math.floor(diferenca / 1000);
        const minutosTotais = Math.floor(segundosTotais / 60);
        const horasTotais = Math.floor(minutosTotais / 60);
        const diasTotais = Math.floor(horasTotais / 24);
        
        const anos = Math.floor(diasTotais / 365.25); // Considera anos bissextos
        const meses = Math.floor((diasTotais % 365.25) / 30.44); // Média de dias por mês
        const dias = Math.floor((diferenca / (1000 * 60 * 60 * 24)) % 30.44);
        const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
        const segundos = Math.floor((diferenca / 1000) % 60);

        relogioElemento.innerHTML = `
            Você já viveu... <br>
            <span>${anos}</span> anos, <br>
            <span>${meses}</span> meses, <br>
            <span>${dias}</span> dias, <br>
            <span>${horas}</span> horas, <br>
            <span>${minutos}</span> minutos, <br>
            <span>${segundos}</span> segundos.
        `;
    }

    // Chama a função pela primeira vez para exibir o relógio imediatamente
    atualizarRelogio();
    // Atualiza o relógio a cada 1 segundo (1000 milissegundos)
    setInterval(atualizarRelogio, 1000);
});