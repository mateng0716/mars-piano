// The first six are short sight-reading excerpts. Modern-song entries are children's teaching adaptations, not official scores.
// Their left-hand lines are new, simplified accompaniments. Pieces are adapted into C major for beginner reading.
// Levels describe reading goals inspired by ABRSM Practical Piano sight-reading, not official exam-piece status.
const note=(pitch,beats=1)=>({pitch,beats});
const MUSIC_PIECES=[
  {
    title:'欢乐颂',composer:'贝多芬',grade:'1 级目标',meter:'4/4',key:'C 大调',
    description:'先认相邻的音，再读四拍小节。右手读原曲开头旋律，左手读简化伴奏。',
    source:'https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=528',
    hands:{
      right:[
        [note('E4'),note('E4'),note('F4'),note('G4')],
        [note('G4'),note('F4'),note('E4'),note('D4')],
        [note('C4'),note('C4'),note('D4'),note('E4')],
        [note('E4'),note('D4'),note('D4',2)]
      ],
      left:[
        [note('C3'),note('E3'),note('G3'),note('E3')],
        [note('G3'),note('D3'),note('G3'),note('D3')],
        [note('F3'),note('C3'),note('F3'),note('C3')],
        [note('G3'),note('D3'),note('G3'),note('C3')]
      ]
    }
  },
  {
    title:'小步舞曲',composer:'C. 佩措尔德',grade:'2 级目标',meter:'3/4',key:'C 大调 · 移调',
    description:'原曲是 G 大调；这里移到 C 大调，按三拍读开头，左手是简化伴奏。',
    source:'https://imslp.org/wiki/Minuet_(Pezold%2C_Christian)',
    hands:{
      right:[
        [note('G4'),note('C4',.5),note('D4',.5),note('E4',.5),note('F4',.5)],
        [note('G4'),note('C4'),note('C4')],
        [note('A4'),note('F4',.5),note('G4',.5),note('A4',.5),note('B4',.5)],
        [note('C5'),note('C4'),note('C4')]
      ],
      left:[
        [note('C3'),note('G3'),note('C3')],
        [note('E3'),note('G3'),note('C3')],
        [note('F3'),note('C3'),note('F3')],
        [note('C3'),note('G3'),note('C3')]
      ]
    }
  },
  {
    title:'致爱丽丝',composer:'贝多芬',grade:'3 级目标',meter:'3/8',key:'C 大调 · 教学改编',
    description:'移到 C 大调练习音区，保留开头 F♯–G 的半音动机，按每小节三个八分音符练习。',
    source:'https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=931',
    hands:{
      right:[
        [note('G5',.5),note('F#5',.5),note('G5',.5)],
        [note('F#5',.5),note('G5',.5),note('D5',.5)],
        [note('F5',.5),note('E5',.5),note('C5',.5)],
        [note('E4',.5),note('G4',.5),note('C5',.5)]
      ],
      left:[
        [note('C3',.5),note('G3',.5),note('C3',.5)],
        [note('G3',.5),note('C3',.5),note('G3',.5)],
        [note('C3',.5),note('G3',.5),note('C3',.5)],
        [note('E3',.5),note('G3',.5),note('C3',.5)]
      ]
    }
  },
  {
    title:'大梦归',composer:'陈曦 · 周深演唱',grade:'2 级目标',meter:'4/4',key:'C 大调 · 教学改编',modern:true,
    description:'把副歌短句改为 C 大调白键版，按四拍完整读一小节；左手用两个长音托住。',
    source:'https://www.youtube.com/watch?v=Xb8AQoiofOY',
    hands:{
      right:[
        [note('C5',.5),note('G5',.5),note('G5'),note('D5',.5),note('G5',.5),note('G5')],
        [note('E5',.5),note('E5',.5),note('F5'),note('G5'),note('F5')],
        [note('F5',.5),note('F5',.5),note('A5'),note('E5',.5),note('E5',.5),note('G5')],
        [note('F5',.5),note('F5',.5),note('G5'),note('F5',.5),note('E5',.5),note('D5')]
      ],
      left:[
        [note('C3',2),note('G3',2)],
        [note('A3',2),note('E3',2)],
        [note('F3',2),note('C3',2)],
        [note('G3',2),note('D4',2)]
      ]
    }
  },
  {
    title:'吉量',composer:'谭淇尹 · 周深演唱',grade:'2 级目标',meter:'4/4',key:'C 大调 · 教学改编',modern:true,
    description:'把开场反复出现的主题改为 C 大调白键版，跟着四拍练跳进、重复音和左手长音。',
    source:'https://www.youtube.com/watch?v=C7j-HocIXLE',
    hands:{
      right:[
        [note('B4',.5),note('C5',.5),note('C5',.5),note('G4',.5),note('B4',.5),note('C5',.5),note('C5')],
        [note('E5'),note('C5'),note('E5'),note('C5')],
        [note('B4',.5),note('C5',.5),note('C5',.5),note('G4',.5),note('F4',.5),note('G4',.5),note('E4',.5),note('C4',.5)],
        [note('E4'),note('C4'),note('E4'),note('C4')]
      ],
      left:[
        [note('C3',2),note('G3',2)],
        [note('C3',2),note('G3',2)],
        [note('A3',2),note('E3',2)],
        [note('C3',2),note('G3',2)]
      ]
    }
  },
  {
    title:'永远同在',composer:'木村弓',grade:'入门 · 最简版',meter:'3/4',key:'C 大调 · 白键版',modern:true,
    subtitle:'《千与千寻》主题曲 · 弱起 + 4 小节',
    description:'先练右手单音旋律；左手每小节只弹一个长音。保留开头弱起，慢速试听为每分钟 80 拍。',
    source:'https://youmi-kimura.com/cd_itsumo.html',
    scoreReference:'https://www.musicnotes.com/sheetmusic/sheeteria/always-with-me-easy/MN0260320',
    // One-beat pickup plus four complete bars, not the full song or a publisher's arrangement.
    pickupBeats:1,tempo:80,
    hands:{
      right:[
        [note('C5',.5),note('D5',.5)],
        [note('E5',.5),note('C5',.5),note('G5',1.5),note('E5',.5)],
        [note('D5'),note('G5'),note('D5')],
        [note('C5',.5),note('A4',.5),note('E5',1.5),note('C5',.5)],
        [note('B4',2),note('C5',.5),note('B4',.5)]
      ],
      left:[
        [{rest:true,beats:1}],
        [note('C3',3)],
        [note('B2',3)],
        [note('A2',3)],
        [note('G2',3)]
      ]
    }
  }
];

// 按用户提供的《祝福祖国》双手谱录入并补充指法。时值以四分音符为 1 拍，省略时为八分音符。
// 乐谱本身只记一份。练习、试听与导出的演奏按反复顺序引用同一小节。
function blessingScore() {
  const line = (tokens, fingers = '') => {
    let i = 0;
    const events = tokens.split(' ').map((token) => {
      const [pitch, duration] = token.split(':');
      const beats = duration ? Number(duration) : 0.5;
      if (pitch === '-') return {rest: true, beats};
      return {pitch, beats, finger: Number(fingers[i++])};
    });
    if (i !== fingers.length) throw new Error('指法数量和音符数不一致');
    return events;
  };
  const roll = (notes) => line(notes, '51321231');
  const broken = (notes) => line(notes, '52131312');
  const c = roll('C3 G3 C4 E4 G4 E4 C4 G3');
  const f = roll('F2 C3 F3 A3 C4 A3 F3 C3');
  const g = roll('G2 D3 G3 B3 D4 B3 G3 D3');
  const d = roll('D2 A2 D3 F3 A3 F3 D3 A2');
  const shortG = line('G2 D3 G3 B3 D4:2', '51321');
  const endG = line('G2 D3 G3:1', '521');
  const am = broken('A2 E3 A3 E3 C4 E3 A3 E3');
  const top = line('C6:3 D6:0.25 C6:0.25 A5:0.25 G5:0.25', '45421');
  const answer = line('A5:3 G5 A5', '212');
  const verse = [line('C5:0.25 C5:0.25 C5:0.25 D5:0.25 E5:0.25 G5:0.25 A4 G4:2', '11123521'), broken('C3 G3 C4 G3 E4 G3 C4 G3')];
  const fall = line('D5:1 C5 A4', '321');
  const held = line('D5:4', '3');
  const carry = line('D5:1 C5 A4', '321');
  held[0].tieOut = true;
  carry[0].tieIn = true;
  const bars = [
    /*  1 */ [line('-:2 -:1 G5 A5', '12'), line('-:4')],
    /*  2 */ [top, c],
    /*  3 */ [answer, f],
    /*  4 */ [top, c],
    /*  5 */ [line('G5:4', '1'), g],
    /*  6 */ [line('- E5 G5 A5 C5:2', '2451'), c],
    /*  7 */ [line('- E5 D5 E5 A4:2', '5451'), f],
    /*  8 */ [line('- G4 A4 G5 E5:1 G5:1', '12535'), shortG],
    /*  9 */ [fall, endG],
    /* 10 */ [line('C5:4', '1'), c],
    /* 11 */ verse,
    /* 12 */ [line('C5:0.75 D5:0.25 E5 C6:0.25 A5:0.25 G5:2', '123532'), am],
    /* 13 */ [line('A5 G5:0.25 A5:0.25 C6 C6 A5 G5:0.25 A5:0.25 C5:1', '323553231'), broken('F2 C3 F3 C3 A3 C3 F3 C3')],
    /* 14 */ [line('A4 G5:0.25 E5:0.25 E5:0.25 D5:0.25 C5 D5:2', '1533212'), broken('D2 A2 D3 A2 F3 A2 D3 A2')],
    /* 15 */ verse,
    /* 16 */ [line('C5:0.75 D5:0.25 E5 G5 A5:2', '12345'), am],
    /* 17 */ [line('G5:0.25 A5:0.25 C6:1 A5:0.25 C6:0.25 A5 G5:0.25 E5:0.25 D5:1', '235354321'), am],
    /* 18 */ [line('A4 C5 D5 E5', '1234'), line('D3 A3 D4 A3', '5212')],
    /* 19 */ [line('G5:3 G5 A5', '512'), shortG],
    /* 20 */ [top, c],
    /* 21 */ [answer, f],
    /* 22 */ [top, c],
    /* 23 */ [line('G5:3 -:1', '1'), g],
    /* 24 */ [line('E5:0.75 G5:0.25 A5 G5:0.25 A5:0.25 C5 A4:1.5', '2454521'), c],
    /* 25 */ [line('G4 G5 G5 A5:0.25 G5:0.25 E5:2', '144542'), c],
    /* 26 */ [line('D5 D5:1 D5:0.25 E5:0.25 G5 G5:1 G4:0.25 A4:0.25', '11124412'), d],
    /* 27 */ [line('D5 C5 C5:2 G5 A5', '43312'), c],
    /* 28 */ [line('D5 D5:1 D5:0.25 E5:0.25 G5 G5:1.5', '111244'), d],
    /* 29 */ [line('- E5 G5 A5', '245'), line('C3 G3 C4 G3', '5212')],
    /* 30 */ [held, g],
    /* 31 */ [carry, endG],
    /* 32 */ [line('C5:4', '2'), c],
    /* 33 */ [line('-:4'), line('C3:4', '5')]
  ];
  const shifts = {6:4, 8:3, 11:6, 12:3, 13:8, 14:1, 15:6, 24:5, 25:1, 26:6, 27:3};
  for (const [number,index] of Object.entries(shifts)) bars[number-1][0][index].shift=true;
  // 这首的左手每小节都从根音起，用 5 指。仅在换指、换音型时提示。
  // 伴奏音型被不同小节复用，按原谱小节单独标记，避免处处重复。
  const cues = {2:[1,2], 9:[1], 11:[1,2,3], 18:[3], 19:[1,2], 29:[1], 31:[1]};
  const bass = bars.map(([,notes],m)=>notes.map((n,i)=>{
    if (n.rest) return n;
    if (i===0) return {...n, root:n.pitch[0]};
    return cues[m+1]?.includes(i) ? {...n, showFinger:true} : n;
  }));
  const range = (a,b) => Array.from({length:b-a+1}, (_,i)=>a+i);
  const order = [...range(1,27), ...range(2,25), ...range(28,33)];
  const meters = order.map(n => [9,18,29,31].includes(n) ? '2/4' : '4/4');
  return {
    id:'zhufu-zuguo', title:'祝福祖国', composer:'孟庆云', grade:'双手指法', key:'C 大调',
    subtitle:'完整钢琴谱 · 33 小节 · 含反复', meter:'4/4', tempo:66, slowTempo:48,
    order, meters, fingered:true, defaultHand:'both',
    hands:{right:order.map(n=>bars[n-1][0]), left:order.map(n=>bass[n-1])}
  };
}
MUSIC_PIECES.push(blessingScore());

// Keep the original score indices for touch previews. A tied continuation never
// becomes a second key press. The two hands share the same clock during a demo.
function scoreParts(piece) {
  const {right, left} = piece.hands;
  const notes = (bar,side) => {
    let onset=0;
    return bar.map((item,sideIndex)=>{
      const event={...item,side,sideIndex,onset};
      onset+=item.beats;
      return event;
    }).filter(item=>!item.rest&&!item.tieIn);
  };
  const parts={right:[],left:[],both:[]};
  right.forEach((bar,m)=>{
    const r=notes(bar,'right'),l=notes(left[m],'left');
    parts.right.push(r.length?r:[bar[0]]);
    parts.left.push(l.length?l:[left[m][0]]);
    parts.both.push([...r,...l].sort((a,b)=>a.onset-b.onset));
  });
  return parts;
}

function scorePerformance(piece, side, first=0, last=piece.order.length) {
  const frames=[];
  let beat=0;
  for(let m=first;m<last;m++){
    const number=piece.order[m], length=Number(piece.meters[m].split('/')[0]);
    const rows=piece.parts[side][m];
    const times=new Set([0]);
    // Rests change the highlight and release the key even without a new attack.
    for(const part of side==='both'?['right','left']:[side]){
      let at=0;
      for(const item of piece.hands[part][m]){
        if(item.rest)times.add(at);
        at+=item.beats;
      }
    }
    const events=[];
    rows.forEach((item,index)=>{
      if(item.rest) return;
      const {pitch,side:which,onset,beats,tieOut}=item;
      const held=beats+(tieOut && m+1<last ? piece.hands[which][m+1][0].beats:0);
      const velocity=which==='right'
        ? (onset===0?1.04:beats<0.5?0.84:0.97)
        : (onset===0?0.57:onset===2?0.48:0.40);
      const phrase=number===33?0.74:number>=30?0.90:number>=11&&number<=18?1.06:1;
      // Let the bass resonate into the broken chord. Lift at the next harmony.
      const ring=which==='left'?Math.max(held,Math.min(length-onset,1.85)):held;
      events.push({...item,index,held,ring,dynamic:velocity*phrase});
      times.add(onset);
    });
    for(const onset of [...times].sort((a,b)=>a-b)){
      const notes=events.filter(n=>n.onset===onset);
      frames.push({m,beat:beat+onset,onset,index:notes[0]?.index??0,notes});
    }
    beat+=length;
  }
  return {frames,beats:beat};
}
for (const piece of MUSIC_PIECES) {
  if (piece.fingered) piece.parts=scoreParts(piece);
}
