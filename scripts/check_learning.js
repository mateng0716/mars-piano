// Pure signal and rhythm checks; these do not certify a physical microphone or piano.
const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict"),
  path = require("node:path");
const root = path.resolve(__dirname, ".."),
  context = vm.createContext({ console, Float32Array, Math, Set, Map });
vm.runInContext(
  fs.readFileSync(path.join(root, "piano-input.js"), "utf8"),
  context,
);
vm.runInContext(
  fs.readFileSync(path.join(root, "piano-adventure.js"), "utf8"),
  context,
);
const signal = vm.runInContext("PianoSignal", context),
  data = vm.runInContext("PianoAdventureData", context);
let count = 0;
function check(name, run) {
  run();
  count++;
  console.log("PASS " + name);
}
check("silence is not a note", () =>
  assert.equal(signal.pitchFromPCM(new Float32Array(2048), 48000), null),
);
for (const rate of [44100, 48000])
  for (const number of [48, 60, 63, 67, 72, 84])
    check(`piano fundamental ${number} at ${rate} Hz`, () => {
      const hz = 440 * 2 ** ((number - 69) / 12),
        samples = Float32Array.from(
          { length: 2048 },
          (_, i) =>
            0.16 * Math.sin((2 * Math.PI * hz * i) / rate) +
            0.07 * Math.sin((4 * Math.PI * hz * i) / rate) +
            0.025 * Math.sin((6 * Math.PI * hz * i) / rate),
        );
      const estimate = signal.pitchFromPCM(samples, rate);
      assert.ok(estimate);
      assert.ok(
        Math.abs(1200 * Math.log2(estimate / hz)) < 20,
        `${hz} -> ${estimate}`,
      );
    });
check("unpitched noise is not a stable piano note", () => {
  let seed = 8231;
  const samples = Float32Array.from({ length: 2048 }, () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647 - 0.5) * 0.1;
  });
  assert.equal(signal.pitchFromPCM(samples, 48000), null);
});
check("a held note emits once; silence re-arms same-note input", () => {
  const gate = new signal.NoteGate(),
    hits = [];
  for (let t = 0; t <= 500; t += 60) {
    const note = gate.sample(0.04, 60, t);
    if (note) hits.push(note);
  }
  assert.equal(hits.length, 1);
  gate.sample(0, null, 600);
  gate.sample(0, null, 750);
  gate.sample(0.05, 60, 900);
  assert.equal(gate.sample(0.05, 60, 960), "C4");
});
check("a stable changed pitch emits without requiring silence", () => {
  const gate = new signal.NoteGate();
  gate.sample(0.04, 60, 0);
  assert.equal(gate.sample(0.04, 60, 60), "C4");
  gate.sample(0.04, 62, 400);
  assert.equal(gate.sample(0.04, 62, 460), "D4");
});
check("a fresh attack allows repeated piano notes", () => {
  const gate = new signal.NoteGate();
  gate.sample(0.04, 60, 0);
  gate.sample(0.04, 60, 60);
  gate.sample(0.015, 60, 400);
  assert.equal(gate.sample(0.07, 60, 460), "C4");
  assert.equal(gate.sample(0.06, 60, 520), null);
  assert.equal(gate.sample(0.05, 60, 580), null);
});
check("rhythm onset gate ignores sustain", () => {
  const gate = new signal.NoteGate();
  assert.equal(gate.sample(0.04, null, 0, true), "C4");
  assert.equal(gate.sample(0.04, null, 200, true), null);
  gate.sample(0.01, null, 300, true);
  assert.equal(gate.sample(0.05, null, 500, true), "C4");
});
for (const [level, patterns] of data.rhythms.entries())
  for (const [round, pattern] of patterns.entries())
    check(
      `rhythm level ${level} round ${round}, free tempo and latency`,
      () => {
        const expected = data.rhythmOnsets(pattern);
        for (const beat of [450, 690, 1100]) {
          const taps = expected.map(
            (value, i) => 5000 + value * beat + (i % 2 ? 34 : -21),
          );
          assert.equal(data.assessRhythm(expected, taps).matched, true);
        }
      },
    );
check("equal gaps do not pass a short-long pattern", () =>
  assert.equal(data.assessRhythm([0, 1, 3], [0, 600, 1200]).matched, false),
);
check("a rest must occupy time between taps", () =>
  assert.equal(data.assessRhythm([0, 2, 3], [0, 650, 1300]).matched, false),
);
check("duplicate chord events do not count as a rhythm", () =>
  assert.equal(data.assessRhythm([0, 1, 2], [0, 0, 600]).matched, false),
);
check("all six foundations have matching visual labels", () => {
  assert.equal(data.foundations.length, 6);
  for (const lesson of data.foundations)
    assert.equal(lesson.notes.length, lesson.labels.length);
});
check("echo phrases include repeated-note practice at every level", () => {
  for (const level of data.echoes)
    assert.ok(
      level.some((phrase) =>
        phrase.some((note, i) => i && note === phrase[i - 1]),
      ),
    );
});
// Validate every rotation, not just the first visit to each planet.
vm.runInContext(fs.readFileSync(path.join(root, "orbit.js"), "utf8"), context);
const orbit = vm.runInContext("OrbitMusic", context);
for (let variant = 0; variant < 3; variant++) {
  const tasks = (world) =>
    [0, 1, 2].map((round) => orbit.exercise(world, round, variant));
  check(`ear training ${variant} covers up, down and repeated notes`, () => {
    const directions = tasks(0).map(({ notes: [a, b], answer }) => {
      assert.equal(answer, Math.sign(b - a));
      return answer;
    });
    assert.deepEqual(directions.sort(), [-1, 0, 1]);
  });
  check(`walking and skipping ${variant} stay on the five white keys`, () => {
    tasks(1).forEach(({ notes: [a, b], ask, answer }, i) => {
      assert.ok(orbit.keys[a] && orbit.keys[b]);
      assert.equal(b, answer);
      assert.ok(ask.includes(b > a ? "右" : "左"));
      assert.equal(Math.abs(b - a), i === 0 ? 1 : 2);
    });
  });
  check(
    `C major triad ${variant} has a different missing note each round`,
    () => {
      const missing = tasks(3).map(({ notes, gap, answer }) => {
        assert.equal(notes.map((v) => orbit.keys[v]).join(), "C4,E4,G4");
        assert.equal(notes[gap], answer);
        return answer;
      });
      assert.deepEqual(missing.sort(), [0, 2, 4]);
    },
  );
  check(`bar puzzles ${variant} preserve four beats including the rest`, () => {
    tasks(2).forEach((task, i) => {
      assert.equal(task.answer, ["two", "rest", "pair"][i]);
      assert.equal(task.choices.filter((n) => n === task.answer).length, 1);
      const filled = orbit.barSequence(task, true);
      const empty = orbit.barSequence(task, false);
      assert.equal(
        filled.reduce((sum, e) => e.duration + sum, 0),
        4,
      );
      assert.equal(
        empty.reduce((sum, e) => e.duration + sum, 0),
        4,
      );
      assert.ok(empty.filter((e) => e.pos === task.gap).every((e) => !e.note));
      assert.equal(filled.filter((e) => !e.note).length, i === 1 ? 1 : 0);
      if (i === 2)
        assert.equal(filled.filter((e) => e.duration === 0.5).length, 2);
    });
  });
}
check("all four-note drawings keep their order, contour and source", () => {
  for (let k = 0; k < 625; k++) {
    const song = [0, 1, 2, 3].map((i) => Math.floor(k / 5 ** i) % 5);
    const saved = [...song];
    const read = (mode) =>
      orbit
        .sequence(song, mode)
        .map((e) => e.note)
        .join();
    const notes = song.map((n) => orbit.keys[n]);
    assert.equal(read("listen"), notes.join());
    assert.equal(read("octave"), notes.map((n) => n[0] + "5").join());
    assert.equal(read("reverse"), notes.reverse().join());
    assert.deepEqual(song, saved);
  }
});
check(
  "invalid or partial local data never supplies a pitch or a new star",
  () => {
    const safe = orbit.restore({
      stars: [0, 4, 4, 5, null],
      rounds: [-1, 4, 1],
      song: ["<tag>", 1.5, 3],
      last: 99,
    });
    assert.equal(safe.stars.join(), "0,4");
    assert.equal(safe.rounds.join(), "0,0,1,0,0");
    assert.equal(safe.song.join(), ",,3,");
    assert.equal(safe.last, 0);
    assert.equal(orbit.restore(null).song.length, 4);
  },
);
check("ten spoken instructions ship with the exercises", () => {
  for (const id of [
    "ears",
    "left-one",
    "right-one",
    "left-skip",
    "right-skip",
    "half",
    "rest",
    "pair",
    "chord",
    "draw",
  ]) {
    assert.ok(
      fs.statSync(path.join(root, "assets/voice/orbit-" + id + ".m4a")).size >
        12000,
    );
  }
});

vm.runInContext(
  fs.readFileSync(path.join(root, "first-year.js"), "utf8"),
  context,
);
const year = vm.runInContext("FirstYear", context);
check(
  "first year has four stages with 13 weeks and four distinct prompts per week",
  () => {
    assert.equal(year.chapters.length, 4);
    assert.equal(year.weeks.length, 52);
    assert.equal(year.total, 208);
    for (const w of year.weeks) {
      assert.ok(w.family && w.cue && w.name);
      assert.equal(w.examples.length, 4);
      assert.equal(new Set(w.examples).size, 4);
    }
  },
);
check(
  "all first-year activities have a playable answer and review at or below the current level",
  () => {
    for (let index = 0; index < year.total; index++) {
      for (let day = 0; day < 12; day++) {
        const activity = year.plan(index, day);
        assert.equal(activity.length, 3);
        assert.ok(activity[0].source < index || index < 4);
        assert.equal(activity[2].source, index);
        for (const task of activity) {
          if (task.kind === "score") {
            assert.equal(task.hands.length, task.groups.length);
            assert.ok(index >= 26 * 4);
            for (const [g, group] of task.groups.entries()) {
              assert.ok(["left", "right"].includes(task.hands[g]));
              assert.ok(!group[0].rest && !group.at(-1).rest);
              for (const item of group) {
                if (!item.rest)
                  assert.ok(
                    Number.isInteger(item.step) &&
                      item.step >= 0 &&
                      item.step <= 4,
                  );
                assert.ok([0.5, 1, 2, 4].includes(item.beats));
              }
              if (task.meter)
                assert.equal(
                  group.reduce((n, item) => n + item.beats, 0),
                  Number(task.meter[0]),
                );
            }
          } else if (task.kind === "orbit") {
            assert.ok([0, 1, 2, 3, 4].includes(task.world));
            if (task.world === 3) assert.ok(index >= 48 * 4);
          } else {
            assert.ok(task.rounds.length > 0);
            for (const round of task.rounds) {
              if (task.kind === "rhythm") {
                const onsets = data.rhythmOnsets(round.pattern);
                assert.ok(onsets.length >= 3);
                assert.ok(
                  data.assessRhythm(
                    onsets,
                    onsets.map((v) => v * 650),
                  ).matched,
                );
              } else {
                assert.ok(round.notes.every((n) => /^[A-G]#?[345]$/.test(n)));
                if (round.labels)
                  assert.equal(round.notes.length, round.labels.length);
                if (round.beats)
                  assert.equal(round.notes.length, round.beats.length);
              }
            }
          }
        }
      }
    }
  },
);
check(
  "each example preview uses the actual pitch, rest and duration of each phrase",
  () => {
    for (let index = 0; index < year.total; index++) {
      const core = year.main(index),
        demo = year.previewNotes(index);
      if (core.kind === "score") {
        for (const [g, bar] of core.groups.entries()) {
          for (const [n, note] of bar.entries()) {
            const wanted = note.rest
              ? undefined
              : "CDEFG"[note.step] + (core.hands[g] === "left" ? "3" : "4");
            assert.equal(demo[g][n].note, wanted);
            assert.equal(demo[g][n].beats, note.beats);
          }
        }
      } else if (core.kind === "foundation") {
        const phrase = core.rounds[0];
        for (const [n, note] of phrase.notes.entries()) {
          assert.equal(demo[0][n].note, note);
          assert.equal(demo[0][n].beats, phrase.beats?.[n] || 1);
        }
      } else {
        assert.equal(
          demo[0].map((t) => (t.note ? "1" : "_")).join(""),
          year.weeks[Math.floor(index / 4)].examples[index % 4],
        );
      }
    }
  },
);
check(
  "daily variants are stable on reload and a long break never skips work",
  () => {
    const state = year.restore();
    year.rollover(state, 5);
    const first = year.plan(state.active, state.day);
    year.mark(state, { index: 0, slot: 0 });
    assert.equal(year.rollover(state, 5), false);
    assert.deepEqual(year.plan(state.active, state.day), first);
    year.rollover(state, 6);
    assert.equal(state.active, 0);
    assert.equal(state.marks[0], 1);
    assert.notDeepEqual(year.plan(0, 6)[1], first[1]);
    assert.deepEqual(year.plan(0, 6)[2], first[2]);
    year.mark(state, { index: 0, slot: 2, needsHelp: true });
    year.mark(state, { index: 0, slot: 2, needsHelp: true });
    assert.equal(year.firstOpen(state.marks[0]), 1);
    year.mark(state, { index: 0, slot: 1 });
    assert.equal(state.active, 0);
    year.rollover(state, 306);
    assert.equal(state.active, 1);
    const redo = year.plan(1, state.day, state.review)[0];
    assert.equal(redo.retry, true);
    assert.equal(redo.source, 0);
    year.mark(state, { ...redo, index: 1, slot: 0 });
    assert.equal(state.retry, null);
  },
);
check(
  "each set can be revisited and completion of the book requires all 208 stars",
  () => {
    const state = year.restore({
      active: -1,
      day: "bad",
      marks: [15, -1, null, 8.3],
      retry: 999,
    });
    assert.equal(state.active, 0);
    assert.equal(state.retry, null);
    assert.ok(state.marks.every((m) => m === 0));
    year.choose(state, 207, 15);
    for (const slot of [2, 1, 0]) year.mark(state, { index: 207, slot });
    assert.equal(year.nextIndex(state), 0);
    for (let i = 0; i < 207; i++) {
      year.rollover(state, 16 + i);
      assert.equal(state.active, i);
      for (let slot = 0; slot < 3; slot++) year.mark(state, { index: i, slot });
    }
    assert.equal(year.nextIndex(state), null);
    assert.equal(year.firstOpen(state.marks[0]), undefined);
    year.choose(state, 0, 999);
    assert.equal(state.marks[0], 7);
  },
);
check(
  "the next review uses the actual missed phrase after a hand change",
  () => {
    const state = year.restore();
    year.choose(state, 148, 10);
    year.mark(state, { slot: 2, index: 148, needsHelp: true, missedGroup: 1 });
    year.choose(state, 149, 12);
    const restored = year.restore(JSON.parse(JSON.stringify(state)));
    const warm = year.plan(149, 12, restored.review, restored.reviewGroup)[0];
    assert.equal(warm.retry, true);
    assert.deepEqual(warm.groups[0], year.main(148).groups[1]);
    assert.equal(warm.hands[0], "left");
  },
);
check(
  "all 52 spoken lessons and three game prompts ship with the first-year book",
  () => {
    const ids = year.weeks.map((_, i) => String(i + 1).padStart(2, "0"));
    for (const name of [...ids, "echo", "rhythm", "warm"]) {
      assert.ok(
        fs.statSync(path.join(root, "assets/voice/year-" + name + ".m4a"))
          .size > 8000,
      );
    }
  },
);
check(
  "four consecutive practice days vary listening within each week and across boundaries",
  () => {
    for (let day = 0; day < 60; day++) {
      const heard = new Set();
      let previous = null;
      for (let i = 0; i < year.total; i++) {
        if (i % 4 === 0) heard.clear();
        const signature = JSON.stringify(year.plan(i, day + i)[1]);
        assert.notEqual(
          signature,
          previous,
          "same listening on consecutive days before set " + i,
        );
        assert.ok(
          !heard.has(signature),
          "repeat in week " + (1 + Math.floor(i / 4)),
        );
        heard.add(signature);
        previous = signature;
      }
    }
  },
);
const scores = vm.runInNewContext(
  fs.readFileSync(path.join(root, "music-data.js"), "utf8") +
    "\n;({pieces:MUSIC_PIECES,perform:scorePerformance})",
);
const blessing = scores.pieces.find((p) => p.id === "zhufu-zuguo");
check("full score follows the two endings and printed time changes", () => {
  const route = Array.from({ length: 33 }, (_, i) => i + 1);
  const order = [...route.slice(0, 27), ...route.slice(1, 25), ...route.slice(27)];
  assert.deepEqual([...blessing.order], order);
  for (const [i, number] of order.entries()) {
    const beats = [9, 18, 29, 31].includes(number) ? 2 : 4;
    assert.equal(blessing.meters[i], beats + "/4");
    for (const side of ["right", "left"]) {
      const bar = blessing.hands[side][i];
      assert.equal(bar.reduce((sum, note) => sum + note.beats, 0), beats);
      for (const n of bar) if (!n.rest) assert.match(String(n.finger), /^[1-5]$/);
    }
  }
});
check("bass roots and sparse changes follow the printed measures on both passes", () => {
  const roots = "-CFCGCFGG" + "CCAFDCAAD" + "GCFCGCCDC" + "DCGGCC";
  const cues = {2:"13",9:"2",11:"213",18:"2",19:"13",29:"2",31:"2"};
  assert.equal(roots.length, 33);
  for (const [i, number] of blessing.order.entries()) {
    const bar = blessing.hands.left[i];
    const root = bar[0].root;
    assert.equal(root || "-", roots[number - 1]);
    if (root) {
      assert.equal(root, bar[0].pitch[0]);
      assert.equal(bar[0].finger, 5);
    } else assert.ok(bar[0].rest);
    assert.ok(!bar[0].showFinger && bar.slice(1).every(n => !n.root));
    assert.equal(bar.filter(n => n.showFinger).map(n => n.finger).join(""), cues[number] || "");
  }
});
for (const [side, attacks] of [["right", 262], ["left", 402], ["both", 664]]) {
  check("score playback and reading use the same attacks for " + side, () => {
    const plan = scores.perform(blessing, side);
    assert.equal(plan.beats, 216);
    assert.ok(plan.frames.every((f, i) => i === 0 || f.beat > plan.frames[i-1].beat));
    const audio = plan.frames.flatMap((frame) => frame.notes);
    const keys = blessing.parts[side].flat().filter((n) => n.pitch);
    assert.equal(audio.length, attacks);
    assert.equal(audio.map((n) => n.pitch).join(), keys.map((n) => n.pitch).join());
    assert.ok(audio.every((n) => !n.tieIn && !n.rest && n.held > 0));
  });
}
check("the last tied D5 rings for five beats without re-attack", () => {
  const ending = scores.perform(blessing, "right", blessing.order.indexOf(30));
  const notes = ending.frames.flatMap((frame) => frame.notes);
  assert.equal(notes.map((n) => n.pitch).join(), "D5,C5,A4,C5");
  assert.equal(notes[0].held, 5);
  assert.equal(ending.frames.find((frame) => frame.notes[0]?.pitch === "C5").beat, 5);
});
console.log(`${count} learning checks passed.`);
