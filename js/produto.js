// Exercício 9.9 - Mostrando o tamanho do produto com JavaScript

// Selecionamos o input do tipo range (pelo atributo name="tamanho")
var inputTamanho = document.querySelector('[name=tamanho]');

// Selecionamos o output que vai mostrar o valor selecionado (name="valortamanho")
var outputTamanho = document.querySelector('[name=valortamanho]');

// Função que atualiza o valor do output com o valor atual do input range
function mostraTamanho() {
    outputTamanho.value = inputTamanho.value;

    // Compatibilidade com IE10: o elemento <output> não é reconhecido
    // corretamente, então também atualizamos o textContent diretamente.
    outputTamanho.textContent = inputTamanho.value;
}

// Sempre que o valor do range mudar (o usuário arrastar o controle),
// a função mostraTamanho é chamada
inputTamanho.oninput = mostraTamanho;

// Também escutamos o evento onchange para dar suporte ao IE10
inputTamanho.onchange = mostraTamanho;

// Chamamos a função uma vez ao carregar a página, para já mostrar
// o valor inicial correto (42) no output
mostraTamanho();

// Exercício extra: levar a cor escolhida para o checkout
// Seleciona o botão "Comprar" (ele guarda o link do checkout no data-checkout)
var botaoComprar = document.querySelector('.comprar');

if (botaoComprar) {
    botaoComprar.addEventListener('click', function (event) {
        event.preventDefault();

        var linkCheckout = botaoComprar.getAttribute('data-checkout');

        // Descobre qual input de cor está marcado no momento
        var corSelecionada = document.querySelector('[name="cor"]:checked');

        if (corSelecionada) {
            // Pega a imagem dentro do label associado a esse input
            var label = document.querySelector('label[for="' + corSelecionada.id + '"]');
            var imagem = label.querySelector('img');

            // O alt da imagem já descreve a cor real do produto
            // (ex: "Produto na cor ciano" -> "ciano")
            // Usamos uma expressão regular (com \s+) em vez de um texto fixo,
            // porque no HTML o alt="Produto na cor X" tem tabulações (\t)
            // entre as palavras, e não espaços comuns — um replace() simples
            // não encontraria esse texto e a cor apareceria "suja" no checkout.
            var nomeCor = imagem.alt.replace(/Produto\s+na\s+cor\s+/i, '').trim();
            var srcImagem = imagem.getAttribute('src');

            // Manda a cor e a imagem escolhidas para o checkout pela URL
            linkCheckout += '?cor=' + encodeURIComponent(nomeCor) +
                '&img=' + encodeURIComponent(srcImagem);
        }

        window.location.href = linkCheckout;
    });
}
