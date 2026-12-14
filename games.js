const db = [
  {
    name: 'retrobowl',
    display: 'RETRO BOWL',
    color: 'rgb(0, 128, 0)',
    color2: 'rgba(0, 128, 0, 0.7)',
    src: '../Virtual/aGAMES-db/18etrobowl/index.html'
  }, {
    name: 'cookieclicker',
    display: 'COOKIE CLICKER',
    color: 'rgb(0, 0, 255)',
    color2: 'rgba(0, 0, 255, 0.7)',
    src: '../Virtual/aGAMES-db/3ookieclicker/3ookieclicker/index.html'
  }, {
    name: 'bitlife',
    display: 'BITLIFE',
    color: 'rgb(255, 165, 0)',
    color2: 'rgba(255, 165, 0, 0.7)',
    src: '../Virtual/aGAMES-db/2itlife/index.html'
  }, {
    name: 'basketrandom',
    display: 'BASKET RANDOM',
    color: 'rgb(128, 128, 128)',
    color2: 'rgba(128, 128, 128, 0.7)',
    src: '../Virtual/aGAMES-db/2asketrandom/index.html'
  }, {
    name: '2048',
    display: '2048',
    color: 'rgb(255, 255, 0)',
    color2: 'rgba(255, 255, 0, 0.7)',
    src: '../Virtual/aGAMES-db/b048/index.html'
  }, {
    name: 'maskedforces',
    display: 'MASKED FORCES',
    color: 'rgb(128, 128, 128)',
    color2: 'rgba(128, 128, 128, 0.7)',
    src: '../Virtual/aGAMES-db/13askedforces/index.html'
  }, {
    name: 'fnaf2',
    display: "FIVE NIGHTS AT FREDDY'S 2",
    color: 'rgb(255, 0, 0)',
    color2: 'rgba(255, 0, 0, 0.7)',
    src: '../Virtual/aGAMES-db/6naf2/index.html'
  }, {
    name: 'eaglercraft-1-8-8',
    display: 'EAGLERCRAFT 1.8.8',
    color: 'rgb(255, 255, 255)',
    color2: 'rgba(255, 255, 255, 0.7)',
    src: '../Virtual/aGAMES-db/5aglercraft-1-8-8/index.html'
  }, {
    name: 'fnaf4',
    display: "FIVE NIGHTS AT FREDDY'S 4",
    color: 'rgb(255, 0, 0)',
    color2: 'rgba(255, 0, 0, 0.7)',
    src: '../Virtual/aGAMES-db/6naf4/index.html'
  }, {
    name: 'fnaf3',
    display: "FIVE NIGHTS AT FREDDY'S 3",
    color: 'rgb(0, 255, 0)',
    color2: 'rgba(0, 255, 0, 0.7)',
    src: '../Virtual/aGAMES-db/6naf3/index.html'
  }, {
    name: 'eaglercraft-26-2',
    display: 'EAGLERCRAFT 26.2',
    color: 'rgb(255, 255, 255)',
    color2: 'rgba(255, 255, 255, 0.7)',
    src: '../Virtual/aGAMES-db/5aglercraft-26-2/index.html'
  }
];

db.forEach((game, i) => {
  document.querySelector('.all').innerHTML += `
    <div class="gcoin g-${i}" onclick="window.open('${game.src}', '_self')">
      <img src="images/${game.name}.png" class="igcoin">
      <p class="pgcoin">${game.display}</p>
    </div>
  `;

  document.querySelector('.coins').innerHTML += `
    .g-${i}:hover {
      box-shadow: 0px 0px 5px 5px ${game.color}, inset 0px 0px 3px 3px ${game.color};
      border-color: ${game.color};
    } .g-${i} {
      margin-right: 20px;
      border-color: ${game.color2};
      box-shadow: 0px 0px 1px 1px ${game.color2}, inset 0px 0px 1px 1px ${game.color2};
      border-radius: 12px;
      border-style: solid;
      border-width: 2px;
    }
  `;
});

localStorage.setItem('CookieClickerLang', 'EN')