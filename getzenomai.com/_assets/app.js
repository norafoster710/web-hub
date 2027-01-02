const stories = [
  [
    "Fitness",
    5,
    "How to Make Your First Run of 2027 Feel Easy",
    "Leave enough in the tank to want a second outing.",
    "Choose a familiar loop with a shortcut home. Walk the first block, then jog to a landmark you can already see. Walk again until you feel ready to run. Skip the pace display and pay attention to whether you could chat with a friend.",
    "On the way back, note where you felt most comfortable. Use that stretch as the starting point for your next run."
  ],
  [
    "Strength",
    9,
    "The Two-Day Dumbbell Plan for Busy Weeks",
    "A simple way to put two lifting dates on your calendar.",
    "Pick two nonconsecutive days and reserve a short block on each. On the first day, pair a squat to a bench with a supported dumbbell row. On the second, pair a hip hinge with a wall push-up. Rehearse each movement unloaded.",
    "Start with one comfortable round. Write down what you did and how it felt before you decide whether to add another round next time."
  ],
  [
    "Nutrition",
    14,
    "Build a Week of Lunches From One Grocery Bag",
    "Give a handful of staples a second act.",
    "Buy a sturdy green, a crunchy vegetable, a can of beans, tortillas and a lemon. Add a grain you already like. For your first lunch, fold beans, shredded greens and sliced peppers into a wrap with a squeeze of lemon.",
    "For the next lunch, layer the same vegetables over the grain. Mash some beans with olive oil and lemon for a creamy dressing. Pack the dressing separately to keep the peppers crisp."
  ],
  [
    "Mindfulness",
    4,
    "A Five-Minute Reset Between Meetings",
    "Make the gap between calls feel like a real break.",
    "Close the last meeting window. Spend a minute writing down the one thing you need to remember. Then turn away from the screen and find three details in the room that you missed this morning.",
    "Listen for the farthest sound you can hear. Let your shoulders settle as you breathe normally. Use the last minute to name the first question you want to ask on your next call."
  ],
  [
    "Fitness",
    24,
    "Try This Full-Body Circuit on Your Next Gym Day",
    "Use one small corner of the gym.",
    "Find an open wall and a stable bench. Alternate a few slow sit-to-stands with wall push-ups, then walk a short loop. Keep the range of motion comfortable and rest whenever you need to.",
    "If you repeat the circuit, change just one detail. Try a slower return to the bench or a slightly longer walk. Stop if anything hurts."
  ],
  [
    "Nutrition",
    25,
    "The Breakfast Smoothie Worth Getting Up For",
    "Strawberries and oats do the heavy lifting.",
    "Blend a handful of frozen strawberries with half a banana, a spoonful of rolled oats and a generous scoop of plain yogurt. Add milk a splash at a time until the blades move freely.",
    "Taste before you sweeten. Tart berries like a little extra banana. Very ripe berries take well to a squeeze of lime and a few mint leaves."
  ],
  [
    "Mindfulness",
    10,
    "What Happens When You Walk Without Headphones?",
    "A quieter way to explore your usual route.",
    "Take the same ten-minute walk twice this week. On the first outing, notice the places where the sound changes. A hedge might soften traffic noise. A narrow street might amplify your footsteps.",
    "On the second walk, look for a detail at each of those places. When your mind jumps to work, bring it back to the next sound. Choose one landmark to revisit."
  ],
  [
    "Strength",
    0,
    "How to Pick Your First Barbell Weight",
    "Start with a movement you already know.",
    "Bars vary in weight. Ask the floor staff to identify the lightest training bar and show you how the rack works. Practice with a dowel first and get feedback on the movement before you load it.",
    "Choose a load that lets you repeat the same smooth movement with room to spare. Record the bar weight separately from the plates so you can recreate the setup in another gym."
  ],
  [
    "Sleep",
    15,
    "A Better Bedtime Starts Before You Get Into Bed",
    "Move tomorrow’s to-do list out of the bedroom.",
    "Before you start winding down, write a short parking list for tomorrow. Give each unfinished task one next action. Put the list somewhere you will see it in the morning.",
    "Set out your keys and breakfast bowl. Dim the lights and pick a familiar, quiet activity. After a few evenings, keep the part of the routine that felt easiest to repeat."
  ],
  [
    "Gear",
    23,
    "What to Look for in an Everyday Running Shoe",
    "Bring your usual socks and a little patience.",
    "Try both shoes. Check that your toes can spread, your heels feel secure and the upper stays comfortable as you bend your foot. Walk, turn and jog a few steps if the shop allows it.",
    "Compare two pairs over the same short route. Pay attention to rubbing and pressure points. Ask about the return window before you take a new pair outside."
  ],
  [
    "Health",
    2,
    "The Get Zen Om Guide to a Healthier Week",
    "Four small habits to take into the new year.",
    "Start with a walk you can fit between commitments. Pick one lunch you could make twice and buy the ingredients on the way home. Set aside a few minutes after work to put your phone down and change gears.",
    "Finish the day by writing down tomorrow’s first task. At the end of the week, circle the habit you returned to without a reminder. Build next week around that one."
  ],
  [
    "Fitness",
    12,
    "How to Fit Strength Training Into a Packed Schedule",
    "A short session starts with a smaller shopping list of exercises.",
    "Look at your calendar for a gap that already exists. Count the minutes you actually have after changing clothes and getting to the gym. Choose two familiar exercises that use the same equipment.",
    "Spend the first few minutes warming up. Alternate the two movements with generous breaks, finishing in time to put everything away. Use the weekly planner to see how those short visits add up."
  ]
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('.menu');
function toggleMenu(open) {
  $('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
$('#nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});

const modal = $('dialog');
const content = $('#body');
const storageKey = 'get-zen-om-reading';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
  saved = new Set(ids.filter(id => Number.isInteger(id) && stories[id]));
} catch {}
function show(title, html) {
  $('#modal-title').textContent = title;
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $('.close').focus();
}
$('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal && e.target === e.currentTarget) {
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
}};
function story(id, back) {
  const [category,photo,title,intro,first,last] = stories[id];
  show(title, '<img alt="" src="./_assets/photo-'+photo+'.svg"><small>'+category+' / Get Zen Om Editors</small><p><strong>'+intro+'</strong></p><p>'+first+'</p><p>'+last+'</p><button class="btn" id="save"></button><span role="status"></span>');
  const button = $('#save');
  function label() {
    button.textContent = saved.has(id) ? 'Remove from saved' : 'Save story';
    button.setAttribute('aria-pressed', saved.has(id));
  }
  label();
  button.onclick = () => {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    label();
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); }
    catch { $('#body [role=status]').textContent = ' Changes last only on this page.'; }
  };
  if (back) {
    const prev = document.createElement('button');
    prev.textContent = '← Back to list';
    prev.onclick = back;
    content.prepend(prev);
  }
}
all('[data-story]').forEach(a => a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  story(Number(a.dataset.story));
});
function matches(item, term) {
  return term.toLowerCase().trim().split(/\s+/).every(word => item.join(' ').toLowerCase().includes(word));
}
function list(mode, query = '') {
  const search = mode === 'Search';
  show(mode+' stories', (search ? '<input type="search" aria-label="Search stories" placeholder="Search by topic or keyword">' : '')+'<p role="status"></p><div id="results"></div>');
  function render() {
    const results = $('#results');
    results.replaceChildren();
    stories.forEach((item,id) => {
      if (!(search ? matches(item, query) : saved.has(id))) return;
      const button = document.createElement('button');
      button.className = 'result';
      button.innerHTML = '<img src="./_assets/photo-'+item[1]+'.svg" alt="">'+item[2];
      button.onclick = () => story(id, () => list(mode,query));
      results.append(button);
    });
    const count = results.childElementCount;
    $('#body [role=status]').textContent = count ? count+(count===1?' story':' stories') : search ? 'No matches. Try “walk” or “strength”.' : 'Open an article and select Save story to add it here.';
  }
  if (search) {
    const input = $('#body input');
    input.value = query;
    input.oninput = () => { query = input.value; render(); };
    input.focus();
  }
  render();
}
all('[data-action]').forEach(button => button.onclick = () => list(button.dataset.action));

if ($('.library')) {
  const filter = $('select');
  const input = $('.library input');
  filter.value = new URLSearchParams(location.search).get('topic') || '';
  if (filter.selectedIndex < 0) filter.selectedIndex = 0;
  function refresh() {
    let count = 0;
    all('.grid article').forEach((el,i) => {
      el.hidden = Boolean(filter.value && stories[i][0] !== filter.value) || !matches(stories[i], input.value);
      if (!el.hidden) count++;
    });
    $('.library [role=status]').textContent = count ? count+(count === 1?' story':' stories') : 'No matches. Try a different topic or keyword.';
  }
  input.oninput = filter.onchange = refresh;
  refresh();
  const deepLink = () => {
    const match = location.hash.match(/^#story-(\d+)$/);
    if (match && stories[+match[1]]) story(+match[1]);
  };
  deepLink();
  window.addEventListener('hashchange',deepLink);
}
if ($('.cover')) {
  const feature = $('.cover a');
  const original = feature.innerHTML;
  const ids = [10,11,9];
  let index = 0;
  all('.arrows button').forEach((btn,i) => btn.onclick = () => {
    index = (index + (i ? 1 : -1) + ids.length) % ids.length;
    const id = ids[index];
    const [cat,p,title,desc] = stories[id];
    feature.dataset.story = id;
    feature.href = 'explore.html#story-'+id;
    feature.innerHTML = index ? '<img src="./_assets/photo-'+p+'.svg" alt=""><small>'+cat+'</small><h1>'+title+'</h1><p>'+desc+'</p><small>By Get Zen Om Editors</small><time>Dec '+(id===9?29:28)+', 2026</time>' : original;
    $('.arrows span').textContent = (index+1)+' / 3';
  });
  const tabs = all('[role=tab]');
  tabs.forEach((tab,i) => {
    tab.onclick = () => tabs.forEach(t => {
      t.setAttribute('aria-selected', t === tab);
      t.tabIndex = t === tab ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
    });
    tab.onkeydown = e => {
      const next = {ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    };
  });
  tabs[0].click();
  const days = $('#days'), minutes = $('#mins');
  days.oninput = minutes.oninput = () => {
    $('#daysOut').value = days.value;
    $('#minsOut').value = minutes.value;
    $('#total').textContent = days.value * minutes.value + ' min / week';
  };
  days.oninput();
  all('details').forEach(item => item.ontoggle = () => {
    if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
  });
}
