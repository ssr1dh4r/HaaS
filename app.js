// All data below is demo data. Replace with real providers from a backend later.
const trades = [
  {name:"Sample Electrical Co.", trade:"Electrical", area:"Harrow", rate:"£55/hr", rating:4.8, avail:"Today", about:"Rewiring, consumer units, fault finding.", proof:"NICEIC registered"},
  {name:"Sample Gas Services", trade:"Gas", area:"Pinner", rate:"£70/hr", rating:4.9, avail:"Tomorrow", about:"Boiler servicing, safety checks, repairs.", proof:"Gas Safe registered"},
  {name:"Sample Plumbing", trade:"Plumbing", area:"Wealdstone", rate:"£60/hr", rating:4.7, avail:"Today", about:"Leaks, taps, toilets, radiators.", proof:"Insured, ID checked"},
  {name:"Sample Appliance Fix", trade:"Appliance repair", area:"Harrow", rate:"£45/hr", rating:4.6, avail:"Tomorrow", about:"Washing machines, ovens, fridges, dishwashers.", proof:"Insured, ID checked"},
  {name:"Sample Sparks", trade:"Electrical", area:"Stanmore", rate:"£50/hr", rating:4.5, avail:"This week", about:"Sockets, lighting, EV charger installs.", proof:"NAPIT registered"}
];
const cooks = [
  {name:"Sample Kitchen: Aunty's Curries", cuisine:"Gujarati", area:"Harrow", price:"from £7", rating:4.9, about:"Vegetarian thalis and rotli made fresh daily.", allergens:"Contains milk, gluten, mustard"},
  {name:"Sample Kitchen: Punjabi Ghar", cuisine:"Punjabi", area:"Wealdstone", price:"from £8", rating:4.8, about:"Dal makhani, paratha, chicken curry.", allergens:"Contains milk, gluten"},
  {name:"Sample Kitchen: Dhaka Table", cuisine:"Bangladeshi", area:"Pinner", price:"from £9", rating:4.7, about:"Fish curry, bhuna, biryani on weekends.", allergens:"Contains fish, mustard"},
  {name:"Sample Kitchen: Lanka Home", cuisine:"Sri Lankan", area:"Harrow", price:"from £8", rating:4.8, about:"Kottu, string hoppers, coconut sambol.", allergens:"Contains gluten, egg"},
  {name:"Sample Kitchen: Mama Ade", cuisine:"Nigerian", area:"Stanmore", price:"from £10", rating:4.6, about:"Jollof rice, egusi, fried plantain.", allergens:"Contains fish, nuts"}
];
const soon = ["Restaurant delivery","Groceries from your supermarkets","Cleaning","Gardening","Errands and queueing"];
const docsByType = {
  "Electrician":["Photo ID","NICEIC, NAPIT or equivalent certificate","Public liability insurance","DBS check (recommended)"],
  "Gas engineer":["Photo ID","Gas Safe registration number","Public liability insurance","DBS check (recommended)"],
  "Plumber":["Photo ID","Public liability insurance","Qualification or reference","DBS check (recommended)"],
  "Appliance repair":["Photo ID","Public liability insurance","Qualification or reference"],
  "Home cook":["Photo ID","Council food business registration","Food hygiene certificate","Allergen declaration for each dish"]
};
const tradeKey = {"Electrical":"Electrician","Gas":"Gas engineer","Plumbing":"Plumber","Appliance repair":"Appliance repair"};
const $ = s => document.querySelector(s);
let tradeFilter = "all", cuisineFilter = "all";

function el(tag, attrs={}, ...kids){
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => k==="class" ? e.className=v : e.setAttribute(k,v));
  kids.forEach(k => e.append(k));
  return e;
}
function openRequest(title, whenLabel){
  $("#reqTitle").textContent = title;
  $("#reqWhenLabel").firstChild.textContent = whenLabel + " ";
  $("#reqForm").reset();
  $("#reqDialog").showModal();
}
function renderTrades(){
  const g = $("#tradeGrid"); g.replaceChildren();
  trades.filter(t => tradeFilter==="all" || t.trade===tradeFilter).forEach(t => {
    const b = el("button",{class:"btn small",type:"button"},"Request this provider");
    b.onclick = () => openRequest("Request " + t.name, "When do you need it?");
    g.append(el("article",{class:"card"},
      el("span",{class:"badge"},"✓ " + t.proof),
      el("h3",{},t.name),
      el("div",{},el("span",{class:"tag"},t.trade)),
      el("p",{},t.about),
      el("div",{class:"meta"},el("span",{},t.area + " · " + t.rate),el("span",{},"★ " + t.rating)),
      el("p",{},"Available: " + t.avail),
      b));
  });
}
function renderCooks(){
  const g = $("#cookGrid"); g.replaceChildren();
  cooks.filter(c => cuisineFilter==="all" || c.cuisine===cuisineFilter).forEach(c => {
    const b = el("button",{class:"btn small",type:"button"},"Order from this cook");
    b.onclick = () => openRequest("Order from " + c.name, "When do you want it?");
    g.append(el("article",{class:"card"},
      el("span",{class:"badge"},"✓ Council registered"),
      el("h3",{},c.name),
      el("div",{},el("span",{class:"tag"},c.cuisine)),
      el("p",{},c.about),
      el("p",{},c.allergens),
      el("div",{class:"meta"},el("span",{},c.area + " · " + c.price),el("span",{},"★ " + c.rating)),
      b));
  });
}
function renderChips(){
  const box = document.querySelector('[data-filter="cuisine"]');
  [...new Set(cooks.map(c => c.cuisine))].forEach(c => box.append(el("button",{class:"chip","data-v":c},c)));
  document.querySelectorAll(".chips").forEach(box => box.addEventListener("click", e => {
    const chip = e.target.closest(".chip"); if(!chip) return;
    box.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
    chip.classList.add("on");
    if(box.dataset.filter==="trade"){tradeFilter = chip.dataset.v; renderTrades();}
    else {cuisineFilter = chip.dataset.v; renderCooks();}
  }));
}
function renderSoon(){
  const g = $("#soonGrid");
  soon.forEach(s => {
    const b = el("button",{class:"btn small",type:"button"},"Notify me");
    const msg = el("p",{role:"status"});
    b.onclick = () => { b.disabled = true; b.textContent = "Noted"; msg.textContent = "We will count your vote for " + s + "."; };
    g.append(el("article",{class:"card"},el("h3",{},s),el("p",{},"Not available yet."),b,msg));
  });
}
function renderJoin(){
  const sel = $("#ptype");
  Object.keys(docsByType).forEach(k => sel.append(el("option",{value:k},k)));
  const show = () => {
    const d = $("#docs"); d.replaceChildren(el("strong",{},"You will need to provide:"));
    d.append(el("ul",{},...docsByType[sel.value].map(x => el("li",{},x))));
  };
  sel.onchange = show; show();
}
$("#postcodeForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#pcStatus").textContent = "Thanks. We will let you know when we launch in " + $("#pc").value.toUpperCase() + ".";
  e.target.reset();
});
$("#joinForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if(!f.checkValidity()){ $("#joinStatus").textContent = "Fill in your name, email and postcode."; return; }
  $("#joinStatus").textContent = "Demo only: nothing was sent. In the live site we would now ask you to upload the documents listed above.";
});
$("#reqForm").addEventListener("submit", e => {
  if(e.submitter && e.submitter.value==="send"){
    alert("Demo only: this request was not sent.");
  }
});
renderChips(); renderTrades(); renderCooks(); renderSoon(); renderJoin();
