// Four short practice sets per topic. A week is a place in the book, not a deadline.
const FirstYear = (() => {
  const chapters = [
    { name: "琴键岛", skill: "听高低，找琴键", art: "foundation" },
    { name: "节奏港", skill: "听长短，数拍子", art: "rhythm" },
    { name: "读谱山", skill: "从中央 Do 开始", art: "course" },
    { name: "音乐厅", skill: "跳进、换手与创作", art: "practice" },
  ];
  // Each row contains four original elementary exercises. Upper/lowercase
  // denote C4–G4 / C3–G3. uv and xyz are the black-key groups, l/h are
  // register choices. A dash adds one beat, / halves a beat, _ is a rest.
  // | begins the next phrase or, for metered exercises, the next bar.
  const weeks = [];
  function topic(name, cue, family, examples, meter) {
    weeks.push({ name, cue, family, examples: examples.split(" "), meter });
  }
  topic(
    "两颗黑键",
    "先找两个一组的黑键，再跟着我弹。",
    "换到琴的另一边，请孩子自己找一对黑键，给你弹两声。",
    "uv vu uuv vuv",
  );
  topic(
    "三颗黑键",
    "找三个一组的黑键，听听中间那颗。",
    "请孩子找两组、三组各一处。蒙住你的眼睛，让孩子当老师。",
    "xy yz zyx xyzy",
  );
  topic(
    "高声和低声",
    "左边像大象，右边像小鸟。听完再回答。",
    "弹一高一低，让孩子用手臂举高、放低来回答，再互换角色。",
    "lh hl llh hhl",
  );
  topic(
    "一样还是不同",
    "同一颗键可以连弹两次。听听哪里变了。",
    "请孩子闭眼听两声，伸一根手指表示相同，两根表示不同。",
    "uu vv uvu vvu",
  );
  topic(
    "小手轮流唱",
    "左手弹低处，右手弹高处。轮流来。",
    "请孩子选舒服的手指。轮到另一只手时，上一只手能休息吗？",
    "lhhl hllh lhlh hlhl",
  );
  topic(
    "找到 Do",
    "两颗黑键左边紧挨的白键，就是 Do。",
    "离开屏幕，指着两颗黑键问『Do 在哪儿？』再换一组找。",
    "CC CCC Cc cCC",
  );
  topic(
    "Do 的邻居 Re",
    "两颗黑键中间的白键叫 Re。",
    "请孩子从 Do 向右挪一个白键，再原路回家。",
    "CD DC CDD DCD",
  );
  topic(
    "加一颗 Mi",
    "两颗黑键右边紧挨的白键是 Mi。",
    "在真琴上点出 Do、Re、Mi，家长唱一个，孩子弹一个。",
    "DE ED CDE EDC",
  );
  topic(
    "三颗音爬楼梯",
    "沿着相邻的白键，听谁在上楼、下楼。",
    "你弹上楼，孩子接下楼。新一轮让孩子先出发。",
    "CDED EDCD DEDC CDEDC",
  );
  topic(
    "碰一碰 Fa",
    "三颗黑键左边的白键叫 Fa，挨着 Mi。",
    "请孩子找到 Mi 和 Fa，两颗白键中间藏了黑键吗？",
    "EF FE DEF FEDC",
  );
  topic(
    "走到 Sol",
    "三颗黑键里，左边两颗中间的白键是 Sol。",
    "请孩子在三颗黑键旁找到 Fa 和 Sol，再从 Sol 一步一步走回 Do。",
    "FG GF EFG GFEDC",
  );
  topic(
    "左手回一句",
    "右手在高处弹，左手在低处回答。",
    "两个音区各找一个 Do。让孩子用另一只手把同一句话再说一次。",
    "Cc Dd CDcd DEed",
  );
  topic(
    "琴键岛小舞台",
    "听一段，再用两只手轮流给家人演一段。",
    "请孩子选一句喜欢的，演完鞠个躬。一起改掉最后一个音。",
    "uvvu xyzy CDEDC CDcdc",
  );

  topic(
    "脚步一样长",
    "先跟着我一起踏步，每走一步弹一颗音。",
    "孩子弹四声，家长陪着走四步。听听每步之间的距离。",
    "CCCC CCDD DDEE EDCC",
  );
  topic(
    "一拍一个音",
    "我们把一拍唱成『嗒』，每拍换一颗音。",
    "在腿上拍四下，再把这四下搬到一颗琴键上。",
    "CDCD DCDC DEDE EDED",
  );
  topic(
    "两拍的长音",
    "数到二再松手。让声音坐满两拍。",
    "扶着玩具走两步，孩子保持同一颗音。听听声音什么时候停。",
    "C-C- D-D- E-D- C-D-",
  );
  topic(
    "长短来接力",
    "一拍唱嗒，两拍唱嗒啊。先唱再弹。",
    "跟着示范拍手，问哪颗音需要等久一些。网页只核对音高。",
    "CCD- C-DD D-EE EDC-",
  );
  topic(
    "四拍小火车",
    "一节车厢装四拍，长音可以占两格。",
    "用四块积木表示四拍，弹一个两拍的音时摸过两块。",
    "CDE- D-ED E-DC C-CD",
  );
  topic(
    "一口气数四拍",
    "按住一颗音，听它慢慢变轻，数完四拍。",
    "孩子保持长音，家长依次举起四根手指，再试着交换。",
    "C--- D--- E--- G---",
  );
  topic(
    "哪里要安静",
    "听到空的一拍，小手也休息。用任意键模仿。",
    "这次用节奏小火车。遇到空车厢继续数，手放在膝上。",
    "1_11 11_1 1_1_1 1_111",
  );
  topic(
    "两拍一组",
    "跟着数『一、二』，每个一都点点头。",
    "牵着玩具走两步，轻轻落在第一拍。让孩子自己数两组。",
    "CDCD DCDC C-D- E-DC",
  );
  topic(
    "三拍摇一摇",
    "边摇边数一二三，第一拍轻轻点头。",
    "先不用琴，抱着玩偶摇三下。孩子能在下一组的一拍回来吗？",
    "CDE EDC C-D ED-",
  );
  topic(
    "四拍走一圈",
    "一二三四，走完一圈再停下。",
    "让孩子带头数四拍。交换成你弹孩子拍，听长音占了几拍。",
    "CDEF EDC- D-ED C-E-",
  );
  topic(
    "同一句换只手",
    "右手在高处唱，左手在低处唱。",
    "请孩子在低处也找到 Do、Re、Mi，只用左手回答。",
    "cd de edc cdec",
  );
  topic(
    "音乐有问答",
    "先听前两颗音，再弹出后面的回答。",
    "先弹一小句，等孩子回应。让孩子试着换结尾，再来问你。",
    "CDDC DEED CDed DEdc",
  );
  topic(
    "节奏港小舞台",
    "选一句喜欢的，先拍手再弹给家人听。",
    "请孩子指挥你数拍，演完说出哪一声最长。最后一起编四颗音。",
    "C-DE GFE- c-de C-Dc",
  );

  topic(
    "谱上的中央 Do",
    "高音谱表下方，穿过短横线的音是中央 Do。",
    "先指谱上的小短线，再在钢琴中间找 Do。试着收起琴键提示。",
    "CC C-C CCC CC-C",
  );
  topic(
    "短线上的邻居",
    "比中央 Do 高一点，贴着最下面一条线的是 Re。",
    "看音符是穿过短线，还是贴在第一线下方。用两根手指轮流弹。",
    "CD DC CDD DCD",
  );
  topic(
    "第一线上是 Mi",
    "从下往上数，高音谱表第一条线穿过 Mi。",
    "让孩子先在谱上指 Mi，接着沿白键一步一步走回中央 Do。",
    "DE ED CDE EDC",
  );
  topic(
    "谱上的小台阶",
    "音符向上一格，白键也往右走一步。",
    "遮住音名，先用手画出上行或下行方向，再弹出这句。",
    "CDED EDCD DDEDC CDEDC",
  );
  topic(
    "Fa 住在第一间",
    "高音谱表的第一间在下面两条线之间。",
    "请孩子说说 Mi 和 Fa 谁在线上、谁在中间。",
    "EF FE DEF FED",
  );
  topic(
    "第二线上的 Sol",
    "顺着高音谱号向里绕，找到第二线的 Sol。",
    "从 Sol 慢慢弹回 Do。哪一颗音和 Sol 一样住在线上？",
    "FG GFE DEFG GFEDC",
  );
  topic(
    "五颗音读一读",
    "先看起点，再找重复和转弯的地方。",
    "指着乐谱，让孩子先说出最高的一颗音，再慢慢读下来。",
    "CDEF FEDC EFGF GFED",
  );
  topic(
    "低音谱号的 Fa",
    "低音谱号两点之间那条线，是低处的 Fa。",
    "请孩子在琴的低处找一组三颗黑键，从左边的白键开始。",
    "ff f-f fff f-ff",
  );
  topic(
    "低处的 Mi 和 Sol",
    "从 Fa 往下一格是 Mi，往上一格是 Sol。",
    "一边看低音谱，一边让左手从 Fa 走到两个邻居。",
    "fe fg efg gfe",
  );
  topic(
    "左手找 Do",
    "低音谱表的第二间是低处的 Do，从那里往上走。",
    "请孩子从低处的 Do 走到 Mi，再走回来。只用左手慢慢弹。",
    "cd dc cde edc",
  );
  topic(
    "低音谱上的五颗音",
    "左手也能从低处的 Do 一路走到 Sol。",
    "把低音谱号的 Fa 当作路标。能找回它旁边的 Mi 吗？",
    "cdef defg gfed fedc",
  );
  topic(
    "换谱号换只手",
    "每换一句先看谱号，手也要跟着换。",
    "让孩子先指给你看，该哪只手唱了？每次只读一行。",
    "CD|cd de|DE EDC|edc cde|EDC",
  );
  topic(
    "读谱山小舞台",
    "读完上一句，再让另一只手接着弹。",
    "先关掉琴键提示试一句，遇到困难可以再打开。听听两只手的回答。",
    "CDE|edc def|FED GFE|efg cde|EDC",
  );

  topic(
    "跳过一颗音",
    "Do 到 Mi 跳过 Re。谱上从线跳到线。",
    "请孩子数一数跳过了几颗白键，再换一个起点。",
    "CE EC CEC ECE",
  );
  topic(
    "线到线，间到间",
    "三度跳进会从线到线，或者从间到间。",
    "在谱里找出两颗音都住在间里的地方，唱一唱。",
    "DF FD EG GEG",
  );
  topic(
    "走一步再跳",
    "相邻的音走一步，隔一颗的音跳一下。",
    "孩子弹，你在桌上用两根手指走或跳。再交换。",
    "CDEG GFDC CEDF FDCE",
  );
  topic(
    "左手也会跳",
    "在低音谱上找一对三度，换左手弹。",
    "先唱后弹，听左手的 Do 到 Mi 和右手有什么不同。",
    "ce df ege gec",
  );
  topic(
    "谱里的长和短",
    "四分音符唱一拍，二分音符唱两拍。",
    "请孩子找空心、有杆的音，数两拍再松开。",
    "CCD- D-ED E-DC C-E-",
    "4/4",
  );
  topic(
    "小节里的休止",
    "闪电形的休止符要空一拍，心里接着数。",
    "休止时朝你点头。网页会帮忙向前走，实际停得稳不稳由你来听。",
    "C_DE CC_E E_DC C_E-",
    "4/4",
  );
  topic(
    "两拍的小节",
    "把四分音符当作一拍，每个小节数两拍。",
    "孩子读两小节，你拍出每个小节的第一拍。",
    "CD|E- DE|DC ec|d- GF|E-",
    "2/4",
  );
  topic(
    "三拍的小节",
    "第一拍点头，每小节摇三下。",
    "试着让孩子数一二三，看看两拍的音后还剩几拍。",
    "CDE|D-C D-E|FED cde|d-c GEF|E-D",
    "3/4",
  );
  topic(
    "两颗小音挤一拍",
    "两个八分音符各唱半拍，合起来是一拍。",
    "先唱『哒哒、哒』再弹。两颗快音占一拍，手腕保持放松。",
    "C/D/E E/D/C D/E/F G/F/E",
    "2/4",
  );
  topic(
    "和弦拆开弹",
    "把 Do、Mi、Sol 分开弹，听听它们怎么相遇。",
    "你试着把三颗音一起按下，请孩子听完再一颗一颗弹出来。",
    "CEG GEC ceg gec",
    "3/4",
  );
  topic(
    "左右手接力",
    "一句结束换另一只手，数完四拍再交棒。",
    "一次一只手。你数拍，让孩子找到另一处 Do 再接下一句。",
    "CDE-|edc- ceg-|GEC- GFE-|cde- c-eg|E-DC",
    "4/4",
  );
  topic(
    "给旋律换结尾",
    "听第一句，再听第二句。结尾换到了哪里？",
    "听两种结尾，请孩子选一个喜欢的，再自己编第三种。",
    "CDE-|CDC- EFG-|EFE- ceg-|cec- GFE-|GEC-",
    "4/4",
  );
  topic(
    "我的第一年音乐会",
    "看谱号、数四拍，把自己的小音乐会弹给家人听。",
    "让孩子自己报幕，演一小段，再弹一段自己的四音作品。记下他最喜欢的一句。",
    "CDE-|EDC- ceg-|gec- C-D/E/F|GEC- cde-|GFE-|ceg-|EDC-",
    "4/4",
  );

  const total = weeks.length * 4;
  const valid = (n) => Number.isInteger(n) && n >= 0 && n < total;
  const pitch = {
    u: "C#4",
    v: "D#4",
    x: "F#4",
    y: "G#4",
    z: "A#4",
    l: "C3",
    h: "C5",
  };
  const keyName = {
    u: "左黑键",
    v: "右黑键",
    x: "左黑键",
    y: "中黑键",
    z: "右黑键",
    l: "低低的",
    h: "高高的",
  };
  const sol = ["Do", "Re", "Mi", "Fa", "Sol"];
  const white = (letter) => "CDEFG".indexOf(letter.toUpperCase());
  const isLeft = (letter) => "cdefg".includes(letter);
  function pattern(example) {
    return Array.from(example, (c) => (c === "_" ? { rest: 1 } : Number(c)));
  }
  function decode(phrase) {
    return phrase.match(/[A-Za-z_](?:-+|\/)?/g).map((token) => {
      const c = token[0],
        beats = token.endsWith("/") ? 0.5 : token.length;
      if (c === "_") return { rest: true, beats };
      const step = white(c),
        hand = isLeft(c) ? "left" : "right";
      const note = pitch[c] || c.toUpperCase() + (hand === "left" ? "3" : "4");
      return { c, beats, step, note, hand };
    });
  }
  function main(index) {
    const w = Math.floor(index / 4),
      week = weeks[w],
      example = week.examples[index % 4];
    const details = {
      title: week.name,
      message: week.cue,
      tip: week.family,
      source: index,
    };
    if (w === 19)
      return {
        ...details,
        kind: "rhythm",
        rounds: [{ pattern: pattern(example) }],
      };
    const phrases = example.split("|").map(decode);
    if (w >= 26) {
      return {
        ...details,
        kind: "score",
        meter: week.meter,
        hands: phrases.map((p) => p[0].hand),
        groups: phrases.map((p) =>
          p.map(({ rest, step, beats }) =>
            rest ? { rest: true, beats } : { step, beats },
          ),
        ),
      };
    }
    const notes = phrases[0],
      black = notes.every((t) => t.c in keyName && t.c !== "l" && t.c !== "h"),
      register = notes.every((t) => t.c === "l" || t.c === "h"),
      hands = notes.some((t) => t.hand === "left"),
      rhythm = w >= 13 && (!hands || notes.some((t) => t.beats !== 1));
    return {
      ...details,
      kind: "foundation",
      family: black ? "black" : null,
      rounds: [
        {
          ...details,
          notes: notes.map((t) => t.note),
          family: black ? "black" : null,
          labels: notes.map(
            (t) =>
              keyName[t.c] ||
              (hands ? (t.hand === "left" ? "左 " : "右 ") : "") + sol[t.step],
          ),
          beats: rhythm ? notes.map((t) => t.beats) : undefined,
          ranges: register
            ? notes.map((t) => (t.c === "l" ? "low" : "high"))
            : undefined,
        },
      ],
    };
  }
  const orbitNames = [
    "听辨高低",
    "走还是跳",
    "拼满四拍",
    "和弦捉迷藏",
    "画四颗音",
  ];
  const train = [
    ["111", "1111", "11111"],
    ["1121", "211", "121"],
    ["1_11", "11_1", "1_1_1"],
  ];
  const echoBank = [
    ["uv", "vu", "uu", "vv"],
    ["xy", "yz", "zy", "yx"],
    ["CD", "DC", "CC", "DD"],
    ["CD", "DE", "ED", "DC", "EC"],
    ["CDE", "EDD", "EDC", "CDC", "DED", "EDE"],
    ["DEF", "EFD", "FED", "CDD", "DEC"],
    ["EFG", "GFE", "DED", "CDE", "FEF", "CDC"],
    ["CDED", "GFED", "EFGG", "DEDC", "CDCD"],
    ["CEGC", "EGFD", "GECG", "DFEC", "EDCE"],
  ];
  function listening(index, seed) {
    const w = Math.floor(index / 4),
      part = index % 4;
    // Independent listening and notation difficulty. No notation in the early games.
    const concert = w % 13 === 12 && part === 3;
    let world = concert ? 4 : null;
    if (part === 1) {
      if (w >= 48) world = 3;
      else if (w >= 40) world = 1;
      else if (w >= 11 && w % 3 === 2 && w % 13 !== 12) world = 4;
      else if (w < 13 || w % 3 === 0) world = 0;
    }
    if (w >= 47 && part === 2) world = 2;
    if (world !== null)
      return { kind: "orbit", world, title: orbitNames[world] };
    if ((part === 2 && w >= 5) || (w >= 13 && part === 1)) {
      const level = w < 15 ? 0 : w < 19 ? 1 : seed % 3;
      return {
        kind: "rhythm",
        title: ["踩稳脚步", "听长和短", "听见休止"][level],
        rounds: [0, 1].map((i) => ({
          pattern: pattern(train[level][(seed + i) % 3]),
        })),
      };
    }
    const level =
      w === 0
        ? 0
        : w < 6
          ? w % 2
          : w < 7
            ? 2
            : w < 9
              ? 3
              : w === 9
                ? 5
                : w < 12
                  ? 4
                  : w < 26
                    ? 6
                    : w < 39
                      ? 7
                      : 8;
    const bank = echoBank[level];
    // Vary the answer to the first call even when its opening is familiar.
    const second = [1, 2, 2, 3][part];
    const rounds = [0, 1].map((i) => {
      const events = decode(bank[(seed + i * second) % bank.length]);
      if (level < 2)
        return {
          notes: events.map((t) => t.note),
          labels: events.map((t) => keyName[t.c]),
        };
      // In the reading stages, hear the same contour from a new key or in the other hand.
      if (w >= 26) {
        const maxStep = Math.max(...events.map((t) => t.step));
        const minStep = Math.min(...events.map((t) => t.step));
        const shift = (seed % (5 - maxStep + minStep)) - minStep;
        const octave = w >= 33 && (w + part + i) % 2 === 1 ? "3" : "4";
        return { notes: events.map((t) => "CDEFG"[t.step + shift] + octave) };
      }
      return { notes: events.map((t) => t.note) };
    });
    return {
      kind: "echo",
      rounds,
      title: ["", "", "两音回声", "三音回声", "四音回声"][
        rounds[0].notes.length
      ],
    };
  }
  function plan(index, day, review = null, reviewGroup = 0) {
    const w = Math.floor(index / 4),
      part = index % 4,
      seed = day + index;
    const retry = valid(review) && review < index;
    // Revisit an earlier skill at a wider distance as we progress.
    const earlier = Math.max(0, w - [1, 3, 7, 1][(day + part * 2) % 4]);
    let source = retry ? review : earlier * 4 + (seed % 4);
    if (!retry && earlier === w) source = w * 4 + ((part + 1 + (day % 3)) % 4);
    const warm = main(source);
    if (w === 0 && !retry) {
      const left = day % 2 === 0;
      warm.title = left ? "左边弹两下" : "右边弹两下";
      const round = warm.rounds[0];
      round.notes = Array(2).fill(left ? "C#4" : "D#4");
      round.labels = Array(2).fill(left ? "左黑键" : "右黑键");
      warm.message = round.message = "从两个一组的黑键里选一颗，轻轻弹两下。";
    }
    if (warm.kind === "score") {
      const g = retry && warm.groups[reviewGroup] ? reviewGroup : 0;
      warm.groups = [warm.groups[g]];
      warm.hands = [warm.hands[g]];
      warm.reviewGroup = g;
    }
    warm.retry = retry;
    return [warm, listening(index, seed), main(index)];
  }
  function restore(raw) {
    return {
      active: valid(raw?.active) ? raw.active : 0,
      day: Number.isInteger(raw?.day) && raw.day >= 0 ? raw.day : null,
      marks: Array.from({ length: total }, (_, i) => {
        const n = raw?.marks?.[i];
        return Number.isInteger(n) && n >= 0 && n <= 7 ? n : 0;
      }),
      review: valid(raw?.review) ? raw.review : null,
      retry: valid(raw?.retry) ? raw.retry : null,
      retryGroup:
        Number.isInteger(raw?.retryGroup) &&
        raw.retryGroup >= 0 &&
        raw.retryGroup < 4
          ? raw.retryGroup
          : 0,
      reviewGroup:
        Number.isInteger(raw?.reviewGroup) &&
        raw.reviewGroup >= 0 &&
        raw.reviewGroup < 4
          ? raw.reviewGroup
          : 0,
    };
  }
  const firstOpen = (mask) => [0, 1, 2].find((slot) => !(mask & (1 << slot)));
  function nextIndex(state) {
    for (let i = 1; i <= total; i++) {
      const next = (state.active + i) % total;
      if (state.marks[next] !== 7) return next;
    }
    return null;
  }
  function choose(state, index, day) {
    if (!valid(index)) return;
    if (state.active === index && state.day === day) return;
    state.active = index;
    state.day = day;
    state.review = state.retry;
    state.reviewGroup = state.retryGroup;
  }
  function rollover(state, day) {
    if (state.day === day) return false;
    const next = state.marks[state.active] === 7 ? nextIndex(state) : null;
    choose(state, next ?? state.active, day);
    return true;
  }
  function mark(state, card) {
    if (!valid(card.index) || ![0, 1, 2].includes(card.slot)) return;
    state.marks[card.index] |= 1 << card.slot;
    if (card.slot === 2 && card.needsHelp) {
      state.retry = card.index;
      state.retryGroup = card.missedGroup ?? 0;
    }
    if (
      card.slot === 0 &&
      card.retry &&
      !card.needsHelp &&
      state.retry === card.source
    )
      state.retry = null;
  }
  function previewNotes(i) {
    const card = main(i);
    if (card.kind === "rhythm")
      return [
        card.rounds[0].pattern.map((t) => ({
          note: t.rest ? null : "C4",
          beats: 1,
          label: t.rest ? "停" : "拍",
        })),
      ];
    return weeks[Math.floor(i / 4)].examples[i % 4].split("|").map((phrase) =>
      decode(phrase).map((t) => ({
        note: t.note,
        beats: t.beats,
        label: t.rest
          ? "停"
          : keyName[t.c]
              ?.replace("黑键", "")
              .replace("低低的", "低")
              .replace("高高的", "高") || sol[t.step],
      })),
    );
  }
  return {
    chapters,
    weeks,
    total,
    plan,
    main,
    restore,
    firstOpen,
    nextIndex,
    choose,
    rollover,
    mark,
    previewNotes,
  };
})();

(() => {
  if (typeof document === "undefined") return;
  const q = (id) => document.getElementById(id);
  const {
    chapters,
    weeks,
    plan,
    restore,
    firstOpen,
    nextIndex,
    choose,
    rollover,
    mark,
  } = FirstYear;
  const key = "mars-piano-year-one-v1";
  let state = restore(),
    unsaved = false,
    selected = 0;
  try {
    state = restore(JSON.parse(localStorage.getItem(key)));
  } catch {
    /* Invalid data starts a fresh book. Other learning records are independent. */
  }
  function localDay() {
    const d = new Date();
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  }
  const weekOf = (i) => Math.floor(i / 4);
  const unitOf = (i) => Math.floor(i / 52);
  const place = (i) => `第 ${weekOf(i) + 1} 周 · 第 ${1 + (i % 4)} 练`;
  const mask = () => state.marks[state.active];
  const tasks = (i) =>
    i === state.active
      ? plan(i, state.day, state.review, state.reviewGroup)
      : plan(i, state.day, state.retry, state.retryGroup);
  const stars = (w) =>
    state.marks.slice(w * 4, w * 4 + 4).filter((m) => m === 7).length;
  const checkCount = (m) => [1, 2, 4].filter((bit) => bit & m).length;
  const pickWeek = (w) => {
    if (w === weekOf(state.active)) return state.active;
    const open = state.marks.slice(w * 4, w * 4 + 4).findIndex((m) => m !== 7);
    return w * 4 + Math.max(0, open);
  };
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      unsaved = false;
    } catch {
      unsaved = true;
    }
  }
  function refresh() {
    if (
      document.body.classList.contains("show-home") &&
      !q("yearDialog").open &&
      rollover(state, localDay())
    )
      persist();
    const current = state.active,
      w = weekOf(current),
      list = tasks(current);
    q("yearPosition").textContent = place(current);
    q("yearOpen").setAttribute(
      "aria-label",
      `查看第一年课程，${place(current)}，${weeks[w].name}`,
    );
    q("dayProgress").textContent = unsaved
      ? "未保存"
      : `本组 ${checkCount(mask())}/3`;
    const type = list[1].kind;
    const headings = [
      list[0].retry ? "再试一次" : w ? "复习热身" : "琴键热身",
      type === "orbit" ? "星球挑战" : type === "rhythm" ? "节奏模仿" : "小耳朵",
      w < 26 ? "弹一弹" : "读谱练习",
    ];
    document.querySelectorAll("[data-daily]").forEach((button, i) => {
      const complete = !!(mask() & (1 << i));
      button.classList.toggle("done", complete);
      button.querySelector(".stop-number").textContent = complete
        ? "✓"
        : String(i + 1);
      button.querySelector("b").textContent = headings[i];
      button.querySelector("small").textContent = list[i].title;
      button.setAttribute(
        "aria-label",
        `${headings[i]}，${list[i].title}，${complete ? "已完成，可以重练" : "开始"}`,
      );
    });
    q("homeStartBtn").textContent =
      mask() === 7
        ? nextIndex(state) === null
          ? "第一年完成 · 回顾课程"
          : "今天练好啦 · 下一练 ›"
        : mask()
          ? "继续练习 →"
          : "开始练习 →";
    q("parentWeek").textContent = place(current) + " · " + weeks[w].name;
    q("parentGoal").textContent = weeks[w].family;
    q("parentReview").hidden = state.retry === null;
    if (state.retry !== null)
      q("parentReview").textContent =
        `「${weeks[weekOf(state.retry)].name}」上次有重试，热身时会再练这一句。`;
  }
  function start(slot) {
    const index = state.active;
    const card = { ...tasks(index)[slot], slot, index, place: place(index) };
    if (card.kind === "score") selectYearScore(card);
    else if (card.kind === "orbit")
      window.PianoOrbit.openWorld(card.world, card);
    else window.PianoAdventure.openYear(card);
  }
  function finish(card) {
    if (card.credited) return;
    card.credited = true;
    mark(state, card);
    persist();
    refresh();
  }
  function next() {
    const slot = firstOpen(mask());
    if (slot === undefined) showHome();
    else start(slot);
  }
  function nextLabel() {
    return mask() === 7 ? "收好星星，回首页" : "下一项 →";
  }
  function result() {
    if (unsaved) return "这次没能保存，还可以继续弹。";
    if (mask() !== 7)
      return `已经完成 ${checkCount(mask())} 项，休息一下也很好。`;
    const w = weekOf(state.active);
    if (nextIndex(state) === null)
      return "第一年完成啦！给家人开一场音乐会吧。";
    return stars(w) === 4
      ? `第 ${w + 1} 周的四颗星集齐了！`
      : "收集一颗星，今天可以收工啦！";
  }
  document.querySelectorAll("[data-daily]").forEach(
    (button, i) =>
      (button.onclick = () => {
        refresh();
        start(i);
      }),
  );
  q("homeStartBtn").onclick = () => {
    refresh();
    if (mask() === 7) {
      const index = nextIndex(state);
      if (index === null) return openMap();
      choose(state, index, localDay());
      persist();
      refresh();
    }
    next();
  };

  // The map demo uses the same notes and durations as the selected task.
  // It never sends notes into the practice input or awards a star.
  let demoTimer = null,
    activeNote = null;
  const stopDemo = () => {
    clearTimeout(demoTimer);
    demoTimer = null;
    if (activeNote) stopTone(activeNote);
    activeNote = null;
    q("yearPlayIcon").textContent = "▶";
    q("yearDemo").setAttribute("aria-pressed", "false");
    q("yearSample")
      .querySelectorAll(".sounding")
      .forEach((el) => el.classList.remove("sounding"));
  };
  function sample() {
    stopDemo();
    const phrases = FirstYear.previewNotes(selected),
      compact = phrases.flat().length > 7;
    const labels = compact
      ? phrases.map((p, i) => "第 " + (i + 1) + " 句")
      : phrases.flat().map((t) => t.label);
    q("yearSample").innerHTML = labels.map((l) => `<span>${l}</span>`).join("");
    q("yearDemo").setAttribute(
      "aria-label",
      "试听本次主课，" + labels.join("、"),
    );
  }
  q("yearDemo").onclick = () => {
    if (demoTimer !== null) return stopDemo();
    ensureAudio();
    const phrases = FirstYear.previewNotes(selected);
    const seq = phrases.flatMap((phrase, g) =>
      phrase.map((t) => ({ ...t, g })),
    );
    const children = q("yearSample").children;
    q("yearDemo").setAttribute("aria-pressed", "true");
    q("yearPlayIcon").textContent = "■";
    function step(i) {
      if (activeNote) stopTone(activeNote);
      if (i >= seq.length) return stopDemo();
      const { note, beats, g } = seq[i];
      for (const el of children)
        el.classList.toggle(
          "sounding",
          el === children[seq.length > 7 ? g : i],
        );
      activeNote = note ? Symbol("year-demo") : null;
      if (note) startTone(note, activeNote);
      demoTimer = setTimeout(() => {
        if (activeNote) stopTone(activeNote);
        activeNote = null;
        demoTimer = setTimeout(() => step(i + 1), 125 * beats);
      }, 500 * beats);
    }
    step(0);
  };

  let clip = null,
    owner = null;
  function stopVoice() {
    if (!clip) return;
    clip.onended = clip.onerror = null;
    clip.pause();
    owner.setAttribute("aria-pressed", "false");
    owner.setAttribute("aria-label", "听中文提示");
    clip = null;
    owner = null;
    window.PianoInput?.suspend(200);
  }
  function voice(button, card) {
    button.hidden = !card;
    button.onclick = null;
    if (!card) return;
    const id =
      card.slot === 0 && card.index < 4 && !card.retry
        ? "warm"
        : card.source != null
          ? String(1 + weekOf(card.source)).padStart(2, "0")
          : card.kind;
    button.onclick = () => {
      if (clip) return stopVoice();
      if (playing || locked || current()?.rest) return;
      stopSinging();
      const target = new Audio(
        pianoAssetUrl(`assets/voice/year-${id}.m4a?v=${window.PIANO_RELEASE}`),
      );
      owner = button;
      clip = target;
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "停止中文提示");
      window.PianoInput?.suspend(14000);
      target.onended = stopVoice;
      target.onerror = () => {
        if (target !== clip) return;
        stopVoice();
        button.setAttribute("aria-label", "语音未能播放，点按重试");
      };
      target.play().catch(() => target.onerror?.());
    };
  }
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".year-voice")) stopVoice();
      if (!e.target.closest("#yearDemo")) stopDemo();
    },
    true,
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopDemo();
      stopVoice();
    }
  });
  window.addEventListener("pagehide", () => {
    stopDemo();
    stopVoice();
  });

  function preview() {
    const w = weekOf(selected),
      week = weeks[w];
    const chapter = chapters[unitOf(selected)];
    q("weekNumber").textContent = `第 ${w + 1} 周  /  ${chapter.name}`;
    q("weekName").textContent = week.name;
    q("weekCue").textContent = week.cue;
    q("yearPicture").className = chapter.art + "-card";
    q("weekFamily").textContent = week.family;
    sample();
    q("yearSets").innerHTML = week.examples
      .map((_, r) => {
        const i = w * 4 + r,
          complete = state.marks[i] === 7,
          [warm, listen, core] = tasks(i);
        const label = complete
          ? "★"
          : state.marks[i]
            ? `${checkCount(state.marks[i])}/3`
            : "";
        const last =
          core.kind === "score"
            ? [...new Set(core.hands)].length > 1
              ? "换手接句"
              : core.hands[0] === "right"
                ? "右手读谱"
                : "左手读谱"
            : core.kind === "rhythm"
              ? "休止拍"
              : core.rounds[0].notes.length + " 颗音";
        const mission = [
          "听一听",
          "跟着弹",
          "换个弹法",
          w % 13 === 12 ? "音乐会" : "小表演",
        ][r];
        return `<button type="button" data-set="${i}" aria-pressed="${selected === i}" aria-label="第 ${r + 1} 练，${warm.title}，${listen.title}，${last}，${complete ? "已完成" : label || "还没有练"}"><span>第 ${r + 1} 练</span><b>${mission}</b><small>${listen.title}</small><i>${label}</i></button>`;
      })
      .join("");
    q("yearChoose").textContent =
      state.marks[selected] === 7
        ? "重练这次主课 →"
        : (state.marks[selected] ? "继续" : "开始") +
          "第 " +
          ((selected % 4) + 1) +
          " 练 →";
    q("yearChoose").setAttribute(
      "aria-label",
      q("yearChoose").textContent + "，" + week.name,
    );
  }
  function drawMap() {
    const chapter = unitOf(selected),
      w = weekOf(selected);
    q("yearSummary").textContent =
      `52 周 · 按进度走 · 已得 ${state.marks.filter((m) => m === 7).length} 颗星`;
    q("yearChapters").innerHTML = chapters
      .map(
        ({ name, skill }, i) =>
          `<button type="button" data-chapter="${i}" aria-pressed="${i === chapter}"><span>${i + 1}</span><div><b>${name}</b><small>${skill}</small></div></button>`,
      )
      .join("");
    q("yearWeeks").innerHTML = weeks
      .slice(chapter * 13, chapter * 13 + 13)
      .map(({ name }, i) => {
        const n = chapter * 13 + i,
          starCount = stars(n);
        return `<button type="button" data-week="${n}" aria-pressed="${n === w}" ${n === weekOf(state.active) ? 'aria-current="step"' : ""}><span>${String(n + 1).padStart(2, "0")}</span><b>${name}</b><i>${starCount ? "★ " + starCount : n === weekOf(state.active) ? "本周" : ""}</i></button>`;
      })
      .join("");
    const list = q("yearWeeks"),
      button = list.querySelector('[aria-pressed="true"]');
    list.scrollTop =
      button.offsetTop - list.clientHeight / 2 + button.clientHeight / 2;
    list.scrollLeft =
      button.offsetLeft - list.clientWidth / 2 + button.clientWidth / 2;
    preview();
  }
  function openMap() {
    refresh();
    selected = state.active;
    q("yearDialog").showModal();
    drawMap();
    q("yearDialog").scrollTop = 0;
  }
  q("yearOpen").onclick = openMap;
  q("parentYear").onclick = () => {
    q("parentDialog").close();
    openMap();
  };
  q("yearCurrent").onclick = () => {
    selected = state.active;
    drawMap();
  };
  q("yearChapters").onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const chapter = Number(button.dataset.chapter);
    selected =
      chapter === unitOf(state.active) ? state.active : pickWeek(chapter * 13);
    drawMap();
    q("yearChapters").children[chapter].focus({ preventScroll: true });
  };
  q("yearWeeks").onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    selected = pickWeek(Number(button.dataset.week));
    for (const el of q("yearWeeks").children)
      el.setAttribute("aria-pressed", String(el === button));
    preview();
  };
  q("yearSets").onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    selected = Number(button.dataset.set);
    preview();
    q("yearSets").children[selected % 4].focus({ preventScroll: true });
  };
  q("yearChoose").onclick = () => {
    q("yearDialog").close();
    if (!document.body.classList.contains("show-home")) showHome();
    choose(state, selected, localDay());
    persist();
    refresh();
    start(firstOpen(mask()) ?? 2);
  };
  q("yearDialog").addEventListener("close", () => {
    stopDemo();
    refresh();
  });
  window.PianoYear = {
    refresh,
    finish,
    next,
    nextLabel,
    result,
    voice,
    stopVoice,
    speaking: () => !!clip,
    setDone: () => mask() === 7,
  };
  window.addEventListener("pageshow", refresh);
  // Refresh a home screen left open overnight, never a live question.
  function atMidnight() {
    const now = new Date();
    const tomorrow = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1,
    );
    setTimeout(() => {
      refresh();
      atMidnight();
    }, tomorrow - now);
  }
  atMidnight();
  refresh();
})();
