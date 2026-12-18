// Small ink illustrations, reused on the instrument labels.
const ink = (() => {
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,fill='none',w=1.6)=>`<path d="${d}" fill="${fill}" stroke-width="${w}"/>`;
  const line=(x,y,X,Y,w=1)=>path(`M${x} ${y}L${X} ${Y}`,'none',w);
  const dot=(x,y,r,c='#432e21',s=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke-width="${s}"/>`;
  const g=(t,body)=>`<g transform="${t}">${body}</g>`;
  const svg=(vb,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" stroke="#3b2a1c" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${body}</svg>`;
  function lute() {
    const outline='M86 -17 C47 -26 9 -67 -46 -61 C-119 -53 -111 57 -48 63 C9 70 49 24 86 17Z';
    return g('translate(0 5)',path(outline,'#803e24',3)+
      many(26,i=>line(-83+i*3.1,42+22*Math.sin(i/15),-80+i*3.1,36+22*Math.sin(i/15))))+
      path(outline,'#df9f4b',2.4)+g('scale(.96 .948)',path(outline,'#f3c878',1))+
      many(28,i=>{
        const y=(i-14)*3.94, r=Math.sqrt(1-(y/58)**2);
        return line(-39-48*r,y, -22+99*(1-Math.abs(y)/68),y-.9,.24);
      })+
      many(16,i=>path(`M${-86+i*.73} ${18+i*1.73}q6 10 16 15`,'none',.48))+
      path('M60 -19L270 -12V12L60 19L68 0Z','#643c29',2.6)+
      path('M63 16l209 -6v6L63 21z','#39251b')+
      many(13,i=>{const x=75+i*9.1+i*i*.49,y=18-i*.52;return `<path stroke="#e1ae6e" stroke-width="1.7" d="M${x} -${y}v${y*2}"/>`;})+
      path('M269 -13L295 48L283 55L263 11L263 -12Z','#864126',2)+
      g('translate(268 -4) rotate(68)',many(6,i=>line(i*9,-13,i*9,13,2.1)+dot(i*9,-13,3.8,'#945130')+dot(i*9,14,3.5,'#693823'))+line(2,-4,52,-4,1))+
      path('M260 -13h6v26h-6Z','#ffebbc')+
      dot(-2,0,26,'#e6a84d',1.8)+dot(-2,0,23,'#f3cf86')+dot(-2,0,20,'#51321d')+
      g('translate(-2 0)',`<g stroke="#e6b461">`+many(12,i=>g('rotate('+i*30+')',path('M0 0Q-12 11 0 20Q12 11 0 0Z','none',1.3)))+dot(0,0,5,'#613a1d')+'</g>')+
      path('M-65 -28l6 4v48l-6 4-5 -3 4-6v-38l-4-6Z','#68321d')+
      many(11,i=>`<path stroke="${i%2?'#f8e7ae':'#412714'}" d="M-62 ${(i-5)*2.65}L261 ${(i-5)*1.78}" stroke-width=".79"/>`)+
      path('M-13 39q19 1 36-9q-23 15-36 9Z','#7c4923',.65);
  }
  function leaf(l,w) {
    return path(`M0 0 Q${l*.3} -${w*1.3} ${l} 0 Q${l*.34} ${w} 0 0Z`,'#71937a',1.3)+
      path(`M0 0Q${l*.4} -3 ${l-3} 0`,'none',1)+
      many(5,i=>line(3+i*l*.106,0,8+i*l*.11,-w*(.27+.29*Math.sin(i*.7)),.69));
  }
  function sprig(){
    return path('M0 0 Q71 -1 127 -46','none',2.3)+many(6,i=>{
      const x=i*18+14, y=-.0028*x*x;
      return g(`translate(${x} ${y}) rotate(${-i*4})`,
        g('rotate(' +(-53+i*3)+')',leaf(33-i*2.2,12-i*.8))+
        g('rotate('+(47-i*2)+')',leaf(36-i*2.5,12-i*.7)));
    })+g('translate(112 -34) rotate(-35)',leaf(33,11))+
      many(3,i=>g('translate('+(i*32+28)+' '+(-6-i*i*6)+') rotate(-94)',line(0,0,32,1,1.3)+dot(33,0,4.7,'#b95534')+dot(31,-1,1,'#ffdea2',0)));
  }
  function star(x,y,r){return g(`translate(${x} ${y}) scale(${r/10})`,path('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12Z','#c2822e',.7));}
  function hero() {
    const notes=many(5,i=>path(`M10 ${83+i*5} Q63 ${27+i*5} 121 ${55+i*5} T231 ${58+i*5}`,'none',.73))+
      [[41,72,-13],[76,54,9],[99,68,16],[138,76,15]].map(([x,y,a])=>g(`translate(${x} ${y}) rotate(${a})`,path('M3 0v-19l7 6-7-2M-4 0a4 2.7 -25 1 0 8 -2a4 2.7 -25 1 0 -8 2','#493720',1.2))).join('');
    return svg('0 0 466 226',notes+
      g('translate(211 151) rotate(23) scale(1.45 1.15)',sprig())+
      g('translate(226 149) rotate(-7) scale(1.02)',sprig())+
      g('translate(112 163) rotate(7) scale(-.84 .97)',sprig())+
      g('translate(140 133) rotate(-24) scale(1.02)',lute())+
      [[24,117,6],[66,29,6],[112,33,3],[184,26,10],[210,44,4],[252,24,5],[317,21,3],[450,31,9],[425,89,6],[400,126,4],[438,144,6],[250,195,6],[285,209,3],[206,206,4],[27,194,5]].map(p=>star(...p)).join(''));
  }
  function icon(type) {
    const wood='#e6ac5a', dark='#794531';
    let body;
    if(type==='lute')body=g('translate(-18 0) scale(.21)',lute());
    if(type==='recorder'||type==='reed'){
      const reed=type==='reed';
      body=path('M-29 -5L33 -4L37 0L32 5L-29 5Z',wood,1.8)+
        path('M-26 3L34 2L32 5L-26 5Z',dark,.7)+
        many(7,i=>dot(-18+i*5,0,1.45))+
        many(2,i=>path(`M${i?17:-26} -6h3v12h-3Z`,'#f8dca0'))+
        (reed?path('M-29 5C-56 5 -44 -35 -26 -30L-25 -23C-36 -28 -42 -12 -29 -6Z',wood,2)+line(-27,-22,-25,-31,2)+path('M24 -6q9 -5 16 2v8q-8 7-16 2Z',dark):path('M-28 -5q-5 0-10-4v18l10-4Z',wood)+path('M24 -1h5v4h-5Z',dark)+line(-36,-7,-36,7));
    }
    if(type==='viol')body=path('M-9 -10q7 -5 15 0l11 6 18 2v4L17 4 6 10q-8 5-15 0q-4-10-11 0C-44 27-44-27-20-10q6 10 11 0Z',wood,2)+
      path('M-14 -4L39 -2V2L-14 4Z',dark)+dot(39,0,3.8,wood,1.5)+line(-26,-6,-26,6,2)+line(-26,0,34,0,.7)+
      path('M-19 -9q7 5 12 0M-19 9q7-5 12 0M-37 18q36 7 72-1L28 21','none',1.5)+line(-37,18,35,17,.75)+many(4,i=>dot(23+i*3,i%2?4:-4,1.6));
    return svg('-50 -50 100 100',g('rotate(-45)',body));
  }
  return {hero,icon};
})();
