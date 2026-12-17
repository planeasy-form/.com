(function () {
  "use strict";

  // PlanEasy WhatsApp number with country code, no + or spaces.
  var ADMIN_WA = "919179003882";
  var TOTAL = 6;
  var TITLES = ["Event details", "Contact details", "Services required", "Event budget", "Inspiration and references", "Review and submit"];
  var SLOTS = ["decor", "stage", "closeup", "thumb-1", "thumb-2", "thumb-3"];

  // fx = [ [symbol, animation], ... ]. "line" draws a thin moving line instead of a symbol.
  var THEMES = {
    "birthday": { name: "Birthday", icon: "🎂", desc: "Cakes, balloons and confetti", title: "Let's Make Your Birthday Unforgettable!", lead: "Balloon arches, a dreamy cake table and sparkle in every corner.",
      fx: [["🎈","float-up"],["🎊","fall"],["✨","twinkle"],["🕯️","twinkle"]],
      decos: ["Balloon Arch","Theme Backdrop","Cake Table","Welcome Board","Number Decoration","Photo Corner"], insp: ["Pastel dream","Princess party","Superhero","Jungle safari","Black & gold"] },
    "first-birthday": { name: "First Birthday", icon: "🧸", desc: "A cute first milestone", title: "Celebrate Their First Big Milestone!", lead: "Pastel balloons, teddy bears and a big shining number one.",
      fx: [["🎈","float-up"],["⭐","twinkle"],["🎊","fall"]],
      decos: ["Pastel Balloon Arch","Number 1 Backdrop","Teddy Bear Decoration","First Birthday Cake","Balloon Bouquet","Baby Table Setup"], insp: ["Teddy bear picnic","Little prince","Little princess","ONEderland","Rainbow"] },
    "anniversary": { name: "Anniversary", icon: "🌹", desc: "Roses, candles and romance", title: "Celebrate Love, Beautifully.", lead: "Red roses, candlelight and a setting made for the two of you.",
      fx: [["🌹","fall"],["✨","twinkle"],["🌹","fall"]],
      decos: ["Rose Decoration","Anniversary Backdrop","Heart Balloons","Candlelight Setup","Balloon Decoration","Romantic Room Decoration"], insp: ["Classic red roses","Rose gold","25th silver","50th golden","Candlelit dinner"] },
    "surprise": { name: "Surprise Decoration", icon: "🎁", desc: "A reveal they won't forget", title: "Make Their Surprise Unforgettable.", lead: "Petal pathways, glowing candles and a moment worth gasping for.",
      fx: [["💖","float-up"],["✨","twinkle"],["🌸","fall"]],
      decos: ["Rose Petal Pathway","Romantic Backdrop","LED Candles","Heart Balloons","Balloon Decoration","Surprise Gift Table"], insp: ["Proposal","Room surprise","Terrace date","Car boot surprise","Memory wall"] },
    "baby-shower": { name: "Baby Shower", icon: "🍼", desc: "Soft, elegant and adorable", title: "A Beautiful Celebration for a New Beginning.", lead: "Soft pastels, florals and little details for the mom-to-be.",
      fx: [["☁️","drift"],["⭐","twinkle"],["🎈","float-up"]],
      decos: ["Balloon Decoration","Floral Decoration","Teddy Bear Setup","Baby Shower Backdrop","Cake Table","Welcome Baby Signage"], insp: ["Godh bharai","Peach florals","Oh baby","Twinkle little star","Garden party"] },
    "welcome-baby": { name: "Welcome Baby", icon: "👶", desc: "A heartwarming homecoming", title: "Welcome Little One!", lead: "A premium homecoming setup to remember their very first day home.",
      fx: [["☁️","drift"],["⭐","twinkle"],["✨","twinkle"]],
      decos: ["Teddy Bear Setup","Name Reveal Setup","Baby Blocks","Welcome Board","Balloon Arch","Flower Decoration"], insp: ["It's a girl","It's a boy","Twins","Moon and stars","Teddy theme"] },
    "engagement": { name: "Engagement", icon: "💍", desc: "Ring ceremony, done right", title: "Begin Your Forever Beautifully.", lead: "Ivory, blush and gold for the day you say yes to forever.",
      fx: [["✨","twinkle"],["🌸","fall"],["✨","twinkle"]],
      decos: ["Entrance Decoration","Ring Ceremony Backdrop","Couple Stage Setup","Floral Decoration","Luxury Seating","Fairy Lighting"], insp: ["Ivory & gold","Blush florals","Garden ceremony","Royal","Minimal luxe"] },
    "wedding": { name: "Wedding", icon: "💐", desc: "Royal, traditional-modern", title: "Let's Create Your Dream Wedding.", lead: "Mandaps, floral stages and warm golden light for your big day.",
      fx: [["🌸","fall"],["✨","twinkle"],["🏵️","fall"]],
      decos: ["Mandap Decoration","Floral Stage","Couple Seating","Entrance Decoration","Lighting","Photo Booth"], insp: ["Royal Rajasthani","Traditional marigold","Modern pastel","Haldi & mehendi","Sangeet night"] },
    "corporate": { name: "Corporate Event", icon: "📊", desc: "Conferences and launches", title: "Plan Your Next Corporate Event.", lead: "Professional stages, LED backdrops and event setups that represent your brand.",
      fx: [["","line"],["","line"],["◇","twinkle"]],
      decos: ["Product Launch Setup","LED Backdrop","Branding Panels","Conference Stage","Exhibition Booth","Registration Desk"], insp: ["Conference","Product launch","Award night","Exhibition","Networking evening"] },
    "other": { name: "Other Events", icon: "✨", desc: "Tent, catering or anything custom", title: "Tell Us What You're Celebrating.", lead: "Describe your event and our team will design the setup around it.",
      fx: [["✨","twinkle"],["✨","twinkle"]],
      decos: ["Catering Setup","Custom Backdrop","Candle Decoration","Lighting","Tent & Seating","Flower Decoration"], insp: ["Festival","House warming","Farewell","College event","Religious function"] }
  };
  var DEFAULT = { icon: "✨", title: "Let's Plan Your Perfect Event", lead: "Choose your event below and watch this page transform for your celebration.", fx: THEMES.other.fx };
  var PALETTES = [
    ["Theme default", "", ""], ["Gold & White", "#c9a35b", "#fffaf0"], ["Pink & Lavender", "#e58bb1", "#b9a0e0"],
    ["Red & Cream", "#b5172f", "#f7ead9"], ["Blue & Silver", "#3f6f9f", "#cfd8e3"], ["Peach & Mint", "#f4a58a", "#a8dcc9"],
    ["Green & Gold", "#3f6b4a", "#c9a35b"], ["Black & Gold", "#111111", "#c9a35b"], ["Multicolour", "#e94f64", "#f2b134"]
  ];
  var SETTINGS = ["Indoor", "Outdoor", "Indoor + Outdoor"];
  var CONTACT = ["Call", "WhatsApp", "Email"];
  var SERVICES = ["Stage decoration", "Balloon decoration", "Flower decoration", "Entrance decoration", "Photography", "Catering", "Sound & lighting", "Tent & seating"];
  var STYLES = ["Floral", "Royal / Traditional", "Minimal & Modern", "Cartoon / Kids", "Boho", "Rustic", "Neon / Party", "Not sure, suggest one"];
  var DECO_TYPES = ["Balloon", "Flower", "Fabric & Draping", "Backdrop & Props", "Mixed"];
  var BUDGETS = ["Below ₹5,000", "₹5,000–₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Custom budget"];

  function $(id) { return document.getElementById(id); }
  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { n[k] = props[k]; });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function val(id) { return $(id).value.trim(); }
  function radio(name) { var e = document.querySelector('input[name="' + name + '"]:checked'); return e ? e.value : ""; }
  function checkedVals(name) { return Array.prototype.map.call(document.querySelectorAll('input[name="' + name + '"]:checked'), function (e) { return e.value; }); }
  function img(slug, file) { return "assets/" + slug + "/" + file + ".webp"; }

  function buildGroup(id, name, type, options) {
    var box = $(id);
    box.textContent = "";
    options.forEach(function (text) {
      box.appendChild(el("label", { className: "chip" }, [el("input", { type: type, name: name, value: text }), el("span", { textContent: text })]));
    });
  }
  buildGroup("g-setting", "setting", "radio", SETTINGS);
  buildGroup("g-contact", "contact", "radio", CONTACT);
  buildGroup("g-services", "services", "checkbox", SERVICES);
  buildGroup("g-style", "style", "radio", STYLES);
  buildGroup("g-decoType", "decoType", "radio", DECO_TYPES);
  buildGroup("g-budget", "budget", "radio", BUDGETS);

  Object.keys(THEMES).forEach(function (slug) {
    var t = THEMES[slug];
    $("g-category").appendChild(el("label", { className: "cat" }, [
      el("input", { type: "radio", name: "category", value: slug }),
      el("span", {}, [el("img", { src: img(slug, "hero"), alt: "", loading: "lazy", width: 1600, height: 900 }), el("b", { textContent: t.icon + " " + t.name }), el("small", { textContent: t.desc })])
    ]));
  });
  PALETTES.forEach(function (p, i) {
    var sw = el("i");
    sw.style.background = p[1] ? "linear-gradient(135deg," + p[1] + " 50%," + p[2] + " 50%)" : "linear-gradient(135deg,var(--accent) 50%,var(--tint) 50%)";
    $("g-palette").appendChild(el("label", { className: "pal" }, [
      el("input", { type: "radio", name: "palette", value: p[0], checked: i === 0 }), el("span", {}, [sw, document.createTextNode(p[0])])
    ]));
  });

  // Choices are remembered per category, so switching events and coming back keeps them.
  var picks = {}, slug = "";

  function setHero(s) {
    var box = $("heroImgs");
    var im = el("img", { src: img(s, "hero"), alt: "" });
    box.appendChild(im);
    var show = function () {
      void im.offsetWidth;
      im.classList.add("on");
      setTimeout(function () { while (box.lastChild === im && box.children.length > 1) box.removeChild(box.firstChild); }, 1200);
    };
    if (im.decode) im.decode().then(show, show); else show();
  }

  function setFx(list) {
    var box = $("fx");
    box.textContent = "";
    var n = window.innerWidth < 700 ? 8 : 14;
    for (var i = 0; i < n; i++) {
      var f = list[i % list.length], p = el("i", { textContent: f[0] });
      if (f[1] === "line") p.className = "ln";
      var dur = f[1] === "twinkle" ? 3 + Math.random() * 4 : 13 + Math.random() * 12;
      p.style.cssText = "--anim:" + f[1] + ";--dur:" + dur + "s;--delay:" + (-Math.random() * dur) + "s;font-size:" + (14 + Math.random() * 16) + "px;";
      p.style.left = (f[1] === "drift" ? 0 : Math.random() * 94) + "%";
      p.style.top = (f[1] === "float-up" || f[1] === "fall" ? 0 : Math.random() * 92) + "%";
      box.appendChild(p);
    }
  }

  function savePicks() {
    if (slug) picks[slug] = { decos: checkedVals("decos"), insp: radio("inspiration") };
  }

  function applyTheme(s) {
    savePicks();
    slug = s;
    var t = THEMES[s] || DEFAULT, key = THEMES[s] ? s : "other";
    document.body.dataset.theme = key;
    $("heroIcon").textContent = t.icon;
    ["heroTitle", "heroLead"].forEach(function (id) {
      var n = $(id);
      n.textContent = id === "heroTitle" ? t.title : t.lead;
      n.style.animation = "none"; void n.offsetWidth; n.style.animation = "";
    });
    setHero(key);
    setFx(t.fx);
    var th = THEMES[key], box = $("g-decos"), saved = picks[key] || { decos: [], insp: "" };
    box.textContent = "";
    th.decos.forEach(function (name, i) {
      box.appendChild(el("label", { className: "deco" }, [
        el("input", { type: "checkbox", name: "decos", value: name, checked: saved.decos.indexOf(name) > -1 }),
        el("span", {}, [el("img", { src: img(key, SLOTS[i]), alt: "", loading: "lazy" }), el("b", { textContent: name })])
      ]));
    });
    buildGroup("g-inspiration", "inspiration", "radio", th.insp);
    Array.prototype.forEach.call(document.querySelectorAll('input[name="inspiration"]'), function (r) { r.checked = r.value === saved.insp; });
    $("decoLabel").textContent = th.name + " decoration options";
    $("otherReqLabel").textContent = s === "other" ? "Describe your event and requirements" : "Other requirements";
    renderPreview();
  }

  function renderPreview() {
    var key = THEMES[slug] ? slug : "other", t = THEMES[key], sel = checkedVals("decos");
    var files = ["hero"].concat(sel.map(function (n) { return SLOTS[t.decos.indexOf(n)]; }));
    if (!sel.length) files = ["hero", "stage", "closeup", "decor"];
    var grid = $("pvGrid");
    grid.textContent = "";
    files.forEach(function (f) { grid.appendChild(el("img", { src: img(key, f), alt: t.name + " inspiration", loading: "lazy" })); });
    var lines = [t.icon + " " + t.name];
    [["Decorations", sel.join(", ")], ["Style", radio("style")], ["Decoration type", radio("decoType")], ["Palette", palette()], ["Inspiration", radio("inspiration")], ["Custom theme", val("customTheme")]]
      .forEach(function (r) { if (r[1]) lines.push(r[0] + ": " + r[1]); });
    $("pvText").textContent = lines.join("\n");
  }

  function palette() {
    var p = radio("palette"), out = p === "Theme default" ? [] : [p];
    if (val("colourOther")) out.push(val("colourOther"));
    return out.join(", ");
  }
  function applyPalette() {
    var p = PALETTES.filter(function (x) { return x[0] === radio("palette"); })[0];
    var pv = document.querySelector(".preview");
    pv.style.backgroundImage = p && p[1] ? "linear-gradient(135deg," + p[1] + "26," + p[2] + "40)" : "";
    pv.style.borderColor = p && p[1] ? p[1] : "";
  }

  $("enquiryForm").addEventListener("change", function (ev) {
    var n = ev.target.name;
    if (n === "category") applyTheme(ev.target.value);
    else if (["decos", "style", "decoType", "palette", "inspiration"].indexOf(n) > -1) { applyPalette(); renderPreview(); }
    if (n === "budget") $("customWrap").hidden = radio("budget") !== "Custom budget";
  });
  ["customTheme", "colourOther"].forEach(function (id) { $(id).addEventListener("input", renderPreview); });
  // clear a field's error as soon as the customer fixes it
  ["input", "change"].forEach(function (type) {
    $("enquiryForm").addEventListener(type, function (ev) {
      var f = ev.target.closest(".field");
      if (!f) return;
      f.classList.remove("invalid");
      ev.target.removeAttribute("aria-invalid");
      var e = f.querySelector(".err");
      if (e) e.hidden = true;
    });
  });

  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function fmtDate(s) {
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }
  function fmtTime(s) {
    var p = s.split(":"), h = +p[0], ap = h >= 12 ? "PM" : "AM";
    return (h % 12 || 12) + ":" + p[1] + " " + ap;
  }
  function cleanPhone(s) {
    var d = String(s).replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function showPhone(d) { return "+91 " + d.slice(0, 5) + " " + d.slice(5); }

  $("eventDate").min = todayStr();
  var waSame = $("waSame");
  $("mobile").addEventListener("input", function () { if (waSame.checked) $("whatsapp").value = $("mobile").value; });
  $("mobile").addEventListener("blur", function () { this.value = cleanPhone(this.value) || this.value; if (waSame.checked) $("whatsapp").value = this.value; });
  $("whatsapp").addEventListener("input", function () { if ($("whatsapp").value !== $("mobile").value) waSame.checked = false; });
  $("whatsapp").addEventListener("blur", function () { this.value = cleanPhone(this.value) || this.value; });
  waSame.addEventListener("change", function () { if (waSame.checked) $("whatsapp").value = $("mobile").value; });

  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var current = 1;

  function clearErrors(stepEl) {
    stepEl.querySelectorAll(".err").forEach(function (e) { e.hidden = true; e.textContent = ""; });
    stepEl.querySelectorAll(".invalid").forEach(function (e) { e.classList.remove("invalid"); });
    stepEl.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
  }

  function validate(step) {
    var errs = [];
    function add(key, msg, sel) { errs.push({ key: key, msg: msg, sel: sel || ("#" + key) }); }
    var mobileRe = /^[6-9]\d{9}$/;
    if (step === 1) {
      if (!radio("category")) add("category", "Please choose an event category.", "#g-category input");
      var d = val("eventDate");
      if (!d) add("eventDate", "Please choose the event date.");
      else if (d < todayStr()) add("eventDate", "This date has already passed. Please choose today or a later date.");
      if (!val("eventTime")) add("eventTime", "Please choose the event time.");
      if (val("venue").length < 2) add("venue", "Please enter the venue name.");
      if (val("address").length < 10) add("address", "Please enter the complete address (at least 10 characters).");
      if (val("city").length < 2) add("city", "Please enter the city.");
      var g = parseInt($("guests").value, 10);
      if (!g || g < 1) add("guests", "Please enter the approximate number of guests.");
      else if (g > 10000) add("guests", "For more than 10,000 guests, please contact us directly.");
      if (!radio("setting")) add("setting", "Please choose indoor, outdoor or both.", "#g-setting input");
    }
    if (step === 2) {
      if (val("name").length < 2) add("name", "Please enter your full name.");
      if (!mobileRe.test(cleanPhone($("mobile").value))) add("mobile", "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.");
      if (!mobileRe.test(cleanPhone($("whatsapp").value))) add("whatsapp", "Enter a valid 10-digit WhatsApp number.");
      var em = val("email");
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) add("email", "Enter a valid email address or leave this empty.");
      if (!radio("contact")) add("contact", "Please choose how you'd like us to contact you.", "#g-contact input");
    }
    if (step === 3 && !checkedVals("services").length) add("services", "Please choose at least one service.", "#g-services input");
    if (step === 4) {
      var b = radio("budget");
      if (!b) add("budget", "Please choose a budget range.", "#g-budget input");
      else if (b === "Custom budget" && !(parseInt($("customBudget").value, 10) > 0)) add("customBudget", "Please enter your budget in rupees.");
    }
    if (step === 5) {
      var lines = $("links").value.split(/\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (lines.some(function (s) { return !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(s); })) add("links", "Enter one full link per line, for example https://pin.it/abc123");
    }
    if (step === 6 && !$("consent").checked) add("consent", "Please tick this box to continue.");
    return errs;
  }

  function showErrors(stepEl, errs) {
    clearErrors(stepEl);
    errs.forEach(function (e) {
      var p = $("err-" + e.key);
      if (p) { p.textContent = e.msg; p.hidden = false; }
      var t = stepEl.querySelector(e.sel);
      if (t) {
        var f = t.closest(".field");
        if (f) f.classList.add("invalid");
        t.setAttribute("aria-invalid", "true");
      }
    });
    var first = stepEl.querySelector(errs[0].sel);
    if (first) first.focus();
  }

  function collect() {
    var budget = radio("budget");
    if (budget === "Custom budget") budget = "Custom: ₹" + Number(parseInt($("customBudget").value, 10)).toLocaleString("en-IN");
    var c = radio("category");
    return {
      category: c ? THEMES[c].name : "", date: val("eventDate"), time: val("eventTime"),
      venue: val("venue"), address: val("address"), city: val("city"),
      setting: radio("setting"), guests: parseInt($("guests").value, 10),
      name: val("name"), mobile: cleanPhone($("mobile").value), whatsapp: cleanPhone($("whatsapp").value),
      email: val("email"), contact: radio("contact"),
      decos: checkedVals("decos"), services: checkedVals("services"), style: radio("style"), decoType: radio("decoType"),
      colours: palette(), inspiration: radio("inspiration"), customTheme: val("customTheme"),
      otherReq: val("otherReq"), budget: budget, links: val("links"), notes: val("notes")
    };
  }

  function sections(d) {
    return [
      { step: 1, title: "Event", rows: [["Category", d.category], ["Date", d.date ? fmtDate(d.date) : ""], ["Time", d.time ? fmtTime(d.time) : ""], ["Venue", d.venue], ["Address", d.address], ["City", d.city], ["Setting", d.setting], ["Guests", d.guests ? String(d.guests) : ""]] },
      { step: 2, title: "Contact", rows: [["Name", d.name], ["Mobile", d.mobile ? showPhone(d.mobile) : ""], ["WhatsApp", d.whatsapp ? showPhone(d.whatsapp) : ""], ["Email", d.email], ["Preferred contact", d.contact]] },
      { step: 3, title: "Services and theme", rows: [["Selected decorations", d.decos.join(", ")], ["Services", d.services.join(", ")], ["Decoration style", d.style], ["Decoration type", d.decoType], ["Colour palette", d.colours], ["Theme inspiration", d.inspiration], ["Custom theme", d.customTheme], ["Other requirements", d.otherReq]] },
      { step: 4, title: "Budget", rows: [["Budget", d.budget]] },
      { step: 5, title: "References", rows: [["Reference links", d.links], ["Additional instructions", d.notes]] }
    ];
  }

  function renderSummary() {
    var box = $("summary");
    box.textContent = "";
    sections(collect()).forEach(function (s) {
      var edit = el("button", { type: "button", className: "linkbtn", textContent: "Edit" });
      edit.setAttribute("aria-label", "Edit " + s.title);
      edit.addEventListener("click", function () { go(s.step); });
      var dl = el("dl");
      s.rows.forEach(function (r) {
        dl.appendChild(el("div", {}, [el("dt", { textContent: r[0] }), el("dd", { textContent: r[1] || "Not provided" })]));
      });
      box.appendChild(el("div", { className: "sum" }, [el("div", { className: "sum-head" }, [el("h3", { textContent: s.title }), edit]), dl]));
    });
  }

  function go(n, initial) {
    var back = n < current;
    current = n;
    steps.forEach(function (s) { s.classList.toggle("back", back); s.hidden = Number(s.dataset.step) !== n; });
    Array.prototype.forEach.call($("dots").children, function (d, i) { d.className = i + 1 < n ? "done" : (i + 1 === n ? "now" : ""); });
    $("bar").style.width = (n / TOTAL * 100) + "%";
    $("stepMeta").textContent = "Step " + n + " of " + TOTAL + " · " + TITLES[n - 1];
    $("backBtn").hidden = n === 1;
    $("nextBtn").textContent = n === TOTAL ? "Create my enquiry" : "Next";
    if (n === TOTAL) renderSummary();
    if (n === 3) renderPreview();
    if (initial) return;
    window.scrollTo(0, $("enquiryForm").getBoundingClientRect().top + window.pageYOffset - 12);
    steps[n - 1].querySelector("h2").focus({ preventScroll: true });
  }

  $("backBtn").addEventListener("click", function () { if (current > 1) go(current - 1); });
  $("enquiryForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var stepEl = steps[current - 1], errs = validate(current);
    if (errs.length) { showErrors(stepEl, errs); return; }
    clearErrors(stepEl);
    if (current < TOTAL) { go(current + 1); return; }
    for (var s = 1; s < TOTAL; s++) {
      var e2 = validate(s);
      if (e2.length) { go(s); showErrors(steps[s - 1], e2); return; }
    }
    finish();
  });

  function makeId() {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", d = new Date();
    var out = "PE-" + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + "-";
    for (var i = 0; i < 4; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return out;
  }
  function buildMessage(id, d) {
    var lines = ["*PlanEasy Events: New Enquiry*", "(This is an enquiry, not a confirmed booking)", "Enquiry ID: " + id, ""];
    sections(d).forEach(function (s) {
      lines.push("*" + s.title + "*");
      s.rows.forEach(function (r) { if (r[1]) lines.push(r[0] + ": " + r[1]); });
      lines.push("");
    });
    lines.push("Consent: PlanEasy may contact me about this enquiry.");
    return lines.join("\n");
  }
  function finish() {
    var d = collect();
    var sig = d.mobile + "|" + d.date + "|" + d.category, id = "", reused = false;
    try {
      var last = JSON.parse(localStorage.getItem("planeasy_last") || "null");
      if (last && last.sig === sig && Date.now() - last.t < 86400000) { id = last.id; reused = true; }
    } catch (e) {}
    if (!id) {
      id = makeId();
      try { localStorage.setItem("planeasy_last", JSON.stringify({ sig: sig, id: id, t: Date.now() })); } catch (e) {}
    }
    var msg = buildMessage(id, d);
    $("successId").textContent = id;
    $("dupNote").hidden = !reused;
    $("msgPreview").textContent = msg;
    $("waBtn").href = "https://wa.me/" + ADMIN_WA + "?text=" + encodeURIComponent(msg);
    $("copyStatus").textContent = "";
    $("enquiryForm").hidden = true;
    $("success").hidden = false;
    window.scrollTo(0, $("success").getBoundingClientRect().top + window.pageYOffset - 12);
    $("successTitle").focus({ preventScroll: true });
  }

  $("copyBtn").addEventListener("click", function () {
    var msg = $("msgPreview").textContent, status = $("copyStatus");
    function ok() { status.style.color = "var(--ok)"; status.textContent = "Enquiry copied. Paste it into WhatsApp."; }
    function fail() { status.style.color = "var(--err)"; status.textContent = "Couldn't copy. Select the message below and copy it yourself."; }
    function fallback() {
      $("msgDetails").open = true;
      try {
        var r = document.createRange();
        r.selectNodeContents($("msgPreview"));
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        if (document.execCommand("copy")) ok(); else fail();
      } catch (e) { fail(); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(ok, fallback);
    else fallback();
  });

  $("againBtn").addEventListener("click", function () {
    $("enquiryForm").reset();
    picks = {}; slug = "";
    applyTheme(""); slug = ""; picks = {};
    applyPalette();
    $("customWrap").hidden = true;
    $("success").hidden = true;
    $("enquiryForm").hidden = false;
    $("eventDate").min = todayStr();
    current = 1;
    go(1);
  });

  document.addEventListener("visibilitychange", function () { document.documentElement.classList.toggle("paused", document.hidden); });
  applyTheme(""); slug = "";
  go(1, true);
})();
