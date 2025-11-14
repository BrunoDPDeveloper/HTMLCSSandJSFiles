function calcularIMC()
{
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoDiv = document.getElementById('resultado');

    if(isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0)
    {
        resultadoDiv.innerHTML = "<p style= 'color: red;'> Por favor insira peso e altura válidos.</p>"
        return;
    }

    const imc = peso / Math.pow(altura, 2);

    const imcFormatado = imc.toFixed(2);

    const classificacao = classificarIMC(imc);

    resultadoDiv.innerHTML = `
    <p>Seu IMC é: <strong>${imcFormatado}</strong></p>
    <p>Classificação: <strong>${classificacao}</strong></p>
    `;
}

function classificarIMC(imc)
{
    if(imc <18.5)
    {
        return "Magreza";
    }

    else if (imc <24.9)
    {
        return "Peso normal";
    }
      else if (imc <29.9)
    {
        return "Sobrepeso";
    }
       else if (imc <39.9)
    {
        return "Obesidade";
    }
    else{
        return "Obesidade grave";
    }
}