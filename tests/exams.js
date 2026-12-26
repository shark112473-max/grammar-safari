'use strict';
// Each slot is allocated to all five forms before the next slot is considered.
// Stable selection keeps the same questions on a shared URL and a printed sheet.
const exams = (() => {
  const topics = {
    be:['Am, is, are','Кто я и как я себя чувствую',0],
    simple:['Present Simple','Привычки и распорядок дня',19],
    continuous:['Present Continuous','Что происходит сейчас',25],
    mixed:['Обычно или сейчас?','Present Simple и Continuous',17],
    past:['Past Simple','Что случилось вчера',20],
    perfect:['Present Perfect','Опыт и результат',18],
    future:['Future Simple','Планы и прогнозы с will',30],
    articles:['Артикли','A, an, the или без артикля',44],
    number:['Один или несколько?','Как образовать множественное число',41],
    demonstratives:['This, that, these, those','Близко или далеко',43],
    there:['There is / There are','Что есть на картинке',47],
    have:['Have got / Has got','У кого что есть',59],
    comparative:['Сравнительная степень','Сравнение двух предметов',7],
    superlative:['Превосходная степень','Один из всех',5],
    degrees:['Степени сравнения','Сравнения и оборот as … as',10],
    place:['Предлоги места','Где спрятался предмет',36],
    time:['Предлоги времени','Дни, часы и времена года',21],
    motion:['Предлоги движения','Куда направляется герой',26]
  };
  const groups = [
    ['Времена и to be',['be','simple','continuous','mixed','past','perfect','future']],
    ['Предметы и слова',['articles','number','demonstratives','there','have']],
    ['Сравнения',['comparative','superlative','degrees']],
    ['Предлоги',['place','time','motion']]
  ];
  const range = n => Array.from({length:n},(_,i)=>i);
  function shuffle(list,random=Math.random) {
    const out=list.slice();
    for(let i=out.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [out[i],out[j]]=[out[j],out[i]];
    }
    return out;
  }
  function fill(row,answer=row.a) {
    if(row.type!=='choice')return row.a;
    const a=answer==='∅'?'':answer;
    let value=row.q.includes('___')?row.q.replace('___',a):row.q+' '+a;
    value=value.replace(/ +/g,' ').replace(/ ([.?!])/g,'$1').trim();
    return value.charAt(0).toUpperCase()+value.slice(1);
  }
  const normalized = text => text.toLowerCase().replace(/’/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();
  const identity = row => normalized(row.type==='order'?row.a:row.q);
  const completed = row => normalized(fill(row));
  const choice = x => x.img==null && x.type==='choice';
  const picture = x => x.img!=null && !x.podium && x.type==='choice';
  const find = x => x.type==='find';
  const order = x => x.type==='order' && x.img==null;
  const orderPic = x => x.type==='order' && x.img!=null;
  const short = x => choice(x)&&/\? (Yes|No),/.test(x.q);
  const ask = x => choice(x)&&x.q.endsWith('?');
  const negative = x => choice(x)&&/\bnot\b|n['’]t/.test(x.q+' '+x.a);
  const plain = x => choice(x)&&!negative(x)&&!x.q.includes('?');
  const answer = (...a) => x => choice(x)&&a.includes(x.a.toLowerCase());
  const questionWord = x => ask(x)&&x.q.startsWith('___');
  const statement = x => order(x)&&!x.a.endsWith('?');
  const buildQ = x => order(x)&&x.a.endsWith('?');
  const photoAction = x => picture(x)&&x.q.includes('___');
  const photoResponse = x => picture(x)&&!x.q.includes('___');
  const visual = [find,photoAction,photoResponse,orderPic];
  const temporal = [find,picture,short,ask,negative,plain,plain,statement,buildQ];
  const table = [0,1,2].map(n => x => !!x.podium && (n===0?x.q.includes('?'):n===1?x.q.startsWith('___')||x.q.includes('. ___'):!x.q.includes('?')&&!x.q.startsWith('___')&&!x.q.includes('. ___')));
  const compare = [table[0],table[1],table[2],statement,buildQ,ask,negative,
    answer('better','worse','best','worst'),x=>choice(x)&&/^(more|most) /.test(x.a)];
  // Each test contains two sentences built from words. The remaining slots
  // target different grammar and, where available, picture-based comprehension.
  const patterns = {
    simple:[...visual,buildQ,short,negative,questionWord,answer('usually','often','always','never','sometimes'),
      x=>choice(x)&&/^(How|What)/.test(x.q),x=>plain(x)&&x.a.endsWith('s'),plain],
    continuous:[...visual,buildQ,short,negative,questionWord,answer('am'),x=>choice(x)&&/ing$/.test(x.a),plain,ask],
    mixed:[x=>picture(x)&&x.q.startsWith('Look!'),x=>picture(x)&&!x.q.startsWith('Look!'),statement,buildQ,short,negative,
      answer('do','does'),answer('am','is','are'),x=>choice(x)&&x.q.includes('Usually'),x=>choice(x)&&x.q.includes('but now')],
    past:[...temporal,x=>plain(x)&&x.q.startsWith('I ')&&x.q.includes('Yesterday'),x=>plain(x)&&x.a.endsWith('ed')],
    perfect:[...temporal,answer('have'),answer('has'),x=>choice(x)&&x.q.includes('just')],
    future:[...temporal,x=>plain(x)&&x.q.startsWith('Yesterday'),x=>plain(x)&&x.q.includes('will ___')],
    be:[find,order,order,answer('am'),answer('is'),answer('are'),questionWord,ask,negative,plain],
    comparative:compare,superlative:compare,
    degrees:[table[1],table[2],x=>x.podium&&x.q.includes('not as'),order,order,
      x=>choice(x)&&x.q.includes('as ___ as'),x=>choice(x)&&x.q.includes('than'),x=>choice(x)&&x.q.includes('the ___'),ask],
    demonstratives:[picture,statement,buildQ,answer('this'),answer('that'),answer('these'),answer('those'),ask,ask],
    number:[find,order,order,answer('is'),answer('are'),answer('mice','feet','teeth','geese','children'),x=>choice(x)&&x.q.startsWith('One '),
      x=>choice(x)&&x.q.startsWith('Three '),ask],
    articles:[x=>picture(x)&&x.a==='an',x=>picture(x)&&x.a.toLowerCase()==='the',
      statement,buildQ,answer('a'),answer('an'),answer('the'),answer('∅'),answer('∅'),ask],
    there:[find,picture,buildQ,statement,short,negative,ask,answer('is'),answer('are')],
    have:[find,picture,buildQ,statement,short,negative,ask,answer('have'),answer('has'),answer('got')],
    place:[find,order,order,...['in','on','under','behind','in front of','next to','between','above','near'].map(a=>answer(a))],
    time:[...['in','at','on'].map(a=>x=>picture(x)&&x.a===a),order,order,answer('∅'),answer('on'),answer('at'),answer('in')],
    motion:[order,order,answer('from','to'),answer('into'),answer('out of'),answer('across','along'),answer('under','over'),
      answer('around','past'),answer('up','down'),answer('towards','away from'),answer('through')]
  };
  const cache = {};
  function series(topic) {
    if(!Object.hasOwn(topics,topic))return null;
    if(cache[topic])return cache[topic];
    const slots=patterns[topic].slice();
    while(slots.length<12)slots.push(choice);
    const used=new Set(), sets=range(5).map(()=>[]);
    let seed=Array.from(topic).reduce((a,c)=>(31*a+c.charCodeAt(0))>>>0,topic==='articles'?74:73);
    const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
    const rows=shuffle(bank[topic],random).map(row=>({row,q:identity(row),full:completed(row)}));
    for(const slot of slots) {
      const pool=rows.filter(x=>slot(x.row));
      for(const set of sets) {
        let best=null, penalty=Infinity;
        for(const candidate of pool) {
          if(used.has(candidate.q)||used.has(candidate.full))continue;
          const x=candidate.row;
          let cost=0;
          for(const y of set) {
            if(x.img!=null&&x.img===y.img)cost+=20;
            if(x.podium&&y.podium&&x.ru.split('.')[0]===y.ru.split('.')[0])cost+=30;
            if(x.art&&x.art===y.art)cost+=5;
            if(x.a.toLowerCase()===y.a.toLowerCase())cost+=4;
            if(x.ru===y.ru)cost+=3;
            if(x.q&&x.q.split(' ')[0]===y.q.split(' ')[0])cost+=1;
          }
          if(cost<penalty){best=candidate;penalty=cost}
          if(!cost)break;
        }
        if(!best)throw new Error('Empty test pool '+topic+' / '+(set.length+1));
        used.add(best.q);used.add(best.full);set.push(best.row);
      }
    }
    cache[topic]=sets.map(group=>{
      // Spread illustrated and word-building questions across the form.
      const tiles=shuffle(group.filter(x=>x.type==='order'),random);
      const visuals=shuffle(group.filter(x=>x.type!=='order'&&x.img!=null),random);
      const normal=shuffle(group.filter(choice),random);
      const placed=[];
      [4,10].forEach((at,i)=>{placed[at]=tiles[i]});
      visuals.forEach((v,i)=>{placed[[0,6,9,2][i]]=v});
      return range(12).map(i=>placed[i]||normal.shift());
    });
    return cache[topic];
  }
  return {topics,groups,series,range,shuffle,fill,identity,completed};
})();
