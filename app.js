/* 보험금 청구 도우미 — 설계사용 휴대폰 웹앱
   고객이 적은 값 · 서명 · 서류 사진은 메모리에만 둔다(저장 · 전송 없음).
   기기에 저장: 빈 청구서 양식 + 칸 위치(IndexedDB), 내 이름 · 연락처(localStorage). */
'use strict';

/* 보험사: [구분, 이름, 고객센터, 청구 팩스, 청구 서류 안내] — 기존 「설계사 도우미」 자료(2026-12-03, 설계사용 모음 2곳 이상 일치) */
const INS=[
 ['손해','삼성화재','1588-5114','0505-162-0872','https://www.samsungfire.com/vh/page/VH.HPCLA001.do'],
 ['손해','현대해상','1588-5656','0507-774-6060','https://www.hi.co.kr/serviceAction.do?menuId=100631'],
 ['손해','DB손해보험','1588-0100','0505-181-4862','https://www.idbins.com/pc/bizxpress/ct/dc/FWCUSV1301.shtm'],
 ['손해','KB손해보험','1544-0114','0505-136-6500','https://www.kbinsure.co.kr/CG205010001.ec'],
 ['손해','메리츠화재','1566-7711','0505-021-3400','https://www.meritzfire.com/compensation/longterm-insurance/request-document.do'],
 ['손해','롯데손해보험','1588-3344','0507-333-9999','https://www.lotteins.co.kr/web/C/D/C/cdc_claim_0502.jsp'],
 ['손해','흥국화재','1688-1688','0504-800-0700','https://www.heungkukfire.co.kr/FRW/compensation/accidentDocInfo.do'],
 ['손해','한화손해보험','1566-8000','0502-779-1004','https://www.hwgeneralins.com/fplaza/compensation/receipt01.do'],
 ['손해','하나손해보험','1566-3000','0504-3764-0765','https://www.hanainsure.co.kr/w/claim/healthReward/rewardDocCarGuide'],
 ['손해','NH농협손해보험','1644-9000','0505-060-7000','https://www.nhfire.co.kr/customer/bilgdcm/retrieveBilgDcmList.nhfire'],
 ['손해','예별손해보험(구 MG손해)','1588-5959','0505-088-1646',''],
 ['손해','AIG손해보험','1544-2792','02-2011-4607','https://www.aig.co.kr/wt/dpwtm025.html?menuId=MS216'],
 ['손해','라이나손해보험(구 처브)','1566-5800','02-6742-3992','https://www.chubb.com/kr-kr/claims/report-a-claim.html'],
 ['손해','AXA손해보험','1566-2266','',''],
 ['생명','삼성생명','1588-3114','','https://www.samsunglife.com/individual/mysamsunglife/insurance/internet/MDP-MYINT020110M'],
 ['생명','한화생명','1588-6363','','https://www.hanwhalife.com/static/main/myPage/insurance/accident/document/MY_INAPADC_T10000.jsp'],
 ['생명','교보생명','1588-1001','','https://www.kyobo.com/dgt/web/customer/support/need-papers/list'],
 ['생명','신한라이프','1588-5580','','https://www.shinhanlife.co.kr/hp/cdhf0020t02.do'],
 ['생명','KB라이프생명','1588-3374','02-390-4629','https://www.kblife.co.kr/customer-center/requiredDocumentFormat.do'],
 ['생명','NH농협생명','1544-4000','02-6971-6040','https://www.nhlife.co.kr/ho/cc/HOCC0010M00.nhl'],
 ['생명','미래에셋생명','1588-0220','','https://life.miraeasset.com/home/index.do#MO-HO-030501-010000'],
 ['생명','흥국생명','1588-2288','','https://www.heungkuklife.co.kr/jsps/front/help/customer_require_tab.jsp'],
 ['생명','DB생명','1588-3131','0505-129-3134','https://www.idblife.com/support/guide/acbf_clm'],
 ['생명','동양생명','1577-1004','','https://www.myangel.co.kr/cscntr/csDocLst'],
 ['생명','ABL생명','1588-6500','02-3299-5544','https://www.abllife.co.kr/st/custDesk/insSrvcGudn/acdtInsmClamGudn/acdtInsmClamGudn3?page=index'],
 ['생명','메트라이프생명','1588-9600','','https://cyber.metlife.co.kr/claim/requiredDocumentNotice'],
 ['생명','AIA생명','1588-9898','02-2021-4540','https://www.aia.co.kr/ko/help-support/forms.html'],
 ['생명','라이나생명','1588-0058','02-6944-1200','https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info'],
 ['생명','하나생명','1577-1112','','https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentPaymentDocument.do'],
 ['생명','KDB생명','1588-4040','02-2669-6500','https://www.kdblife.co.kr/ajax.do?scrId=HCSCT006M01P'],
 ['생명','iM라이프(구 DGB생명)','1588-4770','0505-083-5420','https://www.imlifeins.co.kr/BB/BB_D010.do'],
 ['생명','처브라이프','1599-4600','02-3480-7801','https://www.chubblife.co.kr/front/ctmcenter/insurance/listDocu.do'],
 ['생명','IBK연금보험','','02-2270-1577','https://www.ibki.co.kr/process/HP_CSCETR_POSN_DOC_INS_LIST?bltb_cod=SC000014&sctn=in&TAB=in'],
 ['생명','푸본현대생명','1577-3311','0505-106-0311','https://www.fubonhyundai.com/#CUSI070100000000'],
 ['공제','우체국보험','1599-0100','','https://epostlife.go.kr/PYIMRD0002.do'],
 ['공제','새마을금고 공제','1599-9010','02-3016-7674','https://insure.kfcc.co.kr/#/PGE_IHG_00039'],
 ['공제','The-K 교직원공제','1577-3993','02-3278-9696','https://m.ktcu.or.kr/CS/CS-M140T06.do'],
 ['공제','수협 공제','1588-4119','',''],
 ['공제','신협 공제','1544-3030','','']
];
const LABELS=['청구인 성명','피보험자 성명','계약자 성명','생년월일','휴대폰','주소','사고일(진료일)','병원명','병명','청구 내용','은행','계좌번호','예금주','관계'];
const PDF_CMAP='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/';
const PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const FORM_W=1654;               /* 양식 쪽 그림 가로(≈ A4 200dpi) */
const A4=[595.28,841.89];

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isPdf=f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name);
const kb=n=>n>=1048576?(n/1048576).toFixed(1)+'MB':Math.max(1,Math.round(n/1024))+'KB';
function toast(t,ms=2600){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms)}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

/* 상태 — 고객 값(vals · sig · docs · cover)은 메모리에만 */
const S={co:'',form:null,tool:'pick',zoom:false,vals:{},date:today(),sigs:{},docs:[],pdf:null,
  lastLabel:'',size:1,dfmt:'full'};
const ME_KEY='claim-me';
const me=()=>{try{return JSON.parse(localStorage.getItem(ME_KEY)||'{}')}catch(e){return{}}};

/* ───── IndexedDB: 빈 양식만 ───── */
function db(){return new Promise((ok,no)=>{const r=indexedDB.open('claim-forms',1);r.onupgradeneeded=()=>r.result.createObjectStore('forms',{keyPath:'co'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function idb(mode,fn){const d=await db();return new Promise((ok,no)=>{const t=d.transaction('forms',mode),r=fn(t.objectStore('forms'));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})}
let SAVED=[];
async function listSaved(){try{SAVED=(await idb('readonly',s=>s.getAllKeys()))||[]}catch(e){SAVED=[]}}
async function saveForm(){const f=S.form;if(!f)return;
  try{await idb('readwrite',s=>s.put({co:f.co,pages:f.pages.map(p=>({blob:p.blob,w:p.w,h:p.h,...(p.off?{off:true}:{})})),fields:f.fields,...(f.faxAt?{faxAt:f.faxAt}:{}),ts:Date.now()}));if(!SAVED.includes(f.co))SAVED.push(f.co)}
  catch(e){toast('양식을 이 휴대폰에 저장하지 못했습니다')}}

/* ───── 그림 도구 ───── */
function loadImg(blob){return new Promise((ok,no)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{ok(im);setTimeout(()=>URL.revokeObjectURL(u),1000)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('그림을 열지 못했습니다'))};im.src=u})}
const canvasBlob=(c,q=.85)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
/* 그림 → 긴 변 max 이하, rot(0/90/180/270) 돌린 JPEG */
async function toJpeg(src,max,rot=0,q=.82,bw=false){
  const im=src instanceof Blob?await loadImg(src):src,W=im.naturalWidth||im.width,H=im.naturalHeight||im.height,r=Math.min(1,max/Math.max(W,H));
  const w=Math.round(W*r),h=Math.round(H*r),sw=rot%180?h:w,sh=rot%180?w:h,c=document.createElement('canvas');c.width=sw;c.height=sh;
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,sw,sh);g.translate(sw/2,sh/2);g.rotate(rot*Math.PI/180);g.drawImage(im,-w/2,-h/2,w,h);
  if(bw){g.setTransform(1,0,0,1,0,0);bwCanvas(c)}
  const b=await canvasBlob(c,q);return{bytes:new Uint8Array(await b.arrayBuffer()),w:sw,h:sh}}
let _pdfLib=null;
function loadPdfLib(){return _pdfLib||(_pdfLib=new Promise((ok,no)=>{if(window.PDFLib)return ok(window.PDFLib);
  const s=document.createElement('script');s.integrity='sha512-z8IYLHO8bTgFqj+yrPyIJnzBDf7DDhWwiEsk4sY+Oe6J2M+WQequeGS7qioI5vT6rXgVRb4K1UVQC5ER7MKzKQ==';s.crossOrigin='anonymous';s.src='https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
  s.onload=()=>window.PDFLib?ok(window.PDFLib):no(new Error('load'));s.onerror=()=>{_pdfLib=null;no(new Error('PDF 도구를 불러오지 못했습니다. 인터넷 연결을 확인하세요.'))};document.head.appendChild(s)}))}
async function addImgPage(out,j,pw,ph){const im=await out.embedJpg(j.bytes);
  if(pw){out.addPage([pw,ph]).drawImage(im,{x:0,y:0,width:pw,height:ph});return}
  const land=j.w>j.h,W=land?A4[1]:A4[0],H=land?A4[0]:A4[1],m=18,s=Math.min((W-2*m)/j.w,(H-2*m)/j.h);
  out.addPage([W,H]).drawImage(im,{x:(W-j.w*s)/2,y:(H-j.h*s)/2,width:j.w*s,height:j.h*s})}
function pdfjs(){if(!window.pdfjsLib)throw new Error('PDF 읽기 도구를 불러오지 못했습니다. 인터넷 연결 후 새로고침하세요.');try{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WORKER}catch(e){}return pdfjsLib}

/* 올린 양식(PDF · 사진) → 쪽 그림 */
async function fileToPages(f){const cs=[];
  if(isPdf(f)){const doc=await pdfjs().getDocument({data:new Uint8Array(await f.arrayBuffer()),cMapUrl:PDF_CMAP,cMapPacked:true}).promise;
    for(let i=1;i<=Math.min(doc.numPages,8);i++){const pg=await doc.getPage(i),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:FORM_W/v1.width}),c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:vp,intent:'print'}).promise;cs.push(c)}
    if(doc.numPages>8)toast(`${doc.numPages}쪽 중 앞 8쪽만 씁니다`)}
  else{const im=await loadImg(f),r=FORM_W/im.naturalWidth,c=document.createElement('canvas');c.width=FORM_W;c.height=Math.round(im.naturalHeight*r);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);cs.push(c)}
  const out=[];for(const c of cs)out.push({blob:await canvasBlob(c),w:c.width,h:c.height});return withImgs(out)}
async function withImgs(pages){for(const p of pages)if(!p.im)p.im=await loadImg(p.blob);return pages}

/* ───── 1. 보험사 ───── */
function insOf(co){return INS.find(r=>r[1]===co)}
function renderCo(){const sel=$('#co'),groups=[['손해','손해보험'],['생명','생명보험'],['공제','공제 · 우체국']];
  sel.innerHTML='<option value="">보험사를 고르세요</option>'+groups.map(([g,t])=>`<optgroup label="${t}">${INS.filter(r=>r[0]===g).map(r=>`<option value="${esc(r[1])}" ${S.co===r[1]?'selected':''}>${esc(r[1])}${SAVED.includes(r[1])?'  ✓양식':''}</option>`).join('')}</optgroup>`).join('');
  const r=insOf(S.co);
  $('#coInfo').innerHTML=!r?'':`<div class="info">
    <b>청구 팩스</b><span>${r[3]?`<b style="color:var(--ink);font-weight:800">${esc(r[3])}</b>`:'<span class="note">자료 없음 · 고객센터에 확인</span>'}</span>
    <b>고객센터</b><span>${r[2]?`<a href="tel:${esc(r[2])}">${esc(r[2])}</a>`:'<span class="note">자료 없음</span>'}</span></div>
    <div class="row">${r[4]?`<a class="btn sm" href="${esc(r[4])}" target="_blank" rel="noopener">청구 서류 · 청구서 받기 ↗</a>`:''}</div>
    <p class="note" style="margin:6px 0 0">기준일 2026-12-03 · 보내기 전 보험사에 번호를 확인하세요.</p>`}
/* 앱에 들어 있는 빈 청구서(forms/index.json) */
let FORMS=null,BUILTIN_FROM='';
async function builtinIndex(){if(FORMS)return FORMS;try{const j=await (await fetch('forms/index.json')).json();FORMS=j.forms||{};BUILTIN_FROM=j.from||''}catch(e){FORMS={}}return FORMS}
async function loadBuiltin(co){const ix=await builtinIndex(),b=ix[co];if(!b)return null;
  const pages=[];for(const p of b.pages){const r=await fetch(p.src);if(!r.ok)throw new Error('양식을 받지 못했습니다');pages.push({blob:await r.blob(),w:p.w,h:p.h,...(p.off?{off:true}:{})})}
  return{co,pages:await withImgs(pages),fields:(b.fields||[]).map(x=>({...x})),builtin:true,...(b.fax?{faxAt:b.fax}:{})}}
async function chooseCo(co){/* 같은 고객을 여러 보험사에 청구: 입력값은 옮기고, 서명은 보험사마다 새로 */
  const had=S.co&&co&&S.co!==co,kept=Object.values(S.vals).some(Boolean),hadSig=Object.keys(S.sigs).length;S.co=co;S.form=null;S.pdf=null;
  if(had){S.sigs={};if(kept||hadSig)setTimeout(()=>toast((kept?'입력한 내용은 그대로 옮겼습니다. ':'')+(hadSig?'서명은 이 보험사 청구서에 다시 받아 주세요':'확인해 주세요'),4000),300)}$('#result').classList.add('hide');
  const r=insOf(co);$('#cvFax').value=r?.[3]||'';renderCo();
  if(co&&SAVED.includes(co)){try{const d=await idb('readonly',s=>s.get(co));if(d)S.form={co,pages:await withImgs(d.pages.map(p=>({...p}))),fields:d.fields||[],...(d.faxAt?{faxAt:d.faxAt}:{})}}catch(e){}}
  if(co&&!S.form){$('#formArea').innerHTML='<p class="note">청구서 여는 중…</p>';try{S.form=await loadBuiltin(co)}catch(e){toast(e.message||'양식을 열지 못했습니다')}}
  if(S.co!==co)return;
  S.tool=S.form&&S.form.fields.length?'pick':'text';renderCo();renderForm()}
async function useOwnForm(x){toast('양식을 여는 중…');
  try{S.form={co:S.co,pages:await fileToPages(x),fields:[]};S.tool='text';await saveForm();renderCo();renderForm();toast('양식을 저장했습니다. 칸 자리를 눌러 넣으세요.')}catch(err){toast(err.message||'양식을 열지 못했습니다')}}

/* ───── 2. 청구서 ───── */
const TOOLS=[['pick','👆 고치기'],['text','✏ 글자'],['check','✔ 체크'],['date','📅 날짜'],['sig','✍ 서명']];
const TOOL_HELP={pick:'넣어 둔 칸을 누르면 내용 · 크기를 고치거나 지울 수 있습니다.',text:'글자가 <b>시작할 자리(왼쪽)</b>를 누르세요.',check:'□ 네모 <b>가운데</b>를 누르세요. ✔ 표시가 들어갑니다.',date:'날짜가 <b>시작할 자리</b>를 누르세요. 아래 「작성 날짜」가 들어갑니다.',sig:'서명이 들어갈 <b>가운데</b>를 누르세요.'};
function dateText(fmt){const [y,m,d]=(S.date||today()).split('-');return fmt==='yy'?y.slice(2):fmt==='y'?y:fmt==='m'?String(+m):fmt==='d'?String(+d):fmt==='ko'?`${y}년 ${+m}월 ${+d}일`:`${y}. ${m}. ${d}`}
function tick(g,x,y,s){g.save();g.strokeStyle='#0b1f66';g.lineWidth=Math.max(3,s*.16);g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x-s*.45,y);g.lineTo(x-s*.1,y+s*.38);g.lineTo(x+s*.5,y-s*.42);g.stroke();g.restore()}
/* 한 쪽 그리기. edit=true 면 빈 칸 · 위치 점 표시 */
/* 1쪽 위 빈자리에 청구 팩스 번호를 크게 */
function faxLine(){const v=$('#cvFax').value.trim(),r=insOf(S.co);return v?'보험금 청구 팩스  '+v:r&&r[2]?'보험금 청구 팩스: 고객센터('+r[2]+') 문의':''}
function paintFax(g,W,H){const a=S.form.faxAt,t=faxLine();if(!a||!t)return;let fs=Math.round(W*.021);g.save();g.font='800 '+fs+'px "Nanum Gothic","Malgun Gothic","Apple SD Gothic Neo",sans-serif';g.textBaseline='middle';g.textAlign='left';
  let tw=g.measureText(t).width,pad=fs*.35;if(a.w&&tw+pad*2>a.w*W*1.02){fs=Math.max(W*.014,fs*a.w*W/(tw+pad*2));g.font='800 '+fs+'px "Nanum Gothic","Malgun Gothic","Apple SD Gothic Neo",sans-serif';tw=g.measureText(t).width;pad=fs*.35}let x=a.x*W;if(x+tw+pad>W*.97)x=Math.max(W*.03,W*.97-tw-pad);const y=a.y*H;
  g.fillStyle='#fff';g.fillRect(x-pad,y-fs*.72,tw+pad*2,fs*1.44);g.strokeStyle='#000';g.lineWidth=Math.max(2,fs*.08);g.strokeRect(x-pad,y-fs*.72,tw+pad*2,fs*1.44);g.fillStyle='#000';g.fillText(t,x,y+fs*.04);g.restore()}
function paint(g,p,pi,edit){const W=p.w,H=p.h;g.drawImage(p.im,0,0,W,H);if(pi===(S.form.faxAt?.p||0))paintFax(g,W,H);
  S.form.fields.forEach(f=>{if(f.p!==pi)return;const x=f.x*W,y=f.y*H,fs=W*.022*(f.s||1);
    g.font=`${fs}px "Nanum Gothic","Malgun Gothic","Apple SD Gothic Neo",sans-serif`;g.textBaseline='middle';g.textAlign=f.a==='r'?'right':'left';g.fillStyle='#0b1f66';
    if(f.t==='check')tick(g,x,y-fs*.12,fs);
    else if(f.t==='date')g.fillText(dateText(f.f),x,y);
    else if(f.t==='text'){const v=S.vals[f.l];if(v&&f.bx&&/^[\d\s-]+$/.test(v))boxText(g,f,v,W,y,fs);else if(v)fitText(g,p,v,x,y,fs);else if(edit){g.fillStyle='rgba(30,90,200,.75)';g.fillText(`[${f.l}]`,x,y)}}
    else if(f.t==='sig'){const w=W*.15*(f.s||1),sg=S.sigs[who(f)];
      if(sg){const h=Math.min(w*sg.height/sg.width,H*.06*(f.s||1)),ww=h*sg.width/sg.height;g.drawImage(sg,x-ww/2,y-h/2,ww,h)}
      else if(edit){g.save();g.setLineDash([10,8]);g.strokeStyle='rgba(200,60,40,.9)';g.lineWidth=3;g.fillStyle='rgba(255,240,236,.85)';g.fillRect(x-w/2,y-W*.02,w,W*.04);g.strokeRect(x-w/2,y-W*.02,w,W*.04);g.fillStyle='rgba(200,60,40,.95)';g.textAlign='center';g.font='bold '+W*.016+'px sans-serif';g.fillText(who(f)+' 서명',x,y);g.restore()}}
    if(edit){g.save();g.fillStyle='rgba(224,138,0,.9)';g.beginPath();g.arc(x,y,7,0,7);g.fill();g.restore()}})}
const who=f=>f.l||'청구인';
const SIGNERS=['피보험자','계약자','청구인','수익자','대리인'];
const LORDER=['피보험자','계약자','안내받을 분','청구인','수익자','대리인','사고','병명','병원','은행','계좌','예금주'];
const lrank=l=>{const i=LORDER.findIndex(k=>l.startsWith(k));return i<0?99:i};
/* 칸 오른쪽 경계(세로 선)를 양식 그림에서 찾아, 긴 값은 글자를 줄이고 · 뒤에 흰 바탕을 깔아 인쇄된 안내문과 안 겹치게 */
function pageGray(p){if(p.gray)return p.gray;const c=document.createElement('canvas');c.width=p.w;c.height=p.h;const g=c.getContext('2d');g.drawImage(p.im,0,0,p.w,p.h);
  const d=g.getImageData(0,0,p.w,p.h).data,a=new Uint8Array(p.w*p.h);for(let i=0;i<a.length;i++)a[i]=(d[i*4]+d[i*4+1]+d[i*4+2])/3<228?1:0;return p.gray=a}
function roomRight(p,x,y,fs){const a=pageGray(p),W=p.w,y0=Math.max(0,Math.round(y-fs*.6)),y1=Math.min(p.h-1,Math.round(y+fs*.6)),n=y1-y0+1;
  for(let c=Math.round(x+fs*.3);c<W*.985;c++){let k=0;for(let r=y0;r<=y1;r++)k+=a[r*W+c];if(k>=n*.9)return c-x-fs*.2}return W*.985-x}
function fitText(g,p,v,x,y,fs){let tw=g.measureText(v).width;
  if(g.textAlign!=='right'){const room=roomRight(p,x,y,fs);if(tw>room&&room>fs*1.5){const k=Math.max(.7,room/tw);g.font=g.font.replace(/^[\d.]+px/,fs*k+'px');fs*=k;tw=g.measureText(v).width}}
  const x0=g.textAlign==='right'?x-tw:x;g.save();g.fillStyle='#fff';g.fillRect(x0-fs*.12,y-fs*.56,tw+fs*.24,fs*1.12);g.restore();g.fillText(v,x,y)}
/* 한 칸에 한 글자 숫자 칸: 칸 가운데마다 숫자 하나 (칸이 모자라면 같은 간격으로 이어서) */
function boxText(g,f,v,W,y,fs){const bx=f.bx,bg=f.bg||[bx.length],pt=bx.length>1?(bx[bx.length-1]-bx[0])/(bx.length-1):.03,parts=v.split('-').map(s=>s.replace(/\D/g,'')).filter(Boolean);
  let pos=[];   /* 묶음(예: 3-4-4) 수가 값의 '-' 묶음과 같으면 묶음마다, 아니면 앞에서부터 차례로 */
  if(bg.length>1&&parts.length===bg.length&&parts.every((s,i)=>s.length<=bg[i])){let k=0;parts.forEach((s,i)=>{for(let j=0;j<s.length;j++)pos.push([s[j],bx[k+j]]);k+=bg[i]})}
  else{const d=parts.join('');for(let i=0;i<d.length;i++)pos.push([d[i],i<bx.length?bx[i]:bx[bx.length-1]+(i-bx.length+1)*pt])}
  g.save();g.textAlign='center';g.font=g.font.replace(/^[\d.]+px/,Math.min(fs*1.1,pt*W*.8)+'px');pos.forEach(([c,x])=>g.fillText(c,x*W,y));g.restore()}
function paintAll(){document.querySelectorAll('canvas[data-p]').forEach(cv=>{const i=+cv.dataset.p;paint(cv.getContext('2d'),S.form.pages[i],i,true)})}

function renderForm(){const a=$('#formArea'),f=S.form;
  if(!S.co){a.innerHTML='<p class="note">보험사를 먼저 고르세요.</p>';return}
  if(!f){a.innerHTML=`<label class="drop" id="formDrop"><strong>${esc(S.co)} 빈 청구서를 올리세요</strong>
      <span class="note">PDF 또는 사진 · 처음 한 번만 · 고객 정보가 없는 빈 양식</span><input type="file" id="formIn" accept="application/pdf,image/*" hidden></label>
    <p class="note">빈 청구서는 위 「청구 서류 · 청구서 받기」에서 받을 수 있습니다. 칸 위치는 이 휴대폰에 저장돼 다음 고객부터 값만 넣으면 됩니다.</p>
    <p class="note">청구서 없이 <b>표지 + 서류 사진</b>만 보내도 됩니다 → 3번으로.</p>
    <details><summary>팀원이 준 양식 파일 가져오기</summary><label class="btn sm" style="margin-top:6px">양식 파일 고르기<input type="file" id="impIn" accept=".json,application/json" hidden></label></details>`;
    $('#formIn').onchange=e=>{const x=e.target.files[0];e.target.value='';if(x)useOwnForm(x)};
    $('#impIn').onchange=importForm;return}
  const labels=[...new Set(f.fields.filter(x=>x.t==='text').map(x=>x.l))].sort((a,b)=>lrank(a)-lrank(b)),signers=[...new Set(f.fields.filter(x=>x.t==='sig').map(who))].sort((a,b)=>SIGNERS.indexOf(a)-SIGNERS.indexOf(b)),hasDate=f.fields.some(x=>x.t==='date');
  a.innerHTML=`<div class="tools" role="group" aria-label="넣을 칸">${TOOLS.map(([k,t])=>`<button type="button" class="sm" data-tool="${k}" aria-pressed="${S.tool===k}">${t}</button>`).join('')}
      <button type="button" class="sm" id="zoomBtn" aria-pressed="${S.zoom}">🔍 ${S.zoom?'작게':'크게'}</button></div>
    <p class="note" style="margin:0 0 6px">${TOOL_HELP[S.tool]}</p>
    <p class="note" style="margin:0 0 6px">${f.pages.length}쪽 · 「보내기」 끈 쪽은 PDF에서 빠집니다(안내문 쪽 등).</p>
    <div class="formwrap ${S.zoom?'zoom':''}" id="fw">${f.pages.map((p,i)=>`<label class="pgbar"><input type="checkbox" data-on="${i}" ${p.off?'':'checked'}> ${i+1}쪽 보내기</label><canvas data-p="${i}" width="${p.w}" height="${p.h}" aria-label="청구서 ${i+1}쪽" class="${p.off?'off':''}"></canvas>`).join('')}</div>
    <div class="fields" style="margin-top:10px">
      ${labels.map(l=>`<label class="f">${esc(l)}<input data-v="${esc(l)}" value="${esc(S.vals[l]||'')}" autocomplete="off"${/주민번호/.test(l)?' inputmode="numeric" maxlength="14" placeholder="000000-0000000"':/휴대폰|계좌/.test(l)?' inputmode="tel"':''}></label>`).join('')}
      ${hasDate?`<label class="f">작성 날짜<input type="date" id="fDate" value="${esc(S.date)}"></label>`:''}
      ${signers.length?`<p class="note" style="margin:4px 0">✍ 서명: 양식의 빨간 서명 칸을 누르거나 아래 버튼 → 손가락으로 서명</p><div class="row">${signers.map(s=>`<button type="button" class="${S.sigs[s]?'':'primary'}" data-sig="${esc(s)}">${S.sigs[s]?'✓ ':'✍ '}${esc(s)} 서명</button>`).join('')}</div>`:''}
      ${!f.fields.length?'<p class="warn">위 도구를 고르고 양식 위의 자리를 눌러 칸을 넣으세요(처음 한 번). 칸 위치만 저장되고 고객 값은 저장되지 않습니다.</p>':''}
    </div>
    <details style="margin-top:10px"><summary>양식 관리</summary><div class="row" style="margin-top:8px">
      <label class="btn sm">다른 청구서 올리기<input type="file" id="ownIn" accept="application/pdf,image/*" hidden></label>
      <button type="button" class="sm" id="expBtn">양식 파일로 내보내기(팀원 공유)</button>
      <label class="btn sm">가져오기<input type="file" id="impIn" accept=".json,application/json" hidden></label>
      ${SAVED.includes(S.co)?`<button type="button" class="sm" id="delForm">${FORMS&&FORMS[S.co]?'기본 양식으로 되돌리기':'이 양식 지우기'}</button>`:''}</div>
      <p class="note">${FORMS&&FORMS[S.co]?`기본 양식: ${esc(BUILTIN_FROM)} · 개정될 수 있으니 보험사 최신 양식인지 확인하세요. `:''}내보낸 파일에는 빈 양식과 칸 위치만 들어 있습니다(고객 정보 없음).</p></details>`;
  paintAll();
  a.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{S.tool=b.dataset.tool;renderForm()});
  $('#zoomBtn').onclick=()=>{S.zoom=!S.zoom;renderForm()};
  a.querySelectorAll('[data-v]').forEach(i=>i.oninput=()=>{if(/주민번호/.test(i.dataset.v)){const d=i.value.replace(/\D/g,'').slice(0,13);i.value=d.length>6?d.slice(0,6)+'-'+d.slice(6):d}S.vals[i.dataset.v]=i.value;S.pdf=null;paintAll()});
  if($('#fDate'))$('#fDate').onchange=e=>{S.date=e.target.value||today();paintAll()};
  a.querySelectorAll('[data-sig]').forEach(b=>b.onclick=()=>openSig(b.dataset.sig));
  $('#expBtn').onclick=exportForm;$('#impIn').onchange=importForm;
  $('#ownIn').onchange=e=>{const x=e.target.files[0];e.target.value='';if(x&&confirm('지금 양식 대신 올린 청구서를 쓸까요? 넣어 둔 칸 위치는 지워집니다.'))useOwnForm(x)};
  a.querySelectorAll('[data-on]').forEach(c=>c.onchange=()=>{const p=f.pages[+c.dataset.on];p.off=!c.checked;saveForm();S.pdf=null;renderForm()});
  if($('#delForm'))$('#delForm').onclick=async()=>{if(!confirm(`${S.co} 양식과 넣어 둔 칸 위치를 이 휴대폰에서 지울까요?`))return;try{await idb('readwrite',s=>s.delete(S.co))}catch(e){}SAVED=SAVED.filter(x=>x!==S.co);chooseCo(S.co)};
  a.querySelectorAll('canvas[data-p]').forEach(bindTap)}

/* 캔버스 누르기: 스크롤과 구별해 '짧게 누른 것'만 */
function bindTap(cv){let st=null;
  cv.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY,t:Date.now()}});
  cv.addEventListener('pointerup',e=>{if(!st)return;const moved=Math.hypot(e.clientX-st.x,e.clientY-st.y),dt=Date.now()-st.t;st=null;if(moved>10||dt>700)return;
    const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;onTap(+cv.dataset.p,x,y,r.width)});
  cv.addEventListener('pointercancel',()=>{st=null})}
function nearest(pi,x,y,cssW){const p=S.form.pages[pi],lim=Math.max(22/cssW,.02);let best=null,bd=1e9;
  S.form.fields.forEach((f,i)=>{if(f.p!==pi)return;const d=Math.hypot(f.x-x,(f.y-y)*p.h/p.w);if(d<bd){bd=d;best=i}});return bd<=lim?best:null}
function onTap(pi,x,y,cssW){const hit=nearest(pi,x,y,cssW);
  if(hit!==null){const h=S.form.fields[hit];return h.t==='sig'&&S.tool!=='sig'?openSig(who(h),hit):editField(hit)}
  if(S.tool==='pick'){toast('위 도구(글자 · 체크 · 날짜 · 서명)를 고른 뒤 자리를 누르세요');return}
  const f={t:S.tool,p:pi,x,y,s:S.size};
  if(S.tool==='date')f.f=S.dfmt;
  if(S.tool==='text'){return askText(f)}
  if(S.tool==='sig'){return askSigner(f)}
  S.form.fields.push(f);saveForm();S.pdf=null;renderForm()}
function askSigner(f){sheet(`<h3>✍ 누구의 서명 칸인가요?</h3><div class="grid2">${SIGNERS.map(s=>`<button type="button" data-who="${s}">${s}</button>`).join('')}</div>`,bg=>{
  bg.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{f.l=b.dataset.who;f.s=.8;S.form.fields.push(f);saveForm();S.pdf=null;closeSheet();renderForm();if(!S.sigs[f.l])setTimeout(()=>openSig(f.l),150)})})}

/* 아래 시트 */
function sheet(html,bind){const s=$('#sheet');s.innerHTML=`<div class="sheet"><div role="dialog" aria-modal="true">${html}</div></div>`;
  const bg=s.firstElementChild;bg.onclick=e=>{if(e.target===bg)closeSheet()};bind&&bind(bg)}
function closeSheet(){$('#sheet').innerHTML=''}
const sizeSel=v=>`<label class="f">글자 크기<select id="shSz">${[[.8,'작게'],[1,'보통'],[1.3,'크게'],[1.6,'아주 크게']].map(([k,t])=>`<option value="${k}" ${+v===k?'selected':''}>${t}</option>`).join('')}</select></label>`;
const dateSel=v=>`<label class="f">날짜 모양<select id="shDf">${[['full','2026. 12. 07'],['ko','2026년 12월 7일'],['y','년만'],['m','월만'],['d','일만']].map(([k,t])=>`<option value="${k}" ${v===k?'selected':''}>${t}</option>`).join('')}</select></label>`;
function askText(f){const used=[...new Set(S.form.fields.filter(x=>x.t==='text').map(x=>x.l))];
  sheet(`<h3>✏ 글자 칸 넣기</h3>
    <label class="f">칸 이름 (다음 고객에도 같은 자리에 쓰임)<input id="shLb" list="shLbs" value="${esc(S.lastLabel)}" placeholder="예: 청구인 성명" autocomplete="off"><datalist id="shLbs">${[...used,...LABELS.filter(x=>!used.includes(x))].map(x=>`<option value="${esc(x)}">`).join('')}</datalist></label>
    <label class="f">이번 고객 내용 (저장 안 됨)<input id="shVal" autocomplete="off"></label>${sizeSel(S.size)}
    <div class="grid2"><button type="button" id="shNo">취소</button><button type="button" class="primary" id="shOk">넣기</button></div>`,()=>{
    $('#shLb').oninput=e=>{const l=e.target.value.trim();if(S.vals[l]!==undefined)$('#shVal').value=S.vals[l]};
    $('#shNo').onclick=closeSheet;
    $('#shOk').onclick=()=>{const l=$('#shLb').value.trim()||`칸 ${S.form.fields.length+1}`;f.l=l;f.s=+$('#shSz').value;S.size=f.s;S.lastLabel='';
      const v=$('#shVal').value;if(v)S.vals[l]=v;S.form.fields.push(f);saveForm();S.pdf=null;closeSheet();renderForm()};
    setTimeout(()=>$('#shLb').focus(),50)})}
function editField(i){const f=S.form.fields[i],name={text:'글자 칸',check:'✔ 체크',date:'📅 날짜',sig:'✍ 서명'}[f.t];
  sheet(`<h3>${name}${f.t==='text'?' · '+esc(f.l):''}</h3>
    ${f.t==='text'?`<label class="f">이번 고객 내용 (저장 안 됨)<input id="shVal" value="${esc(S.vals[f.l]||'')}" autocomplete="off"></label>`:''}
    ${f.t==='date'?dateSel(f.f||'full'):''}${f.t==='sig'?'<button type="button" class="primary big" id="shSig" style="margin-bottom:8px">✍ '+esc(who(f))+' 서명 받기</button>':''}
    ${sizeSel(f.s||1)}
    <div class="grid2"><button type="button" id="shDel">🗑 칸 지우기</button><button type="button" class="primary" id="shOk">확인</button></div>`,()=>{
    if($('#shSig'))$('#shSig').onclick=()=>{closeSheet();openSig(who(f))};
    $('#shDel').onclick=()=>{S.form.fields.splice(i,1);saveForm();S.pdf=null;closeSheet();renderForm()};
    $('#shOk').onclick=()=>{f.s=+$('#shSz').value;if($('#shDf'))f.f=$('#shDf').value;if($('#shVal'))S.vals[f.l]=$('#shVal').value;saveForm();S.pdf=null;closeSheet();renderForm()}})}

/* 서명: 손가락으로. 쓴 부분만 잘라 투명 그림으로 */
function openSig(w='청구인',fi){const others=Object.keys(S.sigs).filter(k=>k!==w);sheet(`<h3>✍ ${esc(w)} 서명</h3><p class="note" style="margin-top:0">${esc(w)} 본인이 직접 손가락으로 서명해 주세요(대리 서명 금지). 저장되지 않습니다.</p>
    <canvas class="sigpad" id="pad" width="920" height="320" aria-label="서명 쓰는 칸"></canvas>
    <div class="grid2" style="margin-top:10px"><button type="button" id="padClr">지우기</button><button type="button" class="primary" id="padOk">서명 넣기</button></div>
    ${others.length?`<div class="row" style="margin-top:8px"><span class="note">같은 사람이면:</span>${others.map(o=>`<button type="button" class="sm" data-cp="${esc(o)}">${esc(o)} 서명 그대로</button>`).join('')}</div>`:''}
    ${fi!==undefined?'<p style="margin:8px 0 0"><button type="button" class="sm" id="padEdit">이 서명 칸 옮기기 · 지우기</button></p>':''}`,()=>{
  const pad=$('#pad'),g=pad.getContext('2d');let last=null,drawn=false;
  const pp=e=>{const r=pad.getBoundingClientRect();return{x:(e.clientX-r.left)*pad.width/r.width,y:(e.clientY-r.top)*pad.height/r.height}};
  pad.onpointerdown=e=>{last=pp(e);pad.setPointerCapture(e.pointerId);e.preventDefault()};
  pad.onpointermove=e=>{if(!last)return;const q=pp(e);g.strokeStyle='#14213d';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(last.x,last.y);g.lineTo(q.x,q.y);g.stroke();last=q;drawn=true};
  pad.onpointerup=pad.onpointercancel=()=>{last=null};
  $('#padClr').onclick=()=>{g.clearRect(0,0,pad.width,pad.height);drawn=false};
  $('#padOk').onclick=()=>{if(!drawn){toast('서명을 먼저 써 주세요');return}S.sigs[w]=cropSig(pad);S.pdf=null;closeSheet();renderForm()};
  document.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{S.sigs[w]=S.sigs[b.dataset.cp];S.pdf=null;closeSheet();renderForm()});
  if($('#padEdit'))$('#padEdit').onclick=()=>{closeSheet();editField(fi)}})}
function cropSig(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-8);y0=Math.max(0,y0-8);x1=Math.min(c.width,x1+8);y1=Math.min(c.height,y1+8);
  const o=document.createElement('canvas');o.width=x1-x0;o.height=y1-y0;o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o}

/* 양식 내보내기 · 가져오기 (빈 양식 + 칸 위치만) */
const blobToData=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});
async function exportForm(){const f=S.form,j={app:'claim-form',v:1,co:f.co,fields:f.fields,...(f.faxAt?{faxAt:f.faxAt}:{}),pages:[]};
  for(const p of f.pages)j.pages.push({w:p.w,h:p.h,data:await blobToData(p.blob)});
  saveFile(new Blob([JSON.stringify(j)],{type:'application/json'}),`청구서양식_${f.co}.json`)}
async function importForm(e){const x=e.target.files[0];e.target.value='';if(!x)return;
  try{const j=JSON.parse(await x.text());if(j.app!=='claim-form'||!Array.isArray(j.pages))throw 0;
    const pages=[];for(const p of j.pages){if(!/^data:image\/(jpeg|png);base64,/.test(p.data))throw 0;pages.push({blob:await (await fetch(p.data)).blob(),w:+p.w,h:+p.h})}
    const fields=(j.fields||[]).filter(f=>['text','check','date','sig'].includes(f.t)).map(f=>({t:f.t,p:+f.p||0,x:+f.x,y:+f.y,s:+f.s||1,...(f.t==='text'||f.t==='sig'?{l:String(f.l||(f.t==='sig'?'청구인':'칸')).slice(0,30)}:{}),...(Array.isArray(f.bx)?{bx:f.bx.slice(0,20).map(Number).filter(isFinite),...(Array.isArray(f.bg)?{bg:f.bg.slice(0,6).map(Number)}:{})}:{}),...(f.t==='date'?{f:String(f.f||'full'),...(f.a==='r'?{a:'r'}:{})}:{})}));
    const co=INS.some(r=>r[1]===j.co)?j.co:S.co;if(!co){toast('보험사를 먼저 고르세요');return}
    S.co=co;const fa=j.faxAt&&isFinite(j.faxAt.x)&&isFinite(j.faxAt.y)?{p:0,x:+j.faxAt.x,y:+j.faxAt.y,h:+j.faxAt.h||.014}:null;S.form={co,pages:await withImgs(pages),fields,...(fa?{faxAt:fa}:{})};S.tool='pick';await saveForm();$('#cvFax').value=insOf(co)?.[3]||'';renderCo();renderForm();toast(`${co} 양식을 가져왔습니다`)}
  catch(err){toast('양식 파일이 아닙니다')}}

/* ───── 3. 서류 사진 ───── */
function addDocs(files){for(const f of files){if(!(isPdf(f)||/^image\//.test(f.type)))continue;const x={file:f,rot:0,url:isPdf(f)?'':URL.createObjectURL(f)};S.docs.push(x);if(isPdf(f))pdfThumb(x)}S.pdf=null;renderDocs()}
/* PDF 서류: 첫 쪽 작은 그림 + 쪽 수 (못 읽으면 'PDF' 글자 그대로) */
async function pdfThumb(x){try{const doc=await pdfjs().getDocument({data:new Uint8Array(await x.file.arrayBuffer()),cMapUrl:PDF_CMAP,cMapPacked:true}).promise;x.np=doc.numPages;
  const pg=await doc.getPage(1),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:300/v.width}),c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:vp}).promise;x.th=c.toDataURL('image/jpeg',.7);if(S.docs.includes(x))renderDocs()}catch(e){}}
function renderDocs(){const d=$('#docs');
  d.innerHTML=S.docs.map((x,i)=>{const bg=x.url||x.th;return`<div class="doc"><div class="th">${bg?`<i style="background-image:url('${bg}');transform:rotate(${x.rot}deg)"></i>`:'PDF'}<span>${i+1}${x.np?` · ${x.np}쪽`:''}</span></div>
    <div class="bt"><button type="button" data-mv="${i}" data-d="-1" aria-label="앞으로" ${i?'':'disabled'}>◀</button><button type="button" data-mv="${i}" data-d="1" aria-label="뒤로" ${i<S.docs.length-1?'':'disabled'}>▶</button>
    <button type="button" data-rot="${i}" aria-label="돌리기" ${x.url?'':'disabled'}>⟳</button><button type="button" data-del="${i}" aria-label="빼기">✕</button></div></div>`}).join('');
  d.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.mv,j=i+ +b.dataset.d;[S.docs[i],S.docs[j]]=[S.docs[j],S.docs[i]];S.pdf=null;renderDocs()});
  d.querySelectorAll('[data-rot]').forEach(b=>b.onclick=()=>{const x=S.docs[+b.dataset.rot];x.rot=(x.rot+90)%360;S.pdf=null;renderDocs()});
  d.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const x=S.docs.splice(+b.dataset.del,1)[0];if(x.url)URL.revokeObjectURL(x.url);S.pdf=null;renderDocs()})}

/* 청구 종류별 챙길 서류 — 일반적인 예(보험사 · 금액 · 상품마다 다름). 체크는 메모리에만 */
const NEED_COMMON=['보험금 청구서(보험사 양식 · 본인 서명)','신분증 사본','통장 사본(청구인 명의가 아니면 보험사에 확인)'];
const NEED={
  '실손 통원':['진료비 영수증','진료비 세부내역서(비급여가 있으면)','약제비 영수증(약국)','처방전(질병분류기호가 적힌 것 · 보험사가 요청하면)'],
  '실손 입원':['입 · 퇴원 확인서(병명 · 질병코드)','진료비 영수증','진료비 세부내역서'],
  '진단비':['진단서(병명 · 질병코드)','검사 결과지(예: 암은 조직검사 결과지)','진료기록 사본(보험사가 요청하면)'],
  '수술비':['수술확인서(수술명 · 수술일 · 코드)','또는 진단서에 수술 내용이 적힌 것'],
  '입원일당':['입 · 퇴원 확인서(입원 기간 · 병명)'],
  '상해 · 골절':['진단서 또는 초진 기록(다친 부위 · 원인)','사고 경위(보험사 양식)','교통사고면 사고 사실 확인 자료(보험사 안내대로)'],
  '후유장해':['후유장해 진단서(장해 부위 · 정도 · 판정 근거)','관련 검사 자료(영상 판독 등)']};
const NEED_EXTRA=['대리 청구 · 미성년자: 위임장 · 가족관계 서류(보험사에 확인)'];
const needSt={k:new Set(['실손 통원']),ck:new Set()};
function needList(){return[...NEED_COMMON,...[...needSt.k].flatMap(k=>NEED[k]),...NEED_EXTRA].filter((x,i,a)=>{const k=s=>s.replace(/\(.*\)$/,'');return a.findIndex(y=>k(y)===k(x))===i})}
function renderNeed(){const b=$('#need');if(!b)return;const L=needList();
  b.innerHTML=`<p class="note" style="margin:8px 0 0">해당하는 것을 모두 고르세요(여러 개 가능). 아래는 <b>일반적인 예</b>이고, 보험사 · 청구 금액에 따라 줄거나 더 필요할 수 있습니다 → 1번 「청구 서류 · 청구서 받기」로 확인.</p>
    <div class="nk">${Object.keys(NEED).map(k=>`<button type="button" class="sm" data-nk="${esc(k)}" aria-pressed="${needSt.k.has(k)}">${esc(k)}</button>`).join('')}</div>
    <ul>${L.map((x,i)=>`<li class="${needSt.ck.has(x)?'ok':''}"><label><input type="checkbox" data-nc="${i}" ${needSt.ck.has(x)?'checked':''}><span>${esc(x)}</span></label></li>`).join('')}</ul>
    <div class="row"><button type="button" class="sm" id="needCp">남은 서류 목록 복사(고객 안내용)</button></div>
    <h4>알아 두기</h4>
    <p class="note" style="margin:0">· 실손은 <b>실손24</b> 앱 · 누리집(silson24.or.kr, ☎1811-3000)에서 연계된 병원 · 약국 서류를 보험사로 바로 보낼 수도 있습니다(병원 연계 여부 확인).<br>· 보험금 청구권은 <b>3년</b>이 지나면 소멸시효로 사라질 수 있습니다(상법 662조). 지난 진료도 3년 안이면 함께 챙기세요.<br>· 받을 담보가 여러 개면 처음에 한꺼번에 청구하세요.</p>`;
  b.querySelectorAll('[data-nk]').forEach(x=>x.onclick=()=>{const k=x.dataset.nk;needSt.k.has(k)?needSt.k.delete(k):needSt.k.add(k);renderNeed()});
  b.querySelectorAll('[data-nc]').forEach(x=>x.onchange=()=>{const v=L[+x.dataset.nc];x.checked?needSt.ck.add(v):needSt.ck.delete(v);x.closest('li').classList.toggle('ok',x.checked)});
  $('#needCp').onclick=async()=>{const left=needList().filter(x=>!needSt.ck.has(x));if(!left.length){toast('남은 서류가 없습니다');return}
    const t=`[보험금 청구 준비 서류${S.co?' · '+S.co:''}]\n`+left.map(x=>'□ '+x).join('\n')+'\n※ 보험사 · 청구 금액에 따라 달라질 수 있습니다.';
    toast(await copyText(t)?'복사했습니다 · 카톡에 붙여넣기 하세요':'복사하지 못했습니다')}}

/* 사진 서류 흑백 · 선명하게: 종이(밝은 쪽)를 흰색으로, 글씨는 진하게 */
/* 칸(블록)마다 가장 밝은 값 = 그 자리 종이 색 → 종이 색으로 나눠서 그림자 · 얼룩을 지움 */
function bwCanvas(c){const W=c.width,H=c.height,g=c.getContext('2d'),d=g.getImageData(0,0,W,H),a=d.data,gr=new Uint8Array(W*H);
  for(let i=0,j=0;j<gr.length;i+=4,j++)gr[j]=(a[i]*.299+a[i+1]*.587+a[i+2]*.114)|0;
  const B=Math.max(16,Math.round(Math.max(W,H)/40)),nx=Math.ceil(W/B),ny=Math.ceil(H/B),m=new Float32Array(nx*ny);
  for(let by=0;by<ny;by++)for(let bx=0;bx<nx;bx++){let mx=0;for(let y=by*B;y<Math.min(H,by*B+B);y+=2)for(let x=bx*B;x<Math.min(W,bx*B+B);x+=2){const v=gr[y*W+x];if(v>mx)mx=v}m[by*nx+bx]=mx}
  const bg=new Float32Array(nx*ny);  /* 이웃 칸과 비교해 글씨로 꽉 찬 칸이 어둡게 잡히지 않게 */
  for(let by=0;by<ny;by++)for(let bx=0;bx<nx;bx++){let mx=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=bx+dx,Y=by+dy;if(X>=0&&Y>=0&&X<nx&&Y<ny&&m[Y*nx+X]>mx)mx=m[Y*nx+X]}bg[by*nx+bx]=Math.max(40,mx)}
  for(let y=0;y<H;y++){const fy=Math.min(ny-1,Math.max(0,y/B-.5)),y0=fy|0,y1=Math.min(ny-1,y0+1),ty=fy-y0;
    for(let x=0;x<W;x++){const fx=Math.min(nx-1,Math.max(0,x/B-.5)),x0=fx|0,x1=Math.min(nx-1,x0+1),tx=fx-x0;
      const b=(bg[y0*nx+x0]*(1-tx)+bg[y0*nx+x1]*tx)*(1-ty)+(bg[y1*nx+x0]*(1-tx)+bg[y1*nx+x1]*tx)*ty;
      const r=gr[y*W+x]/b,o=r>=.88?255:r<=.42?0:Math.pow((r-.42)/.46,1.3)*255,i=(y*W+x)*4;a[i]=a[i+1]=a[i+2]=o}}
  g.putImageData(d,0,0)}

/* ───── 4. 표지 · PDF ───── */
/* 표지 피보험자: 비워 두면 청구서에 적은 피보험자(없으면 청구인) 이름 */
const cvName=()=>$('#cvName').value.trim()||S.vals['피보험자 성명']||S.vals['청구인 성명']||'';
function cover(total){const W=1654,H=2339,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=s=>`${s}px "Nanum Gothic","Malgun Gothic","Apple SD Gothic Neo",sans-serif`,m=me();
  g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#111';g.textBaseline='alphabetic';
  g.font='bold '+F(120);g.fillText('FAX',140,300);g.font='bold '+F(62);g.fillText('보험금 청구 서류',460,292);g.fillRect(140,350,W-280,8);
  const rows=[['받는 곳',(S.co||'')+' 보험금 청구 담당자님'],['받는 팩스',$('#cvFax').value],['보내는 사람',[m.name,m.tel].filter(Boolean).join('  ·  ')],['피보험자',cvName()],['청구 내용',$('#cvWhat').value],['보낸 날짜',dateText('ko')],['총 매수',`${total}쪽 (이 표지 포함)`]];
  let y=480;rows.forEach(([k,v])=>{g.strokeStyle='#999';g.lineWidth=2;g.strokeRect(140,y-70,W-280,120);g.fillStyle='#eef1f5';g.fillRect(142,y-68,330,116);g.fillStyle='#111';g.font='bold '+F(46);g.fillText(k,180,y+8);const s=String(v||'').slice(0,60);let z=50;g.font=F(z);while(z>30&&g.measureText(s).width>W-280-400){z-=2;g.font=F(z)}g.fillText(s,520,y+8);y+=120});
  y+=60;g.font='bold '+F(46);g.fillText('전달 내용',140,y);y+=30;g.strokeRect(140,y,W-280,520);g.font=F(44);
  const memo=($('#cvMemo').value||'보험금 청구 서류를 보내 드립니다. 검토 부탁드립니다.').split('\n');let ly=y+80;memo.forEach(line=>{for(let i=0;i<line.length;i+=30){if(ly<y+500)g.fillText(line.slice(i,i+30),180,ly);ly+=66}});
  g.font=F(36);g.fillStyle='#555';g.fillText('※ 이 팩스에는 개인정보가 들어 있습니다.',140,H-200);g.fillText('   받을 분이 아니면 보낸 사람에게 알리고 폐기해 주세요.',140,H-148);return c}
async function buildPdf(){const {PDFDocument}=await loadPdfLib(),out=await PDFDocument.create(),useCover=$('#useCover').checked;
  let attN=0;const att=[];for(const x of S.docs){if(isPdf(x.file)){const d=await PDFDocument.load(await x.file.arrayBuffer(),{ignoreEncryption:true});att.push(d);attN+=d.getPageCount()}else{att.push(null);attN++}}
  const fp=S.form?S.form.pages.map((p,i)=>[p,i]).filter(([p])=>!p.off):[],formN=fp.length,total=(useCover?1:0)+formN+attN;
  if(!formN&&!attN)throw new Error('청구서나 서류 사진을 먼저 넣으세요');
  if(useCover)await addImgPage(out,await toJpeg(cover(total),1654,0,.85),...A4);
  for(const [p,i] of fp){const c=document.createElement('canvas');c.width=p.w;c.height=p.h;paint(c.getContext('2d'),p,i,false);await addImgPage(out,await toJpeg(c,1654,0,.85),A4[0],A4[0]*p.h/p.w)}
  for(let i=0;i<S.docs.length;i++){const x=S.docs[i];if(att[i])(await out.copyPages(att[i],att[i].getPageIndices())).forEach(p=>out.addPage(p));else await addImgPage(out,await toJpeg(x.file,2000,x.rot,.82,$('#useBw').checked))}
  const bytes=await out.save(),d=(S.date||today()).replace(/-/g,''),name=`${d}_${S.co||'보험사'}_${cvName()||'고객'}_청구.pdf`.replace(/[\\/:*?"<>|]/g,'_');
  return{file:new File([bytes],name,{type:'application/pdf'}),total}}
function saveFile(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){return false}}
function renderResult(){const r=$('#result'),p=S.pdf;if(!p){r.classList.add('hide');return}r.classList.remove('hide');
  const fax=$('#cvFax').value.trim(),canShare=!!(navigator.canShare&&navigator.canShare({files:[p.file]}));
  r.innerHTML=`<p class="note" style="margin:0">✅ <b>${esc(p.file.name)}</b> · ${p.total}쪽 · ${kb(p.file.size)}</p>
    <button type="button" class="primary big" id="goFax">📠 모바일팩스로 보내기</button>
    <p class="note" style="margin:0 0 4px">받는 팩스 번호 <b>${esc(fax||'(없음)')}</b>를 복사하고 공유 창을 엽니다 → <b>모바일팩스 앱</b>(U+ · SK · KT 모바일팩스 등)을 고르고 받는 번호 칸에 붙여넣기 하세요.</p>
    <button type="button" class="big kakao" id="goShare">💬 카톡 · 다른 앱으로 보내기</button>
    <p class="note" style="margin:0 0 4px">공유 창에서 <b>카카오톡</b>(고객 · 나와의 채팅) · 문자 · 메일 · 드라이브 등을 고르세요.</p>
    <div class="grid2"><button type="button" id="goView">👁 미리보기</button><button type="button" id="goSave">💾 PDF 저장</button></div>
    ${canShare?'':'<p class="note" style="margin:0">⚠ 이 기기는 파일 공유를 지원하지 않아 PDF로 저장됩니다(PC는 카카오톡 「나와의 채팅」으로 휴대폰에 보내기).</p>'}`;
  const share=async(okMsg,saveMsg)=>{if(canShare){try{await navigator.share({files:[p.file],title:p.file.name});toast(okMsg)}catch(e){if(e.name!=='AbortError'){saveFile(p.file,p.file.name);toast('공유가 안 되어 PDF로 저장했습니다')}}}
    else{saveFile(p.file,p.file.name);toast(saveMsg)}};
  $('#goFax').onclick=async()=>{const ok=fax&&await copyText(fax.replace(/[^\d]/g,''));
    share(ok?'팩스 번호를 복사했습니다 · 팩스 앱에서 붙여넣기':'보냈습니다',ok?'PDF 저장 · 팩스 번호 복사됨':'PDF로 저장했습니다')};
  $('#goShare').onclick=()=>share('보냈습니다','PDF로 저장했습니다');
  $('#goSave').onclick=()=>saveFile(p.file,p.file.name);
  $('#goView').onclick=()=>{const u=URL.createObjectURL(p.file);window.open(u,'_blank');setTimeout(()=>URL.revokeObjectURL(u),60000)}}

/* PDF 만들기 전: 서명 안 한 칸 · 비어 있는 글자 칸 알림 */
function missing(){const f=S.form;if(!f)return '';const on=x=>!f.pages[x.p]?.off;
  /* 대리인 · 안내받을 분 같은 선택 칸은 빼고, 꼭 필요한 것(피보험자 · 계좌)만 */
  const sg=[...new Set(f.fields.filter(x=>x.t==='sig'&&on(x)&&who(x)!=='대리인'&&!S.sigs[who(x)]).map(who))],
    tx=[...new Set(f.fields.filter(x=>x.t==='text'&&on(x)&&/^피보험자|은행|계좌|예금주/.test(x.l)&&!String(S.vals[x.l]||'').trim()).map(x=>x.l))];
  return [sg.length?'✍ 서명 안 함: '+sg.join(', '):'',tx.length?'✏ 빈 칸: '+tx.slice(0,8).join(', ')+(tx.length>8?' 외 '+(tx.length-8)+'개':''):''].filter(Boolean).join('\n')}
/* ───── 시작 ───── */
async function init(){await listSaved();await builtinIndex();renderCo();renderForm();renderDocs();
  const m=me();$('#meName').value=m.name||'';$('#meTel').value=m.tel||'';
  const saveMe=()=>{localStorage.setItem(ME_KEY,JSON.stringify({name:$('#meName').value.trim(),tel:$('#meTel').value.trim()}));S.pdf=null};
  $('#meName').oninput=$('#meTel').oninput=saveMe;
  ['cvName','cvWhat','cvFax','cvMemo'].forEach(id=>$('#'+id).addEventListener('input',()=>{S.pdf=null;renderResult();if(id==='cvFax'&&S.form)paintAll()}));
  $('#co').onchange=e=>chooseCo(e.target.value);
  $('#cam').onchange=e=>{addDocs([...e.target.files]);e.target.value=''};
  $('#pick').onchange=e=>{addDocs([...e.target.files]);e.target.value=''};
  renderNeed();
  const BW_KEY='claim-bw';$('#useBw').checked=localStorage.getItem(BW_KEY)==='1';
  $('#useBw').onchange=e=>{localStorage.setItem(BW_KEY,e.target.checked?'1':'0');S.pdf=null;renderResult()};
  $('#useCover').onchange=e=>{$('#coverBox').classList.toggle('hide',!e.target.checked);S.pdf=null;renderResult()};
  $('#build').onclick=async e=>{const b=e.currentTarget,miss=missing();if(miss&&!confirm(miss+'\n\n그대로 PDF를 만들까요?'))return;b.disabled=true;b.textContent='만드는 중…';
    try{S.pdf=await buildPdf();renderResult();$('#result').scrollIntoView({behavior:'smooth',block:'nearest'})}catch(err){toast(err.message||'PDF를 만들지 못했습니다')}
    b.disabled=false;b.textContent='PDF 만들기'};
  $('#resetAll').onclick=()=>{if(!confirm('이번 고객의 입력값 · 서명 · 서류 사진을 모두 지울까요? (양식과 칸 위치는 남습니다)'))return;
    S.vals={};S.sigs={};S.pdf=null;S.date=today();S.docs.forEach(x=>x.url&&URL.revokeObjectURL(x.url));S.docs=[];['cvName','cvWhat','cvMemo'].forEach(id=>$('#'+id).value='');
    needSt.ck.clear();renderNeed();renderForm();renderDocs();renderResult();window.scrollTo({top:0,behavior:'smooth'})};
  /* 고객 값은 저장하지 않으니, 실수로 나가거나 새로고침하면 사라진다고 알림 */
  addEventListener('beforeunload',e=>{if(Object.values(S.vals).some(Boolean)||Object.keys(S.sigs).length||S.docs.length){e.preventDefault();e.returnValue=''}});
  if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{})}
init();
