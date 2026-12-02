// Wiederverwendbares Quiz und Lernkarten für alle Themenseiten.

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initQuiz(el, questions) {
  let order, idx, score, answered;

  function start() {
    order = shuffle(questions);
    idx = 0; score = 0;
    render();
  }

  function render() {
    answered = false;
    if (idx >= order.length) {
      const pct = Math.round((score / order.length) * 100);
      const msg = pct >= 80 ? "Sehr gut! 💪" : pct >= 50 ? "Gut, schau dir die Fehler nochmals an." : "Lies den Lernteil nochmals durch und versuch es erneut.";
      el.innerHTML = `<h3>Geschafft!</h3><p>Du hast <strong>${score} von ${order.length}</strong> Fragen richtig beantwortet (${pct}%).</p><p>${msg}</p>
        <div class="row"><span></span><button class="btn" id="qz-restart">Nochmals</button></div>`;
      el.querySelector("#qz-restart").onclick = start;
      return;
    }
    const item = order[idx];
    el.innerHTML = `<div class="progress">Frage ${idx + 1} von ${order.length}</div>
      <div class="quiz-q">${item.q}</div>
      <div class="quiz-opts">${item.o.map((t, i) => `<button data-i="${i}">${t}</button>`).join("")}</div>
      <div class="feedback" style="display:none"></div>
      <div class="row"><span class="progress">Punkte: ${score}</span><button class="btn" id="qz-next" style="display:none">Weiter →</button></div>`;
    el.querySelectorAll(".quiz-opts button").forEach(b => {
      b.onclick = () => choose(+b.dataset.i);
    });
    el.querySelector("#qz-next").onclick = () => { idx++; render(); };
  }

  function choose(i) {
    if (answered) return;
    answered = true;
    const item = order[idx];
    const btns = el.querySelectorAll(".quiz-opts button");
    btns.forEach(b => b.disabled = true);
    btns[item.a].classList.add("right");
    const fb = el.querySelector(".feedback");
    if (i === item.a) {
      score++;
      fb.innerHTML = `<strong>Richtig!</strong> ${item.e}`;
    } else {
      btns[i].classList.add("wrong");
      fb.innerHTML = `<strong>Nicht ganz.</strong> ${item.e}`;
    }
    fb.style.display = "block";
    el.querySelector("#qz-next").style.display = "inline-block";
  }

  start();
}

function initCards(el, cards) {
  let deck = shuffle(cards), idx = 0, back = false;
  function render() {
    const [front, answer] = deck[idx];
    el.innerHTML = `<div class="box flashcard ${back ? "back" : ""}" id="fc">${back ? answer : front}</div>
      <div class="hint">Karte antippen zum Umdrehen</div>
      <div class="row"><button class="btn secondary" id="fc-prev">← Zurück</button>
      <span class="progress">Karte ${idx + 1} von ${deck.length}</span>
      <button class="btn" id="fc-next">Weiter →</button></div>`;
    el.querySelector("#fc").onclick = () => { back = !back; render(); };
    el.querySelector("#fc-prev").onclick = () => { idx = (idx - 1 + deck.length) % deck.length; back = false; render(); };
    el.querySelector("#fc-next").onclick = () => { idx = (idx + 1) % deck.length; back = false; render(); };
  }
  render();
}

function initTabs() {
  const tq = document.getElementById("tab-quiz"), tc = document.getElementById("tab-cards");
  const q = document.getElementById("quiz"), c = document.getElementById("cards");
  tq.onclick = () => { tq.classList.add("active"); tc.classList.remove("active"); q.style.display = ""; c.style.display = "none"; };
  tc.onclick = () => { tc.classList.add("active"); tq.classList.remove("active"); c.style.display = ""; q.style.display = "none"; };
}
