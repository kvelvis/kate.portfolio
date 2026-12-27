/* Cube clinic admin: one week (Mon–Sat) as a timetable, 10:00–19:00 */
(function () {
  var A = window.ADMIN, t = A.t;
  var $ = function (s) { return document.querySelector(s); };
  var q = new URLSearchParams(location.search).get("date");
  var mon = A.monday(q ? A.fromIso(q) : A.workday(A.now));
  var OPEN = 10, ROWS = 9;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function hourPx() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hour")) || 60; }

  function render() {
    var H = hourPx(), grid = $("#grid"); grid.textContent = "";
    var sat = A.addDays(mon, 5);
    $("#weekLabel").textContent = A.dayMonth(mon) + " – " + A.dayMonth(sat);
    var thisMon = A.monday(A.workday(A.now));
    $("#thisWeek").disabled = A.iso(mon) === A.iso(thisMon);

    var times = el("div", "cal__times");
    for (var h = OPEN; h < OPEN + ROWS; h++) times.appendChild(el("div", "num", h + ":00"));
    grid.appendChild(times);

    var from = A.iso(mon), to = A.iso(sat), count = 0, wait = 0, closed = [];
    for (var i = 0; i < 6; i++) {
      var d = A.addDays(mon, i), key = A.iso(d), hrs = A.hours(d), hol = A.HOLIDAYS[key];
      var isToday = key === A.iso(A.now);
      var col = el("div", "day" + (isToday ? " is-today" : ""));
      var head = el("div", "day__head");
      head.appendChild(el("b", "num", (d.getMonth() + 1) + "." + d.getDate()));
      head.appendChild(el("span", null, t(A.WD[d.getDay()][0], A.WD[d.getDay()][1])));
      if (isToday) head.appendChild(el("em", null, t("오늘", "Today")));
      col.appendChild(head);
      var body = el("div", "day__body");
      if (!hrs) {
        var off = el("div", "day__off day__off--hol"); off.style.top = 0; off.style.bottom = 0;
        off.textContent = hol ? t(hol[0] + " 휴진", hol[1] + " · closed") : t("휴진", "Closed");
        if (hol) closed.push(t(A.dayMonth(d) + " " + hol[0] + " 휴진", A.dayMonth(d) + " closed for " + hol[1]));
        body.appendChild(off);
      } else if (hrs[1] < OPEN + ROWS) {
        var late = el("div", "day__off", t("진료 종료", "Closed"));
        late.style.top = (hrs[1] - OPEN) * H + "px"; late.style.bottom = 0;
        body.appendChild(late);
      }
      A.all.filter(function (b) { return b.date === key && b.status !== "cancel"; }).forEach(function (b) {
        var s = A.statusOf(b); count++; if (s === "wait") wait++;
        var a = el("a", "ev ev--" + (s === "wait" ? "w" : b.kind) + (b.dur <= .5 ? " ev--short" : ""));
        a.href = "bookings.html?id=" + b.id;
        a.style.top = (b.s - OPEN) * H + 2 + "px"; a.style.height = b.dur * H - 4 + "px";
        if (s === "visited") a.classList.add("is-past");
        if (s === "noshow") a.classList.add("is-noshow");
        var st = A.STATUS[s];
        a.setAttribute("aria-label", A.dateShort(d) + " " + A.clock(b.s) + "–" + A.clock(b.s + b.dur) + ", " + b.proc + ", " + b.name + ", " + t(st[0], st[1]));
        var name = b.proc.split(" · ").pop();
        a.appendChild(el("b", null, name.charAt(0).toUpperCase() + name.slice(1)));
        a.appendChild(el("span", null, A.clock(b.s) + " · " + b.name + (s === "stop" ? t(" · 취소 요청", " · cancel?") : s === "noshow" ? t(" · 노쇼", " · no-show") : "")));
        body.appendChild(a);
      });
      if (isToday) {
        var mins = A.now.getHours() + A.now.getMinutes() / 60;
        if (hrs && mins >= OPEN && mins <= hrs[1]) { var n = el("div", "now"); n.style.top = (mins - OPEN) * H + "px"; n.setAttribute("aria-hidden", "true"); body.appendChild(n); }
      }
      col.appendChild(body);
      grid.appendChild(col);
    }
    $("#weekSum").textContent = t("이번 주 예약 " + count + "건 · 확인 대기 " + wait + "건", count + " bookings this week · " + wait + " to confirm") + (closed.length ? " · " + closed.join(", ") : "");
    $("#toList").href = "bookings.html?date=" + A.iso(A.workday(mon) < A.addDays(mon, 6) && A.iso(mon) !== A.iso(thisMon) ? A.workday(mon) : A.workday(A.now));
    var u = new URL(location.href); u.searchParams.set("date", from); history.replaceState(null, "", u);
  }

  $("#prevWeek").addEventListener("click", function () { mon = A.addDays(mon, -7); render(); });
  $("#nextWeek").addEventListener("click", function () { mon = A.addDays(mon, 7); render(); });
  $("#thisWeek").addEventListener("click", function () { mon = A.monday(A.workday(A.now)); render(); });
  render();
})();
