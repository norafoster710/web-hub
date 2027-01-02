const stories = [
  [
    3,
    "How to make your living room feel warm and inviting",
    "A softer room starts with the way you arrange the furniture you already own.",
    "Sit in the seat you use most. What catches your eye first? If it’s the blank side of a cabinet, try turning the chair toward the window or the people across from you. Bring the front feet of the chairs onto the rug to pull the conversation area together.",
    "At dusk, switch off the overhead light. Move a lamp close enough to read by and place a second one across the room at a different height. Finish with one soft texture within reach, like a cotton throw over the arm of the sofa."
  ],
  [
    1,
    "The colorful lunch bowl you’ll want on repeat",
    "Crisp greens, creamy beans and a bright lemon dressing make a quick lunch for two.",
    "Whisk two tablespoons of olive oil with a tablespoon of lemon juice, a teaspoon of mustard and a pinch of salt. Toss half the dressing with a drained can of chickpeas while you slice the vegetables.",
    "Divide two handfuls of greens between bowls. Add the beans, sliced cucumber, tomatoes and a handful of shredded red cabbage. Spoon over the remaining dressing and finish with toasted pumpkin seeds. Packing lunch? Carry the greens separately."
  ],
  [
    2,
    "A slow weekend on the Italian coast",
    "Trade a packed itinerary for a harbor walk, a long lunch and an afternoon by the water.",
    "Choose a single coastal town with a walkable center. Spend the first morning following the waterfront before the day boats arrive, then head one street inland for coffee and a pastry. Mark a shady bench for the walk back.",
    "On day two, pick one neighboring village. Check the last return ferry before setting off and leave a sailing in reserve. If the water is rough, stay put and take the long route up to the nearest viewpoint."
  ],
  [
    0,
    "A morning ritual before the first notification",
    "Give your coffee time to brew and your thoughts a few minutes to wander.",
    "Before bed, put a mug and a pencil next to the kettle. Leave your phone charging beyond arm’s reach. In the morning, open the curtains and start the coffee before checking the news.",
    "While you wait, write down the one thing that would make today easier. It might be thawing dinner or moving a meeting. Do the smallest part of that task before opening your inbox."
  ],
  [
    4,
    "Build a capsule wardrobe from your own closet",
    "Start with three pieces you wear all the time and find the combinations hiding in plain sight.",
    "Lay out your favorite trousers, a shirt and a jacket. Pick a second top that works with both layers, then change the shoes. Photograph each combination in the same mirror so you can compare proportions.",
    "Repeat for a week. Keep notes on what actually made it out the door. If several outfits need the same missing piece, borrow one for a test run before buying."
  ],
  [
    3,
    "A beginner’s guide to greener windowsills",
    "Map the light in your home before deciding where your next houseplant should live.",
    "Look at the same windowsill at breakfast, lunch and late afternoon. Make a note of when a sharp shadow appears. A sheer curtain can soften strong afternoon sun for plants that prefer indirect light.",
    "Group pots by watering needs. Check the soil with a finger before reaching for the watering can and empty the saucer afterward. Rotate the pots a quarter turn when growth starts leaning toward the glass."
  ],
  [
    5,
    "What deserves a spot on your bathroom shelf?",
    "A small edit makes the products you reach for every day easier to find.",
    "Take everything off the shelf and wipe it dry. Check each label for storage instructions and the open-jar symbol showing how long the product lasts after opening. Set aside anything that has changed in smell or texture.",
    "Return daily items in the order you use them. Store backups in a dry cupboard away from steam. Write the opening month on each new bottle with a fine marker."
  ],
  [
    7,
    "How to start a book club that keeps meeting",
    "A short first read and a standing date take the pressure off the host.",
    "Invite a handful of friends to meet on the same evening each month. Begin with a short story everyone can borrow. Ask each person to bring a sentence that stayed with them.",
    "Read the sentences aloud before discussing the ending. Leave ten minutes to choose the next story and a new host. Anyone who missed the reading can still listen and help pick the next title."
  ],
  [
    6,
    "Seven minutes of movement between meetings",
    "A simple way to fit a change of pace into a desk-heavy afternoon.",
    "Set a timer for seven minutes and clear a comfortable path. Spend two minutes walking slowly, letting your arms swing naturally. For the next three, alternate easy steps with gentle shoulder rolls.",
    "Use the last two minutes to slow down and settle back into your chair. Keep the range comfortable and skip any movement that hurts. Try scheduling the break before a call that usually runs long."
  ],
  [
    2,
    "Pack light for a lakeside getaway",
    "A compact packing list for cool mornings, muddy paths and the ride back.",
    "Pack a quick-drying base layer, a warm overshirt and a rain shell. Wear the bulkiest shoes on the way out. Tuck a spare pair of socks into a dry bag with your return ticket.",
    "Keep water, a snack and a paper map in an outside pocket. Check local trail conditions before leaving and bring a separate bag for damp clothing on the way home."
  ],
  [
    3,
    "The kitchen counter reset that lasts",
    "Give everyday tools a permanent place and reclaim a clear stretch of worktop.",
    "Clear a space wide enough for your largest cutting board. Make a simple meal and notice which tools you reach for twice. Those are the first candidates for the drawer below the board.",
    "Keep a shallow tray near the stove for frequently used seasonings, away from direct heat. At the end of the week, return anything untouched to the pantry."
  ],
  [
    0,
    "A quieter way to wind down on Sunday",
    "A notebook, a short list and a little empty space can ease the transition into Monday.",
    "Fold a sheet of paper in half. On the left, capture everything pulling at your attention. On the right, copy only the tasks that truly need to happen tomorrow.",
    "Prepare one physical thing for the morning, like a packed bag. Close the notebook and spend the remaining time on something with a natural ending, such as a chapter or a favorite album."
  ]
];
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => {
  $('nav').classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
};

const params = new URLSearchParams(location.search);
const topics = all('.tiles a').map(a => a.textContent);
const savedOnly = params.has('saved');
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('drraia') || '[]')); } catch {}
const input = $('.filters input');
const select = $('select');
function filter() {
  if (!input) return;
  const query = input.value.trim().toLowerCase();
  let count = 0;
  all('article').forEach(row => {
    const id = Number(row.dataset.id);
    const matches = (!savedOnly || saved.has(id)) &&
      (!select.value || select.value === row.dataset.topic) &&
      [topics[stories[id][0]], ...stories[id].slice(1)].join(' ').toLowerCase().includes(query);
    row.hidden = !matches;
    if (matches) count++;
  });
  $('#status').textContent = count ? (query || select.value || savedOnly ? count + (count === 1 ? ' story' : ' stories') : '') :
    savedOnly && !saved.size ? 'No saved stories yet. Bookmark a story to keep it here.' : 'No matches. Try another word or choose All topics.';
}
function refresh() {
  all('[data-save]').forEach(button => {
    const active = saved.has(Number(button.dataset.save));
    button.setAttribute('aria-pressed', active);
    const label = active ? 'Remove from saved' : 'Save story';
    button.setAttribute('aria-label', label);
    if (!button.querySelector('svg')) button.textContent = label;
  });
  filter();
}
const dialog = $('dialog');
$('#close').onclick = () => dialog.close();
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-save')) {
    const id = Number(button.dataset.save);
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem('drraia',JSON.stringify([...saved])); } catch {}
    refresh();
  }
  if (button.hasAttribute('data-read')) {
    const id = Number(button.dataset.read);
    const [topic,title,description,...body] = stories[id];
    $('#reader').innerHTML = `<img alt="" src="./_assets/story${id}.svg"><b>${topics[topic]}</b><h1 id="reader-title">${title}</h1><strong>${description}</strong>${body.map(p=>'<p>'+p+'</p>').join('')}<button data-save="${id}"></button>`;
    refresh();
    dialog.showModal();
    dialog.scrollTop = 0;
  }
});
if (input) {
  input.value = params.get('q') || '';
  select.value = topics[params.get('topic')] ? params.get('topic') : '';
  if (savedOnly) $('#library h2').textContent = 'Saved stories';
  input.oninput = select.onchange = filter;
  refresh();
  let offset = 0, headline = 4;
  all('[data-story]').forEach(btn => btn.onclick = () => {
    offset = (offset + Number(btn.dataset.story) + stories.length) % stories.length;
    all('.hero button').forEach((card,i) => {
      const id = (offset+i)%stories.length;
      card.dataset.read = id;
      card.querySelector('img').src = './_assets/story'+id+'.svg';
      card.querySelector('b').textContent = topics[stories[id][0]];
      card.querySelector('strong').textContent = stories[id][1];
    });
  });
  all('[data-headline]').forEach(btn => btn.onclick = () => {
    headline = (headline + Number(btn.dataset.headline) + stories.length) % stories.length;
    $('.trend [data-read]').dataset.read = headline;
    $('.trend [data-read]').textContent = stories[headline][1];
  });
  const tabs = all('[role=tab]');
  const ideas = ['Take a walk around the neighborhood after lunch.', 'Keep a paperback beside your favorite chair.', 'Put your phone away and write a page in your journal.'];
  function calculate() {
    const [m,d] = all('[type=range]').map(el=>Number(el.value));
    $('#mins').value = m;
    $('#days').value = d;
    const time = m*d;
    $('#total').value = (time>=60 ? Math.floor(time/60)+'h ' : '') + time%60 + 'm to ' + $('[aria-selected=true]').textContent.toLowerCase() + ' each week';
  }
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      tabs.forEach(t => {
        t.setAttribute('aria-selected',t===tab);
        t.tabIndex = t===tab ? 0 : -1;
      });
      $('#routine').textContent = ideas[i];
      calculate();
    };
    tab.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next = tabs[(i+(e.key==='ArrowRight'?1:2))%3];
      next.click();
      next.focus();
    };
  });
  tabs[0].click();
  all('[type=range]').forEach(el => el.oninput = calculate);
  all('details').forEach(item => item.ontoggle = () => {
    if (item.open) all('details').forEach(other => { if (other!==item) other.open=false; });
  });
}
const searchForm = $('form');
searchForm.addEventListener('submit', event => {
  if (!searchForm.elements.q.getClientRects().length) {
    event.preventDefault();
    searchForm.classList.add('expanded');
    searchForm.elements.q.focus();
  }
});
searchForm.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    searchForm.classList.remove('expanded');
    searchForm.querySelector('button').focus();
  }
});
document.addEventListener('click', event => {
  if (!searchForm.contains(event.target)) searchForm.classList.remove('expanded');
});
