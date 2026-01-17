/**
 * SISTEMA DE CARREGAMENTO DE IMAGENS - Great Machines
 * 
 * Ordem de prioridade de imagens:
 * 1. Campo "imagem" em data.json (maior confiabilidade - URLs diretas de Unsplash, Pixabay, etc)
 * 2. Meta tags og:image da reportagem (link_reportagem)
 * 3. Primeira imagem encontrada no site do artigo
 * 4. Múltiplas APIs de fallback: Pixabay → Pexels → Unsplash
 * 5. Placeholder SVG com nome do carro
 * 
 * Para adicionar uma imagem específica:
 * - Adicionar campo "imagem": "https://..." ao objeto do carro em data.json
 * 
 * Fontes recomendadas de imagens gratuitas de carros:
 * - Unsplash: https://unsplash.com/napi/search/photos?query=car%20model
 * - Pixabay: https://pixabay.com/ (necessita API key)
 * - Pexels: https://pexels.com/ (necessita API key)
 */

let container = document.querySelector('.container');
let data = [];
let lastQuery = '';

// Utility: escape texto para uso em regex
function escapeRegExp(string) {
    return String(string).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Realça as partes do texto que casam com o termo (wrap em <mark>)
function highlight(text, query) {
    if (!query) return text;
    try {
        const re = new RegExp('(' + escapeRegExp(query) + ')', 'ig');
        return String(text).replace(re, '<mark>$1</mark>');
    } catch (e) {
        return text;
    }
}

async function loadData() {
    if (data.length === 0) {
        // Busca o arquivo na mesma pasta onde o index.html está
        const resultado = await fetch('data.json'); 
        data = await resultado.json();
    }
    return data;
}

async function iniciarPesquisa(queryParam) {
    const input = document.getElementById('busca') || document.querySelector('header input');
    const raw = typeof queryParam === 'string' ? queryParam : (input ? input.value : '');
    const query = raw.trim().toLowerCase();
    lastQuery = query;

    await loadData();

    let resultados = [];
    if (query === '') {
        resultados = data;
    } else {
        resultados = data.filter(item => {
            const carro = item.carro ? String(item.carro).toLowerCase() : '';
            const descr = item.descrição ? String(item.descrição).toLowerCase() : '';
            const ano = item.ano ? String(item.ano) : '';
            return (
                carro.includes(query) ||
                descr.includes(query) ||
                ano.includes(query)
            );
        });
    }

    renderizarCards(resultados, query);
}

function renderizarCards(dataArray, query) {
    container.innerHTML = '';

    if (!dataArray || dataArray.length === 0) {
        const msg = document.createElement('p');
        msg.textContent = 'Nenhum resultado encontrado.';
        container.appendChild(msg);
        return;
    }

    for (let item of dataArray) {
        const article = document.createElement('article');
        article.classList.add('card');

        const title = highlight(item.carro || '', query);
        const year = highlight(String(item.ano || ''), query);
        const desc = highlight(item.descrição || '', query);
        const link = item.link_reportagem || '#';

        // imagem será carregada assincronamente; colocamos placeholder inicial (SVG)
        const figure = document.createElement('figure');
        figure.classList.add('card-figure');

        const img = document.createElement('img');
        img.classList.add('card-image');
        img.alt = item.carro ? `${item.carro} — imagem` : 'Imagem do veículo';
        img.dataset.source = link; // para referência
        img.src = placeholderDataURL(item.carro || 'Veículo');
        // melhorar performance e estabilidade de layout
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 1200; // corresponde ao placeholder SVG default
        img.height = 600;

        // figcaption/atribuição para acessibilidade e referência da fonte
        const caption = document.createElement('figcaption');
        caption.classList.add('image-attribution');
        const captionId = 'cap-' + Math.random().toString(36).slice(2, 9);
        caption.id = captionId;
        let sourceName = 'Fonte';
        try {
            if (link && link !== '#') sourceName = new URL(link).hostname.replace(/^www\./, '');
        } catch (e) {
            sourceName = 'Fonte';
        }
        // usar escapeHtml para evitar injeções, e adicionar rel noopener
        caption.innerHTML = `Imagem: <a href="${link}" target="_blank" rel="noopener noreferrer">${escapeHtml(sourceName)}</a>`;
        // ligar imagem à legenda para leitores de ecrã
        img.setAttribute('aria-describedby', captionId);

        figure.appendChild(img);
        figure.appendChild(caption);

        article.appendChild(figure);
        const content = document.createElement('div');
        content.classList.add('card-content');
        content.innerHTML = `
        <h2>${title}</h2>
        <p>${year}</p>
        <p>${desc}</p>
        <a href="${link}" target="_blank">Leia mais</a>
        `;

        article.appendChild(content);

        container.appendChild(article);

        // se `imagem` estiver definido em data.json, usa como fonte direta (mais confiável)
        if (item.imagem) {
            img.src = item.imagem;
            // Tratamento de erro se a URL não carregar
            img.onerror = () => {
                console.warn(`Imagem quebrada para ${item.carro}: ${item.imagem}. Tentando alternativa...`);
                resolveImageForArticle(item.carro, link).then(url => {
                    if (url) img.src = url;
                }).catch(() => {});
            };
        } else {
            // inicia busca da imagem em background (não bloqueante) - busca via Wikipedia
            resolveImageForArticle(item.carro, link).then(url => {
                if (url) {
                    img.src = url;
                    // Tratamento de erro também para fallback
                    img.onerror = () => {
                        console.warn(`Imagem fallback quebrada para ${item.carro}: ${url}.`);
                    };
                }
            }).catch(() => {
                // se erro, mantemos placeholder
            });
        }
    }
}

// simples cache para evitar múltiplos fetches do mesmo link
const imageCache = new Map();

// cria um placeholder SVG inline com o nome do carro (data URI)
function placeholderDataURL(text) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600' viewBox='0 0 1200 600'><rect width='100%' height='100%' fill='%23252525'/><text x='50%' y='50%' font-family='Quicksand, Arial, sans-serif' font-size='36' fill='%23cccccc' dominant-baseline='middle' text-anchor='middle'>${escapeHtml(text)}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Busca imagem com prioridade em Wikipedia (muito mais precisa para modelos de carros)
async function resolveImageForArticle(carroNome, linkReportagem) {
    const cacheKey = `img_${carroNome}`;
    if (imageCache.has(cacheKey)) return imageCache.get(cacheKey);

    try {
        // ESTRATÉGIA 1: Wikipedia API (Muito precisa para modelos de carros)
        // Buscamos pelo nome exato do carro na Wikipedia em Português
        const wikiUrl = `https://pt.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(carroNome)}&prop=pageimages&format=json&pithumbsize=1000&origin=*`;
        
        let response = await fetch(wikiUrl, { signal: AbortSignal.timeout(3000) });
        let data = await response.json();
        let pages = data.query.pages;
        let pageId = Object.keys(pages)[0];

        if (pageId !== "-1" && pages[pageId].thumbnail) {
            const imgUrl = pages[pageId].thumbnail.source;
            imageCache.set(cacheKey, imgUrl);
            return imgUrl;
        }

        // ESTRATÉGIA 2: Tentar Wikipedia em inglês (mais artigos de carros)
        const wikiUrlEn = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(carroNome)}&prop=pageimages&format=json&pithumbsize=1000&origin=*`;
        
        response = await fetch(wikiUrlEn, { signal: AbortSignal.timeout(3000) });
        data = await response.json();
        pages = data.query.pages;
        pageId = Object.keys(pages)[0];

        if (pageId !== "-1" && pages[pageId].thumbnail) {
            const imgUrl = pages[pageId].thumbnail.source;
            imageCache.set(cacheKey, imgUrl);
            return imgUrl;
        }

        // ESTRATÉGIA 3: Wikimedia Commons como fallback
        const wikiMediaUrl = await buscarImagemWikimedia(carroNome);
        if (wikiMediaUrl) {
            imageCache.set(cacheKey, wikiMediaUrl);
            return wikiMediaUrl;
        }

        // ESTRATÉGIA 4: Fallback refinado para Unsplash
        const refinedQuery = `${carroNome} car exterior front view`;
        const fallbackUrl = `https://source.unsplash.com/1200x800/?${encodeURIComponent(refinedQuery)}`;
        imageCache.set(cacheKey, fallbackUrl);
        return fallbackUrl;

    } catch (e) {
        console.warn(`Erro ao buscar imagem para ${carroNome}:`, e);
        return null;
    }
}

// Busca imagem via Wikimedia Commons como fallback
async function buscarImagemWikimedia(carName) {
    try {
        const searchTerm = `${carName} car automobile`;
        const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&srnamespace=6&format=json&origin=*`;
        
        const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
        if (!response.ok) return null;

        const data = await response.json();
        if (data.query?.search && data.query.search.length > 0) {
            const fileName = data.query.search[0].title;
            return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=1200`;
        }
    } catch (e) {
        return null;
    }
}

// Debounce helper
function debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Wire up events
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('busca') || document.querySelector('header input');
    const btn = document.getElementById('botao-busca');

    if (input) {
        // busca ao digitar com debounce
        input.addEventListener('input', debounce(() => iniciarPesquisa(), 300));
    }

    if (btn) {
        // ainda permite buscar via botão
        btn.addEventListener('click', () => iniciarPesquisa());
    }

    // mostra todos por padrão
    iniciarPesquisa('');
});