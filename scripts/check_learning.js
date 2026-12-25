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
console.log(`${count} learning checks passed.`);
