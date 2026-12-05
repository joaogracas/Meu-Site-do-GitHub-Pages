// 10.7 - jQuery na Home

// Painel de Novidades: ao clicar no botão, alterna (mostra/esconde)
// a classe painel-aberto, que exibe os produtos extras,
// e troca o texto do botão entre "Mostrar mais" e "Mostrar menos"
$('.novidades button').click(function() {
    $('.novidades').toggleClass('painel-aberto');

    if ($('.novidades').hasClass('painel-aberto')) {
        $(this).text('Mostrar menos');
    } else {
        $(this).text('Mostrar mais');
    }
});

// Painel de Mais Vendidos: mesma funcionalidade (exercício opcional 6)
$('.mais-vendidos button').click(function() {
    $('.mais-vendidos').toggleClass('painel-aberto');

    if ($('.mais-vendidos').hasClass('painel-aberto')) {
        $(this).text('Mostrar menos');
    } else {
        $(this).text('Mostrar mais');
    }
});
