/* =================== SETTINGS =================== */
// Edit config.js to connect Firebase.
import { FIREBASE_CONFIG, COLLECTION, ADMIN_HASH, CODE_CHECKS } from "./config.js?v=20261129b";
const FORMS = ["7A","7B","7C","7D","7E","7F","7G"];

/* =================== CONTENT =================== */
const DATA = {"cases": [{"num": "1", "title": "Life Expectancy", "ind": "Life expectancy (years)", "k": "64", "hk": "85", "col": "4C9F38", "focus": "The Lake Victoria region", "sdg": "3 Good health and well-being", "snap": ["The counties around Lake Victoria (e.g. Kisumu, Homa Bay, Siaya) have some of Kenya’s highest rates of malaria.", "At one big hospital in Kisumu, malaria was involved in about 60% of hospital stays for children under 5, before the malaria vaccine arrived.", "Many families live in villages far from a hospital, and medicine and transport cost money."], "tasks": ["Find the physical AND human causes that make people in the Lake Victoria region die younger (e.g. diseases, health care, water, money).", "Find or come up with at least 3 strategies that could help people in Kenya live longer.", "Find one country that has raised life expectancy or beaten a disease (e.g. how Sri Lanka or China beat malaria). What did it do?"], "search": ["malaria Kenya Lake Victoria", "malaria vaccine Kenya", "community health workers Kenya", "life expectancy Our World in Data"]}, {"num": "2", "title": "Infant Mortality", "ind": "Infant mortality (babies who die before age 1, per 1,000 births)", "k": "34", "hk": "2", "col": "4C9F38", "focus": "Turkana, north-west Kenya", "sdg": "3 Good health and well-being · 6 Clean water and sanitation", "snap": ["Turkana is a hot, dry county where many families herd animals and move to find water and grass.", "In the 2022 drought, the share of babies born with a trained nurse or midwife in Turkana fell from about 70% to about 25% (UN).", "Some mothers walk about 10 km to the nearest health centre. When animals die in a drought, families lose milk and meat, so mothers and babies go hungry."], "tasks": ["Find the physical AND human causes of so many babies dying before age 1 in Turkana (e.g. drought, distance, food, water, nurses).", "Find or come up with at least 3 strategies that could keep more babies alive.", "Find out how Hong Kong or another country lowered its infant mortality. What did it do?"], "search": ["infant mortality Kenya", "UNICEF Kenya", "Turkana mothers drought", "mobile clinics Kenya"]}, {"num": "3", "title": "Secondary Education", "ind": "% of people with secondary education", "k": "25", "hk": "82", "col": "C5192D", "focus": "Northern Kenya (e.g. Turkana, Mandera, Wajir)", "sdg": "4 Quality education · 5 Gender equality", "snap": ["In northern counties such as Turkana, Mandera and Wajir, far fewer children go to secondary school than in Nairobi.", "Schools can be very far apart, and families may need to pay for boarding, uniforms and books.", "In droughts, children may be kept at home to herd animals or fetch water, and some girls leave school early to marry or help at home."], "tasks": ["Find the physical AND human causes of so few young people in northern Kenya finishing secondary school.", "Find or come up with at least 3 strategies that could get more young people into secondary school, and keep them there.", "Find one country that got more children (especially girls) into secondary school, e.g. Bangladesh. What did it do?"], "search": ["education northern Kenya", "UNICEF Kenya education", "girls education Kenya", "school feeding Kenya"]}, {"num": "4", "title": "Poverty", "ind": "% of people in poverty", "k": "39", "hk": "20", "col": "E5243B", "focus": "The slums of Nairobi (e.g. Kibera)", "sdg": "1 No poverty · 11 Sustainable cities and communities", "snap": ["At least half of Nairobi’s people live in informal settlements (slums), squeezed onto only about 5% of the city’s housing land (UN-Habitat).", "Kibera is one of the biggest: around 170,000 to 200,000 people live there (estimates vary).", "Many homes are one room made of mud and metal sheets, with shared toilets and taps. Many adults have informal jobs with low pay that changes from day to day."], "tasks": ["Find the physical AND human causes of poverty in Nairobi’s slums (e.g. why people move there, jobs, housing, water and toilets).", "Find or come up with at least 3 strategies that could lift families out of poverty.", "Find out how Hong Kong rehoused thousands of people after the Shek Kip Mei fire in 1953. Could Kenya do something similar?"], "search": ["Kibera", "Nairobi informal settlements", "Kenya affordable housing Kibera", "Shek Kip Mei public housing"]}, {"num": "5", "title": "Unemployment", "ind": "Unemployment rate (%)", "k": "20", "hk": "3", "col": "A21942", "focus": "Young people across Kenya", "sdg": "8 Decent work and economic growth", "snap": ["Each year, about 800,000 to 1 million young Kenyans start looking for work.", "In 2024, the formal economy (jobs with a contract and steady pay) created only about 78,600 new jobs.", "More than 4 in 5 young people with work have informal jobs, such as street selling or motorbike taxis (boda-bodas), with no contract or sick pay."], "tasks": ["Find the physical AND human causes of so many young Kenyans not finding good jobs (e.g. skills, few factories, farming, droughts).", "Find or come up with at least 3 strategies that could create more and better jobs.", "Find one country that created lots of jobs for young people, e.g. South Korea or Vietnam. What did it do?"], "search": ["youth unemployment Kenya", "Kenya jobs informal sector", "Kenya tea processing jobs", "Vietnam factories jobs"]}, {"num": "6", "title": "Income (GNI per person)", "ind": "GNI per person (average income, US$)", "k": "$2,150", "hk": "$57,070", "col": "A21942", "focus": "The whole of Kenya", "sdg": "8 Decent work and economic growth · 9 Industry and infrastructure", "snap": ["Kenya earns a lot of its export money from raw tea, flowers and coffee, which sell for low prices.", "Much of the value is added in other countries, where the tea is blended, packed and branded.", "Money is lost to corruption, Kenya spends a large share of its taxes paying back loans, and droughts and floods damage farms."], "tasks": ["Find the physical AND human causes of average income being so low in Kenya.", "Find or come up with at least 3 strategies that could help Kenya and its people earn more.", "Find one country that grew richer quickly, e.g. Vietnam or Singapore. What did it do?"], "search": ["Kenya economy", "Kenya tea exports value", "Kenya corruption", "Vietnam economic growth"]}], "gq": ["Which causes are physical and which are human?", "Will this strategy improve your indicator? By how much, and how quickly?", "Who would pay, and could Kenya afford it?", "Will it still work in 10 years (e.g. with climate change or more people)?"]};
const COLOURS = {"1":"#3f7e2f","2":"#0e6fa3","3":"#b5172a","4":"#c2372b","5":"#8f1838","6":"#b84a14"};
const ROLES = [
  ["Lead investigator","Keeps the team on track; makes sure every step is done."],
  ["Evidence officer","Finds facts and figures; checks where they come from."],
  ["Stakeholder officer","Works out who wins and who loses from each strategy."],
  ["Pitch lead","Plans the Summit pitch so that every member speaks."]];
const STEPS = [
  ["1","Understand your indicator","Lesson 1",["Compare your indicator in Kenya with 3 other countries, using accurate figures","Explain why Kenya is behind: physical AND human causes in your focus place","Use specific evidence (facts and figures) for each cause","Link causes in chains: this leads to … which leads to …","Cite your sources"]],
  ["2","Link to the SDGs","Lesson 1",["Link at least 2 SDGs to your indicator","Give a clear reason for each: WHY your indicator holds that goal back"]],
  ["3","Research and judge strategies","Lesson 2",["Find or come up with at least 3 strategies (researched or your own ideas)","Give a + AND a − for each: social, economic and environmental","Compare different people’s views: who wins and who loses","Use evidence for each judgement"]],
  ["4","Design your plan","Lesson 3",["Choose, combine or improve the best strategy, or create your own","Make it realistic and detailed: what, where, who does it and who pays","Explain clearly which SDG(s) it will help, and how"]],
  ["5","Predict and act","Lesson 3",["Predict your indicator in 5 years and in 10 years, with reasons","Give one risk, and your solution to reduce it","Suggest one meaningful action WE can take from Hong Kong as global citizens"]],
  ["6","Present it","Lessons 4–5",["Make your proposal in a creative, well-organised format","Give a 3-minute pitch at the Kenya 2030 Summit; everyone speaks","Slides follow the rules: max 6 slides, max 20 words each, an image on every slide","Speak to the audience with no script or notes in your hand","Answer the panel’s questions with evidence"]]];
const FORMATS = [["Written proposal","A 1–2 page report to the UN, with headings, a map and a table of evidence."],["Infographic poster","An A3 poster with icons, a map, a graph and short captions."],["News report video","A 2-minute news report from Kenya, with “interviews” of the people affected."],["Model or annotated map","A 3D model or large map of the place, labelled to show your plan."],["Campaign leaflet or web page","A leaflet or one-page website persuading people to fund your plan."],["Our own idea","Ask your teacher first."]];
const RULES = ["3 minutes, then 2 minutes of questions from the panel","Every member speaks","Write a script and practise it, but at the Summit your script cannot be in your hand","Maximum 6 slides (including a title slide)","Maximum 20 words on each slide: key words only, no sentences","Every slide has an image, map or graph","Speak to the audience, not to the board"];
const SLIDES = [
  ["Title","15 s","Team name, indicator, place","Map of Kenya","We are … and we want to improve Kenya’s …"],
  ["Our indicator and why","35 s","Kenya vs 3 countries’ figures, physical + human causes","Graph or photo","In Kenya it is … but in … it is …, in … it is … and in … it is … This is because …"],
  ["The SDGs","25 s","SDG numbers + icons","SDG icons","This holds back SDG … because …"],
  ["Strategies we judged","40 s","3 strategies, + and −","Table or icons","We looked at … It helps … but …"],
  ["Our plan","45 s","What, where, who, who pays","Map or diagram","Our plan is … It is the best because …"],
  ["The future and our action","20 s","Indicator in 5 and 10 years, 1 risk, HK action","Timeline","In 10 years, our indicator will be … From Hong Kong, we can …"]];
const REHEARSE = ["We have written a script and each person knows their part","We have checked every slide: max 20 words and a picture","We have timed it: under 3 minutes","We have practised once WITH the script","We have practised twice WITHOUT the script, looking at the audience","We have answered the three panel questions out loud"];
const MS = [
  ["A. The indicator, its causes and the SDGs","Steps 1–2",["Compare your indicator in Kenya with 3 other countries, using accurate figures (cite your sources). Clearly explain why Kenya is behind, using physical AND human causes linked in chains, with specific evidence. Link at least 2 SDGs with clear reasons.","Compare Kenya with 2 other countries, using figures (cite your sources). Physical and human causes explained with some evidence; SDGs linked with some reasons. One part is less developed.","Compare Kenya with 1 other country. Causes named but not fully explained, or only physical OR human; SDGs named with little explanation.","Little or no comparison. A few causes listed with no explanation; SDGs missing or wrong."]],
  ["B. Judging strategies","Step 3",["At least 3 strategies (researched or your own ideas) judged with positives AND negatives for social, economic and environmental impacts, using evidence. Compare different people’s views: who wins and who loses.","3 strategies judged, but one impact or viewpoint is less developed, or the evidence is general.","Fewer than 3 strategies, or described more than judged; mostly positives; few viewpoints.","One strategy described, with no judgement."]],
  ["C. The proposal","Steps 4–5",["A realistic, detailed plan (what, where, who, who pays) clearly linked to the SDGs. Predicts the indicator in 5 and 10 years with reasons, gives a risk with a solution, and a meaningful global citizen action. Creative and well organised.","A clear plan linked to the SDGs with some predictions; the risk or global citizen action is less developed. The format is clear.","The plan is general and predictions are vague; some required parts are missing.","The plan is unclear or unrealistic; most required parts are missing."]],
  ["D. The presentation","Step 6",["Confident and clear, speaking to the audience with no script. Slides follow the rules (key words and images only). Everyone speaks, close to 3 minutes, and questions are answered well with evidence.","Clear, with little reading from slides or notes; slides mostly follow the rules; most members speak; questions are answered.","Partly clear; some reading from the slides; too many words on slides; not everyone speaks.","Hard to follow; mostly read aloud; slides break the rules."]]];
const BANDFILL = ["#e2efda","#deeaf6","#fff2cc","#fce4d6"];
const GLOSSARY = [["indicator","指标","a measure that shows how developed a place is"],["development gap","发展差距","the difference in wealth and quality of life between places"],["physical cause","自然原因","a cause from nature, e.g. drought, floods, disease"],["human cause","人为原因","a cause from people’s actions, e.g. corruption, poor roads"],["strategy","策略","a plan to solve a problem"],["stakeholder","利益相关者","a person or group affected by a plan"],["sustainable","可持续的","can carry on for a long time without using everything up or causing lasting harm"],["SDG","可持续发展目标","one of the UN’s 17 Sustainable Development Goals for 2030"],["social","社会的","about people: health, education, safety, fairness"],["economic","经济的","about money and jobs"],["environmental","环境的","about land, water, air and wildlife"],["global citizen","全球公民","someone who cares about and acts on world problems"]];
const CAUSES = "drought · floods · malaria · locusts · poor infrastructure · corruption · primary industries · colonialism · terrorism";

/* =================== STORAGE =================== */
// One document per team. Each field is saved on its own, so team members typing on different iPads do not overwrite each other.
const store = await (async () => {
  if (FIREBASE_CONFIG) {
    try {
      const appMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
      const fs = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
      const app = appMod.initializeApp(FIREBASE_CONFIG);
      const db = fs.getFirestore(app);
      const ref = id => fs.doc(db, COLLECTION, id);
      return {
        online: true,
        async get(id){ const s = await fs.getDoc(ref(id)); return s.exists() ? s.data() : {}; },
        async set(id, key, value){ await fs.setDoc(ref(id), {[key]: value, _updated: fs.serverTimestamp()}, {merge:true}); },
        watch(id, cb){ return fs.onSnapshot(ref(id), s => cb(s.exists() ? s.data() : {})); }
      };
    } catch (e) { console.error("Firebase failed, using this device instead", e); }
  }
  const K = id => "k2030:" + id;
  const read = id => { try { return JSON.parse(localStorage.getItem(K(id)) || "{}"); } catch(e){ return {}; } };
  return {
    online: false,
    async get(id){ return read(id); },
    async set(id, key, value){ const d = read(id); d[key] = value; try { localStorage.setItem(K(id), JSON.stringify(d)); } catch(e){} },
    watch(){ return () => {}; }
  };
})();

/* =================== HELPERS =================== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app = $("#app"), statusEl = $("#status");
let doc = {}, docId = null, unwatch = () => {}, timers = {}, groupCtx = null;
const groupTabs = $("#groupTabs"), groupPanel = $("#groupPanel"), sdgBtn = $("#sdgTab"), sdgPanel = $("#sdgPanel");
function setStatus(t){ statusEl.textContent = t; }
function toast(t, ms=1800){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(()=>el.classList.remove("on"), ms); }
const baseStatus = () => store.online ? "Saved online" : "Saved on this device";

function save(key, value, now=false){
  doc[key] = value;
  setStatus("Saving…");
  clearTimeout(timers[key]);
  const go = async () => { try { await store.set(docId, key, value); setStatus(baseStatus()); } catch(e){ setStatus("Not saved – check your connection"); } updateDots(); };
  if (now) go(); else timers[key] = setTimeout(go, 600);
}

// field builders
const ta = (id, label, ph="", help="", rows=3) => `<div><label class="f" for="${id}">${label}${help?`<span class="help">${help}</span>`:""}</label><textarea id="${id}" data-k="${id}" rows="${rows}" placeholder="${esc(ph)}"></textarea></div>`;
const tx = (id, label, ph="", help="") => `<div><label class="f" for="${id}">${label}${help?`<span class="help">${help}</span>`:""}</label><input type="text" id="${id}" data-k="${id}" placeholder="${esc(ph)}"></div>`;
const who = tab => `<div class="who"><label for="who_${tab}">Who worked on this tab?</label><input type="text" id="who_${tab}" data-k="who_${tab}" placeholder="Write your names"></div>`;

/* =================== TEACHER VIEW AND TEAM PASSWORDS =================== */
// Each team's password is worked out from the admin password, so only the teacher view can show it.
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const enc = new TextEncoder();
const sha = async t => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(t)))].map(b=>b.toString(16).padStart(2,"0")).join("");
const LS = {
  get: k => { try { return localStorage.getItem("k2030:" + k); } catch(e){ return null; } },
  set: (k, v) => { try { localStorage.setItem("k2030:" + k, v); } catch(e){} },
  del: k => { try { localStorage.removeItem("k2030:" + k); } catch(e){} }
};
let adminPw = null;
const checkAdmin = async pw => (await sha("k2030-admin:" + pw)) === ADMIN_HASH;
async function teamCode(id){
  const key = await crypto.subtle.importKey("raw", enc.encode(adminPw), {name:"HMAC", hash:"SHA-256"}, false, ["sign"]);
  const ver = +groups["v_" + id] || 0;  // goes up by 1 each time the teacher resets this team's password
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode("kenya2030:" + id + (ver ? ":" + ver : ""))));
  return [...sig.slice(0,6)].map(b => ALPHA[b % ALPHA.length]).join("");
}
const cleanCode = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const codeOk = async (id, code) => { const chk = groups["chk_" + id] || CODE_CHECKS[id]; return !!chk && chk === (await sha(`k2030:${id}:${cleanCode(code)}`)).slice(0,16); };
const canOpen = async id => adminPw ? true : codeOk(id, LS.get("code:" + id));
async function resetCode(form, c){
  if (!confirm(`Reset the password for ${form} ${c.label}?\n\nEveryone on this team is logged out and needs the new password. Their work is kept.`)) return;
  try {
    const ver = (+groups["v_" + c.id] || 0) + 1;
    await store.set(GROUPS_ID, "v_" + c.id, ver); groups["v_" + c.id] = ver;
    const chk = (await sha(`k2030:${c.id}:${await teamCode(c.id)}`)).slice(0,16);
    await store.set(GROUPS_ID, "chk_" + c.id, chk); groups["chk_" + c.id] = chk;
    await store.set(c.id, "_reset", Date.now());  // logs out devices that have this log open
    toast(`New password for ${c.label}`); route();
  } catch(e){ console.error(e); toast("Could not reset – check your connection"); }
}
/* =================== EXTRA GROUPS ON ONE CASE FILE =================== */
// Group 1 keeps the usual id (e.g. 7C_2), so existing work and passwords do not change.
// Extra groups added in the teacher view are 7C_2_2, 7C_2_3 … Their number and password checks are kept in the "_groups" document.
const GROUPS_ID = "_groups", MAXG = 9;
let groups = {};
// The small "_groups" list is fetched once, and again only on pages that list case files (form page, teacher view).
let groupsLoaded = false;
const loadGroups = async (fresh = false) => {
  if (groupsLoaded && !fresh) return groups;
  try { groups = await store.get(GROUPS_ID); groupsLoaded = true; } catch(e){}
  return groups;
};
const groupCount = (form, num) => Math.min(MAXG, Math.max(1, +groups[`n_${form}_${num}`] || 1));
const gcase = (c, form, g) => ({ ...c, g, slug: g > 1 ? `${c.num}-${g}` : c.num, id: g > 1 ? `${form}_${c.num}_${g}` : `${form}_${c.num}`,
  label: groupCount(form, c.num) > 1 ? `${c.title} ${g}` : c.title });
const allGroups = form => DATA.cases.flatMap(c => Array.from({length: groupCount(form, c.num)}, (_, i) => gcase(c, form, i + 1)));
async function addGroup(form, c){
  const n = groupCount(form, c.num);
  if (n >= MAXG) return toast(`${MAXG} groups is the most for one case file`);
  const id = `${form}_${c.num}_${n + 1}`;
  try {
    const chk = (await sha(`k2030:${id}:${await teamCode(id)}`)).slice(0,16);
    await store.set(GROUPS_ID, "chk_" + id, chk);
    await store.set(GROUPS_ID, `n_${form}_${c.num}`, n + 1);
    groups["chk_" + id] = chk; groups[`n_${form}_${c.num}`] = n + 1;
    toast(`Added ${c.title} ${n + 1}`); route();
  } catch(e){ console.error(e); toast("Could not add the group – check the Firestore rules"); }
}
async function removeGroup(form, c){
  const n = groupCount(form, c.num);
  if (n < 2) return;
  const d = await store.get(`${form}_${c.num}_${n}`).catch(() => ({}));
  const work = Object.keys(d).some(k => !k.startsWith("_") && !k.startsWith("em_") && hasIn(d, k));
  if (!confirm(work ? `${c.title} ${n} has saved work${d.team_name ? ` (team: ${d.team_name})` : ""}. Remove the group anyway?\n\nIts work is kept, and comes back if you add ${c.title} ${n} again.` : `Remove ${c.title} ${n}?`)) return;
  try { await store.set(GROUPS_ID, `n_${form}_${c.num}`, n - 1); groups[`n_${form}_${c.num}`] = n - 1; toast(`Removed ${c.title} ${n}`); route(); }
  catch(e){ console.error(e); toast("Could not remove the group – check your connection"); }
}
function adminChip(){ const a = $("#adminLink"); a.textContent = adminPw ? "Teacher view" : "Teacher login"; a.classList.toggle("on", !!adminPw); }
{ const p = LS.get("admin"); if (p && await checkAdmin(p)) adminPw = p; adminChip(); }

/* =================== ROUTER =================== */
window.addEventListener("hashchange", route);
function route(){
  const parts = location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);
  const [form, slug, tab] = parts;
  // Same team's log already open: just switch tab, without loading anything again.
  if (groupCtx && form === groupCtx.form && slug === groupCtx.c.slug && $("#panel")) return switchTab(tab || "mission");
  unwatch(); unwatch = () => {};
  groupTabs.hidden = true; groupCtx = null; sideOpen(null);
  const h = location.hash;
  if (form === "admin") return loadGroups(true).then(() => { if (location.hash === h) adminPage(slug); });
  if (!form || !FORMS.includes(form)) return home();
  setStatus("Loading…");
  loadGroups(!slug).then(async () => {
    if (location.hash !== h) return;
    const [num, gs] = String(slug || "").split("-"), g = +gs || 1;
    const c = DATA.cases.find(x => x.num === num);
    if (!c || g > groupCount(form, num)) return formPage(form);
    const cg = gcase(c, form, g);
    const ok = await canOpen(cg.id);
    if (location.hash !== h) return;
    ok ? workbook(form, cg, tab || "mission") : lockPage(form, cg);
  });
}
function crumbs(items){
  $("#crumbs").innerHTML = items.map((it,i)=> it[1] ? `<a href="${it[1]}">${esc(it[0])}</a>` : `<span>${esc(it[0])}</span>`).join('<span class="sep">›</span>');
}

/* =================== HOME =================== */
function home(){
  crumbs([["Home"]]); setStatus(store.online ? "Online" : "This device only");
  document.title = "Kenya 2030 Team Log";
  app.innerHTML = `
  <section class="brief" aria-labelledby="briefTitle">
    <div class="brief-top">
      <span class="live"><i></i> Incoming message</span>
      <span class="from">From: UN Kenya 2030 Taskforce</span>
    </div>
    <div class="brief-body">
      <img src="img/1795746088187_image.png" alt="United Nations emblem" class="brief-logo">
      <div>
        <h2 id="briefTitle">Kenya has just <span class="count">4 years</span> left to reach the Sustainable Development Goals.</h2>
        <p>The UN has a fund to support the best plans to close Kenya’s development gap. We need advisory teams to investigate Kenya’s biggest problems and propose solutions.</p>
        <p class="warn">Only the strongest plans will be funded.</p>
        <p class="go">Your mission begins today.</p>
      </div>
    </div>
  </section>

  <section class="mission">
    <h2>Your mission: Kenya 2030, Close the Gap</h2>
    <div class="rolegoal">
      <p><b>Your role:</b> a UN advisory team for Kenya.</p>
      <p><b>Your goal:</b> design a realistic plan to tackle <span class="one">ONE problem</span> in Kenya and help it reach the SDGs by 2030.</p>
    </div>
    <ol class="msteps">
      <li class="m1"><b>Investigate</b><span>your problem: causes, effects and the SDGs it blocks</span></li>
      <li class="m2"><b>Judge</b><span>3 real strategies Kenya has tried</span></li>
      <li class="m3"><b>Create</b><span>your OWN solution: keep, combine or improve</span></li>
      <li class="m4"><b>Pitch</b><span>at the Kenya 2030 Summit</span></li>
    </ol>
    <div class="summit"><b>At the Summit:</b> the other teams act as the UN panel. They question you and share out the funding tokens. <strong>Will your plan get funded?</strong></div>
  </section>

  <p class="label">Ready? Choose your form</p>
  <div class="forms">${FORMS.map(f=>`<button class="formbtn" onclick="location.hash='#/${f}'">${f}</button>`).join("")}</div>`;
}

/* =================== FORM PAGE =================== */
function formPage(form){
  crumbs([["Home","#/"],[form]]); document.title = `${form} · Kenya 2030`; setStatus(baseStatus());
  app.innerHTML = (adminPw ? `
    <div class="addgroup"><div><b>Teacher: two teams doing the same indicator?</b><br><span class="help">Add another group. It gets its own log book and password, e.g. Infant Mortality 2. Added the wrong one? Remove it.</span></div>
      <div class="addgroup-ctrls"><div class="addgroup-go"><label for="addCase" class="sr">Indicator</label><select id="addCase">${DATA.cases.map(c=>`<option value="${c.num}">${esc(c.title)} ${groupCount(form, c.num) + 1}</option>`).join("")}</select>
      <button class="btn" type="button" id="addBtn">＋ Add group</button></div>
      ${DATA.cases.some(c => groupCount(form, c.num) > 1) ? `<div class="addgroup-go addgroup-rem"><label for="remCase" class="sr">Group to remove</label><select id="remCase">${DATA.cases.filter(c => groupCount(form, c.num) > 1).map(c=>`<option value="${c.num}">${esc(c.title)} ${groupCount(form, c.num)}</option>`).join("")}</select>
      <button class="btn ghost" type="button" id="remBtn">✕ Remove group</button></div>` : ""}</div></div>` : "")
    + `<p class="label">Step 2: open your team’s case file</p><div class="cases" id="cases"></div>`;
  if (adminPw) $("#addBtn").onclick = e => { e.target.disabled = true; addGroup(form, DATA.cases.find(x => x.num === $("#addCase").value)); };
  if ($("#remBtn")) $("#remBtn").onclick = () => removeGroup(form, DATA.cases.find(x => x.num === $("#remCase").value));
  const wrap = $("#cases");
  const list = allGroups(form);
  wrap.innerHTML = list.map(c => `
    <button class="casecard" onclick="location.hash='#/${form}/${c.slug}'" aria-label="Case file ${c.num}: ${esc(c.label)}">
      <div class="band" style="background:${COLOURS[c.num]}"><small>Case file ${c.num}</small><b>${esc(c.label)}</b></div>
      <div class="body">
        <div class="vs"><div class="k"><small>Kenya</small><strong>${esc(c.k)}</strong></div><div class="h"><small>Hong Kong</small><strong>${esc(c.hk)}</strong></div></div>
        <div class="meta">Focus: ${esc(c.focus)}</div>
        <div class="meta" data-cardcode="${c.slug}">${adminPw ? "" : "🔒 Your team password opens this case file"}</div>
      </div>
    </button>`).join("");
  if (adminPw) list.forEach(async c => { const el = document.querySelector(`[data-cardcode="${c.slug}"]`); if (el) el.innerHTML = `Team password: <span class="cardcode">${await teamCode(c.id)}</span>`; });
  // Saved work is only loaded once a team opens its own case file.
}

/* =================== WORKBOOK =================== */
const TABS = [
  ["mission","Our team"],["case","Case file"],["indicator","Steps 1–2: Why?"],["research","Step 3: Strategies"],
  ["plan","Steps 4–5: Our plan"],["pitch","Step 6: Pitch"],["words","Key words"]];
const SIDE = [["checklist","Checklist"],["marks","Mark scheme"],["comments","Teacher comments"]];
// Sections the teacher can comment on. Saved as tc_<id> (text) and tc_<id>_at (time) in the team's document.
const CT = [["general","Whole project"],["mission","Our team"],["indicator","Steps 1–2: Why?"],["research","Step 3: Strategies"],["plan","Steps 4–5: Our plan"],["pitch","Step 6: Pitch"],["checklist","Checklist"]];

async function workbook(form, c, tab){
  docId = c.id;
  crumbs([["Home","#/"],[form,`#/${form}`],[`Case ${c.num}: ${c.label}`]]);
  document.title = `${form} · ${c.label}`;
  document.documentElement.style.setProperty("--accentc", COLOURS[c.num]);
  setStatus("Loading…");
  doc = await store.get(docId).catch(()=>({}));
  setStatus(baseStatus());
  const side = SIDE.find(t=>t[0]===tab);
  const active = TABS.some(t=>t[0]===tab) ? tab : "mission";
  groupTabs.hidden = false; groupCtx = {form, c};
  app.innerHTML = `
    <div class="casehead" style="background:${COLOURS[c.num]}">
      <div><p>${esc(form)} · Case file ${c.num}</p><h2>${esc(c.label)}</h2></div>
      <p>Kenya <b>${esc(c.k)}</b> vs Hong Kong <b>${esc(c.hk)}</b> · ${esc(c.focus)}</p>
      <p id="teamline" style="margin-left:auto"></p>
    </div>
    <div class="exportbar"><span>Keep a safe copy of your team’s work:</span>
      <button class="btn ghost" type="button" id="expWord">⬇ Download (Word)</button>
      <button class="btn ghost" type="button" id="expPdf">🖨 Print / Save as PDF</button>
      ${adminPw ? `<a class="btn ghost" href="#/admin/${form}">← Teacher view: ${esc(form)}</a>` : ""}
    </div>
    <div class="tabs" role="tablist" aria-label="Log sections">
      ${TABS.map(([id,name])=>`<button class="tab" role="tab" id="tab-${id}" aria-controls="panel" aria-selected="${id===active}" tabindex="${id===active?0:-1}" data-tab="${id}">${name}<span class="dot" data-dot="${id}"></span><span class="cbell" data-cbell="${id}" hidden title="New teacher comment">💬</span></button>`).join("")}
    </div>
    <section class="panel" id="panel" role="tabpanel" aria-labelledby="tab-${active}"></section>`;
  document.querySelectorAll(".tab").forEach(b=>{
    b.onclick = () => { location.hash = `#/${form}/${c.slug}/${b.dataset.tab}`; };
    b.onkeydown = e => {
      const tabs=[...document.querySelectorAll(".tab")]; let i=tabs.indexOf(b);
      if (e.key==="ArrowRight") i=(i+1)%tabs.length; else if (e.key==="ArrowLeft") i=(i-1+tabs.length)%tabs.length; else return;
      e.preventDefault(); tabs[i].focus(); tabs[i].click();
    };
  });
  renderPanel(active, c, form);
  if (side) sideOpen(side[0]);
  $("#expWord").onclick = () => exportWork(form, c, "word");
  $("#expPdf").onclick = () => exportWork(form, c, "pdf");
  if ($("#lockBtn")) $("#lockBtn").onclick = () => { LS.del(`code:${c.id}`); toast("Logged out"); location.hash = `#/${form}`; };
  const resetAt = doc._reset;
  document.getElementById("tab-"+active).scrollIntoView({block:"nearest",inline:"center"});
  unwatch = store.watch(docId, async d => {
    if (!adminPw && d._reset && d._reset !== resetAt){
      // The teacher reset this team's password: log this device out.
      await loadGroups(true);
      if (!(await canOpen(c.id))){ LS.del(`code:${c.id}`); toast("Your teacher changed the team password"); return route(); }
    }
    doc = d;
    document.querySelectorAll("[data-k]").forEach(el => { if (el !== document.activeElement) fill(el); });
    refreshDynamic(); updateDots(); refreshTickStatus();
    // Students reading Teacher comments see a new comment straight away.
    if (!adminPw && groupPanel.dataset.open === "comments") renderPanel("comments", c, form, false, $("#groupBody"));
  });
}

function switchTab(tab){
  const {form, c} = groupCtx;
  const side = SIDE.find(t => t[0] === tab);
  if (side) return sideOpen(side[0]);
  const active = TABS.some(t => t[0] === tab) ? tab : "mission";
  sideOpen(null);
  document.querySelectorAll(".tab[data-tab]").forEach(b => { const on = b.dataset.tab === active; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
  $("#panel").setAttribute("aria-labelledby", "tab-" + active);
  renderPanel(active, c, form);
  document.getElementById("tab-" + active).scrollIntoView({block:"nearest", inline:"center"});
}

function renderPanel(tab, c, form, htmlOnly, target){
  const P = target || $("#panel");
  const nextPrev = () => {
    if (SIDE.some(t=>t[0]===tab)) return "";
    const i = TABS.findIndex(t=>t[0]===tab);
    const prev = TABS[i-1], next = TABS[i+1];
    return `<div class="navbtns">${prev?`<a class="btn ghost" href="#/${form}/${c.slug}/${prev[0]}">← ${prev[1]}</a>`:"<span></span>"}${next?`<a class="btn" href="#/${form}/${c.slug}/${next[0]}">${next[1]} →</a>`:""}</div>`;
  };
  const V = {
  mission: () => `
    <h3>Our team</h3><p class="intro">Fill this in first. Everyone helps with every step.</p>
    ${tx("team_name","Team name","e.g. The Lake Victoria Taskforce","Up to 40 characters").replace("<input ","<input maxlength=\"40\" ")}
    <div class="sec" style="margin-top:16px"><h4>Roles</h4>
      <table class="t"><thead><tr><th>Role</th><th>What you do</th><th style="width:34%">Name</th></tr></thead><tbody>
      ${ROLES.map((r,i)=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td><input type="text" aria-label="${r[0]} name" data-k="role_${i}" placeholder="Name"></td></tr>`).join("")}
      </tbody></table>
      <p class="help" style="margin-top:8px">In a team of 3, the lead investigator also leads the pitch.</p>
    </div>
    <div class="sec b-hint"><h4>Our mission statement</h4>
      <div class="grid3">${tx("m_from","Kenya’s figure now",c.k)}${tx("m_to","Our 2030 target","e.g. 70")}${tx("m_sdg","SDG we will help","e.g. SDG 3 Good health")}</div>
      <p style="margin:14px 0 0" id="mission_line"></p>
    </div>
    <div class="sec"><h4>Timeline</h4><table class="t"><tbody>
      ${[["Lesson 1","Steps 1–2: understand your indicator; link to the SDGs"],["Lesson 2","Step 3: research and judge strategies"],["Lesson 3","Steps 4–5: design your plan; predict and act"],["Lesson 4","Finish your proposal; build and rehearse your pitch"],["Lesson 5","KENYA 2030 SUMMIT: present!"]].map(r=>`<tr><td style="width:130px"><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}
    </tbody></table></div>${nextPrev()}`,
  case: () => `
    <h3>Your case file: ${esc(c.title)}</h3><p class="intro">Read this together before you start Step 1.</p>
    <table class="t" style="margin-bottom:16px"><thead><tr><th>Indicator</th><th style="width:22%">Kenya</th><th style="width:22%">Hong Kong</th></tr></thead>
      <tbody><tr><td>${esc(c.ind)}</td><td class="big" style="background:#fff2cc">${esc(c.k)}</td><td class="big" style="background:#e2efda">${esc(c.hk)}</td></tr></tbody></table>
    <div class="box b-grey"><b>Snapshot: ${esc(c.focus)}</b><ul>${c.snap.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>
    <div class="box b-blue"><b>Your research tasks:</b> find out WHY, then find your own strategies.<ol>${c.tasks.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>
      <p style="margin:10px 0 0"><b>Search ideas</b> (tap to search): ${c.search.map(s=>`<a href="https://www.google.com/search?q=${encodeURIComponent(s)}" target="_blank" rel="noopener">${esc(s)}</a>`).join(" · ")}</p></div>
    <div class="box b-task"><b>Guiding questions:</b> use these to judge every strategy you find.<ul>${DATA.gq.map(q=>`<li>${esc(q)}</li>`).join("")}</ul></div>
    <div class="box b-green"><b>Good places to start:</b> BBC News, UN agencies (UNICEF, WFP, WHO, UNEP), Kenyan government websites, Our World in Data.</div>
    <div class="box b-hint"><b>SDGs for this indicator:</b> ${esc(c.sdg)}</div>${nextPrev()}`,
  indicator: () => `
    <h3>Steps 1–2: Why is Kenya behind?</h3><p class="intro">Explain why your indicator is so different in Kenya and Hong Kong, then link it to the SDGs.</p>
    <div class="sec"><h4>Step 1: Understand your indicator</h4>
      <p class="label" style="margin:0 0 6px">Compare Kenya with 3 other countries</p>
      <p class="help" style="margin:0 0 8px">Find the same indicator for 3 other countries. Choose a mix, e.g. a neighbour in Africa, a country in Asia, and a richer country. Try Our World in Data or the World Bank.</p>
      <table class="t" style="margin-bottom:14px"><thead><tr><th style="width:28%">Country</th><th style="width:24%">${esc(c.ind.split(" (")[0])}</th><th>Year and source</th></tr></thead><tbody>
        <tr style="background:#fff2cc"><td><b>Kenya</b></td><td class="big">${esc(c.k)}</td><td class="help">Case file</td></tr>
        <tr style="background:#e2efda"><td><b>Hong Kong</b> <span class="help">(for reference)</span></td><td class="big">${esc(c.hk)}</td><td class="help">Case file</td></tr>
        ${[1,2,3].map(n=>`<tr><td><input type="text" aria-label="Country ${n}" data-k="s1_c${n}_name" placeholder="Country ${n}"></td><td><input type="text" aria-label="Country ${n} figure" data-k="s1_c${n}_fig" placeholder="Figure"></td><td><input type="text" aria-label="Country ${n} year and source" data-k="s1_c${n}_src" placeholder="e.g. 2023, Our World in Data"></td></tr>`).join("")}
      </tbody></table>
      ${ta("s1_compare","What does the comparison show?","Kenya’s "+c.ind.split(" (")[0].toLowerCase()+" is "+c.k+". In … it is …, in … it is … and in … it is … This means Kenya is …","Use the numbers. How big is the gap? Which country is closest to Kenya, and which is furthest away?",4)}
      <div class="grid2">
        <div>${ta("s1_phys","Physical causes in "+c.focus.replace(/^The /,"the "),"One physical cause is … This leads to … So …","Nature: drought, floods, disease, climate …",5)}</div>
        <div>${ta("s1_human","Human causes in "+c.focus.replace(/^The /,"the "),"One human cause is … This leads to … So …","People’s actions: roads, money, corruption, jobs …",5)}</div>
      </div>
      <p class="help">Causes from our unit: ${CAUSES}</p>
      ${ta("s1_facts","Our 2 best facts or figures (and where we found them)","1. …\n2. …")}
    </div>
    <div class="sec"><h4>Step 2: Link to the SDGs</h4>
      ${ta("s2_sdgs","Which SDGs is your indicator linked to? Explain WHY it holds back each goal.","SDG … : this indicator holds it back because …\nSDG … : …","Name at least 2. Start with: "+c.sdg,5)}
    </div>${who("indicator")}${nextPrev()}`,
  research: () => `
    <h3>Step 3: Research and judge strategies</h3><p class="intro">Find (or come up with) at least 3 strategies. Judge each one before you design your plan.</p>
    <div class="box b-hint"><b>How to fill it in</b><ol><li>Find a strategy (use your research tasks) or come up with your own.</li><li>Write what it is and where it has been used (or say it is your own idea).</li><li>Give one + and one − for social, economic and environmental impact.</li><li>Say who wins and who loses, then rate it out of 5.</li></ol>
      <p style="margin:8px 0 0;font-size:15px"><b>Social</b> = people: health, education, safety, fairness · <b>Economic</b> = money and jobs · <b>Environmental</b> = land, water, air, wildlife</p></div>
    <details><summary>See an example (a different indicator)</summary>
      <table class="t" style="margin-top:10px"><tbody>
      <tr><td><b>What is it? Where?</b></td><td colspan="2">Solar home kits in rural Kenya (since the 2010s). Families pay a small amount each day by mobile phone. Indicator: % of homes with electricity.</td></tr>
      <tr><td><b>Social</b></td><td>+ Children can study after dark.</td><td>− The poorest families cannot keep up the payments.</td></tr>
      <tr><td><b>Economic</b></td><td>+ Families save money on kerosene for lamps.</td><td>− The lights are switched off if a payment is missed.</td></tr>
      <tr><td><b>Environmental</b></td><td>+ Less smoke and CO₂ from kerosene.</td><td>− Old batteries become waste.</td></tr>
      <tr><td><b>Who wins / loses?</b></td><td>Wins: rural families, solar companies</td><td>Loses: kerosene sellers; families who cannot pay</td></tr>
      <tr><td><b>Our rating</b></td><td colspan="2">4/5: it helps SDG 7 quickly, but it does not reach the very poorest.</td></tr></tbody></table>
    </details>
    ${[1,2,3].map(n=>`
    <div class="strat"><h4><span class="num">Strategy ${n}</span></h4>
      ${tx(`s3_${n}_name`,"Name of the strategy","e.g. …")}
      ${ta(`s3_${n}_what`,"What is it? Where has it been used?","It is … It was used in … (or: This is our own idea.)","",2)}
      ${["Social","Economic","Environmental"].map(x=>{const k=x.slice(0,3).toLowerCase();const ph={Soc:["It helps … because …","Some people might … because …"],Eco:["It could save / earn money by …","It would cost … Who pays?"],Env:["It protects … by …","It could damage / use up …"]}[x.slice(0,3)];
        return `<label class="f">${x}</label><div class="pm"><div class="plus">${`<textarea aria-label="${x} positive, strategy ${n}" data-k="s3_${n}_${k}_p" rows="2" placeholder="+ ${ph[0]}"></textarea>`}</div><div class="minus"><textarea aria-label="${x} negative, strategy ${n}" data-k="s3_${n}_${k}_n" rows="2" placeholder="− ${ph[1]}"></textarea></div></div>`}).join("")}
      <div class="grid2">${ta(`s3_${n}_win`,"Who wins?","e.g. families, farmers, the government …","",2)}${ta(`s3_${n}_lose`,"Who loses?","e.g. …","",2)}</div>
      <label class="f">Our rating</label>
      <div class="stars" data-rate="s3_${n}_rate" role="group" aria-label="Rating for strategy ${n}">${[1,2,3,4,5].map(v=>`<button type="button" data-v="${v}" aria-pressed="false" aria-label="${v} out of 5">${v}</button>`).join("")}</div>
      ${ta(`s3_${n}_why`,"Why this rating?","__/5 because … It helps our indicator by …","",2)}
    </div>`).join("")}
    <div class="sec b-task"><h4>Challenge ★</h4>${ta("s3_combine","Could you COMBINE the best parts of two strategies? What would that look like?","We could combine … with … because …")}</div>
    ${who("research")}${nextPrev()}`,
  plan: () => `
    <h3>Steps 4–5: Our plan</h3><p class="intro">Use your best strategy (or combine them, or create your own).</p>
    <div class="sec"><h4>Step 4: Design your plan</h4>
      ${ta("s4_choice","Our plan, and why it is the best","Our plan is … We chose it because … (compare it with your other strategies)","",4)}
      <div class="grid2">${ta("s4_what","What exactly will happen?","…","",3)}${ta("s4_where","Where in Kenya?","In "+c.focus.replace(/^The /,"the ")+" …","",3)}${ta("s4_who","Who will do it?","e.g. the Kenyan government, a UN agency, a charity, local people …","",3)}${ta("s4_pay","Who will pay?","e.g. … because …","",3)}</div>
      ${ta("s4_sdg","Which SDG(s) will it help, and how?","It will help SDG … by …")}
    </div>
    <div class="sec"><h4>Step 5: Predict and act</h4>
      <div class="grid2">${ta("s5_5","Our indicator in 5 years","By 2031, Kenya’s "+c.ind.split(" (")[0].toLowerCase()+" will be about … because …","",3)}${ta("s5_10","Our indicator in 10 years","By 2036, … because …","",3)}</div>
      <div class="grid2">${ta("s5_risk","One risk","A risk is … because …","What could go wrong?",3)}${ta("s5_reduce","How we will reduce it","We will reduce this by …","",3)}</div>
      ${ta("s5_act","One action WE can take from Hong Kong as global citizens","From Hong Kong, we can …","e.g. raise money, raise awareness, change what we buy …")}
    </div>
    <div class="sec"><h4>Your proposal: choose ONE format</h4>
      <div class="radio" role="radiogroup" aria-label="Proposal format">${FORMATS.map((f,i)=>`<label><input type="radio" name="format" value="${esc(f[0])}" data-radio="format"><span><b>${f[0]}</b><br><span class="help">${f[1]}</span></span></label>`).join("")}</div>
      <p class="box b-task" style="margin-top:12px"><b>Whatever you choose, it MUST include Steps 1–5:</b> your indicator and its causes, the SDGs, your judgement of the strategies, your plan, and your predictions and actions.</p>
    </div>${who("plan")}${nextPrev()}`,
  pitch: () => `
    <h3>Step 6: Plan your Summit pitch</h3><p class="intro">6 slides, 3 minutes, then 2 minutes of questions. Every member must speak.</p>
    <div class="grid2">
      <div class="box b-task"><b>The rules</b><ul>${RULES.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="box b-pink"><b>Not allowed</b><ul><li>Reading from the board</li><li>Scripts or notes in your hand</li><li>Slides full of sentences</li></ul></div>
    </div>
    ${SLIDES.map((s,i)=>`
    <div class="slide"><div class="sl"><b>${i+1}</b>${s[0]}<br><span class="help">${s[1]}</span></div>
      <div>
        <label class="f" for="p_${i}_kw">Key words on the slide (max 20)<span class="help">Include: ${s[2]}</span></label>
        <textarea id="p_${i}_kw" data-k="p_${i}_kw" data-wc="20" rows="2" placeholder="Key words only"></textarea><div class="wc" data-wcfor="p_${i}_kw"></div>
        <div class="grid2">${tx(`p_${i}_pic`,"Picture",s[3])}${tx(`p_${i}_who`,"Who speaks?","Name")}</div>
        ${ta(`p_${i}_say`,"What we will say (practise this, then put it away)",s[4],"",2)}
      </div></div>`).join("")}
    <div class="sec"><h4>Get ready for the panel’s questions</h4>
      ${["Who will pay for your plan?","What if your plan does not work?","Why is your plan better than the other strategies?"].map((q,i)=>ta(`q_${i}`,q,"Our answer, with evidence: …","",2)).join("")}</div>
    <div class="sec"><h4>Rehearsal checklist</h4>${REHEARSE.map((r,i)=>`<label class="chk"><input type="checkbox" data-k="reh_${i}"><span>${r}</span></label>`).join("")}</div>
    ${who("pitch")}${nextPrev()}`,
  checklist: () => `
    <p class="intro">Tick each box when it is done. Your teacher signs off each step before you move on.</p>
    ${STEPS.map(s=>`
    <div class="step"><div class="sh"><span>Step ${s[0]}: ${s[1]}</span><span>${s[2]}</span></div><div class="sb">
      ${s[3].map((it,i)=>`<label class="chk"><input type="checkbox" data-k="chk_${s[0]}_${i}"><span>${it}</span></label>`).join("")}
      <div class="sign" data-signwrap="${s[0]}"></div>
    </div></div>`).join("")}${nextPrev()}`,
  marks: () => `
    <p class="intro">4 criteria × 8 marks = 32 marks. Check your work against the top band.</p>
    <div class="box b-hint"><ul><li>Everyone in the team gets the team mark for A, B and C.</li><li>D can be marked for each person, as you speak.</li><li>If you read from a script, notes or slides full of words, you cannot reach 7–8 for D.</li><li>Spelling and grammar do not lose marks if your meaning is clear.</li></ul></div>
    ${MS.map(m=>`<div class="sec"><h4>${m[0]} <span class="help" style="display:inline">(${m[1]})</span></h4><table class="t ms"><tbody>
      ${m[2].map((b,i)=>`<tr style="background:${BANDFILL[i]}"><td>${["7–8","5–6","3–4","1–2"][i]}</td><td>${b}</td></tr>`).join("")}</tbody></table></div>`).join("")}${nextPrev()}`,
  comments: () => {
    if (adminPw) return `<p class="intro">Write a comment for any section. Use • Bullets for each change: students tick each one off when it is done. Delete the text to remove a comment.</p>
      ${CT.map(([id,name]) => `<div class="tcard"><label class="f" for="tcs_${id}">${esc(name)}<span class="help" data-tprog="${id}">${doc["tc_"+id] ? `Last changed ${esc(when(doc["tc_"+id+"_at"]))}${progressNote(id)}` : ""}</span></label><textarea id="tcs_${id}" data-k="tc_${id}" rows="3" placeholder="Comment for this section…"></textarea><div data-tstat="${id}">${tickStatus(id)}</div></div>`).join("")}`;
    const list = CT.filter(([id]) => commentItems(id).length);
    if (!list.length) return `<p class="intro">No comments yet. When your teacher comments on your work, you will get an alert and the comments will appear here.</p>`;
    const fresh = unseenComments();
    const open = list.filter(([id]) => todo(id).length), doneAll = [];
    list.forEach(([id,name]) => commentItems(id).filter(i => i.item && doneList(id).includes(i.text)).forEach(i => doneAll.push([id,name,i.text])));
    const box = (id, t, on) => `<li${on ? ' class="ticked"' : ""}><label><input type="checkbox" data-ctick="${id}" data-text="${esc(t)}"${on ? " checked" : ""}><span>${esc(t).replace(/\n/g,"<br>")}</span></label></li>`;
    return (open.length ? `<p class="intro">Make each change, then tick it off. Ticked items disappear.</p>` : `<p class="intro done">✓ All done! You have made every change your teacher suggested.</p>`)
      + open.map(([id,name]) => `
      <div class="tcard${fresh.includes(id) ? " new" : ""}"><div class="tchead"><b>${esc(name)}</b>${fresh.includes(id) ? `<span class="tnew">New</span>` : ""}<span class="help">${esc(when(doc["tc_"+id+"_at"]))}</span></div>
        ${commentItems(id).filter(i => !i.item).map(i => `<p>${esc(i.text)}</p>`).join("")}
        <ul class="tlist">${todo(id).map(t => box(id, t, false)).join("")}</ul>
        ${id !== "general" ? `<a class="btn ghost" href="#/${form}/${c.slug}/${id}">Go to ${esc(name)} →</a>` : ""}</div>`).join("")
      + (doneAll.length ? `<details class="tdone"><summary>Completed (${doneAll.length})</summary><p class="help">Ticked one by mistake? Untick it to bring it back.</p><ul class="tlist">${doneAll.map(([id,name,t]) => box(id, `${name}: ${t}`, true).replace(`data-text="${esc(name)}: `, 'data-text="')).join("")}</ul></details>` : "");
  },
  words: () => `
    <h3>Key words</h3><p class="intro">Use these words in your log and your pitch.</p>
    <div class="gl">${GLOSSARY.map(g=>`<div><b>${g[0]}</b> ${g[1]}<br><span class="help">${g[2]}</span></div>`).join("")}</div>${nextPrev()}`
  };
  if (htmlOnly) return V[tab]();
  // Teacher: comment box at the top of each section. Students: a note when that section has a comment.
  const inline = !target && CT.some(t => t[0] === tab) ? (adminPw
    ? `<div class="tcbox"><label class="f" for="tci_${tab}">✎ Teacher comment on this section<span class="help">The team gets an alert and sees it under Teacher comments.</span></label><textarea id="tci_${tab}" data-k="tc_${tab}" rows="2" placeholder="Comment for this section…"></textarea><div data-tstat="${tab}">${tickStatus(tab)}</div></div>`
    : `<div data-cnote="${tab}"></div>`) : "";
  P.innerHTML = inline + V[tab]();
  wire(P);
  if (tab === "comments" && !adminPw){ markSeen(); wireTicks(P); }
}

/* =================== WIRING =================== */
function fill(el){
  const k = el.dataset.k; const v = doc[k];
  if (el.type === "checkbox") el.checked = !!v; else el.value = v ?? "";
  if (el.dataset.wc) wordCount(el);
}
function wordCount(el){
  const n = (el.value.match(/\S+/g)||[]).filter(w => !/^(•|\d+[.)])$/.test(w)).length, max = +el.dataset.wc;
  const out = document.querySelector(`[data-wcfor="${el.id}"]`);
  if (out){ out.textContent = `${n} / ${max} words`; out.classList.toggle("over", n>max); }
}
/* =================== BULLET POINTS AND NUMBERED LISTS =================== */
// Work is still saved as plain text: bullets are "• " and numbers are "1. " at the start of a line.
const LIST_RE = /^(\s*)(•|\d+[.)])\s/;
function listTools(ta){
  if (ta.previousElementSibling && ta.previousElementSibling.classList.contains("fmt")) return;
  const bar = document.createElement("div"); bar.className = "fmt";
  bar.innerHTML = `<button type="button" data-fmt="ul" aria-label="Bullet points">• Bullets</button><button type="button" data-fmt="ol" aria-label="Numbered list">1. Numbers</button>`;
  ta.before(bar);
  bar.querySelectorAll("button").forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => toggleList(ta, b.dataset.fmt); });
  ta.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing || ta.selectionStart !== ta.selectionEnd) return;
    const v = ta.value, s = ta.selectionStart, a = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(a, s);
    const m = line.match(/^(\s*)(•|(\d+)[.)])\s/); if (!m) return;
    e.preventDefault();
    if (!line.slice(m[0].length).trim()) ta.setRangeText("", a, s, "end");   // Enter on an empty bullet ends the list
    else ta.setRangeText("\n" + m[1] + (m[3] ? (+m[3] + 1) + ". " : "• "), s, s, "end");
    ta.dispatchEvent(new Event("input"));
  });
}
function toggleList(ta, kind){
  const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
  const a = v.lastIndexOf("\n", s - 1) + 1;
  let b = v.indexOf("\n", e > s && v[e-1] === "\n" ? e - 1 : e); if (b < 0) b = v.length;
  const lines = v.slice(a, b).split("\n");
  const isKind = l => kind === "ul" ? /^\s*•\s/.test(l) : /^\s*\d+[.)]\s/.test(l);
  const off = lines.some(l => l.trim()) && lines.every(l => !l.trim() || isKind(l));
  let n = 0;
  const out = lines.map(l => {
    const bare = l.replace(LIST_RE, "$1");
    if (off) return bare;
    if (!l.trim() && lines.length > 1) return l;
    n++; return (kind === "ul" ? "• " : n + ". ") + bare.trimStart();
  }).join("\n");
  ta.value = v.slice(0, a) + out + v.slice(b);
  ta.focus();
  if (lines.length === 1) ta.setSelectionRange(a + out.length, a + out.length); else ta.setSelectionRange(a, a + out.length);
  ta.dispatchEvent(new Event("input"));
}

function wire(root){
  root.querySelectorAll("textarea[data-k]").forEach(listTools);
  root.querySelectorAll("[data-k]").forEach(el=>{
    fill(el);
    if (el.type === "checkbox") el.addEventListener("change", ()=>{ save(el.dataset.k, el.checked, true); refreshDynamic(); });
    else el.addEventListener("input", ()=>{ save(el.dataset.k, el.value); if (/^tc_[a-z]+$/.test(el.dataset.k)) save(el.dataset.k + "_at", Date.now()); if (el.dataset.wc) wordCount(el); refreshDynamic(); });
  });
  root.querySelectorAll("[data-rate]").forEach(g=>{
    g.querySelectorAll("button").forEach(b=> b.onclick = ()=>{ save(g.dataset.rate, +b.dataset.v, true); refreshDynamic(); });
  });
  root.querySelectorAll("[data-radio]").forEach(r=> r.onchange = ()=>{ save(r.dataset.radio, r.value, true); });
  refreshDynamic(); updateDots();
}
function refreshDynamic(){
  document.querySelectorAll("[data-rate]").forEach(g=>{ const v = doc[g.dataset.rate]; g.querySelectorAll("button").forEach(b=> b.setAttribute("aria-pressed", String(+b.dataset.v===v))); });
  document.querySelectorAll("[data-radio]").forEach(r=>{ r.checked = doc[r.dataset.radio] === r.value; });
  const ml = $("#mission_line");
  if (ml){ const c = currentCase(); ml.innerHTML = `“Our mission is to improve Kenya’s <b>${esc(c.ind.split(" (")[0].toLowerCase())}</b> from <b>${esc(doc.m_from||"___")}</b> to <b>${esc(doc.m_to||"___")}</b> by 2030, to help achieve <b>${esc(doc.m_sdg||"SDG ___")}</b>.”`; }
  const tl = $("#teamline"); if (tl) tl.textContent = doc.team_name ? "Team: " + shortName(doc.team_name) : "";
  // Sign-off: only the teacher view shows a tick box. Students just see whether each step is signed off.
  document.querySelectorAll("[data-signwrap]").forEach(w=>{
    const s = w.dataset.signwrap, v = doc["sign_"+s];
    if (adminPw){
      const box = w.querySelector("input[data-signbox]");
      if (!box){
        w.innerHTML = `<label class="chk tsign"><input type="checkbox" data-signbox="${s}"><span>Teacher sign-off: Step ${s}<span class="help" data-signdate="${s}"></span></span></label>`;
        w.querySelector("input").onchange = e => {
          const on = e.target.checked;
          save("sign_"+s, on ? new Date().toLocaleDateString("en-GB") : "", true);
          toast(on ? "Step "+s+" signed off" : "Step "+s+" sign-off removed");
          refreshDynamic();
        };
      }
      w.querySelector("input").checked = !!v;
      w.querySelector(`[data-signdate="${s}"]`).textContent = v ? `Signed off ${v}` : "";
    }
    else w.innerHTML = v ? `<span class="signed">✓ Signed off by teacher (${esc(v)})</span>` : `<span class="help">Waiting for teacher sign-off</span>`;
  });
}
const shortName = t => { t = String(t || "").trim(); return t.length > 40 ? t.slice(0, 40) + "…" : t; };
function currentCase(){ const n = (location.hash.split("/")[2] || "").split("-")[0]; return DATA.cases.find(x=>x.num===n); }
const hasIn = (d, ...keys) => keys.some(k => { const v = d[k]; return v !== undefined && v !== "" && v !== false; });
const has = (...keys) => hasIn(doc, ...keys);
const DONE = {
  mission: d => hasIn(d,"team_name") && hasIn(d,"m_to"),
  indicator: d => hasIn(d,"s1_phys") && hasIn(d,"s1_human") && hasIn(d,"s2_sdgs"),
  research: d => [1,2,3].every(n=>hasIn(d,`s3_${n}_name`)),
  plan: d => hasIn(d,"s4_choice") && hasIn(d,"s5_10"),
  pitch: d => [0,1,2,3,4,5].every(i=>hasIn(d,`p_${i}_kw`)) };
function progress(d){
  const t = d._updated && d._updated.toDate ? d._updated.toDate() : null;
  return { tabs: Object.values(DONE).filter(f=>f(d)).length, signed: STEPS.filter(s=>hasIn(d,"sign_"+s[0])).length,
    when: t ? t.toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) : "" };
}
/* =================== TEACHER COMMENTS =================== */
const when = t => t ? new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) : "";
const seenKey = id => `seen:${docId}:${id}`;
// Each bullet (or numbered) line is a to-do; a comment with no bullets is one to-do. Ticks are saved as tcd_<id>.
function commentItems(id, d = doc){
  const lines = String(d["tc_"+id] || "").split("\n").map(l => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  const isItem = l => LIST_RE.test(l);
  if (!lines.some(isItem)) return [{item: true, text: lines.join("\n")}];
  return lines.map(l => isItem(l) ? {item: true, text: l.replace(LIST_RE, "").trim()} : {item: false, text: l}).filter(i => i.text);
}
const doneList = (id, d = doc) => Array.isArray(d["tcd_"+id]) ? d["tcd_"+id] : [];
const todo = (id, d = doc) => commentItems(id, d).filter(i => i.item && !doneList(id, d).includes(i.text)).map(i => i.text);
function progressNote(id){
  const all = commentItems(id).filter(i => i.item).length, left = todo(id).length;
  return all ? ` · Team has ticked off ${all - left} of ${all}` : "";
}
// Teacher view: each to-do with ✓ (ticked by the team) or ○ (still to do).
function tickStatus(id){
  const items = commentItems(id).filter(i => i.item);
  if (!items.length) return "";
  const done = doneList(id);
  return `<ul class="tstat">${items.map(i => { const on = done.includes(i.text);
    return `<li class="${on ? "on" : "off"}"><span aria-hidden="true">${on ? "✓" : "○"}</span><span>${esc(i.text).replace(/\n/g,"<br>")}</span><small>${on ? "Ticked off" : "Not yet"}</small></li>`; }).join("")}</ul>`;
}
function refreshTickStatus(){
  if (!adminPw) return;
  document.querySelectorAll("[data-tstat]").forEach(el => el.innerHTML = tickStatus(el.dataset.tstat));
  document.querySelectorAll("[data-tprog]").forEach(el => { const id = el.dataset.tprog;
    el.textContent = doc["tc_"+id] ? `Last changed ${when(doc["tc_"+id+"_at"])}${progressNote(id)}` : ""; });
}
// Overview card: comment to-dos ticked off across every section.
function commentProgress(d){
  let all = 0, left = 0;
  CT.forEach(([id]) => { all += commentItems(id, d).filter(i => i.item).length; left += todo(id, d).length; });
  return { all, done: all - left };
}
function wireTicks(P){
  P.querySelectorAll("[data-ctick]").forEach(cb => cb.onchange = () => {
    const id = cb.dataset.ctick, t = cb.dataset.text, on = cb.checked;
    cb.closest("li").classList.toggle("ticked", on);
    setTimeout(() => {
      const d = new Set(doneList(id)); on ? d.add(t) : d.delete(t);
      save("tcd_"+id, [...d], true);
      if (groupPanel.dataset.open === "comments") renderPanel("comments", groupCtx.c, groupCtx.form, false, $("#groupBody"));
      updateComments();
      if (on && !CT.some(([x]) => todo(x).length)) toast("✓ All teacher comments done!", 2500);
    }, on ? 700 : 0);
  });
}
function unseenComments(){
  if (adminPw || !docId) return [];
  return CT.map(t => t[0]).filter(id => todo(id).length && (+doc["tc_"+id+"_at"] || 0) > (+LS.get(seenKey(id)) || 0));
}
function markSeen(){ CT.forEach(([id]) => { if (doc["tc_"+id+"_at"]) LS.set(seenKey(id), doc["tc_"+id+"_at"]); }); updateComments(); }
const alerted = new Set();
function chime(){
  try {
    const a = chime.ctx || (chime.ctx = new (window.AudioContext || window.webkitAudioContext)());
    [880, 1175].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination);
      const t = a.currentTime + i * .18; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.start(t); o.stop(t + .17); });
  } catch(e){}
}
function updateComments(){
  if (!groupCtx) return;
  if (groupPanel.dataset.open === "comments" && !adminPw){
    // Panel is open: anything new is being read now.
    CT.forEach(([id]) => { if (doc["tc_"+id+"_at"]) LS.set(seenKey(id), doc["tc_"+id+"_at"]); });
  }
  const fresh = unseenComments();
  const btn = $("#commentTab"), badge = $("[data-cbadge]");
  btn.classList.toggle("alert", fresh.length > 0);
  badge.hidden = !fresh.length; badge.textContent = fresh.length;
  btn.setAttribute("aria-label", fresh.length ? `Teacher comments: ${fresh.length} new` : "Teacher comments");
  document.querySelectorAll("[data-cbell]").forEach(b => { b.hidden = !fresh.includes(b.dataset.cbell); });
  document.querySelectorAll("[data-cnote]").forEach(n => {
    const id = n.dataset.cnote, has = todo(id).length;
    n.innerHTML = has ? `<div class="cnote${fresh.includes(id) ? " new" : ""}"><span>💬 ${fresh.includes(id) ? "<b>New:</b> your" : "Your"} teacher has ${has} change${has > 1 ? "s" : ""} for you to make in this section.</span><button class="btn" type="button" data-opencomments>See changes</button></div>` : "";
  });
  document.querySelectorAll("[data-opencomments]").forEach(b => b.onclick = () => sideOpen("comments"));
  const news = fresh.map(id => `${docId}:${id}:${doc["tc_"+id+"_at"]}`).filter(k => !alerted.has(k));
  if (news.length){ news.forEach(k => alerted.add(k)); chime(); toast("💬 Your teacher has left a new comment. Open Teacher comments to read it.", 5000); }
}

function updateDots(){
  updateComments();
  const tests = { ...Object.fromEntries(Object.entries(DONE).map(([k,f])=>[k,()=>f(doc)])),
    case: () => true, checklist: () => STEPS.every(s=>has("sign_"+s[0])), marks: () => true, words: () => true };
  document.querySelectorAll("[data-dot]").forEach(d=>{
    const id=d.dataset.dot;
    if (id==="case"||id==="marks"||id==="words"){ d.style.display="none"; return; }
    d.classList.toggle("done", !!tests[id]());
  });
}
route();

/* =================== LOCK PAGE AND TEACHER VIEW =================== */
function lockPage(form, c){
  const id = c.id;
  crumbs([["Home","#/"],[form,`#/${form}`],[`Case ${c.num}: ${c.label}`]]);
  document.title = `${form} · ${c.label}`; setStatus("Locked");
  app.innerHTML = `<form class="lock" id="lockForm">
    <div class="band" style="background:${COLOURS[c.num]}"><small>${esc(form)} · Case file ${c.num}</small><b>${esc(c.label)}</b></div>
    <div class="lockbody"><h2>🔒 Log in to your case file</h2>
      <p class="help">Type your team password (from your teacher). You only need to do this once on this device.</p>
      <input id="lockCode" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="12" placeholder="e.g. AB3XY7" aria-label="Team password">
      <button class="btn" type="submit">Log in</button>
      <p class="lockmsg" id="lockMsg" role="alert"></p></div></form>`;
  $("#lockCode").focus();
  $("#lockForm").onsubmit = async e => {
    e.preventDefault();
    const v = cleanCode($("#lockCode").value);
    if (await codeOk(id, v)){ LS.set("code:" + id, v); route(); }
    else { $("#lockMsg").textContent = "That password is not right. Check it with your teacher."; $("#lockCode").select(); }
  };
}

async function adminPage(sel){
  crumbs([["Home","#/"],["Teacher view"]]); document.title = "Teacher view · Kenya 2030";
  if (!adminPw){
    setStatus("Teacher login");
    app.innerHTML = `<form class="lock" id="admForm">
      <div class="band" style="background:var(--navy)"><small>Staff only</small><b>Teacher view</b></div>
      <div class="lockbody"><h2>Teacher login</h2>
        <p class="help">See every form, each team’s password, and all teams’ work and progress. This device stays logged in until you log out.</p>
        <input type="password" id="admPw" autocomplete="current-password" placeholder="Admin password" aria-label="Admin password">
        <button class="btn" type="submit">Log in</button>
        <p class="lockmsg" id="admMsg" role="alert"></p></div></form>`;
    $("#admPw").focus();
    $("#admForm").onsubmit = async e => {
      e.preventDefault();
      const p = $("#admPw").value;
      if (await checkAdmin(p)){ adminPw = p; LS.set("admin", p); adminChip(); route(); }
      else { $("#admMsg").textContent = "That password is not right."; $("#admPw").value = ""; }
    };
    return;
  }
  const form = FORMS.includes(sel) ? sel : FORMS[0];
  crumbs([["Home","#/"],["Teacher view","#/admin"],[form]]);
  setStatus("Loading…");
  app.innerHTML = `
    <div class="admhead"><h2>Teacher view</h2>
      <div><button class="btn ghost" type="button" id="admPrint">🖨 Print ${form} passwords</button> <button class="btn ghost" type="button" id="admOut">Log out</button></div></div>
    <div class="tabs admtabs" role="tablist" aria-label="Forms">${FORMS.map(f=>`<a class="tab" role="tab" aria-selected="${f===form}" href="#/admin/${f}">${f}</a>`).join("")}</div>
    <section class="panel"><p class="intro">Give each team its password. Click a case file to see that team’s work. You do not need the passwords on this device. If two teams in a form are doing the same indicator, use <b>＋ Add another group</b> to give the second team its own log and password.</p>
      <div class="cases" id="admCases"></div></section>`;
  $("#admOut").onclick = () => { adminPw = null; LS.del("admin"); adminChip(); location.hash = "#/"; };
  $("#admPrint").onclick = () => print();
  const h = location.hash;
  const rows = await Promise.all(allGroups(form).map(async c => {
    const [code, d] = await Promise.all([teamCode(c.id), store.get(c.id).catch(()=>({}))]);
    return { c, code, d, p: progress(d), cp: commentProgress(d) };
  }));
  if (location.hash !== h) return;
  const actions = (c, d) => {
    const n = groupCount(form, c.num), last = c.g === n;
    return `<div class="admact"><button class="btn ghost" type="button" data-reset="${c.slug}">↻ Reset password</button>${last ? `<button class="btn ghost" type="button" data-addg="${c.num}">＋ Add another group</button>${n > 1 ? `<button class="btn ghost" type="button" data-remg="${c.num}">Remove ${esc(c.label)}</button>` : ""}` : ""}</div>`;
  };
  $("#admCases").innerHTML = rows.map(({c, code, d, p, cp}) => `
    <div class="casecard admcard"><a class="admlink" href="#/${form}/${c.slug}">
      <div class="band" style="background:${COLOURS[c.num]}"><small>${form} · Case file ${c.num}</small><b>${esc(c.label)}</b></div>
      <div class="body">
        <div class="code"><small>Team password</small><strong>${code}</strong></div>
        <div class="meta"><b>Team:</b> ${esc(shortName(d.team_name) || "Not started")}</div>
        <div class="meta"><b>Tabs done:</b> ${p.tabs}/5 · <b>Steps signed off:</b> ${p.signed}/6</div>
        <div class="meta"><b>Comments:</b> ${cp.all ? `<span class="${cp.done === cp.all ? "cpall" : "cpopen"}">${cp.done}/${cp.all} ticked off</span>` : "No comments"}</div>
        <div class="bar" aria-hidden="true"><i style="width:${Math.round(p.tabs/5*100)}%"></i></div>
        <div class="meta">${p.when ? "Last saved " + esc(p.when) : (d.team_name || p.tabs ? "" : "No work saved yet")}</div>
      </div></a>${actions(c, d)}</div>`).join("");
  const byNum = n => DATA.cases.find(x => x.num === n);
  document.querySelectorAll("[data-addg]").forEach(b => b.onclick = () => { b.disabled = true; addGroup(form, byNum(b.dataset.addg)); });
  document.querySelectorAll("[data-remg]").forEach(b => b.onclick = () => removeGroup(form, byNum(b.dataset.remg)));
  document.querySelectorAll("[data-reset]").forEach(b => b.onclick = () => { const r = rows.find(x => x.c.slug === b.dataset.reset); if (r) resetCode(form, r.c); });
  setStatus(baseStatus());
}

/* =================== EXPORT =================== */
// Builds a copy of everything the team has written (from this page, so it works even if saving online failed).
function exportWork(form, c, kind){
  const tmp = document.createElement("div");
  const val = k => { const v = doc[k]; return (v === undefined || v === null || v === "") ? "" : String(v); };
  const nl = t => esc(t).replace(/\n/g, "<br>");
  const labelFor = (el, root) => {
    let l = el.id ? root.querySelector(`label[for="${el.id}"]`) : null;
    if (!l) l = el.closest("label");
    if (l){ const cl = l.cloneNode(true); cl.querySelectorAll(".help").forEach(h=>h.remove()); const t = cl.textContent.trim(); if (t) return t; }
    return el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.dataset.k;
  };
  let out = "";
  for (const [id, name] of [...TABS.slice(0,-1), SIDE[0]]){
    if (["case","marks","words"].includes(id)) continue;
    tmp.innerHTML = renderPanel(id, c, form, true);
    out += `<h2>${esc(name)}</h2>`;
    tmp.querySelectorAll("h4, .sl, [data-k], [data-rate], .step .sh").forEach(el => {
      if (el.matches("h4")) { out += `<h3>${esc(el.textContent.trim())}</h3>`; return; }
      if (el.matches(".sl")) { out += `<h3>Slide ${esc(el.querySelector("b").textContent)}: ${esc(el.childNodes[1].textContent.trim())}</h3>`; return; }
      if (el.matches(".step .sh")) { const n = el.textContent.match(/Step (\d)/)[1]; out += `<h3>${esc(el.firstElementChild.textContent)}</h3>` + (val("sign_"+n) ? `<p><i>✓ Signed off by teacher (${esc(val("sign_"+n))})</i></p>` : ""); return; }
      if (el.dataset.rate) { const r = val(el.dataset.rate); out += `<p><b>Our rating:</b> ${r ? r + "/5" : "—"}</p>`; return; }
      const k = el.dataset.k;
      if (el.type === "checkbox") { out += `<p>${doc[k] ? "☑" : "☐"} ${esc(labelFor(el, tmp))}</p>`; return; }
      const v = val(k);
      out += `<p><b>${esc(labelFor(el, tmp))}</b><br>${v ? nl(v) : '<span style="color:#999">—</span>'}</p>`;
    });
    if (id === "plan") out += `<p><b>Proposal format:</b> ${esc(val("format") || "—")}</p>`;
  }
  out = out.replace(/<h3>[^<]*<\/h3>(?=<h[23]>|$)/g, "");
  const title = `Kenya 2030 · ${form} · Case file ${c.num}: ${c.label}`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font-family:Arial,sans-serif;font-size:11pt;line-height:1.4;max-width:800px;margin:24px auto;padding:0 16px;color:#111}
h1{font-size:18pt;color:#1f3864;margin:0 0 4px}h2{font-size:14pt;color:#fff;background:#1f3864;padding:6px 10px;margin:24px 0 8px}
h3{font-size:12pt;color:#1f3864;margin:16px 0 6px;border-bottom:1px solid #ccc}p{margin:6px 0}.meta{color:#555}</style></head>
<body><h1>${esc(title)}</h1><p class="meta">Team: ${esc(val("team_name") || "—")} · Exported ${new Date().toLocaleString("en-GB")}</p>${out}</body></html>`;
  if (kind === "word") {
    const name = `Kenya2030_${form}_case${c.slug}.docx`;
    const blob = new Blob([htmlToDocx(html)], {type: DOCX_MIME});
    // iPad / phone: open the share sheet so students can tap "Save to Files" or open it in Word.
    let file = null;
    try { file = new File([blob], name, {type: DOCX_MIME}); } catch(e) {}
    const touch = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (touch && file && navigator.canShare && navigator.canShare({files:[file]})) {
      navigator.share({files:[file], title: name})
        .then(() => toast("Saved a copy"))
        .catch(err => { if (err && err.name !== "AbortError") downloadBlob(blob, name); });
      return;
    }
    downloadBlob(blob, name);
    toast("Downloaded a copy");
  } else {
    const w = window.open("", "_blank");
    if (!w) { toast("Allow pop-ups to print"); return; }
    w.document.write(html + "<script>setTimeout(()=>print(),400)<\/script>"); w.document.close();
  }
}

/* =================== WORD (.docx) EXPORT =================== */
// Builds a real Word file in the browser (no extra libraries), so it opens in Word, Pages and Files on iPad.
const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function downloadBlob(blob, name){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

function htmlToDocx(html){
  const body = new DOMParser().parseFromString(html, "text/html").body;
  const x = s => String(s).replace(/[^\x09\x0A\x0D\x20-퟿-�\uD800-􏰀-\uDFFF]/g, "")
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const runs = (node, f) => {
    let r = "";
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) {
        const t = n.textContent.replace(/\s+/g, " ");
        if (!t) return;
        let rp = "";
        if (f.b) rp += "<w:b/>";
        if (f.i) rp += "<w:i/>";
        if (f.color) rp += `<w:color w:val="${f.color}"/>`;
        if (f.sz) rp += `<w:sz w:val="${f.sz}"/><w:szCs w:val="${f.sz}"/>`;
        r += `<w:r>${rp ? `<w:rPr>${rp}</w:rPr>` : ""}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`;
      } else if (n.nodeType === 1) {
        const tag = n.tagName.toLowerCase();
        if (tag === "br") { r += "<w:r><w:br/></w:r>"; return; }
        const g = {...f};
        if (tag === "b" || tag === "strong") g.b = true;
        if (tag === "i" || tag === "em") g.i = true;
        const m = (n.getAttribute("style") || "").match(/color:\s*#([0-9a-f]{3,6})/i);
        if (m) g.color = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
        r += runs(n, g);
      }
    });
    return r;
  };
  let paras = "";
  body.childNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    const tag = n.tagName.toLowerCase();
    let pPr = "", f = {};
    if (tag === "h1") { pPr = '<w:spacing w:after="80"/>'; f = {b:true, color:"1F3864", sz:36}; }
    else if (tag === "h2") { pPr = '<w:shd w:val="clear" w:color="auto" w:fill="1F3864"/><w:spacing w:before="360" w:after="160"/>'; f = {b:true, color:"FFFFFF", sz:28}; }
    else if (tag === "h3") { pPr = '<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="CCCCCC"/></w:pBdr><w:spacing w:before="240" w:after="100"/>'; f = {b:true, color:"1F3864", sz:24}; }
    else if (n.classList.contains("meta")) { f = {color:"555555"}; }
    if (tag === "h1" || tag === "h2" || tag === "h3") pPr = '<w:keepNext/>' + pPr;
    paras += `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ""}${runs(n, f)}</w:p>`;
  });
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/_rels/document.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "word/styles.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-GB"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`,
    "word/document.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${paras}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`
  };
  return zipStore(files);
}

// Minimal ZIP writer (stored, no compression) — a .docx is a zip of XML files.
function zipStore(files){
  const enc = new TextEncoder();
  const crcT = zipStore.t || (zipStore.t = Array.from({length:256}, (_, n) => { let c = n; for (let k=0;k<8;k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; }));
  const crc = d => { let c = 0xFFFFFFFF; for (let i=0;i<d.length;i++) c = crcT[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const now = new Date();
  const dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
  const dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
  const parts = [], central = []; let off = 0;
  for (const [name, text] of Object.entries(files)) {
    const nb = enc.encode(name), data = enc.encode(text), c = crc(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, dt, true); lh.setUint16(12, dd, true); lh.setUint32(14, c, true);
    lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nb.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), nb, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
    ch.setUint16(12, dt, true); ch.setUint16(14, dd, true); ch.setUint32(16, c, true);
    ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nb.length, true);
    ch.setUint32(42, off, true);
    central.push(new Uint8Array(ch.buffer), nb);
    off += 30 + nb.length + data.length;
  }
  const cSize = central.reduce((s, a) => s + a.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, Object.keys(files).length, true); end.setUint16(10, Object.keys(files).length, true);
  end.setUint32(12, cSize, true); end.setUint32(16, off, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((s, a) => s + a.length, 0)); let p = 0;
  for (const a of all) { out.set(a, p); p += a.length; }
  return out;
}

/* =================== SIDE BAR: CHECKLIST, MARK SCHEME, SDGs =================== */
function sideOpen(which){
  const sdg = which === "sdg", grp = !!which && !sdg && !!groupCtx;
  sdgPanel.classList.toggle("on", sdg); sdgBtn.setAttribute("aria-expanded", sdg); sdgPanel.setAttribute("aria-hidden", !sdg);
  if (grp){
    $("#groupTitle").textContent = SIDE.find(t=>t[0]===which)[1];
    renderPanel(which, groupCtx.c, groupCtx.form, false, $("#groupBody"));
    $("#groupBody").scrollTop = 0;
  }
  groupPanel.classList.toggle("on", grp); groupPanel.setAttribute("aria-hidden", !grp); groupPanel.dataset.open = grp ? which : "";
  document.querySelectorAll("[data-side]").forEach(b=> b.setAttribute("aria-expanded", grp && b.dataset.side===which));
  document.body.classList.toggle("side-open", sdg || grp);
}
document.querySelectorAll("[data-side]").forEach(b=> b.addEventListener("click", () => sideOpen(groupPanel.dataset.open===b.dataset.side ? null : b.dataset.side)));
sdgBtn.addEventListener("click", () => sideOpen(sdgPanel.classList.contains("on") ? null : "sdg"));
$("#sdgClose").addEventListener("click", () => sideOpen(null));
$("#groupClose").addEventListener("click", () => sideOpen(null));
document.addEventListener("keydown", e => { if (e.key === "Escape") sideOpen(null); });
