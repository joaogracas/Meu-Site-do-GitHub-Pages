// 9.18 - Banner Rotativo

// Array com os banners que serão exibidos e um índice para saber qual está ativo
var banners = ["img/tecnologiaa.jpg", "img/banner-promocional.jpg", "img/banner-promocional2.jpg", "img/banner-promocional3.jpg"];
var bannerAtual = 0;

function trocaBanner() {
    bannerAtual = (bannerAtual + 1) % banners.length;
    document.querySelector('.banner-destaque img').src = banners[bannerAtual];
}

// Troca o banner a cada 4 segundos
var timer = setInterval(trocaBanner, 4000);

// Exercício avançado: botão de pause/play
var controle = document.querySelector('.pause');

controle.onclick = function() {
    if (controle.className == 'pause') {
        clearInterval(timer);
        controle.className = 'play';
    } else {
        timer = setInterval(trocaBanner, 4000);
        controle.className = 'pause';
    }

    return false;
};
