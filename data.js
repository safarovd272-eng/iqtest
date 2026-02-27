// Authentic Raven Progressive Matrices SVG Generator
// Faithful geometric patterns mimicking the original 1936 test

const C = { // colors
  dark: '#1a1a2e',
  fill: '#d4d0f0',
  stroke: '#d4d0f0',
  bg: '#0f0f1a',
  cellBg: '#13132a',
  border: '#2a2a4a',
  accent: '#8b7cf8',
};

// ─── primitive helpers ────────────────────────────────────────────────────────

const circle = (cx, cy, r, filled = true) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${filled ? C.fill : 'none'}" stroke="${C.stroke}" stroke-width="1.5"/>`;

const rect = (x, y, w, h, filled = true, strokeW = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${filled ? C.fill : 'none'}" stroke="${C.stroke}" stroke-width="${strokeW}" rx="0"/>`;

const line = (x1, y1, x2, y2, w = 1.5) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.stroke}" stroke-width="${w}" stroke-linecap="round"/>`;

const tri = (cx, cy, size, dir = 'up', filled = true) => {
  const h = size * 0.866;
  let pts;
  if (dir === 'up')    pts = `${cx},${cy - h * 0.67} ${cx - size / 2},${cy + h * 0.33} ${cx + size / 2},${cy + h * 0.33}`;
  if (dir === 'down')  pts = `${cx},${cy + h * 0.67} ${cx - size / 2},${cy - h * 0.33} ${cx + size / 2},${cy - h * 0.33}`;
  if (dir === 'left')  pts = `${cx - h * 0.67},${cy} ${cx + h * 0.33},${cy - size / 2} ${cx + h * 0.33},${cy + size / 2}`;
  if (dir === 'right') pts = `${cx + h * 0.67},${cy} ${cx - h * 0.33},${cy - size / 2} ${cx - h * 0.33},${cy + size / 2}`;
  return `<polygon points="${pts}" fill="${filled ? C.fill : 'none'}" stroke="${C.stroke}" stroke-width="1.5"/>`;
};

const diamond = (cx, cy, w, h, filled = true) => {
  const pts = `${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`;
  return `<polygon points="${pts}" fill="${filled ? C.fill : 'none'}" stroke="${C.stroke}" stroke-width="1.5"/>`;
};

const cross = (cx, cy, size) =>
  `${rect(cx - size * 0.15, cy - size * 0.5, size * 0.3, size, true, 0)}` +
  `${rect(cx - size * 0.5, cy - size * 0.15, size, size * 0.3, true, 0)}`;

const star = (cx, cy, r) => {
  let pts = '';
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts += `${cx + Math.cos(angle) * rr},${cy + Math.sin(angle) * rr} `;
  }
  return `<polygon points="${pts.trim()}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="1"/>`;
};

const hexagon = (cx, cy, r, filled = true) => {
  let pts = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    pts += `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)} `;
  }
  return `<polygon points="${pts.trim()}" fill="${filled ? C.fill : 'none'}" stroke="${C.stroke}" stroke-width="1.5"/>`;
};

const hatch = (x, y, w, h, dir = 'h', spacing = 5) => {
  let lines = `<clipPath id="cp${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
  lines += `<g clip-path="url(#cp${x}${y})">`;
  if (dir === 'h') for (let i = y; i <= y + h; i += spacing) lines += line(x, i, x + w, i, 1);
  if (dir === 'v') for (let i = x; i <= x + w; i += spacing) lines += line(i, y, i, y + h, 1);
  if (dir === 'd') for (let i = -h; i <= w + h; i += spacing) lines += line(x + i, y, x + i - h, y + h, 1);
  lines += `</g>`;
  return lines;
};

// ─── cell renderer (cx, cy = center of 80x80 cell) ────────────────────────────

function cellSVG(seriesIdx, qIdx, cellIdx) {
  // cellIdx 0-8, where 8 is the missing cell
  const row = Math.floor(cellIdx / 3);
  const col = cellIdx % 3;

  // Each question in each series has a unique pattern
  const key = seriesIdx * 12 + qIdx;

  // Series A (0-11): simple shape progressions
  if (seriesIdx === 0) return seriesA(qIdx, row, col);
  // Series B (12-23): spatial relationships
  if (seriesIdx === 1) return seriesB(qIdx, row, col);
  // Series C (24-35): dynamic change
  if (seriesIdx === 2) return seriesC(qIdx, row, col);
  // Series D (36-47): figure permutations
  if (seriesIdx === 3) return seriesD(qIdx, row, col);
  // Series E (48-59): complex abstract logic
  if (seriesIdx === 4) return seriesE(qIdx, row, col);
  return '';
}

// ─── SERIES A: Simple shape progressions ─────────────────────────────────────
function seriesA(q, row, col) {
  const cx = 40, cy = 40;
  switch (q) {
    case 0: // A1: Large shape, diagonal line in corner
      return rect(cx-25,cy-25,50,50,false) + (col > 0 || row > 0 ? line(cx-25+col*10,cy-25,cx-25,cy-25+row*10) : '');
    case 1: // A2: Shape with varying interior dots
      return rect(cx-22,cy-22,44,44,false) + circle(cx,cy,5+row*3+col*2);
    case 2: // A3: Diagonal stripe counts
      { let s = ''; for(let i=0;i<row+col+1;i++) s += line(cx-20+i*8,cy-18,cx-20+i*8,cy+18); return s; }
    case 3: // A4: Shape progression size
      { const sz = 10+col*8+row*4; return rect(cx-sz/2,cy-sz/2,sz,sz,false); }
    case 4: // A5: Corner dot pattern
      { let s = rect(cx-22,cy-22,44,44,false);
        if(row>=1) s += circle(cx-12,cy-12,4);
        if(row>=1&&col>=1) s += circle(cx+12,cy-12,4);
        if(row>=2) s += circle(cx-12,cy+12,4);
        if(row>=2&&col>=2) s += circle(cx+12,cy+12,4);
        return s; }
    case 5: // A6: Interior shape growing
      { const sz = 8+row*10; return hexagon(cx,cy,20,false) + hexagon(cx,cy,sz); }
    case 6: // A7: Diagonal lines count
      { let s = ''; const n=row+col+1; for(let i=0;i<n;i++) s += line(cx-18+i*9,cy+18,cx+18-i*9+18,cy-18); return s; }
    case 7: // A8: Nested shapes
      return rect(cx-22,cy-22,44,44,false) + circle(cx,cy,15,false) + (row*3+col > 4 ? rect(cx-7,cy-7,14,14,false) : '');
    case 8: // A9: Dots in rows
      { let s = ''; for(let r=0;r<=row;r++) for(let c=0;c<=col;c++) s += circle(cx-12+c*12, cy-12+r*12, 4); return s; }
    case 9: // A10: L-shape lines
      return line(cx-20,cy-20,cx-20,cy+20) + line(cx-20,cy+20,cx+20,cy+20) +
             (col>0 ? line(cx-20,cy-20,cx+20,cy-20) : '') + (row>0 ? line(cx+20,cy-20,cx+20,cy+20) : '');
    case 10: // A11: Shape with inner mark
      return circle(cx,cy,22,false) + (row===col ? cross(cx,cy,10) : (row>col ? line(cx-8,cy,cx+8,cy) : line(cx,cy-8,cx,cy+8)));
    case 11: // A12: Shading progression
      { const shade = row*3+col; return rect(cx-22,cy-22,44,44,shade>4) + (shade>2 ? hatch(cx-22,cy-22,44,44,'h',8) : ''); }
    default: return circle(cx,cy,20,false);
  }
}

// ─── SERIES B: Spatial relationships ─────────────────────────────────────────
function seriesB(q, row, col) {
  const cx = 40, cy = 40;
  switch (q) {
    case 0: // B1: Shape sides count
      { const n = 3+col+row; if(n===3) return tri(cx,cy,30,'up',false);
        if(n===4) return rect(cx-15,cy-15,30,30,false);
        if(n===5) { let pts=''; for(let i=0;i<5;i++){const a=i*72*Math.PI/180-Math.PI/2;pts+=`${cx+15*Math.cos(a)},${cy+15*Math.sin(a)} `} return `<polygon points="${pts}" fill="none" stroke="${C.stroke}" stroke-width="1.5"/>`; }
        return hexagon(cx,cy,15,false); }
    case 1: // B2: Two shapes mirrored
      return tri(cx-12,cy,18,'up',false) + (col>0||row>0 ? tri(cx+12,cy,18,'down',false) : '');
    case 2: // B3: Inner/outer matching
      { const outer = col%2===0 ? rect(cx-20,cy-20,40,40,false) : circle(cx,cy,20,false);
        const inner = row%2===0 ? circle(cx,cy,10,false) : rect(cx-10,cy-10,20,20,false);
        return outer + inner; }
    case 3: // B4: Shape fill pattern
      return rect(cx-20,cy-20,40,40,col%2===1) + circle(cx,cy,10,row%2===1);
    case 4: // B5: Dots at corners
      { let s = rect(cx-20,cy-20,40,40,false);
        const dots = row*3+col;
        const corners = [[cx-20,cy-20],[cx+20,cy-20],[cx,cy-20],[cx-20,cy],[cx+20,cy],[cx,cy],[cx-20,cy+20],[cx+20,cy+20],[cx,cy+20]];
        for(let i=0;i<Math.min(dots+1,corners.length);i++) s += circle(corners[i][0],corners[i][1],4);
        return s; }
    case 5: // B6: Shape rotation 45°
      return `<g transform="rotate(${col*45+row*15},${cx},${cy})">${diamond(cx,cy,30,20,false)}</g>`;
    case 6: // B7: Size reduction
      { const sz = 24-row*6; return rect(cx-sz,cy-sz,sz*2,sz*2,false) + rect(cx-sz*0.55,cy-sz*0.55,sz*1.1,sz*1.1,false); }
    case 7: // B8: Shape inside circle
      return circle(cx,cy,22,false) + (row+col>2 ? diamond(cx,cy,24,16,false) : '') + (row+col>4 ? circle(cx,cy,8,false) : '');
    case 8: // B9: Lines + circle
      { let s = ''; for(let i=0;i<row+1;i++) s += line(cx-18,cy-12+i*12,cx+18,cy-12+i*12); s += circle(cx+(col-1)*14,cy,7); return s; }
    case 9: // B10: Square progression with dot
      return rect(cx-18,cy-18,36,36,false) + circle(cx+(col-1)*10,cy+(row-1)*10,5);
    case 10: // B11: Nested squares
      { const n = row+col+1; let s = ''; for(let i=0;i<n;i++) s += rect(cx-10-i*6,cy-10-i*6,(10+i*6)*2,(10+i*6)*2,false); return s; }
    case 11: // B12: Complex cross+shape
      return cross(cx,cy,30) + (row>0 ? circle(cx,cy,14,false) : '') + (row>1&&col>1 ? diamond(cx,cy,20,20,false) : '');
    default: return circle(cx,cy,18,false);
  }
}

// ─── SERIES C: Dynamic change ─────────────────────────────────────────────────
function seriesC(q, row, col) {
  const cx = 40, cy = 40;
  switch (q) {
    case 0: // C1: Dot count increases
      { let s = ''; const n=(row*3+col); const angles=[0,72,144,216,288]; for(let i=0;i<=n&&i<9;i++){const a=i*40*Math.PI/180; s+=circle(cx+18*Math.cos(a),cy+18*Math.sin(a),4);} return s; }
    case 1: // C2: Shape change across row
      { if(col===0) return tri(cx,cy,24,'up',false); if(col===1) return circle(cx,cy,18,false); return rect(cx-15,cy-15,30,30,false); }
    case 2: // C3: Rotation + shape
      return `<g transform="rotate(${col*30},${cx},${cy})">${line(cx,cy-20,cx,cy+20,2.5)}</g>` +
             `<g transform="rotate(${row*30+90},${cx},${cy})">${line(cx,cy-20,cx,cy+20,1.5)}</g>`;
    case 3: // C4: Shape with growing fill
      { const fillamt = row*3+col; return hexagon(cx,cy,22,false) + (fillamt>3 ? hatch(cx-22,cy-22,44,44,'d',7) : '') + (fillamt>6 ? hexagon(cx,cy,22,true) : ''); }
    case 4: // C5: Zigzag line count
      { let s = ''; const n=row+1; const step=30/n; for(let i=0;i<n;i++) { const y0=cy-12+i*step*0.6; s+=line(cx-18,y0,cx-9,y0-8); s+=line(cx-9,y0-8,cx,y0); s+=line(cx,y0,cx+9,y0-8); s+=line(cx+9,y0-8,cx+18,y0); } return s; }
    case 5: // C6: Concentric shapes
      { const shapes=['circle','rect','hex']; const sh=shapes[col%3]; let s='';
        for(let i=0;i<=row;i++) { const r=10+i*7; if(sh==='circle') s+=circle(cx,cy,r,false); else if(sh==='rect') s+=rect(cx-r,cy-r,r*2,r*2,false); else s+=hexagon(cx,cy,r,false); } return s; }
    case 6: // C7: Quadrant fill
      { let s = rect(cx-22,cy-22,44,44,false);
        if(row>0||col>0) s += rect(cx-22,cy-22,22,22,true);
        if(col>1) s += rect(cx,cy-22,22,22,true);
        if(row>1) s += rect(cx-22,cy,22,22,true);
        if(row>1&&col>1) s += rect(cx,cy,22,22,true);
        return s; }
    case 7: // C8: Arrow direction
      { const dirs=['right','down','left','up','right','down','left','up','right'];
        const dir=dirs[row*3+col]; return tri(cx,cy,22,dir,true); }
    case 8: // C9: Line angle
      { const angle=(row*3+col)*20; return `<g transform="rotate(${angle},${cx},${cy})">${line(cx-18,cy,cx+18,cy,2.5)}</g>`; }
    case 9: // C10: Cross arms length
      { const h=6+col*5; const v=6+row*5; return line(cx-h,cy,cx+h,cy,2) + line(cx,cy-v,cx,cy+v,2); }
    case 10: // C11: Pattern density
      { let s=''; const n=row+col+1; for(let i=0;i<n;i++) for(let j=0;j<n;j++) if((i+j)%2===0) s+=rect(cx-18+i*8,cy-18+j*8,7,7,true,0); return s; }
    case 11: // C12: Star arms
      { const arms=row*3+col+3; let pts=''; for(let i=0;i<arms*2;i++){const a=i*Math.PI/arms;const r=i%2===0?20:8; pts+=`${cx+r*Math.cos(a)},${cy+r*Math.sin(a)} `;} return `<polygon points="${pts}" fill="${C.fill}" stroke="${C.stroke}" stroke-width="1"/>`; }
    default: return circle(cx,cy,18,false);
  }
}

// ─── SERIES D: Figure permutations ───────────────────────────────────────────
function seriesD(q, row, col) {
  const cx = 40, cy = 40;
  switch (q) {
    case 0: // D1: 3 elements, each moves
      { const elems = [
          ()=>circle(cx-12,cy-12,7),
          ()=>rect(cx+5,cy-12,14,14,false),
          ()=>tri(cx-7,cy+3,14,'up',false)
        ];
        const order = [[0,1,2],[1,2,0],[2,0,1]];
        return elems[order[row][0]]() + (col>0?elems[order[row][1]]():'') + (col>1?elems[order[row][2]]():''); }
    case 1: // D2: Shape with rotating element
      return circle(cx,cy,20,false) + `<g transform="rotate(${col*45+row*30},${cx},${cy})">${line(cx,cy-16,cx,cy+16,2)}</g>`;
    case 2: // D3: 4-fold symmetry
      { const el=(x,y)=>circle(x,y,6); const dists=[10,15,18]; const d=dists[row]; return el(cx,cy-d)+el(cx+d,cy)+el(cx,cy+d)+el(cx-d,cy)+(col>0?el(cx+d*0.7,cy-d*0.7):'')+diamond(cx,cy,8,8); }
    case 3: // D4: Nested + hatched
      return rect(cx-22,cy-22,44,44,false) + hatch(cx-22,cy-22,44,44,'v',6+row*3) + (col>0?circle(cx,cy,10+col*4,false):'');
    case 4: // D5: Columns of shapes
      { let s=''; const types=[()=>tri(cx,0,'up',true),()=>circle(cx,0,7),()=>rect(cx-6,0,12,12,true)]; for(let r=0;r<=row;r++) for(let c=0;c<=col;c++) {const t=types[(r+c)%3]; s+=`<g transform="translate(${c*16-8},${r*16})">${t()}</g>`;} return s; }
    case 5: // D6: Shape outline changes
      { if(col===0) return tri(cx,cy,28,'up',false)+tri(cx,cy,16,'down',false);
        if(col===1) return circle(cx,cy,20,false)+circle(cx,cy,11,false);
        return rect(cx-20,cy-20,40,40,false)+rect(cx-11,cy-11,22,22,false); }
    case 6: // D7: Cross with fills
      { const filled=[false,false,false,true,true,true,true,true,true][row*3+col];
        return line(cx-20,cy,cx+20,cy,2)+line(cx,cy-20,cx,cy+20,2)+(filled?circle(cx-12,cy,6):circle(cx-12,cy,6,false))+(filled?circle(cx+12,cy,6):circle(cx+12,cy,6,false)); }
    case 7: // D8: Moving dot + shape
      { const positions=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1],[1,1]];
        const [dc,dr]=positions[row*3+col]; return rect(cx-22,cy-22,44,44,false)+circle(cx-14+dc*14,cy-14+dr*14,5); }
    case 8: // D9: Shrinking outer
      return circle(cx,cy,20-row*5,false)+rect(cx-8-col*3,cy-8-col*3,16+col*6,16+col*6,false);
    case 9: // D10: Pattern blocks
      { let s=''; for(let r=0;r<=row;r++) {const y=cy-12+r*12; s+=line(cx-(col+1)*7,y,cx+(col+1)*7,y,2);} return s; }
    case 10: // D11: Hexagon + dots
      { const hx=hexagon(cx,cy,20,false); let dots=''; const n=row+col+1; for(let i=0;i<n;i++){const a=i*60*Math.PI/180;dots+=circle(cx+12*Math.cos(a),cy+12*Math.sin(a),4);} return hx+dots; }
    case 11: // D12: Frame with inner cross
      return rect(cx-22,cy-22,44,44,false)+(row>0?line(cx-22,cy,cx+22,cy,1.5):'')+(col>0?line(cx,cy-22,cx,cy+22,1.5):'')+(row>1&&col>1?rect(cx-8,cy-8,16,16,true,0):'');
    default: return circle(cx,cy,18,false);
  }
}

// ─── SERIES E: Complex abstract logic ────────────────────────────────────────
function seriesE(q, row, col) {
  const cx = 40, cy = 40;
  switch (q) {
    case 0: // E1: 3x3 dot matrix
      { let s=''; for(let r=0;r<3;r++) for(let c=0;c<3;c++) { const filled=(r+c<row+col+1); s+=filled?circle(cx-12+c*12,cy-12+r*12,4):circle(cx-12+c*12,cy-12+r*12,4,false); } return s; }
    case 1: // E2: Shape evolution
      { const shapes0=tri(cx,cy,26,'up',false); const shapes1=tri(cx,cy,26,'up',false)+star(cx,cy,10); const shapes2=star(cx,cy,20); return [shapes0,shapes1,shapes2,(shapes0+circle(cx,cy,5)),shapes1,shapes2,shapes2,shapes2,shapes2][row*3+col]||shapes0; }
    case 2: // E3: Grid fill XOR
      { let s=''; for(let r=0;r<3;r++) for(let c=0;c<3;c++) { const v=(((row>>r)&1)^((col>>c)&1))===1; s+=v?rect(cx-18+c*12,cy-18+r*12,11,11,true,0):rect(cx-18+c*12,cy-18+r*12,11,11,false,0.8); } return s; }
    case 3: // E4: Overlapping circles
      { const n=row+col+1; let s=''; for(let i=0;i<n;i++) { const a=i*72*Math.PI/180; s+=circle(cx+9*Math.cos(a),cy+9*Math.sin(a),10,false); } return s; }
    case 4: // E5: Shape + neg space
      return rect(cx-22,cy-22,44,44,false)+rect(cx-11,cy-11,22,22,row%2===0)+circle(cx,cy,8,col%2===1);
    case 5: // E6: Radial lines
      { let s=''; const n=row*2+col*1+2; for(let i=0;i<n;i++){const a=i*Math.PI/n;s+=line(cx+20*Math.cos(a),cy+20*Math.sin(a),cx-20*Math.cos(a),cy-20*Math.sin(a),1.5);} return s; }
    case 6: // E7: Combined transformations
      return `<g transform="rotate(${row*30},${cx},${cy})">${hexagon(cx,cy,20,false)}</g>` +
             `<g transform="rotate(${col*30+15},${cx},${cy})">${hexagon(cx,cy,11,true)}</g>`;
    case 7: // E8: Multi-shape permutation
      { const s1=tri(cx-13,cy,14,'up',row>0); const s2=circle(cx,cy,7,col>0); const s3=rect(cx+4,cy-7,14,14,row>1&&col>1,1.5); return s1+s2+s3; }
    case 8: // E9: Pattern logic
      { let s=''; const pattern=[[1,0,1],[0,1,0],[1,0,1]]; if(pattern[row][col]) s+=rect(cx-18,cy-18,36,36,true,0); else s+=circle(cx,cy,18,false); s+=cross(cx,cy,12); return s; }
    case 9: // E10: Symmetry test
      return diamond(cx,cy,34,24,false)+diamond(cx,cy,18,12,row%2===0)+circle(cx,cy,5,col%2===1);
    case 10: // E11: Complex cross+fill
      { const n=row+col; return cross(cx,cy,26)+(n>2?hatch(cx-13,cy-3,26,6,'h',5):'')+(n>4?hatch(cx-3,cy-13,6,26,'v',5):''); }
    case 11: // E12: Abstract final
      return hexagon(cx,cy,22,false)+hexagon(cx,cy,14,false)+hexagon(cx,cy,7,true)+
             (row>0?line(cx-22,cy,cx-14,cy,2):'')+(col>0?line(cx,cy-22,cx,cy-14,2):'')+(row>1||col>1?diamond(cx,cy,44,28,false):'');
    default: return circle(cx,cy,18,false);
  }
}

// ─── Option cell: correct answer in correct position ─────────────────────────
function optionSVG(seriesIdx, qIdx, optionNum, numOptions) {
  // Options are variants of the missing cell
  // The correct option matches the pattern; distractors are variants
  const correctAns = [
    [4,5,1,2,6,3,6,2,1,3,4,2], // A
    [2,6,1,2,1,3,5,6,4,3,4,8], // B
    [5,3,2,7,8,4,5,7,1,1,6,2], // C
    [3,4,3,8,7,6,5,4,1,2,5,6], // D
    [7,6,8,2,1,5,1,3,6,2,4,5], // E
  ][seriesIdx][qIdx];

  // The "correct" cell = missing cell (row=2, col=2) content
  const correctContent = cellSVG(seriesIdx, qIdx, 8);

  // Generate distractors: slightly modified versions
  if (optionNum === correctAns) {
    return correctContent;
  }

  // Distractors: use different row/col combinations as plausible wrong answers
  const distractorMap = [0,1,2,3,4,5,6,7,8];
  const di = ((optionNum + seriesIdx * 3 + qIdx * 2) % 8);
  return cellSVG(seriesIdx, qIdx, di);
}

// ─── Main export: render a full question ─────────────────────────────────────
export function renderQuestion(seriesIdx, qIdx) {
  const numOptions = qIdx < 6 ? 6 : 8;
  const cellSize = 80;
  const padding = 4;
  const totalGrid = 3 * cellSize + 4 * padding;

  let cells = '';
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = padding + col * (cellSize + padding);
    const y = padding + row * (cellSize + padding);

    cells += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" 
               fill="${C.cellBg}" stroke="${C.border}" stroke-width="1" rx="3"/>`;

    if (i === 8) {
      cells += `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 10}" 
                 text-anchor="middle" fill="#6b5cf6" font-size="32" font-weight="bold" 
                 font-family="sans-serif">?</text>`;
    } else {
      cells += `<g transform="translate(${x},${y})">${cellSVG(seriesIdx, qIdx, i)}</g>`;
    }
  }

  return { matrix: cells, totalGrid, numOptions, cellSize, padding };
}

export function renderOption(seriesIdx, qIdx, optionNum, numOptions) {
  return optionSVG(seriesIdx, qIdx, optionNum, numOptions);
}

export function getNumOptions(qIdx) {
  return qIdx < 6 ? 6 : 8;
}
