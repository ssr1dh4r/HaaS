// Demo data only. Replace with real providers from a backend later.
const items = [
  {id:1,cat:"plumber",icon:"🔧",name:"Dave Okafor",what:"Plumber",rating:4.9,when:"Today, 2 hrs",ver:"Verified: ID, insurance",price:"£65 call-out",kind:"book",kw:"leaking tap leak pipe toilet radiator boiler"},
  {id:2,cat:"electrician",icon:"⚡",name:"Priya Shah",what:"Electrician",rating:4.8,when:"Today, 3 hrs",ver:"Verified: NICEIC",price:"£70 call-out",kind:"book",kw:"sockets lights fuse wiring power"},
  {id:3,cat:"gas",icon:"🔥",name:"Mark Ellis",what:"Gas engineer",rating:4.9,when:"Tomorrow, AM",ver:"Verified: Gas Safe",price:"£85 call-out",kind:"book",kw:"boiler heating gas safety hob cooker"},
  {id:4,cat:"appliance",icon:"🧺",name:"Kamal Hussain",what:"Appliance repair",rating:4.6,when:"Tomorrow, PM",ver:"Verified: ID, insurance",price:"£45 call-out",kind:"book",kw:"washing machine oven fridge dishwasher dryer"},
  {id:5,cat:"food",icon:"🍛",name:"Amina’s Kitchen",what:"Chicken curry",rating:4.8,when:"35 min",ver:"Hygiene 5 · allergens listed",price:"£8.50",amt:8.5,kind:"add",food:1,kw:"curry dinner home cooked asian rice tonight"},
  {id:6,cat:"food",icon:"🍕",name:"Rosa’s Table",what:"Margherita pizza",rating:4.7,when:"40 min",ver:"Hygiene 5 · allergens listed",price:"£9.00",amt:9,kind:"add",food:1,kw:"pizza italian dinner"},
  {id:7,cat:"food",icon:"🍞",name:"Sunday Bakes",what:"Sourdough loaf",rating:4.9,when:"Today",ver:"Hygiene 5 · allergens listed",price:"£4.50",amt:4.5,kind:"add",food:1,kw:"bread bakery loaf"},
  {id:8,cat:"groceries",icon:"🥦",name:"Tesco",what:"Vegetable box",rating:0,when:"",ver:"Coming soon",price:"£6.00",kind:"soon",kw:"vegetables veg milk shopping supermarket"},
  {id:9,cat:"groceries",icon:"💐",name:"Waitrose",what:"Fresh flowers",rating:0,when:"",ver:"Coming soon",price:"£12.00",kind:"soon",kw:"flowers bouquet milk shopping supermarket"},
  {id:10,cat:"cleaner",icon:"🧽",name:"Home cleaning",what:"Regular clean",rating:0,when:"",ver:"Coming soon",price:"from £18/hr",kind:"soon",kw:"cleaner cleaning house"}
];
const cats = [["all","All"],["plumber","Plumber"],["electrician","Electrician"],["gas","Gas"],["appliance","Appliances"],["food","Hot food"],["groceries","Groceries"],["cleaner","Cleaner"]];
const docsByType = {
  "Electrician":["Photo ID","NICEIC, NAPIT or equivalent certificate","Public liability insurance","DBS check (recommended)"],
  "Gas engineer":["Photo ID","Gas Safe registration number","Public liability insurance","DBS check (recommended)"],
  "Plumber":["Photo ID","Public liability insurance","Qualification or reference","DBS check (recommended)"],
  "Appliance repair":["Photo ID","Public liability insurance","Qualification or reference"],
  "Home cook":["Photo ID","Council food business registration","Food hygiene certificate","Allergen declaration for each dish"]
};
const $ = s => document.querySelector(s);
const state = {cat:"all", q:"", basket:[]};

function el(tag, attrs={}, ...kids){
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => k==="class" ? e.className=v : e.setAttribute(k,v));
  kids.forEach(k => e.append(k));
  return e;
}
let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.textContent = "", 4000);
}
function openDialog(title, when){
  $("#dlgTitle").textContent = title;
  $("#whenLabel").firstChild.textContent = when + " ";
  $("#dlgForm").reset();
  $("#dlg").showModal();
}
function matches(i){
  if(state.cat!=="all" && i.cat!==state.cat) return false;
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = (i.name+" "+i.what+" "+i.cat+" "+i.kw).toLowerCase();
  return words.every(w => hay.includes(w) || hay.includes(w.replace(/s$/,"")));
}
function renderBar(){
  const bar = $("#bar");
  const total = state.basket.reduce((s,i) => s + i.amt, 0);
  bar.hidden = !state.basket.length;
  $("#barText").textContent = state.basket.length + (state.basket.length===1 ? " item · £" : " items · £") + total.toFixed(2);
}
function render(){
  const list = $("#list"); list.replaceChildren();
  const found = items.filter(matches);
  if(!found.length){
    const clear = el("button",{class:"link",type:"button"},"Clear search");
    clear.onclick = () => { state.q = ""; state.cat = "all"; $("#q").value = ""; renderChips(); render(); };
    list.append(el("p",{class:"empty"},"Nothing matches “" + state.q + "” yet. Try another word. ", clear));
    return;
  }
  found.forEach(i => {
    const b = el("button",{class:"btn",type:"button"}, i.kind==="book" ? "Book" : i.kind==="add" ? "Add" : "Notify me");
    b.onclick = () => {
      if(i.kind==="book") openDialog("Book " + i.name, "When do you need it?");
      else if(i.kind==="add"){ state.basket.push(i); b.textContent = "Added"; b.classList.add("done"); setTimeout(() => {b.textContent = "Add"; b.classList.remove("done");}, 1200); renderBar(); }
      else { b.textContent = "Noted"; b.disabled = true; toast("Thanks. We will count your vote for " + i.what + "."); }
    };
    const meta = i.rating ? "★ " + i.rating + " · " + i.when : "Not available yet";
    list.append(el("article",{class:"item"},
      el("div",{class:"tile" + (i.food ? " food" : ""),"aria-hidden":"true"},i.icon),
      el("div",{class:"info"},
        el("h3",{},i.name + " – " + i.what),
        el("p",{},meta),
        el("p",{class:"ver" + (i.kind==="soon" ? " soon" : "")}, (i.kind==="soon" ? "" : "✓ ") + i.ver)),
      el("div",{class:"act"},el("span",{class:"price"},i.price),b)));
  });
}
function renderChips(){
  const box = $("#chips"); box.replaceChildren();
  cats.forEach(([v,l]) => {
    const c = el("button",{class:"chip" + (state.cat===v ? " on" : ""),type:"button"},l);
    c.onclick = () => { state.cat = v; renderChips(); render(); };
    box.append(c);
  });
}
$("#searchForm").addEventListener("submit", e => { e.preventDefault(); state.q = $("#q").value.trim(); render(); });
$("#q").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });
document.querySelectorAll(".link[data-q]").forEach(b => b.onclick = () => {
  state.q = b.dataset.q; state.cat = "all"; $("#q").value = state.q; renderChips(); render();
});
$("#barBtn").onclick = () => openDialog("Request delivery", "When do you want it?");
$("#dlgForm").addEventListener("submit", e => {
  if(e.submitter && e.submitter.value==="send"){ toast("Demo only: your request was not sent."); }
});
const sel = $("#ptype");
Object.keys(docsByType).forEach(k => sel.append(el("option",{value:k},k)));
function showDocs(){
  const d = $("#docs"); d.replaceChildren(el("strong",{},"You will need to provide:"));
  d.append(el("ul",{},...docsByType[sel.value].map(x => el("li",{},x))));
}
sel.onchange = showDocs; showDocs();
$("#joinForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#joinStatus").textContent = e.target.checkValidity()
    ? "Demo only: nothing was sent. The live site would now ask you to upload the documents listed above."
    : "Fill in your name, email and postcode.";
});
renderChips(); render();
