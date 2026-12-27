/* Cube clinic admin: the booking list of one day, with the selected booking on the right */
(function () {
  var A = window.ADMIN, t = A.t;
  var $ = function (s) { return document.querySelector(s); };
  var params = new URLSearchParams(location.search);

  var day = A.workday(A.now);
  var filter = "all";
  var picked = null;
  var opened = params.get("id") && A.all.find(function (b) { return b.id === params.get("id"); });
  if (opened) { day = A.fromIso(opened.date); picked = opened.id; }
  else if (params.get("date")) day = A.fromIso(params.get("date"));

  var FILTERS = [["all", "전체", "All"], ["wait", "확인 대기", "To confirm"], ["ok", "확정", "Confirmed"], ["visited", "내원", "Came in"], ["noshow", "노쇼", "No-show"], ["stop", "취소 요청", "Cancel requests"], ["cancel", "취소", "Cancelled"]];
  // first visit or a returning patient
  function history(b) { return b.visits ? t("재진 " + b.visits + "회", "Returning · " + b.visits) : t("초진", "First visit"); }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function tag(b) { var s = A.STATUS[A.statusOf(b)]; return el("span", "tag " + s[2], t(s[0], s[1])); }
  function masked(p) { return p.replace(/^(\+\d+|010)[\s-](.+?)(\d{4})$/, function (m, a, mid, last) { return a + " ···· " + last; }); }
  function dayBookings() { return A.all.filter(function (b) { return b.date === A.iso(day); }).sort(function (a, b) { return a.s - b.s; }); }
  function matches(b, q) { if (!q) return true; q = q.toLowerCase(); return [b.name, b.phone, b.proc, A.VIA[b.via][0], A.VIA[b.via][1]].join(" ").toLowerCase().indexOf(q) > -1; }

  function render() {
    var list = dayBookings(), q = $("#q").value.trim();
    var h = A.hours(day), hol = A.HOLIDAYS[A.iso(day)];
    $("#dayInfo").textContent = A.dateLong(day) + " · " + (h ? t("진료 ", "Open ") + A.clock(h[0]) + "–" + A.clock(h[1]) : hol ? t(hol[0] + " 휴진", "Closed for " + hol[1]) : t("휴진", "Closed"));
    $("#dayLabel").textContent = A.dateShort(day);
    $("#toCal").href = "calendar.html?date=" + A.iso(day);

    // numbers
    var live = list.filter(function (b) { return b.status !== "cancel"; });
    var came = live.filter(function (b) { return b.status === "visited"; }).length, no = live.filter(function (b) { return b.status === "noshow"; }).length;
    $("#sDay").textContent = live.length;
    $("#sDayNote").textContent = t("내원 " + came + " · 노쇼 " + no + " · 남은 예약 " + (live.length - came - no), "Came in " + came + " · no-show " + no + " · to come " + (live.length - came - no));
    $("#sWait").textContent = A.waiting();
    var abroad = live.filter(function (b) { return b.lang === "EN"; });
    $("#sAbroad").textContent = abroad.length;
    $("#sAbroadNote").textContent = t("WhatsApp 연락 희망 ", "Prefer WhatsApp: ") + abroad.filter(function (b) { return b.via === "whatsapp"; }).length;
    var mon = A.monday(day), sun = A.iso(A.addDays(mon, 6)), from = A.iso(mon);
    var week = A.all.filter(function (b) { return b.date >= from && b.date <= sun; });
    $("#sWeek").textContent = week.filter(function (b) { return b.status !== "cancel"; }).length;
    $("#sWeekNote").textContent = t("취소 " + week.filter(function (b) { return b.status === "cancel"; }).length + " · 취소 요청 " + week.filter(function (b) { return b.status === "stop"; }).length,
      "Cancelled " + week.filter(function (b) { return b.status === "cancel"; }).length + " · cancel requests " + week.filter(function (b) { return b.status === "stop"; }).length);

    // filters with counts
    var box = $("#filters"); box.textContent = "";
    FILTERS.forEach(function (f) {
      var n = f[0] === "all" ? live.length : list.filter(function (b) { return A.statusOf(b) === f[0]; }).length;
      if (f[0] !== "all" && f[0] !== "wait" && !n && filter !== f[0]) return;
      var btn = el("button", "chip-btn", t(f[1], f[2]) + " " + n);
      btn.type = "button"; btn.setAttribute("aria-pressed", String(filter === f[0]));
      btn.addEventListener("click", function () { filter = f[0]; render(); });
      box.appendChild(btn);
    });

    // rows
    var shown = list.filter(function (b) {
      var s = A.statusOf(b);
      return (filter === "all" ? s !== "cancel" : s === filter) && matches(b, q);
    });
    var body = $("#rows"); body.textContent = "";
    shown.forEach(function (b) {
      var tr = el("tr"); tr.dataset.id = b.id; tr.setAttribute("aria-selected", String(b.id === picked));
      var td = el("td", "num"); var btn = el("button", "row-btn", A.clock(b.s)); btn.type = "button";
      btn.setAttribute("aria-label", A.clock(b.s) + " " + b.name + t(" 예약 보기", " — open booking")); td.appendChild(btn); tr.appendChild(td);
      var th = el("th"); th.scope = "row"; var who = el("div", "who");
      var nm = el("span", "who__name"); nm.appendChild(el("b", null, b.name)); nm.appendChild(el("span", "hist" + (b.visits ? "" : " hist--new"), history(b)));
      who.appendChild(nm); who.appendChild(el("small", null, masked(b.phone) + " · " + b.lang)); th.appendChild(who); tr.appendChild(th);
      tr.appendChild(el("td", null, b.proc));
      tr.appendChild(el("td", null, t(A.VIA[b.via][0], A.VIA[b.via][1])));
      var st = el("td"); st.appendChild(tag(b)); tr.appendChild(st);
      // quick buttons for the desk: came in, no-show, cancelled (confirm for a new request)
      var act = el("td"); var row = el("div", "quick");
      function q(cls, text, label, fn) { var x = el("button", "qbtn " + cls, text); x.type = "button"; x.setAttribute("aria-label", b.name + " " + A.clock(b.s) + ": " + label); x.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); row.appendChild(x); }
      if (A.markable(b)) {
        q("qbtn--ok", t("내원", "Came"), t("내원", "came in"), function () { set(b, "visited", t(b.name + " 님 내원을 확인했습니다.", b.name + " came in.")); });
        q("", t("노쇼", "No-show"), t("노쇼", "no-show"), function () { set(b, "noshow", t(b.name + " 님을 노쇼로 표시했습니다.", b.name + " marked as a no-show.")); });
        q("qbtn--danger", t("취소", "Cancel"), t("취소", "cancelled"), function () { set(b, "cancel", t("예약을 취소했습니다.", "Booking cancelled.")); });
      } else if (b.status === "stop") {
        q("qbtn--danger", t("취소 승인", "Approve"), t("취소 승인", "approve cancellation"), function () { set(b, "cancel", t("취소를 승인했습니다.", "Cancellation approved.")); });
      } else if (b.status === "wait") {
        q("qbtn--ok", t("확정", "Confirm"), t("예약 확정", "confirm"), function () { set(b, "ok", t("예약을 확정하고 " + A.ro(A.VIA[b.via][0]) + " 안내를 보냈습니다.", "Booking confirmed. Patient notified " + A.VIA_BY[b.via] + ".")); });
      }
      act.appendChild(row); tr.appendChild(act);
      tr.addEventListener("click", function (e) { if (e.target !== btn) pick(b.id); });
      btn.addEventListener("click", function () { pick(b.id, true); });
      body.appendChild(tr);
    });
    var empty = $("#empty");
    empty.hidden = shown.length > 0;
    empty.textContent = !h ? t("휴진일입니다. 예약이 없습니다.", "The clinic is closed this day. No bookings.")
      : q ? t("검색 결과가 없습니다.", "Nothing matches your search.")
      : t("이 상태의 예약이 없습니다.", "No bookings with this status.");
    renderDetail();
  }

  function renderDetail() {
    var b = picked && A.all.find(function (x) { return x.id === picked; });
    $("#detailEmpty").hidden = !!b; $("#detailBody").hidden = !b; $("#detail").classList.toggle("is-empty", !b);
    if (!b) return;
    var s = A.statusOf(b), st = A.STATUS[s], d = A.fromIso(b.date);
    var tg = $("#dTag"); tg.className = "tag " + st[2]; tg.textContent = t(st[0], st[1]);
    $("#dName").textContent = b.name;
    $("#dMeta").textContent = (b.lang === "EN" ? t("해외 환자 · 영어 홈페이지에서 신청", "Patient from abroad · booked on the English site") : t("한국어 홈페이지에서 신청", "Booked on the Korean site"))
      + " · " + A.dayMonth(b.sent) + " " + b.sentAt;
    $("#dWhen").textContent = A.dateShort(d) + " " + A.clock(b.s) + "–" + A.clock(b.s + b.dur);
    $("#dProc").textContent = b.proc + " (" + t(A.KIND[b.kind][0], A.KIND[b.kind][1]) + ")";
    $("#dPhone").textContent = b.phone;
    $("#dHist").textContent = b.visits
      ? t("재진 · 이전 방문 " + b.visits + "회, 마지막 " + A.dayMonth(b.lastVisit) + " " + b.lastVisit.getFullYear(), "Returning · " + b.visits + " earlier visits, last on " + A.dayMonth(b.lastVisit) + ", " + b.lastVisit.getFullYear())
      : t("초진 · 처음 방문하는 환자", "First visit");
    $("#dVia").textContent = t(A.VIA[b.via][0], A.VIA[b.via][1]);
    $("#dMemo").value = b.memo || ""; $("#dMemoSaved").textContent = "";

    var box = $("#dActions"); box.textContent = "";
    var via = t(A.VIA[b.via][0], A.VIA[b.via][1]);
    function button(cls, text, fn) { var x = el("button", "btn " + cls, text); x.type = "button"; x.addEventListener("click", fn); return x; }
    var row = el("div", "actions__row");
    if (s === "wait") {
      box.appendChild(button("btn--deep btn--lg", t("예약 확정 · " + A.ro(via) + " 안내", "Confirm · notify " + A.VIA_BY[b.via]), function () { set(b, "ok", t("예약을 확정하고 " + A.ro(via) + " 안내를 보냈습니다.", "Booking confirmed. Patient notified " + A.VIA_BY[b.via] + ".")); }));
      row.appendChild(button("", t("일정 변경", "Change time"), function () { openMove(b); }));
      row.appendChild(button("btn--danger", t("예약 취소", "Cancel booking"), function () { set(b, "cancel", t("예약을 취소했습니다.", "Booking cancelled.")); }));
      box.appendChild(row);
    } else if (s === "ok") {
      if (A.markable(b)) {
        var mark = el("div", "actions__row");
        mark.appendChild(button("btn--deep", t("내원 확인", "Came in"), function () { set(b, "visited", t(b.name + " 님 내원을 확인했습니다.", b.name + " came in.")); }));
        mark.appendChild(button("", t("노쇼", "No-show"), function () { set(b, "noshow", t(b.name + " 님을 노쇼로 표시했습니다.", b.name + " marked as a no-show.")); }));
        box.appendChild(mark);
      }
      row.appendChild(button("", t("일정 변경", "Change time"), function () { openMove(b); }));
      row.appendChild(button("btn--danger", t("예약 취소", "Cancel booking"), function () { set(b, "cancel", t("예약을 취소했습니다.", "Booking cancelled.")); }));
      box.appendChild(row);
    } else if (s === "stop") {
      box.appendChild(el("p", "sub", t("환자가 홈페이지에서 취소를 요청했습니다.", "The patient asked to cancel on the website.")));
      row.appendChild(button("btn--danger", t("취소 승인", "Approve cancellation"), function () { set(b, "cancel", t("취소를 승인했습니다.", "Cancellation approved.")); }));
      row.appendChild(button("", t("예약 유지", "Keep booking"), function () { set(b, "ok", t("예약을 유지합니다.", "Booking kept.")); }));
      box.appendChild(row);
    } else {
      box.appendChild(el("p", "sub", s === "visited" ? t("내원한 예약입니다.", "The patient came in.") : s === "noshow" ? t("예약 시간에 오지 않았습니다.", "The patient didn’t come.") : t("취소된 예약입니다.", "This booking was cancelled.")));
      box.appendChild(button("", t("확정 상태로 되돌리기", "Back to confirmed"), function () { set(b, "ok", t("확정 상태로 되돌렸습니다.", "Back to confirmed.")); }));
    }
  }

  function set(b, status, msg) { A.update(b, { status: status }); A.toast(msg); refreshCount(); render(); }
  function refreshCount() { var c = document.querySelector("[data-wait-count]"); if (c) { var n = A.waiting(); c.textContent = n; c.hidden = !n; } }

  function pick(id, focus) {
    picked = picked === id && !focus ? picked : id;
    var u = new URL(location.href); u.searchParams.set("id", id); u.searchParams.delete("date"); history.replaceState(null, "", u);
    render();
    if (focus || matchMedia("(max-width: 1100px)").matches) { var d = $("#detail"); d.focus({ preventScroll: true }); d.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  }
  $("#dClose").addEventListener("click", function () {
    var id = picked; picked = null;
    var u = new URL(location.href); u.searchParams.delete("id"); history.replaceState(null, "", u); render();
    var row = document.querySelector('tr[data-id="' + id + '"] .row-btn'); if (row) row.focus();
  });

  var memoTm;
  $("#dMemo").addEventListener("input", function (e) {
    var b = A.all.find(function (x) { return x.id === picked; }); if (!b) return;
    clearTimeout(memoTm); memoTm = setTimeout(function () { A.update(b, { memo: e.target.value }); $("#dMemoSaved").textContent = t("메모를 저장했습니다.", "Memo saved."); }, 500);
  });

  function goDay(n) {
    day = A.addDays(day, n); picked = null; filter = "all";
    var u = new URL(location.href); u.searchParams.delete("id"); u.searchParams.set("date", A.iso(day)); history.replaceState(null, "", u);
    render();
  }
  $("#prevDay").addEventListener("click", function () { goDay(-1); });
  $("#nextDay").addEventListener("click", function () { goDay(1); });
  $("#q").addEventListener("input", render);

  // change the date and time
  var dlg = $("#moveDlg"), moving = null;
  function slots(d) {
    var h = A.hours(d), out = [];
    if (!h) return out;
    for (var x = h[0]; x + moving.dur <= h[1]; x += .5) out.push(x);
    return out;
  }
  function fillTimes() {
    var sel = $("#moveTime"), v = $("#moveDate").value; sel.textContent = "";
    var d = v && A.fromIso(v), list = d ? slots(d) : [];
    var taken = A.all.filter(function (b) { return b.date === v && b.id !== moving.id && b.status !== "cancel"; });
    list.forEach(function (x) {
      var busy = taken.some(function (b) { return x < b.s + b.dur && b.s < x + moving.dur; });
      var o = el("option", null, A.clock(x) + (busy ? t(" · 다른 예약 있음", " · already booked") : "")); o.value = x; o.disabled = busy;
      if (x === moving.s && v === moving.date) o.selected = true;
      sel.appendChild(o);
    });
    var err = $("#moveErr");
    if (!v) err.textContent = t("날짜를 골라 주세요.", "Choose a date.");
    else if (!list.length) { var hol = A.HOLIDAYS[v]; err.textContent = hol ? t(hol[0] + " 휴진일입니다.", "Closed for " + hol[1] + ".") : t("일요일은 휴진입니다.", "The clinic is closed on Sundays."); }
    else if (!sel.querySelector("option:not([disabled])")) err.textContent = t("이날은 빈 시간이 없습니다.", "No free time this day.");
    else { err.textContent = ""; if (sel.selectedOptions[0] && sel.selectedOptions[0].disabled) sel.querySelector("option:not([disabled])").selected = true; }
  }
  function openMove(b) {
    moving = b;
    $("#moveWho").textContent = b.name + " · " + b.proc + " · " + A.dateShort(A.fromIso(b.date)) + " " + A.clock(b.s);
    $("#moveDate").min = A.iso(A.now); $("#moveDate").value = b.date;
    fillTimes(); dlg.showModal();
  }
  $("#moveDate").addEventListener("change", fillTimes);
  $("#moveCancel").addEventListener("click", function () { dlg.close(); });
  $("#moveForm").addEventListener("submit", function (e) {
    var v = $("#moveDate").value, opt = $("#moveTime").selectedOptions[0];
    if (!v || !opt || opt.disabled || $("#moveErr").textContent) { e.preventDefault(); $("#moveDate").focus(); return; }
    var via = t(A.VIA[moving.via][0], A.VIA[moving.via][1]);
    A.update(moving, { date: v, s: +opt.value, status: moving.status === "wait" ? "ok" : moving.status });
    day = A.fromIso(v); picked = moving.id;
    A.toast(t("일정 변경: " + A.dateShort(day) + " " + A.clock(+opt.value) + " · " + A.ro(via) + " 안내했습니다.", "Moved to " + A.dateShort(day) + ", " + A.clock(+opt.value) + ". Patient notified " + A.VIA_BY[moving.via] + "."));
    refreshCount(); render();
  });

  render();
})();
