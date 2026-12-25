// The games use scale positions on five white keys. A semitone distance is
// deliberately different from a step on this stave.
const OrbitMusic = (() => {
  const keys = ["C4", "D4", "E4", "F4", "G4"];
  const sol = ["Do", "Re", "Mi", "Fa", "Sol"];
  const worlds = [
    { name: "高低星", title: "听音高", lesson: 0 },
    { name: "音程星", title: "走一步，跳一格", lesson: 3 },
    { name: "节奏星", title: "拼满四拍", lesson: 9 },
    { name: "和弦星", title: "找回和弦里的音", lesson: 17 },
    { name: "创作星", title: "画一段旋律" },
  ];
  const rhythms = {
    one: { label: "四分音符", count: "1 拍", lengths: [1] },
    two: { label: "二分音符", count: "2 拍", lengths: [2] },
    four: { label: "全音符", count: "4 拍", lengths: [4] },
    rest: { label: "四分休止符", count: "停 1 拍", lengths: [1] },
    pair: { label: "两个八分音符", count: "半拍 ＋ 半拍", lengths: [0.5, 0.5] },
  };
  const beats = (type) => rhythms[type].lengths.reduce((a, b) => a + b, 0);
  const rhythmTasks = [
    {
      answer: "two",
      choices: ["one", "two", "four"],
      ask: "还差两拍，选一个长音。",
      fact: "二分音符唱两拍，数完两拍再松手。",
    },
    {
      answer: "rest",
      choices: ["pair", "one", "rest"],
      ask: "第 2 拍要安静，放哪个？",
      fact: "四分休止符也占一拍。这一拍只数，不弹。",
    },
    {
      answer: "pair",
      choices: ["pair", "two", "one"],
      ask: "第一拍弹两下，放哪个？",
      fact: "两个八分音符各占半拍，合起来正好一拍。",
    },
  ];
  const motion = (a, b) => (b > a ? "升高" : b < a ? "降低" : "一样高");
  const relation = (a, b) => {
    const gap = Math.abs(b - a);
    if (!gap) return "同音重复";
    return (b > a ? "上行" : "下行") + (gap === 1 ? "级进" : "跳进");
  };
  const exercise = (world, round, variant) => {
    if (world === 0) {
      const up = variant % 2 ? [1, 4] : [0, 3];
      const steady = (variant + 2) % 5;
      const down = variant % 2 ? [3, 1] : [4, 2];
      const [a, b] = [up, down, [steady, steady]][(round + variant) % 3];
      return {
        notes: [a, b],
        answer: Math.sign(b - a),
        ask: "第二颗音，往哪儿飞？",
        fact:
          a === b
            ? "两次都弹 " + sol[a] + "，音高没有变。"
            : `${sol[a]} 到 ${sol[b]}，声音${motion(a, b)}了。琴键往${b > a ? "右" : "左"}走。`,
      };
    }
    if (world === 1) {
      const [a, b] = [
        [
          [0, 1],
          [1, 3],
          [4, 2],
        ],
        [
          [2, 1],
          [0, 2],
          [3, 1],
        ],
        [
          [1, 2],
          [4, 2],
          [2, 4],
        ],
      ][variant % 3][round];
      const right = b > a,
        step = Math.abs(b - a) === 1;
      const action = step ? "弹旁边的白键" : "隔一颗白键弹";
      return {
        notes: [a, b],
        answer: b,
        gap: 1,
        ask: `从 ${sol[a]} 往${right ? "右" : "左"}，${action}。`,
        fact: step
          ? `${sol[a]} 和 ${sol[b]} 相邻，这一步叫级进。`
          : `${sol[a]} 跳过 ${sol[(a + b) / 2]} 到 ${sol[b]}，相隔三度。`,
      };
    }
    if (world === 2) {
      const task = rhythmTasks[round],
        choices = task.choices.slice();
      for (let n = 0; n < variant % 3; n++) choices.push(choices.shift());
      const { answer } = task;
      const bar = [
        [
          ["one", "one", "two"],
          ["two", "one", "one"],
          ["one", "two", "one"],
        ],
        [
          ["one", "rest", "two"],
          ["one", "rest", "one", "one"],
          ["pair", "rest", "two"],
        ],
        [
          ["pair", "two", "one"],
          ["pair", "one", "two"],
          ["pair", "one", "one", "one"],
        ],
      ][round][variant];
      return { ...task, choices, bar, gap: bar.indexOf(answer) };
    }
    if (world === 3) {
      const gap = [2, 1, 0][(round + variant) % 3];
      return {
        notes: [0, 2, 4],
        gap,
        answer: gap * 2,
        ask: "Do、Mi、Sol，哪一颗藏起来了？",
        fact: `找到了 ${sol[gap * 2]}！三个音一起响，就是 C 大三和弦。`,
      };
    }
    return { ask: "点格子，或弹四颗白键。" };
  };
  function sequence(values, mode) {
    const order = values.map((_, i) => i);
    if (mode === "reverse") order.reverse();
    return order.map((pos) => ({
      pos,
      note: keys[values[pos]].replace("4", mode === "octave" ? "5" : "4"),
      duration: 1,
    }));
  }
  function barSequence(task, complete) {
    return task.bar.flatMap((type, pos) =>
      rhythms[type].lengths.map((duration) => ({
        duration,
        pos,
        note: type === "rest" || (pos === task.gap && !complete) ? null : "C4",
      })),
    );
  }
  function restore(raw) {
    const valid = (n) => Number.isInteger(n) && n >= 0 && n < 5;
    const items = (key) => (Array.isArray(raw?.[key]) ? raw[key] : []);
    const indexed = (key) =>
      worlds.map((_, i) => {
        const item = items(key)[i];
        return Number.isInteger(item) && item >= 0 && item < 3 ? item : 0;
      });
    const song = items("song")
      .slice(0, 4)
      .map((n) => (valid(n) ? n : null));
    while (song.length < 4) song.push(null);
    return {
      stars: [...new Set(items("stars").filter(valid))],
      rounds: indexed("rounds"),
      variants: indexed("variants"),
      last: valid(raw?.last) ? raw.last : 0,
      review: valid(raw?.review) && raw.review < 4 ? raw.review : null,
      song,
    };
  }
  return {
    keys,
    sol,
    worlds,
    rhythms,
    beats,
    motion,
    relation,
    exercise,
    sequence,
    barSequence,
    restore,
  };
})();

(() => {
  if (typeof document === "undefined") return;
  const q = (id) => document.getElementById(id);
  const {
    worlds,
    keys,
    sol,
    rhythms,
    beats,
    exercise,
    sequence,
    barSequence,
    relation,
  } = OrbitMusic;
  const STORAGE = "mars-piano-orbit-v1";
  let record = OrbitMusic.restore(null),
    unsaved = false,
    game = null;
  try {
    record = OrbitMusic.restore(JSON.parse(localStorage.getItem(STORAGE)));
  } catch {
    /* A private browser can still play without a saved record. */
  }
  const star = `<svg class="earned" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" stroke="#fff6bf" stroke-linejoin="round" stroke-width="1.7" d="M16 2Q17 2 21 10L30 12Q31 13 24 20L25 29Q24 30 16 26L7 30Q6 29 8 20L1 13Q1 12 11 10Z"/></svg>`;
  const planet = (world) =>
    `<span class="planet" data-world="${world}" aria-hidden="true">${record.stars.includes(world) ? star : ""}</span>`;
  const keyNode = (note) =>
    q("keyboard").querySelector(`[data-note="${note}"]`);
  const completeSong = () => record.song.every((n) => n !== null);
  const fullSky = () => record.stars.length === worlds.length;
  function recommended() {
    if (fullSky()) return 4;
    if (!record.stars.includes(record.last)) return record.last;
    return worlds.findIndex((_, i) => !record.stars.includes(i));
  }
  function renderMap() {
    q("orbitCount").innerHTML = `${star} ${record.stars.length} / 5`;
    q("orbitCount").setAttribute(
      "aria-label",
      `点亮 ${record.stars.length} 颗星球，共 5 颗`,
    );
    q("orbitWorlds").innerHTML = worlds
      .map(
        ({ name }, i) =>
          `<button type="button" data-visit="${i}" aria-label="${name}${record.stars.includes(i) ? "，已点亮" : ""}">${planet(i)}${name}</button>`,
      )
      .join("");
    q("orbitStart").querySelector("span").textContent = fullSky()
      ? completeSong()
        ? "开音乐会"
        : "去创作"
      : record.stars.length || record.rounds.some(Boolean) || record.last
        ? "继续闯关"
        : "开始闯关";
    q("orbitInvitation").textContent = unsaved
      ? "本次进度未保存，仍可继续玩。"
      : fullSky()
        ? completeSong()
          ? "五颗星都亮了，和米粒轮流弹！"
          : "五颗星都亮了，再写一段旋律吧！"
        : record.stars.length || record.rounds.some(Boolean)
          ? `下一站 · ${worlds[recommended()].name}`
          : "和 Mars 一起，弹亮五颗星球！";
    const review = [
      "在真琴上弹两颗音，请孩子背过身，用手势告诉你第二颗变高、变低还是一样高。",
      "在白键上换个起点，让孩子先走到旁边一颗，再跳过一颗。一起说说哪次跳得远。",
      "一起数四拍。第二拍把手放在膝盖上，其他三拍轻轻拍手。再换一个位置休息。",
      "慢慢弹出 Do、Mi、Sol，下一次藏起一颗。请孩子补上，再由大人把三颗一起弹响。",
    ];
    q("orbitReview").hidden = record.review === null;
    q("orbitReview").textContent =
      record.review === null
        ? ""
        : `上次用提示或重试的地方是${worlds[record.review].name}。${review[record.review]}`;
    q("orbitFamily").textContent = unsaved
      ? "本次记录无法保存在浏览器里。"
      : record.stars.length
        ? "已点亮 " + record.stars.map((i) => worlds[i].name).join("、") + "。"
        : "每颗星都可以直接玩，完成三道小题或回听自己的四个音，星球就会亮起来。";
  }
  function save() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(record));
      unsaved = false;
    } catch {
      unsaved = true;
    }
    renderMap();
  }
  q("orbitStart").onclick = () => {
    openWorld(recommended());
    if (fullSky() && completeSong()) play("concert");
  };
  q("orbitWorlds").onclick = (e) => {
    const button = e.target.closest("[data-visit]");
    if (button) openWorld(Number(button.dataset.visit));
  };
  q("orbitBack").onclick = showHome;

  // Each performance has a single owner. Navigation, backgrounding or a
  // parent dialog cancels the pending note-ons as well as the sounding keys.
  const timers = new Set();
  const voiceIds = new Set();
  let narration = null;
  function speak() {
    if (!game || game.playing) return;
    const { world, task, round } = game;
    const shift = world === 1 ? task.answer - task.notes[0] : 0;
    const interval =
      (shift > 0 ? "right" : "left") +
      (Math.abs(shift) === 1 ? "-one" : "-skip");
    const name = [
      "ears",
      interval,
      ["half", "rest", "pair"][round],
      "chord",
      "draw",
    ][world];
    stop();
    game.wrong = "";
    game.playing = "speak";
    const clip = new Audio(
      pianoAssetUrl(`assets/voice/orbit-${name}.m4a?v=${window.PIANO_RELEASE}`),
    );
    narration = clip;
    function finish(failed) {
      if (clip !== narration || !game) return;
      narration = null;
      game.playing = false;
      if (failed) game.wrong = "读题声音没准备好，请再点一次。";
      window.PianoInput?.suspend(200);
      render();
    }
    clip.onended = () => finish(false);
    clip.onerror = () => finish(true);
    render();
    clip.play().catch(() => finish(true));
  }
  q("orbitSpeak").onclick = speak;
  const board = q("orbitBoard"),
    panel = q("orbitPanel");
  function later(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      if (game) fn();
    }, ms);
    timers.add(id);
  }
  function releaseVoice(id) {
    if (voiceIds.delete(id)) stopTone(id);
  }
  function tone(note, ms) {
    const id = Symbol("orbit");
    voiceIds.add(id);
    startTone(note, id);
    later(() => releaseVoice(id), ms);
  }
  function unlight() {
    panel
      .querySelectorAll(".sounding")
      .forEach((node) => node.classList.remove("sounding"));
    q("keyboard")
      .querySelectorAll(".demo")
      .forEach((key) => key.classList.remove("demo"));
  }
  function stop() {
    if (narration) {
      narration.onended = narration.onerror = null;
      narration.pause();
      narration = null;
    }
    timers.forEach((id) => clearTimeout(id));
    timers.clear();
    [...voiceIds].forEach(releaseVoice);
    unlight();
    if (game?.playing) window.PianoInput?.suspend(120);
    if (game) game.playing = false;
  }
  function pause() {
    if (!game) return;
    stop();
    render();
  }
  function leave() {
    stop();
    document
      .querySelectorAll(".orbit-spark")
      .forEach((spark) => spark.remove());
    clearKeyColors();
    q("keyboard")
      .querySelectorAll(".orbit-source, .orbit-range")
      .forEach((key) => key.classList.remove("orbit-source", "orbit-range"));
    game = null;
  }
  function openWorld(world, card = null) {
    window.PianoAdventure.openOrbit();
    record.last = world;
    game = {
      card,
      world,
      round: record.rounds[world],
      hint: false,
      won: false,
      playing: false,
      wrong: "",
      heard: false,
      undo: [],
    };
    game.task = exercise(world, game.round, record.variants[world]);
    document.body.classList.toggle("orbit-full", world === 0 || world === 2);
    panel.dataset.world = world;
    q("orbitTitle").textContent =
      worlds[world].name + " · " + worlds[world].title;
    save();
    render();
    q("orbitBack").textContent = card ? "今日练习" : "星球地图";
    q("orbitBack").focus({ preventScroll: true });
    if (world === 0) play("listen");
    if (!document.body.classList.contains("orbit-full"))
      requestAnimationFrame(locate);
  }
  function targetPitch() {
    return game ? "E4" : "C4";
  }
  function refreshHint() {
    if (!game) return;
    const { world, task, hint, won } = game;
    q("keyboard")
      .querySelectorAll(".target,.orbit-source,.orbit-range")
      .forEach((key) =>
        key.classList.remove("target", "orbit-source", "orbit-range"),
      );
    if (world === 4)
      keys.forEach((note) => keyNode(note).classList.add("orbit-range"));
    if (world !== 1 && world !== 3) return;
    for (const [i, n] of task.notes.entries()) {
      if (i !== task.gap) keyNode(keys[n]).classList.add("orbit-source");
      else if (hint && !won) keyNode(keys[n]).classList.add("target");
    }
  }
  function lightStage(event) {
    const second = !!event.echo;
    q("singer").textContent = second ? "米粒接奏 · 高八度" : "我的四颗音";
    board.querySelector(".concert-sky").classList.toggle("echoing", second);
    const node = board.querySelector(`[data-sound="${event.pos}"]`);
    node?.classList.add("sounding");
    celebrate(node);
  }
  function play(mode) {
    if (!game) return;
    if (game.playing) return pause();
    const { world, task, won } = game;
    if (world === 4 && !completeSong()) return;
    stop();
    ensureAudio();
    const unit = world === 0 ? 760 : world === 2 ? 680 : 560;
    if (mode === "concert") {
      game.concert = true;
      document.body.classList.add("orbit-full");
    }
    const events =
      world === 2
        ? barSequence(task, won)
        : mode === "together"
          ? [{ notes: task.notes.map((n) => keys[n]), duration: 2 }]
          : sequence(world === 4 ? record.song : task.notes, mode);
    if (mode === "concert") {
      events.push(
        ...sequence(record.song, "octave").map((item) => ({
          ...item,
          echo: true,
        })),
      );
    }
    game.playing = mode;
    game.wrong = "";
    render();
    let start = 80;
    if (world === 2) {
      for (let i = 0; i < 4; i++)
        later(
          () => {
            board.querySelector(".counting")?.classList.remove("counting");
            board.querySelector(`[data-beat="${i}"]`).classList.add("counting");
          },
          start + unit * i,
        );
    }
    for (const event of events) {
      const length = unit * event.duration;
      later(() => {
        unlight();
        const list = event.notes || (event.note ? [event.note] : []);
        for (const note of list) {
          tone(note, length * 0.8);
          if (
            world !== 0 &&
            ((world !== 1 && world !== 3) ||
              won ||
              game.hint ||
              event.pos !== task.gap)
          )
            keyNode(note)?.classList.add("demo");
        }
        if (mode === "concert") return lightStage(event);
        const selector = event.notes
          ? "[data-sound]"
          : `[data-sound="${event.pos}"]`;
        board
          .querySelectorAll(selector)
          .forEach((node) => node.classList.add("sounding"));
        if (
          world === 2 &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          const part = board.querySelector(".beat-piece.sounding");
          if (part)
            part.animate([{ opacity: 0.65 }, { opacity: 1 }], {
              duration: Math.min(200, length / 2),
            });
        }
      }, start);
      start += length;
    }
    window.PianoInput?.suspend(start + 180);
    later(() => {
      unlight();
      game.playing = false;
      game.heard = true;
      if (world === 4) {
        game.lastMode = mode;
        if (game.card) window.PianoYear.finish(game.card);
        if (!record.stars.includes(4)) {
          award();
          return;
        }
      }
      render();
    }, start);
  }

  function award() {
    const { world } = game;
    if (!record.stars.includes(world)) record.stars.push(world);
    record.rounds[world] = 0;
    record.variants[world] = (record.variants[world] + 1) % 3;
    if (game.card) window.PianoYear.finish(game.card);
    else if (world === 0) window.PianoAdventure.completeListening();
    save();
    render();
    celebrate(q("orbitIcon"));
  }
  function celebrate(node) {
    if (
      !node ||
      node instanceof SVGElement ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const radius = Math.min(node.getBoundingClientRect().width / 2, 62);
    for (let i = 0; i < 14; i++) {
      const fleck = document.createElement("i");
      const angle = (Math.PI * 2 * i) / 14;
      const length = 45 + radius + 21 * (i % 3);
      fleck.className = "orbit-spark";
      fleck.style.cssText = `--x0:${Math.cos(angle) * radius}px;--y0:${Math.sin(angle) * radius}px;--x:${Math.cos(angle) * length}px;--y:${Math.sin(angle) * length}px;background:${["#ffc940", "#49d7b4", "#ff9489", "#82a1ff"][i % 4]}`;
      fleck.onanimationend = () => fleck.remove();
      node.appendChild(fleck);
    }
  }
  function rememberHelp() {
    if (record.review === game.world) return;
    record.review = game.world;
    save();
  }
  function accept() {
    const { world, round } = game;
    game.won = true;
    game.wrong = "";
    game.hint = false;
    if (round === 2) award();
    else {
      record.rounds[world] = round + 1;
      save();
      render();
    }
    if (world === 0) gameCue(true);
    if (world === 2) play("listen");
    if (world === 3) play("together");
    if (world === 0 || world === 2)
      celebrate(board.querySelector(".right-answer"));
    if (world === 1 || world === 3) celebrate(keyNode(keys[game.task.answer]));
  }
  function tryChoice(value) {
    if (game.playing || game.won) return;
    const { world, task } = game;
    if (world === 0 && !game.heard) return;
    if (value === String(task.answer)) {
      accept();
      return;
    }
    game.wrong =
      world === 0
        ? value === "0"
          ? "这两颗音不一样，再听听方向。"
          : task.answer === 0
            ? "两颗音在同一层，再听一次。"
            : "试试另一个方向，再听一次。"
        : game.round === 0
          ? `这一块有 ${beats(value)} 拍，空位有 2 拍。`
          : game.round === 1
            ? "这一块会出声，找找安静的休止符。"
            : value === "two"
              ? "这是两拍的长音。试试一拍里响两声。"
              : "这个音只响一下，要在一拍里响两下。";
    rememberHelp();
    game.miss = value;
    render();
  }
  function noteOn(note) {
    if (!game || game.concert || game.playing || game.won || document.hidden)
      return;
    const { world, task } = game,
      n = keys.indexOf(note);
    if (world === 4) {
      if (n < 0) {
        game.wrong = "用中间亮着的五颗白键，或直接点格子。";
        render();
        return;
      }
      const empty = record.song.indexOf(null);
      if (empty < 0) {
        game.wrong = "四颗音齐了。点格子换音，或撤回一颗。";
        render();
        return;
      }
      writeNote(empty, n, false);
      return;
    }
    if (world !== 1 && world !== 3) return;
    clearKeyColors();
    const correct = n === task.answer;
    keyNode(note)?.classList.add(correct ? "correct" : "wrong");
    if (correct) {
      accept();
      return;
    }
    rememberHelp();
    const difference = midi(note) - midi(keys[task.answer]);
    game.wrong = note.includes("#")
      ? "这次只弹白键，看看蓝色圆点。"
      : n < 0
        ? `换到中间的音区，往${difference > 0 ? "左" : "右"}找一找。`
        : world === 3 && task.notes.includes(n)
          ? `${sol[n]} 已经在了，找另一颗音。`
          : world === 1 && task.notes[0] === n
            ? "这是蓝色的起点，往箭头那边找。"
            : `${sol[n]} ${difference > 0 ? "高" : "低"}了一点，往${difference > 0 ? "左" : "右"}试试。`;
    render();
  }
  function writeNote(i, n, sound) {
    if (game.playing) return;
    if (sound) {
      tone(keys[n], 380);
      if (window.PianoInput?.mode() === "microphone")
        window.PianoInput.suspend(630);
    }
    if (record.song[i] !== n) {
      game.undo.push(record.song.slice());
      if (game.undo.length > 32) game.undo.shift();
      record.song[i] = n;
      save();
    }
    game.wrong = "";
    game.lastMode = null;
    render();
  }

  function choice(value, body) {
    const { won, wrong, miss, task, playing, heard, world } = game;
    const status =
      won && task.answer === value
        ? "right-answer"
        : wrong && String(value) === miss
          ? "missed"
          : "";
    const disabled = won || playing || (world === 0 && !heard);
    return `<button type="button" class="orbit-choice ${status}" data-choice="${value}" ${disabled ? "disabled" : ""}>${body}</button>`;
  }
  function flight() {
    const { task, won, hint } = game,
      reveal = won || hint;
    const y = reveal ? 50 - task.answer * 22 : 50;
    const stops = task.notes
      .map(
        (n, i) =>
          `<div class="flight-note" data-sound="${i}" style="left:${i ? 81 : 44}%;top:${i ? y : 50}%">${reveal ? sol[n] : i ? "?" : "♪"}</div>`,
      )
      .join("");
    return `<div class="flight sky">
      <img src="assets/lesson-art/orbit-pilot.webp" alt="米粒弹了两个音" draggable="false">
      <div class="flight-space">
      <svg class="flight-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M44 50L81 ${y}" stroke="white" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 12" vector-effect="non-scaling-stroke"/>
      </svg>
      ${stops}</div>
    </div><div class="orbit-choices">${["变低了", "一样高", "变高了"]
      .map((label, i) => {
        const d = (i - 1) * 10;
        return choice(
          i - 1,
          `<svg viewBox="0 0 54 40" aria-hidden="true">
        <path d="M6 ${20 + d}L47 ${20 - d}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <circle cx="7" cy="${20 + d}" r="6" fill="currentColor"/>
        <circle cx="46" cy="${20 - d}" r="7" fill="currentColor"/>
      </svg><b>${label}</b>`,
        );
      })
      .join("")}</div>`;
  }
  function rhythmGlyph(name) {
    const fill = name === "two" || name === "four" ? "none" : "currentColor";
    const head = (x) =>
      `<ellipse cx="${x}" cy="41" rx="8.5" ry="5.7" transform="rotate(-19 ${x} 41)" fill="${fill}" stroke="currentColor" stroke-width="3.6"/>`;
    const symbol = {
      one: head(28) + '<path d="M36 40V6"/>',
      two: head(28) + '<path d="M36 40V6"/>',
      four: '<ellipse cx="30" cy="34" rx="13" ry="8" stroke-width="4.5"/>',
      rest: '<path d="M22 5L34 17L24 28L35 38C21 31 19 41 28 49" stroke-width="5"/>',
      pair:
        head(12) +
        head(40) +
        '<path d="M20 40V8H48V40"/><path d="M20 11H48" stroke-width="6"/>',
    }[name];
    return `<svg viewBox="0 0 60 54" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${symbol}</g></svg>`;
  }
  function bar() {
    const { task, won, hint } = game;
    const blocks = task.bar
      .map((type, i) => {
        const gap = task.gap === i,
          empty = gap && !won;
        return `<div class="beat-piece ${empty ? "beat-gap" : gap ? "filled-gap" : ""}"
        style="grid-column:span ${beats(type)}" data-sound="${i}">
        ${empty ? `<b>?</b>` : rhythmGlyph(type)}
        <small>${empty ? (hint ? rhythms[type].count : "放这里") : rhythms[type].count}</small>
      </div>`;
      })
      .join("");
    return `<div class="beat-stage">
      <div class="meter" aria-label="四四拍">4<br>4</div>
      <div class="measure">${blocks}${[0, 1, 2, 3].map((i) => `<span data-beat="${i}">${i + 1}</span>`).join("")}</div>
    </div><div class="orbit-choices">${task.choices
      .map((type) =>
        choice(
          type,
          `${rhythmGlyph(type)}<b>${rhythms[type].label}</b><small>${rhythms[type].count}</small>`,
        ),
      )
      .join("")}</div>`;
  }
  function staffPuzzle() {
    const { task, won, hint, world } = game;
    const chord = world === 3;
    const line = (x1, x2, y) =>
      `<path d="M${x1} ${y} H${x2}" stroke="#8daed2" stroke-width="2"/>`;
    const stack = chord && game.playing === "together";
    const notes = task.notes
      .map((n, i) => {
        const x = stack ? 310 : chord ? 190 + 145 * i : 200 + 230 * i,
          y = 125 - n * 9;
        const gap = i === task.gap;
        const hidden = gap && !hint && !won;
        return `<g data-sound="${i}" class="orbit-pitch ${gap ? (won ? "filled-gap" : "mystery") : ""}">
        ${
          hidden
            ? `<rect x="${x - 33}" y="37" width="66" height="97" rx="23" fill="#fff8dd" stroke="#f5b838" stroke-width="3" stroke-dasharray="5 5"/>
          <text x="${x}" y="99" font-size="40">?</text>`
            : `${n === 0 ? line(x - 23, x + 23, y) : ""}
          <ellipse cx="${x}" cy="${y}" rx="14" ry="9.6" transform="rotate(-16 ${x} ${y})"/>
          ${stack && i ? "" : `<path d="M${x + 12} ${y}V${y - (stack ? 96 : 61)}" stroke="currentColor" stroke-width="4"/>`}`
        }
        <text x="${stack ? 254 + i * 56 : x}" y="163" font-size="22">${hidden ? "" : sol[n]}</text>
      </g>`;
      })
      .join("");
    const dir = task.answer > task.notes[0] ? 1 : -1;
    const move = !chord
      ? `<g transform="translate(313 81) scale(${dir},1)" stroke="#e9a527" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-28 1H30M19-9L30 1L19 12"/>${Math.abs(task.answer - task.notes[0]) === 2 ? '<path d="M3-9L14 1L3 12"/>' : ""}</g>`
      : "";
    return `<svg class="orbit-staff" viewBox="0 0 580 180" preserveAspectRatio="xMidYMid meet" role="img" aria-label="高音谱号，${task.notes.map((n, i) => (i === task.gap && !won && !hint ? "空位" : sol[n])).join("、")}">
      ${[35, 53, 71, 89, 107].map((y) => line(14, 566, y)).join("")}
      <text x="23" y="110" font-family="Georgia,serif" font-size="104" fill="#355c93">𝄞</text>
      ${notes}${move}
    </svg>`;
  }
  function concert() {
    const points = record.song.map((v, i) => [12.5 + 25 * i, 76 - v * 13]);
    return `<div class="concert-sky sky">
      <h4 id="singer">${game.playing ? "我的四颗音" : "星球音乐会"}</h4>
      <img src="assets/lesson-art/orbit-pilot.webp" alt="米粒接奏">
      <div class="concert-trail">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="${points.map(([x, y]) => [x, y].join(",")).join(" ")}" vector-effect="non-scaling-stroke"/>
        </svg>
        ${points.map(([x, y], i) => `<div data-sound="${i}" style="left:${x}%;top:${y}%">${sol[record.song[i]]}</div>`).join("")}
      </div>
    </div>`;
  }
  function composer() {
    const nodes = record.song;
    const trace = nodes
      .map((n, i) => {
        if (n === null || i === 0 || nodes[i - 1] === null) return "";
        return `<path d="M${i - 0.5} ${4.5 - nodes[i - 1]} L${i + 0.5} ${4.5 - n}" vector-effect="non-scaling-stroke"/>`;
      })
      .join("");
    return `<div class="tune-grid" role="group" aria-label="四拍旋律画布">
      <div class="tune-labels">${sol
        .slice()
        .reverse()
        .map((name) => `<b>${name}</b>`)
        .join("")}</div>
      <div class="tune-paper">
        <svg viewBox="0 0 4 5" preserveAspectRatio="none" aria-hidden="true">${trace}</svg>
        ${nodes
          .map(
            (
              n,
              i,
            ) => `<div class="tune-column ${nodes.indexOf(null) === i ? "empty" : ""}" data-sound="${i}">
          ${[4, 3, 2, 1, 0].map((p) => `<button data-draw="${i}-${p}" type="button" aria-label="第 ${i + 1} 拍 ${sol[p]}" aria-pressed="${n === p}"><i></i></button>`).join("")}
        </div>`,
          )
          .join("")}
      </div>
    </div>`;
  }

  function guide() {
    const { world, task, hint, won, wrong, playing, lastMode } = game;
    if (wrong) return wrong;
    if (playing === "speak") return "米粒在读题，仔细听。";
    if (game.concert) return "同一串音，米粒弹高了八度。哪一段听起来更亮？";
    if (world === 4) {
      if (playing === "reverse") return "从第 4 拍开始，往回听。";
      if (playing === "octave") return "每个音都升高八度，旋律的形状没变。";
      const [a, b] = record.song;
      if (a !== null && b !== null && (completeSong() || lastMode))
        return `${sol[a]} → ${sol[b]}，这是${relation(a, b)}。点格子可以换音。`;
      return "每列一拍。格子越高，声音越高。";
    }
    if (world === 3 && playing === "together")
      return "Do、Mi、Sol 叠起来，同时响！";
    if (won) return task.fact;
    if (world === 0) {
      if (playing) return "听第一颗，再听第二颗。";
      if (!game.heard) return "点一下「听一听」，听完再选。";
      return hint ? "看两颗音的位置，哪颗更高？" : "选一条和声音一样的路线。";
    }
    if (world === 2)
      return hint
        ? [
            "找空心、有杆的二分音符。",
            "像一道闪电的符号，提醒小手停一拍。",
            "看看哪两个音符手拉手，挤在一拍里。",
          ][game.round]
        : "4/4 拍，一小节有四拍。点下面的音符补上空位。";
    if (hint) return `金色圆点是 ${sol[task.answer]}，弹弹看。`;
    return world === 1
      ? "蓝点是起点。请弹出问号里的音。"
      : "蓝点是已有的两个音。弹出缺的那一个。";
  }
  function actions() {
    const { world, round, hint, won, playing, heard, undo } = game;
    const button = (name, label, primary = false, disabled = false) =>
      `<button type="button" class="${primary ? "primary" : "secondary"}" data-action="${name}" ${disabled ? "disabled" : ""}>${label}</button>`;
    if (playing) return button("stop", "■  停止");
    if (game.concert)
      return (
        button("edit", "回到画布") +
        (game.card?.credited
          ? button("continue", window.PianoYear.nextLabel(), true)
          : button("concert", "再演一次", true))
      );
    if (world === 4) {
      const ready = completeSong();
      if (game.card?.credited && ready && game.lastMode)
        return (
          button("edit-more", "再改改") +
          button("continue", window.PianoYear.nextLabel(), true)
        );
      const optional = ready
        ? button("reverse", "倒着弹") + button("octave", "高八度")
        : "";
      return (
        button(
          "undo",
          "撤回",
          false,
          !undo.length && !record.song.some((n) => n !== null),
        ) +
        button("clear", "重画", false, !record.song.some((n) => n !== null)) +
        optional +
        button("listen", "▶  听作品", true, !ready)
      );
    }
    const replay = button(
      "listen",
      world === 3 ? "分开听" : heard || won ? "再听听" : "听一听",
      !won && world === 0,
    );
    if (!won) return replay + button("hint", hint ? "收起提示" : "给我提示");
    if (round < 2)
      return (
        replay +
        (world === 3 ? button("together", "一起听") : "") +
        button("next", "下一题 →", true)
      );
    if (game.card)
      return (
        button("again", "再玩一次") +
        button("continue", window.PianoYear.nextLabel(), true)
      );
    const next = worlds[recommended()].name;
    return (
      button("again", "再玩一次") +
      button("lesson", "去练琴") +
      button("next", `去${next} →`, true)
    );
  }
  function render() {
    if (!game) return;
    const { world, round, task, won, wrong, playing } = game;
    const focused = document.activeElement;
    const previous = focused?.dataset.draw;
    const selected = focused?.dataset.action;
    panel.dataset.state = playing
      ? "playing"
      : won
        ? "won"
        : wrong
          ? "retry"
          : "ready";
    q("orbitSpeak").disabled = !!playing || won || !!game.concert;
    q("orbitIcon").innerHTML = planet(world);
    const n = world === 4 ? 4 : 3;
    const progress =
      world === 4
        ? record.song.filter((v) => v !== null).length
        : round + Number(won);
    q("orbitSteps").innerHTML = Array.from(
      { length: n },
      (_, i) => `<span class="${i < progress ? "lit" : ""}">${star}</span>`,
    ).join("");
    q("orbitSteps").setAttribute("aria-label", `进度 ${progress} / ${n}`);
    const heading =
      won && round === 2
        ? `${worlds[world].name}点亮了！`
        : world === 4 && completeSong()
          ? playing === "octave"
            ? "高八度，亮晶晶！"
            : playing === "reverse"
              ? "把旋律倒过来"
              : game.lastMode
                ? "创作星点亮了！"
                : "四颗音齐了，听听看！"
          : won
            ? "找到了！"
            : task.ask;
    const visuals = [flight, staffPuzzle, bar, staffPuzzle, composer];
    const show =
      world === 4 && completeSong() && !playing
        ? '<button class="showtime" type="button" data-action="concert">开音乐会 ✦</button>'
        : "";
    board.innerHTML = game.concert
      ? concert()
      : `<h3><span>${heading}</span>${show}</h3>` + visuals[world]();
    q("orbitMessage").textContent =
      game.card?.credited && !playing && won
        ? window.PianoYear.result()
        : guide();
    if (world === 4 && game.card?.credited)
      q("orbitBack").textContent = "回首页";
    q("orbitActions").innerHTML = actions();
    refreshHint();
    if (previous)
      board
        .querySelector(`[data-draw="${previous}"]`)
        ?.focus({ preventScroll: true });
    if (selected)
      panel
        .querySelector(`[data-action="${selected}"]`)
        ?.focus({ preventScroll: true });
  }
  panel.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!game || !button || button.disabled) return;
    const { action, choice, draw } = button.dataset;
    if (action === "stop") return pause();
    if (game.playing) return;
    if (choice !== undefined) return tryChoice(choice);
    if (draw) {
      const [pos, value] = draw.split("-").map(Number);
      return writeNote(pos, value, true);
    }
    if (["listen", "reverse", "octave", "concert", "together"].includes(action))
      return play(action);
    if (action === "edit-more") {
      game.lastMode = null;
      render();
      return;
    }
    if (action === "edit") {
      game.concert = false;
      document.body.classList.remove("orbit-full");
      render();
      requestAnimationFrame(locate);
    }
    if (action === "hint") {
      game.hint = !game.hint;
      if (game.hint) rememberHelp();
      game.wrong = "";
      clearKeyColors();
      render();
      if (!document.body.classList.contains("orbit-full")) locate();
    }
    if (action === "continue") return window.PianoYear.next();
    if (action === "next")
      return openWorld(game.round < 2 ? game.world : recommended(), game.card);
    if (action === "again") return openWorld(game.world, game.card);
    if (action === "lesson") {
      const idx = worlds[game.world].lesson;
      selectCourse(idx);
      enterPractice();
    }
    if (action === "undo" || action === "clear") {
      if (action === "clear") {
        game.undo.push(record.song.slice());
        record.song = [null, null, null, null];
      } else if (game.undo.length) record.song = game.undo.pop();
      else
        record.song[record.song.findLastIndex((value) => value !== null)] =
          null;
      game.wrong = "";
      game.lastMode = null;
      save();
      render();
    }
  });
  function suggest(course) {
    const world = [
      0,
      0,
      1,
      1,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      null,
      null,
      null,
      null,
      4,
      1,
      3,
      null,
    ][course];
    const button = q("orbitFromLesson");
    button.hidden = world == null;
    button.onclick = null;
    if (button.hidden) return;
    button.textContent = "去" + worlds[world].name + "玩";
    button.onclick = () => openWorld(world);
  }
  window.addEventListener("resize", () => {
    if (game && !document.body.classList.contains("orbit-full"))
      requestAnimationFrame(locate);
  });
  window.PianoOrbit = {
    openWorld,
    rhythmGlyph,
    noteOn,
    targetPitch,
    refreshHint,
    pause,
    leave,
    suggest,
  };
  renderMap();
})();
