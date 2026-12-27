/*
  Cube clinic admin: demo bookings shared by the list (index.html) and the week calendar (calendar.html).
  Bookings are made for the weeks around today, so the demo is never out of date.
  Changes (confirm, cancel, a new time, a memo) stay in this browser (localStorage).
*/
(function () {
  var EN = window.I18N_LANG === "en";
  var t = function (ko, en) { return EN ? en : ko; };

  // the clinic site's opening hours and holidays (../index.html)
  var HOURS = { 1: [10, 19], 2: [10, 19], 3: [10, 19], 4: [10, 19], 5: [10, 19], 6: [10, 16] };
  var HOLIDAYS = {
    "2026-01-01": ["신정", "New Year's Day"], "2026-02-16": ["설날", "Seollal"], "2026-02-17": ["설날", "Seollal"], "2026-02-18": ["설날", "Seollal"],
    "2026-03-02": ["대체공휴일", "Substitute holiday"], "2026-05-05": ["어린이날", "Children's Day"], "2026-05-25": ["대체공휴일", "Substitute holiday"],
    "2026-06-03": ["지방선거", "Election day"], "2026-08-17": ["대체공휴일", "Substitute holiday"], "2026-09-24": ["추석", "Chuseok"],
    "2026-09-25": ["추석", "Chuseok"], "2026-09-26": ["추석", "Chuseok"], "2026-10-05": ["대체공휴일", "Substitute holiday"],
    "2026-10-09": ["한글날", "Hangul Day"], "2026-12-25": ["성탄절", "Christmas"], "2027-01-01": ["신정", "New Year's Day"],
    "2027-02-06": ["설날", "Seollal"], "2027-02-08": ["설날", "Seollal"], "2027-02-09": ["대체공휴일", "Substitute holiday"],
    "2027-03-01": ["삼일절", "Independence Movement Day"], "2027-05-05": ["어린이날", "Children's Day"], "2027-05-13": ["부처님오신날", "Buddha's Birthday"],
    "2027-08-16": ["대체공휴일", "Substitute holiday"], "2027-09-14": ["추석", "Chuseok"], "2027-09-15": ["추석", "Chuseok"],
    "2027-09-16": ["추석", "Chuseok"], "2027-10-04": ["대체공휴일", "Substitute holiday"], "2027-10-11": ["대체공휴일", "Substitute holiday"],
    "2027-12-27": ["대체공휴일", "Substitute holiday"]
  };

  // kind: s surgery, p treatment, c consultation. status: wait (new from the site), ok (confirmed), stop (asked to cancel)
  // [start, hours, kind, procedure ko, en, name ko, en, site language, phone, contact, status]
  var P = {
    ssang: ["눈 성형 · 쌍꺼풀", "Eye surgery · double eyelid"], maeh: ["눈 성형 · 눈매교정", "Eye surgery · ptosis correction"],
    trim: ["눈 성형 · 트임", "Eye surgery · canthoplasty"], nose: ["코 성형", "Nose surgery"], nosetip: ["코 성형 · 코끝", "Nose surgery · tip"],
    botox: ["주름 성형 · 보툴리눔 톡신", "Wrinkles · botulinum toxin"], filler: ["주름 성형 · 필러", "Wrinkles · filler"],
    chin: ["쁘띠 성형 · 턱끝 필러", "Petit · chin filler"], lip: ["쁘띠 성형 · 입술 필러", "Petit · lip filler"],
    bridge: ["쁘띠 성형 · 콧대 필러", "Petit · nose bridge filler"], cyst: ["피부양성종양 · 표피낭종", "Benign skin tumour · epidermal cyst"],
    lipoma: ["피부양성종양 · 지방종", "Benign skin tumour · lipoma"], tone: ["레이저 · 톤", "Laser · tone"], tex: ["레이저 · 결", "Laser · texture"],
    lift: ["레이저 · 탄력", "Laser · firmness"], acne: ["여드름 · 흔적", "Acne · scars"],
    cEye: ["눈 성형 상담", "Eye surgery consultation"], cNose: ["코 성형 상담", "Nose surgery consultation"], cPetit: ["쁘띠 성형 상담", "Petit consultation"]
  };
  var DAYS = [
    [[10, 1.5, "s", "ssang", "이*서", "Lee S.", "KO", "010-2741-6630", "phone", "ok"],
     [11.5, .5, "p", "botox", "이*준", "Lee J.", "KO", "010-5512-1047", "kakao", "ok"],
     [13, 1, "c", "cNose", "김*연", "Kim Y.", "KO", "010-3308-5821", "phone", "wait"],
     [14, .5, "p", "lip", "Yuki T.", "Yuki T.", "EN", "+81 90 4418 7763", "whatsapp", "wait"],
     [15, .5, "p", "tone", "박*희", "Park H.", "KO", "010-9024-3392", "kakao", "ok"],
     [16.5, 1, "s", "cyst", "정*우", "Jung W.", "KO", "010-6620-8810", "phone", "wait"],
     [18.5, .5, "c", "cEye", "최*아", "Choi A.", "KO", "010-7715-2064", "kakao", "stop"]],
    [[10, 2, "s", "nose", "한*민", "Han M.", "KO", "010-4187-2290", "phone", "ok"],
     [13, .5, "p", "chin", "오*린", "Oh R.", "KO", "010-2290-6402", "kakao", "ok"],
     [14, 1, "c", "cEye", "Emily R.", "Emily R.", "EN", "+1 415 555 2290", "whatsapp", "wait"],
     [16, .5, "p", "acne", "Anna K.", "Anna K.", "EN", "+7 916 555 4415", "phone", "wait"],
     [17, 1, "p", "lift", "윤*지", "Yoon J.", "KO", "010-8841-1175", "kakao", "ok"]],
    [[10.5, .5, "p", "botox", "서*호", "Seo H.", "KO", "010-3375-9008", "phone", "ok"],
     [11, 1.5, "s", "maeh", "강*은", "Kang E.", "KO", "010-6104-3317", "kakao", "ok"],
     [14, 2, "s", "nosetip", "문*아", "Moon A.", "KO", "010-2058-7741", "phone", "ok"],
     [16.5, .5, "c", "cPetit", "배*윤", "Bae Y.", "KO", "010-9931-0256", "kakao", "wait"],
     [17.5, .5, "p", "tex", "장*연", "Jang Y.", "KO", "010-4472-6608", "kakao", "ok"]],
    [[10, 1, "c", "cEye", "송*희", "Song H.", "KO", "010-5583-2147", "phone", "ok"],
     [11, .5, "p", "bridge", "임*수", "Lim S.", "KO", "010-7720-4196", "kakao", "ok"],
     [13, 1.5, "s", "trim", "백*나", "Baek N.", "KO", "010-3046-8852", "phone", "ok"],
     [15, .5, "p", "tone", "신*영", "Shin Y.", "KO", "010-8813-5530", "kakao", "wait"],
     [17, .5, "p", "filler", "Sofia M.", "Sofia M.", "EN", "+39 347 555 0182", "whatsapp", "ok"]],
    [[10, 1, "c", "cNose", "유*진", "Yoo J.", "KO", "010-2213-7790", "phone", "ok"],
     [11.5, .5, "p", "botox", "노*희", "Noh H.", "KO", "010-6648-3021", "kakao", "ok"],
     [14, 2, "s", "nose", "하*은", "Ha E.", "KO", "010-9902-1184", "phone", "ok"],
     [16.5, .5, "p", "acne", "구*민", "Koo M.", "KO", "010-4407-6653", "kakao", "wait"]],
    [[10, .5, "p", "botox", "조*현", "Cho H.", "KO", "010-5129-4470", "kakao", "ok"],
     [10.5, 1, "c", "cNose", "Mia L.", "Mia L.", "EN", "+65 8123 5567", "whatsapp", "wait"],
     [12, 1.5, "s", "lipoma", "권*우", "Kwon W.", "KO", "010-3361-9925", "phone", "ok"],
     [14, .5, "p", "lip", "남*서", "Nam S.", "KO", "010-7754-2208", "kakao", "wait"]]
  ];
  var VIA = { phone: ["전화", "Phone call"], kakao: ["카카오톡", "KakaoTalk"], whatsapp: ["WhatsApp", "WhatsApp"] };
  // "notify …": by phone, on KakaoTalk, on WhatsApp
  var VIA_BY = { phone: "by phone", kakao: "on KakaoTalk", whatsapp: "on WhatsApp" };
  var STATUS = {
    wait: ["확인 대기", "To confirm", "tag--wait"], ok: ["확정", "Confirmed", "tag--ok"], visited: ["내원", "Came in", "tag--done"],
    noshow: ["노쇼", "No-show", "tag--noshow"], stop: ["취소 요청", "Asks to cancel", "tag--stop"], cancel: ["취소", "Cancelled", "tag--done"]
  };
  var KIND = { s: ["수술", "Surgery"], p: ["시술", "Treatment"], c: ["상담", "Consultation"] };

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function fromIso(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function monday(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var w = x.getDay(); return addDays(x, w === 0 ? 1 : 1 - w); }
  function hours(d) { return HOLIDAYS[iso(d)] ? null : HOURS[d.getDay()] || null; }
  // "전화로", "카카오톡으로", "WhatsApp으로": 로 or 으로 by the last sound
  function ro(w) {
    if (/WhatsApp$/.test(w)) return w + "으로";
    var c = w.charCodeAt(w.length - 1) - 0xAC00;
    if (c < 0 || c > 11171) return w + "로";
    var jong = c % 28;
    return w + (jong && jong !== 8 ? "으로" : "로");
  }
  function clock(h) { return Math.floor(h) + ":" + (h % 1 ? "30" : "00"); }
  var WD = [["일", "Sun"], ["월", "Mon"], ["화", "Tue"], ["수", "Wed"], ["목", "Thu"], ["금", "Fri"], ["토", "Sat"]];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function dateLong(d) {
    return EN ? WD[d.getDay()][1] + ", " + MON[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear()
              : d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + WD[d.getDay()][0] + "요일";
  }
  function dateShort(d) { return EN ? WD[d.getDay()][1] + ", " + MON[d.getMonth()] + " " + d.getDate() : (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WD[d.getDay()][0] + ")"; }
  function dayMonth(d) { return EN ? MON[d.getMonth()] + " " + d.getDate() : (d.getMonth() + 1) + "월 " + d.getDate() + "일"; }

  // the working day the admin opens on: today, or the next open day
  function workday(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); for (var i = 0; i < 14 && !hours(x); i++) x = addDays(x, 1); return x; }

  var KEY = "cube-admin-v2";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var saved = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode */ } }

  // past bookings are settled (came in, some no-shows); the last two hours are left for the desk to mark;
  // new requests wait only for the coming days
  function settle(day, r, j, w) {
    var endAt = new Date(day); endAt.setMinutes((r[0] + r[1]) * 60);
    if (endAt < now) {
      if (r[9] === "stop") return "cancel";
      if (now - endAt < 2 * 36e5 && w === 0) return "ok";
      return (j + w * 3) % 9 === 4 ? "noshow" : "visited";
    }
    return r[9] === "wait" && (day - now) / 864e5 > 6 ? "ok" : r[9];
  }
  function visitsOf(phone, lang) {
    var d = +phone.slice(-1);
    return lang === "EN" ? (d === 0 ? 1 : 0) : [0, 2, 0, 1, 3, 0, 1, 4, 0, 2][d];
  }
  // the weeks around today; each week takes the template days in a different order
  var now = new Date();
  var base = monday(now);
  var all = [];
  for (var w = -3; w <= 4; w++) {
    var mon = addDays(base, w * 7);
    for (var i = 0; i < 6; i++) {
      var day = addDays(mon, i), h = hours(day);
      if (!h) continue;
      var tpl = DAYS[((i + w) % 6 + 6) % 6];
      tpl.forEach(function (r, j) {
        if (r[0] + r[1] > h[1]) return; // Saturday closes at 16:00
        var p = P[r[3]];
        all.push({
          id: iso(day).replace(/-/g, "") + "-" + j,
          date: iso(day), s: r[0], dur: r[1], kind: r[2], proc: t(p[0], p[1]),
          name: EN ? r[5] : r[4], lang: r[6], phone: r[7], via: r[8],
          // new requests wait only for the coming days; older and later ones are settled
          status: settle(day, r, j, w), verified: true,
          // patient history: 0 = first visit (초진); otherwise earlier visits and the last one
          visits: visitsOf(r[7], r[6]), lastVisit: addDays(day, -(40 + (+r[7].slice(-1)) * 9)),
          sent: addDays(day, -1 - (j % 3)), sentAt: (19 + j) % 24 + ":" + pad((j * 17) % 60)
        });
      });
    }
  }
  all.forEach(function (b) { var o = saved[b.id]; if (o) for (var k in o) b[k] = o[k]; });

  function end(b) { var d = fromIso(b.date); d.setMinutes((b.s + b.dur) * 60); return d; }
  function statusOf(b) { return b.status; }
  // the desk can mark came in / no-show from the day the admin opens on, not for later days
  function markable(b) { return b.status === "ok" && b.date <= iso(workday(now)); }
  function update(b, patch) {
    saved[b.id] = saved[b.id] || {};
    for (var k in patch) { b[k] = patch[k]; saved[b.id][k] = patch[k]; }
    save();
  }
  function waiting() { return all.filter(function (b) { return statusOf(b) === "wait" && end(b) >= now; }).length; }

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast.tm); toast.tm = setTimeout(function () { el.classList.remove("is-on"); }, 2600);
  }

  // the menu's waiting count, and today's date and time in every page's header (staff on the phone need both at a glance)
  function clockText() {
    var d = new Date();
    return { day: EN ? WD[d.getDay()][1] + ", " + MON[d.getMonth()] + " " + d.getDate() : (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WD[d.getDay()][0] + ")",
             time: pad(d.getHours()) + ":" + pad(d.getMinutes()), iso: d.toISOString() };
  }
  document.addEventListener("DOMContentLoaded", function () {
    var c = document.querySelector("[data-wait-count]");
    if (c) { var n = waiting(); c.textContent = n; c.hidden = !n; }
    var tools = document.querySelector(".tools");
    if (!tools) return;
    var box = document.createElement("time"); box.className = "clock";
    var dEl = document.createElement("span"), tEl = document.createElement("b");
    box.appendChild(dEl); box.appendChild(tEl);
    tools.insertBefore(box, tools.firstChild);
    function tick() { var c = clockText(); dEl.textContent = c.day; tEl.textContent = c.time; box.setAttribute("datetime", c.iso); }
    tick(); setInterval(tick, 15000);
  });

  window.ADMIN = {
    EN: EN, t: t, all: all, P: P, VIA: VIA, STATUS: STATUS, KIND: KIND, HOURS: HOURS, HOLIDAYS: HOLIDAYS,
    VIA_BY: VIA_BY, ro: ro, iso: iso, fromIso: fromIso, addDays: addDays, monday: monday, hours: hours, clock: clock,
    dateLong: dateLong, dateShort: dateShort, dayMonth: dayMonth, workday: workday, WD: WD,
    now: now, end: end, statusOf: statusOf, markable: markable, update: update, waiting: waiting, toast: toast
  };
})();
