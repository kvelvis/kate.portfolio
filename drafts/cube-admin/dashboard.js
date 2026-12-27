/* Cube clinic admin: the dashboard — today, requests to confirm, this week, and the last four weeks by treatment and contact */
(function () {
  var A = window.ADMIN, t = A.t;
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var live = function (b) { return b.status !== "cancel"; };

  var today = A.workday(A.now), key = A.iso(today);
  var h = A.hours(today);
  $("#todayInfo").textContent = A.dateLong(today) + (h ? " · " + t("진료 ", "Open ") + A.clock(h[0]) + "–" + A.clock(h[1]) : "");

  // numbers
  var day = A.all.filter(function (b) { return b.date === key && live(b); });
  var came = day.filter(function (b) { return b.status === "visited"; }).length, no = day.filter(function (b) { return b.status === "noshow"; }).length;
  var isToday = key === A.iso(A.now);
  if (!isToday) { $("#kTodayLabel").textContent = t("다음 진료일 예약", "Next open day"); $("#todayInfo").textContent = t("오늘은 휴진 · 다음 진료일 ", "Closed today · next open day ") + A.dateShort(today); $("#dTitle").textContent = t("다음 진료일 일정", "Next open day"); }
  $("#kToday").textContent = day.length;
  $("#kTodayNote").textContent = t("내원 " + came + " · 노쇼 " + no + " · 남은 예약 " + (day.length - came - no), "Came in " + came + " · no-show " + no + " · to come " + (day.length - came - no));
  $("#kWait").textContent = A.waiting();

  var mon = A.monday(today);
  function inWeek(m) { var a = A.iso(m), z = A.iso(A.addDays(m, 6)); return function (b) { return b.date >= a && b.date <= z && live(b); }; }
  var week = A.all.filter(inWeek(mon)), last = A.all.filter(inWeek(A.addDays(mon, -7)));
  var diff = week.length - last.length;
  $("#kWeek").textContent = week.length;
  $("#kWeekNote").textContent = t("지난주 " + last.length + "건 · ", "Last week " + last.length + " · ") + (diff === 0 ? t("같음", "same") : (diff > 0 ? "+" : "−") + Math.abs(diff));
  var abroad = week.filter(function (b) { return b.lang === "EN"; }).length;
  $("#kAbroad").textContent = week.length ? Math.round(abroad / week.length * 100) : 0;
  $("#kAbroadNote").textContent = t("이번 주 " + abroad + "건 · 영어 홈페이지 신청", abroad + " this week · booked on the English site");

  // this week by day: one hue, today marked in words under its column
  $("#wRange").textContent = A.dayMonth(mon) + " – " + A.dayMonth(A.addDays(mon, 5));
  var days = [];
  for (var i = 0; i < 6; i++) { var d = A.addDays(mon, i); days.push({ d: d, n: week.filter(function (b) { return b.date === A.iso(d); }).length, closed: !A.hours(d) }); }
  var max = Math.max.apply(null, days.map(function (x) { return x.n; }).concat([1]));
  var ol = $("#weekBars");
  days.forEach(function (x) {
    var isToday = A.iso(x.d) === key;
    var li = el("li", "col" + (isToday ? " is-today" : "") + (x.closed ? " is-closed" : ""));
    var label = A.dateShort(x.d) + ": " + (x.closed ? t("휴진", "closed") : x.n + t("건", " bookings"));
    li.tabIndex = 0; li.setAttribute("aria-label", label);
    var track = el("div", "col__track");
    var bar = el("div", "col__bar"); bar.style.height = (x.closed ? 0 : x.n / max * 100) + "%";
    var val = el("span", "col__val num", x.closed ? t("휴진", "Closed") : String(x.n));
    track.appendChild(val); track.appendChild(bar);
    li.appendChild(track);
    var lab = el("span", "col__lab"); lab.appendChild(el("b", null, t(A.WD[x.d.getDay()][0], A.WD[x.d.getDay()][1])));
    lab.appendChild(el("small", null, isToday ? t("오늘", "Today") : (x.d.getMonth() + 1) + "." + x.d.getDate()));
    li.appendChild(lab);
    var tip = el("span", "tip", label); tip.setAttribute("aria-hidden", "true"); li.appendChild(tip);
    ol.appendChild(li);
  });

  // requests to confirm, soonest first, and cancel requests
  var todo = A.all.filter(function (b) { var s = A.statusOf(b); return (s === "wait" || s === "stop") && A.end(b) >= A.now; })
    .sort(function (a, b) { return a.date === b.date ? a.s - b.s : a.date < b.date ? -1 : 1; }).slice(0, 5);
  var ul = $("#todo");
  if (!todo.length) ul.appendChild(el("li", "sub", t("확인할 신청이 없습니다.", "Nothing to confirm.")));
  todo.forEach(function (b) {
    var s = A.STATUS[A.statusOf(b)];
    var li = el("li"); var a = el("a", "todo__item"); a.href = "bookings.html?id=" + b.id;
    var who = el("span", "todo__who"); who.appendChild(el("b", null, b.name + (b.lang === "EN" ? " · EN" : ""))); who.appendChild(el("small", null, b.proc));
    a.appendChild(who);
    var when = el("span", "todo__when num", A.dateShort(A.fromIso(b.date)) + " " + A.clock(b.s)); a.appendChild(when);
    a.appendChild(el("span", "tag " + s[2], t(s[0], s[1])));
    li.appendChild(a); ul.appendChild(li);
  });

  // the last four weeks
  var from = A.iso(A.addDays(mon, -21)), to = A.iso(A.addDays(mon, 6));
  var month = A.all.filter(function (b) { return b.date >= from && b.date <= to && live(b); });
  function hbars(box, rows, total) {
    var maxN = Math.max.apply(null, rows.map(function (r) { return r[1]; }).concat([1]));
    rows.forEach(function (r) {
      var li = el("li", "hbar"); li.tabIndex = 0;
      var pct = Math.round(r[1] / total * 100);
      li.setAttribute("aria-label", r[0] + ": " + r[1] + t("건", " bookings") + ", " + pct + "%");
      li.appendChild(el("span", "hbar__lab", r[0]));
      var tr = el("span", "hbar__track"); var bar = el("span", "hbar__bar"); bar.style.width = r[1] / maxN * 100 + "%"; tr.appendChild(bar); li.appendChild(tr);
      li.appendChild(el("span", "hbar__val num", r[1] + " · " + pct + "%"));
      box.appendChild(li);
    });
  }
  var GROUP = [["눈 성형", "Eye surgery"], ["코 성형", "Nose surgery"], ["주름 성형", "Wrinkles"], ["쁘띠 성형", "Petit"], ["피부양성종양", "Benign skin tumour"], ["레이저", "Laser"], ["여드름", "Acne"]];
  var byProc = GROUP.map(function (g) {
    var name = t(g[0], g[1]);
    return [name, month.filter(function (b) { return b.proc.indexOf(name) === 0; }).length];
  }).sort(function (a, b) { return b[1] - a[1]; });
  hbars($("#procBars"), byProc, month.length);
  var byVia = Object.keys(A.VIA).map(function (k) { return [t(A.VIA[k][0], A.VIA[k][1]), month.filter(function (b) { return b.via === k; }).length]; })
    .sort(function (a, b) { return b[1] - a[1]; });
  hbars($("#viaBars"), byVia, month.length);

  // today's agenda
  var ag = $("#agenda");
  var list = day.slice().sort(function (a, b) { return a.s - b.s; });
  if (!list.length) ag.appendChild(el("li", "sub", t("오늘은 예약이 없습니다.", "No bookings today.")));
  list.forEach(function (b) {
    var s = A.statusOf(b), st = A.STATUS[s];
    var li = el("li", s === "visited" || s === "noshow" ? "is-done" : ""); var a = el("a", "agenda__item"); a.href = "bookings.html?id=" + b.id;
    a.appendChild(el("span", "agenda__time num", A.clock(b.s)));
    var who = el("span", "agenda__who"); var nm = el("span", "who__name"); nm.appendChild(el("b", null, b.name)); nm.appendChild(el("span", "hist" + (b.visits ? "" : " hist--new"), b.visits ? t("재진", "Returning") : t("초진", "First visit")));
    who.appendChild(nm); who.appendChild(el("small", null, b.proc + " · " + t(A.KIND[b.kind][0], A.KIND[b.kind][1])));
    a.appendChild(who); a.appendChild(el("span", "tag " + st[2], t(st[0], st[1])));
    li.appendChild(a); ag.appendChild(li);
  });
})();
