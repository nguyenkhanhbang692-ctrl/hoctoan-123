/* ---------- helpers ---------- */
function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

const scores = {};
['ct','ss','tx','dv','nh','ch','hcn','hv'].forEach(k=>scores[k]={correct:0,total:0});

function updateScore(topic){
  document.getElementById('score-'+topic).textContent = scores[topic].correct+'/'+scores[topic].total;
}

function stamp(topic, correct, correctAnswerText){
  const el = document.getElementById('ketQua-'+topic);
  scores[topic].total++;
  if(correct){
    scores[topic].correct++;
    el.innerHTML = '<span class="stamp stamp-ok">✔ Chính xác!</span>';
  }else{
    el.innerHTML = '<span class="stamp stamp-no">✘ Chưa đúng — đáp án: '+correctAnswerText+'</span>';
  }
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
  updateScore(topic);
}

/* ---------- tab switching ---------- */
function showTopic(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.getElementById('tab-'+id).classList.add('active');
}

/* ---------- 1. Cộng trừ ---------- */
let ctAnswer;
function taoBaiCT(){
  const op = Math.random()<0.5 ? '+' : '-';
  let a,b;
  if(op==='+'){ a=randInt(1,60); b=randInt(1,60); ctAnswer=a+b; }
  else { a=randInt(10,90); b=randInt(1,a); ctAnswer=a-b; }
  document.getElementById('cauHoi-ct').textContent = a+' '+op+' '+b+' = ?';
  document.getElementById('dapAn-ct').value='';
  document.getElementById('ketQua-ct').innerHTML='';
}
function kiemTraCT(){
  const v = Number(document.getElementById('dapAn-ct').value);
  stamp('ct', v===ctAnswer, ctAnswer);
}

/* ---------- 2. So sánh ---------- */
let ssAnswer;
function taoBaiSS(){
  const a=randInt(0,100), b=randInt(0,100);
  ssAnswer = a>b?'>':(a<b?'<':'=');
  document.getElementById('cauHoi-ss').textContent = a+'     ?     '+b;
  document.getElementById('ketQua-ss').innerHTML='';
}
function kiemTraSS(dau){
  stamp('ss', dau===ssAnswer, ssAnswer);
}

/* ---------- 3. Tìm x ---------- */
let txAnswer;
function taoBaiTX(){
  const type = Math.random()<0.5 ? 'add' : 'sub';
  let a,x,b,text;
  if(type==='add'){
    a=randInt(1,30); x=randInt(1,30); b=a+x;
    text = 'x + '+a+' = '+b;
  }else{
    a=randInt(1,30); x=randInt(a,a+30); b=x-a;
    text = 'x − '+a+' = '+b;
  }
  txAnswer = x;
  document.getElementById('cauHoi-tx').textContent = text;
  document.getElementById('dapAn-tx').value='';
  document.getElementById('ketQua-tx').innerHTML='';
}
function kiemTraTX(){
  const v = Number(document.getElementById('dapAn-tx').value);
  stamp('tx', v===txAnswer, txAnswer);
}

/* ---------- 4. Đơn vị đo ---------- */
let dvAnswer;
const dvTemplates = [
  {suffix:' m = ? cm', k:100},
  {suffix:' cm = ? mm', k:10},
  {suffix:' km = ? m', k:1000},
  {suffix:' kg = ? g', k:1000},
  {suffix:' t = ? kg', k:1000},
  {suffix:' l = ? ml', k:1000},
  {suffix:' giờ = ? phút', k:60},
  {suffix:' phút = ? giây', k:60},
];
function taoBaiDV(){
  const t = dvTemplates[randInt(0,dvTemplates.length-1)];
  const n = randInt(1,12);
  dvAnswer = n*t.k;
  document.getElementById('cauHoi-dv').textContent = n+t.suffix;
  document.getElementById('dapAn-dv').value='';
  document.getElementById('ketQua-dv').innerHTML='';
}
function kiemTraDV(){
  const v = Number(document.getElementById('dapAn-dv').value);
  stamp('dv', v===dvAnswer, dvAnswer);
}

/* ---------- 5. Bảng cửu chương nhân ---------- */
let nhAnswer;
function taoBaiNH(){
  const bang = randInt(2,9);
  const n = randInt(1,10);
  nhAnswer = bang*n;
  document.getElementById('cauHoi-nh').textContent = bang+' × '+n+' = ?';
  document.getElementById('dapAn-nh').value='';
  document.getElementById('ketQua-nh').innerHTML='';
}
function kiemTraNH(){
  const v = Number(document.getElementById('dapAn-nh').value);
  stamp('nh', v===nhAnswer, nhAnswer);
}

/* ---------- 6. Phép chia ---------- */
let chAnswer;
function taoBaiCH(){
  const divisor = randInt(2,10);
  const quotient = randInt(1,10);
  const dividend = divisor*quotient;
  chAnswer = quotient;
  document.getElementById('cauHoi-ch').textContent = dividend+' ÷ '+divisor+' = ?';
  document.getElementById('dapAn-ch').value='';
  document.getElementById('ketQua-ch').innerHTML='';
}
function kiemTraCH(){
  const v = Number(document.getElementById('dapAn-ch').value);
  stamp('ch', v===chAnswer, chAnswer);
}

/* ---------- 7. Hình chữ nhật ---------- */
let hcnAnswer;
function taoBaiHCN(){
  const d = randInt(3,20), r = randInt(3,20);
  const type = Math.random()<0.5 ? 'cv' : 'dt';
  let text;
  if(type==='cv'){
    hcnAnswer = (d+r)*2;
    text = 'Dài = '+d+' cm, Rộng = '+r+' cm. Tính chu vi (cm)?';
  }else{
    hcnAnswer = d*r;
    text = 'Dài = '+d+' cm, Rộng = '+r+' cm. Tính diện tích (cm²)?';
  }
  document.getElementById('cauHoi-hcn').textContent = text;
  document.getElementById('dapAn-hcn').value='';
  document.getElementById('ketQua-hcn').innerHTML='';
}
function kiemTraHCN(){
  const v = Number(document.getElementById('dapAn-hcn').value);
  stamp('hcn', v===hcnAnswer, hcnAnswer);
}

/* ---------- 8. Hình vuông ---------- */
let hvAnswer;
function taoBaiHV(){
  const s = randInt(3,20);
  const type = Math.random()<0.5 ? 'cv' : 'dt';
  let text;
  if(type==='cv'){
    hvAnswer = s*4;
    text = 'Cạnh = '+s+' cm. Tính chu vi (cm)?';
  }else{
    hvAnswer = s*s;
    text = 'Cạnh = '+s+' cm. Tính diện tích (cm²)?';
  }
  document.getElementById('cauHoi-hv').textContent = text;
  document.getElementById('dapAn-hv').value='';
  document.getElementById('ketQua-hv').innerHTML='';
}
function kiemTraHV(){
  const v = Number(document.getElementById('dapAn-hv').value);
  stamp('hv', v===hvAnswer, hvAnswer);
}

/* ---------- init ---------- */
taoBaiCT(); taoBaiSS(); taoBaiTX(); taoBaiDV();
taoBaiNH(); taoBaiCH(); taoBaiHCN(); taoBaiHV();

/* Enter key submits in number inputs */
document.querySelectorAll('input[type=number]').forEach(inp=>{
  inp.addEventListener('keydown', e=>{
    if(e.key==='Enter'){
      const id = inp.id.split('-')[1];
      const fnMap = {ct:kiemTraCT, tx:kiemTraTX, dv:kiemTraDV, nh:kiemTraNH, ch:kiemTraCH, hcn:kiemTraHCN, hv:kiemTraHV};
      if(fnMap[id]) fnMap[id]();
    }
  });
});