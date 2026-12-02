const titles = [
    { n: "Bob Esponja", img: "bob-esponja", wiki: "SpongeBob SquarePants", kind: "Desenho", year: "1999", page: "detalhe-moonfall.html" },
    { n: "Ben 10", img: "ben-10", wiki: "Ben 10 (2005 TV series", kind: "Desenho", year: "2005", page: "detalhe-alma-de-cacador.html" },
    { n: "Hora de Aventura", img: "hora-de-aventura", wiki: "Adventure Time", kind: "Série", year: "2010", page: "detalhe-o-protetor.html" },
    { n: "Apenas um Show", img: "apenas-um-show", wiki: "Regular Show", kind: "Série", year: "2010", page: "detalhe-encurralados.html" },
    { n: "O Incrível Mundo de Gumball", img: "gumball", wiki: "The Amazing World of Gumball", kind: "Série", year: "2011", page: "detalhe-jaula-mental.html" },
    { n: "Os Simpsons", img: "os-simpsons", wiki: "The Simpsons", kind: "Série", year: "1989", page: "detalhe-o-abismo.html" },
    { n: "Tom e Jerry", img: "tom-e-jerry", wiki: "Tom and Jerry", kind: "Clássico", year: "1940", page: "detalhe-lift.html" },
    { n: "Scooby-Doo", img: "scooby-doo", wiki: "Scooby-Doo", kind: "Mistério", year: "1969", page: "detalhe-round-6.html" },
    { n: "Avatar: A Lenda de Aang", img: "avatar-aang", wiki: "Avatar: The Last Airbender", kind: "Aventura", year: "2005", page: "detalhe-stranger-things.html" },
    { n: "Naruto", img: "naruto", wiki: "Naruto", kind: "Anime", year: "2002", page: "detalhe-f1.html" },
 ];

function card(t) {
    return `<article class="movie-card" data-name="${t.n.toLowerCase()}"><a href="${t.page}"><img class="poster" data-wiki="${encodeURIComponent(t.wiki)}" src="img/capas/${t.img}.jpg" alt="${t.n}"><div class="card-info"><h3>${t.n}</h3><p>${t.kind} • ${t.year}</p></div></a></article>`;
}

const trending = document.querySelector('#trending');
const movies = document.querySelector('#movies');
const series = document.querySelector('#seriesCards');
// Cada desenho aparece em apenas uma seção, sem repetir cards na página.
if (trending) trending.innerHTML = titles.slice(0, 4).map(card).join('');
if (movies) movies.innerHTML = titles.slice(4, 7).map(card).join('');
if (series) series.innerHTML = titles.slice(7).map(card).join('');
const search = document.querySelector('#search');
if (search) search.addEventListener('input', () => {
    document.querySelectorAll('.movie-card').forEach(c => { c.style.display = c.dataset.name.includes(search.value.toLowerCase()) ? '' : 'none'; });
});
const btn = document.querySelector('#profileBtn');
const pop = document.querySelector('#profilePop');
if (btn && pop) btn.addEventListener('click', () => pop.classList.toggle('show'));

// Imagens reais: thumbnails oficiais/enciclopédicos via API pública da Wikipédia.
document.querySelectorAll('.poster').forEach(img => {
 const title = img.dataset.wiki;
 fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`)
  .then(r => r.ok ? r.json() : null)
  .then(data => { if (data && data.thumbnail && data.thumbnail.source) img.src = data.thumbnail.source; })
  .catch(() => {});
});