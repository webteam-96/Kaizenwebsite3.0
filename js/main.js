/* Kaizen Infotech — small vanilla interactions
   1. Mobile navigation toggle
   2. FAQ accordion
   3. Contact form (front-end only, no backend wired up)
   4. Pixelated photo thumbnails (Blog)                          */

(function () {
  "use strict";

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close the menu after tapping a link
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- FAQ accordion ---- */
  var faqButtons = document.querySelectorAll(".faq__q");
  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq__item");
      var isOpen = item.classList.contains("is-open");
      // Close siblings for a clean single-open accordion
      var parent = item.parentElement;
      parent.querySelectorAll(".faq__item.is-open").forEach(function (open) {
        if (open !== item) {
          open.classList.remove("is-open");
          open.querySelector(".faq__q").setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  });

  /* ---- Contact form ----
     Not connected to a backend yet (see README). Until it is, we tell the
     visitor honestly and point them to email rather than pretending the
     message was sent.                                                    */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // No server yet: the message opens in the visitor's own email app, ready to send
      var to = form.getAttribute("data-email");
      var val = function (n) { return (form.elements[n] && form.elements[n].value || "").trim(); };
      var body = [
        "Name: " + val("name"),
        val("company") ? "Company / Organisation: " + val("company") : "",
        "Phone: " + val("phone"),
        "Email: " + val("email"),
        "Looking for: " + val("topic"),
        "",
        val("message")
      ].filter(function (l, i) { return l || i === 5; }).join("\r\n");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Website enquiry: " + val("topic")) + "&body=" + encodeURIComponent(body);
      if (note) {
        note.innerHTML = 'Your email app should now open with your message filled in – press Send there to reach us. If it does not open, write to <a href="mailto:' + to + '">' + to + "</a>.";
        note.hidden = false;
      }
    });
  }

  /* ---- Pixelated photo thumbnails ----
     For every [data-pixelate] frame, draw its photo onto a tiny canvas (one
     canvas pixel per block, cropped like object-fit: cover) and lay it over
     the photo, scaled up with hard edges. CSS fades it out on hover to reveal
     the clear photo. Works for any image the admin uploads — no build step.
     Block size comes from the frame's --pixel (CSS px), redrawn on resize.  */
  function pixelate(frame) {
    var img = frame.querySelector("img");
    if (!img) return;
    var canvas = document.createElement("canvas");
    canvas.className = "card__pixels";
    canvas.setAttribute("aria-hidden", "true");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    function draw() {
      if (!img.naturalWidth) return;
      var w = frame.clientWidth, h = frame.clientHeight;
      if (!w || !h) return;
      var block = parseFloat(getComputedStyle(frame).getPropertyValue("--pixel")) || 7;
      var cols = Math.max(8, Math.round(w / block)), rows = Math.max(5, Math.round(h / block));
      // object-fit: cover crop of the source
      var s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      var sw = w / s, sh = h / s;
      var sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
      canvas.width = cols;
      canvas.height = rows;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high"; // average each block's colours
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      if (!canvas.parentNode) frame.appendChild(canvas);
    }
    if (img.complete) draw();
    img.addEventListener("load", draw);
    if ("ResizeObserver" in window) new ResizeObserver(draw).observe(frame);
    else window.addEventListener("resize", draw);
  }
  document.querySelectorAll("[data-pixelate]").forEach(pixelate);

  /* ---- Stats band: count each figure up once when it scrolls into view ----
     "3Mn+" → counts 0…3 and keeps the "Mn+" suffix. The final value is
     already in the HTML, so no-JS and reduced-motion visitors see it as is. */
  var nums = document.querySelectorAll("[data-count]");
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (nums.length && !still && "IntersectionObserver" in window) {
    // Count one figure up (after an optional delay). While counting, the red
    // underline is hidden (.is-counting); when done it draws in (.is-counted).
    var countUp = function (el, delay) {
      var m = el.getAttribute("data-count").match(/^([0-9]+)(.*)$/);
      if (!m || el.classList.contains("is-counting")) return;
      var end = +m[1], suffix = m[2], t0 = null;
      el.classList.remove("is-counted");
      el.classList.add("is-counting");
      el.textContent = "0" + suffix;
      function tick(t) {
        if (t0 === null) t0 = t + (delay || 0);
        var p = Math.max(0, Math.min(1, (t - t0) / 1400)), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * e) + suffix;
        if (p < 1) return requestAnimationFrame(tick);
        el.classList.remove("is-counting");
        el.classList.add("is-counted");
      }
      requestAnimationFrame(tick);
    };
    var started = [];
    var startBand = function (band) {
      if (started.indexOf(band) > -1) return;
      started.push(band);
      band.querySelectorAll("[data-count]").forEach(function (el, i) { countUp(el, i * 150); }); // match the rise-in stagger
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { startBand(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.4 });
    document.querySelectorAll(".stats").forEach(function (band) { io.observe(band); });

    // Micro-interactions per figure: cursor spotlight + click / tap replays the count
    document.querySelectorAll(".stats__item").forEach(function (item) {
      item.addEventListener("pointermove", function (e) {
        var r = item.getBoundingClientRect();
        item.style.setProperty("--mx", (e.clientX - r.left) + "px");
        item.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
      item.addEventListener("click", function () {
        var num = item.querySelector("[data-count]");
        if (!num) return;
        item.classList.remove("is-replay"); void item.offsetWidth; item.classList.add("is-replay");
        countUp(num, 0);
      });
      item.addEventListener("animationend", function () { item.classList.remove("is-replay"); });
    });
  }

  /* ---- Mark current year in footer ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

/* ---- Careers: application pop-up ----
   Every [data-apply] button/link opens the form; its value preselects the
   role. The form posts (multipart) to the OMS careers API at {api}/apply,
   guarded by the OMS image captcha from {api}/captcha. Each captcha code
   works once, so a fresh one is fetched after every attempt.
   No <dialog> support → the mailto links keep working as before.          */
(function () {
  "use strict";
  var dlg = document.getElementById("apply");
  if (!dlg || typeof dlg.showModal !== "function") return;

  var API = dlg.getAttribute("data-api");
  // OMS allows cross-site calls only from the live domain, so local previews go through serve.js
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) API = "/oms-careers";
  var EMAIL = dlg.getAttribute("data-email");
  var MAX_BYTES = 5242880, RESUME_EXT = /\.(pdf|docx?)$/i;

  var form = dlg.querySelector("[data-apply-form]");
  var done = dlg.querySelector(".apply__done");
  var status = form.querySelector(".apply__status"), submit = form.querySelector(".apply__submit");
  var file = form.elements.resume, drop = form.querySelector(".drop"), dropText = form.querySelector("[data-drop-text]");
  var capImg = form.querySelector("[data-captcha-img]"), capNew = form.querySelector("[data-captcha-new]");
  var capBox = form.querySelector(".captcha");
  var mailLink = '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>";
  var tried = false;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function say(el, html) { el.innerHTML = html || ""; el.hidden = !html; }

  /* captcha */
  var capReq = 0;
  function loadCaptcha() {
    var id = ++capReq;
    capBox.classList.add("is-loading");
    form.elements.captchaToken.value = "";
    form.elements.captchaAnswer.value = "";
    return fetch(API + "/captcha", { headers: { Accept: "application/json" }, cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (id !== capReq) return;
        if (!j || !j.success || !j.data) throw new Error("captcha");
        capImg.src = j.data.image;
        capImg.hidden = false;
        form.elements.captchaToken.value = j.data.token;
      })
      .catch(function () {
        if (id !== capReq) return;
        capImg.hidden = true;
        setError("captchaAnswer", "We couldn’t load the verification code. Press the refresh button to try again.");
      })
      .then(function () { if (id === capReq) capBox.classList.remove("is-loading"); });
  }
  capNew.addEventListener("click", function () {
    setError("captchaAnswer", "");
    loadCaptcha().then(function () { form.elements.captchaAnswer.focus(); });
  });

  /* validation */
  var CHECKS = {
    fullName: function (v) { return v ? "" : "Please enter your full name."; },
    email: function (v) { return !v ? "Please enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address."; },
    phoneE164: function (v) { return !v ? "Please enter your phone number." : /^\+?[0-9]{6,15}$/.test(v.replace(/[\s()-]/g, "")) ? "" : "Enter a valid phone number, e.g. +91 98765 43210."; },
    location: function (v) { return v ? "" : "Please enter your current city and country."; },
    position: function (v) { return v ? "" : "Please choose the role you are applying for."; },
    resume: function () {
      var f = file.files[0];
      return !f ? "Please attach your resume." : !RESUME_EXT.test(f.name) ? "Upload a PDF, DOC or DOCX file." : f.size > MAX_BYTES ? "Your resume must be 5 MB or smaller." : "";
    },
    captchaAnswer: function (v) { return v ? "" : "Please type the code shown in the image."; },
  };
  function setError(name, msg) {
    var el = form.elements[name], field = el.closest(".field"), err = field.querySelector(".field__err");
    field.classList.toggle("is-invalid", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    err.id = err.id || "ap-err-" + name;
    var desc = (el.getAttribute("aria-describedby") || "").split(" ").filter(function (d) { return d && d !== err.id; });
    if (msg) desc.push(err.id);
    if (desc.length) el.setAttribute("aria-describedby", desc.join(" ")); else el.removeAttribute("aria-describedby");
    say(err, msg ? esc(msg) : "");
    return !msg;
  }
  function check(name) {
    var el = form.elements[name];
    return setError(name, CHECKS[name](el.type === "file" ? "" : el.value.trim()));
  }
  Object.keys(CHECKS).forEach(function (name) {
    var el = form.elements[name];
    el.addEventListener(el.tagName === "SELECT" || el.type === "file" ? "change" : "blur", function () { if (tried || el.value) check(name); });
    el.addEventListener("input", function () { if (tried) check(name); });
  });

  /* resume picker: show the chosen file; accept drag and drop */
  function showFile() {
    var f = file.files[0];
    drop.classList.toggle("has-file", !!f);
    dropText.innerHTML = f
      ? "<strong>" + esc(f.name) + "</strong> · " + (f.size / 1048576).toFixed(f.size < 104858 ? 2 : 1) + " MB · <u>change</u>"
      : "<strong>Choose a file</strong> or drag it here";
  }
  file.addEventListener("change", showFile);
  ["dragenter", "dragover"].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add("is-over"); }); });
  ["dragleave", "drop"].forEach(function (t) { drop.addEventListener(t, function () { drop.classList.remove("is-over"); }); });
  drop.addEventListener("drop", function (e) {
    e.preventDefault();
    if (!e.dataTransfer || !e.dataTransfer.files.length) return;
    try { file.files = e.dataTransfer.files; } catch (_) { return; }
    file.dispatchEvent(new Event("change"));
  });

  /* open / close */
  function reset() {
    form.reset(); showFile(); tried = false;
    Object.keys(CHECKS).forEach(function (n) { setError(n, ""); });
    form.hidden = false; done.hidden = true;
  }
  function open(role) {
    if (!done.hidden) reset();
    say(status, "");
    var sel = form.elements.position;
    if (role) {
      var match = Array.prototype.filter.call(sel.options, function (o) { return o.value.toLowerCase() === role.toLowerCase(); })[0];
      sel.value = match ? match.value : "General Application";
    }
    dlg.showModal();
    form.elements.fullName.focus();
    loadCaptcha();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-apply]");
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute("data-apply"));
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || (e.target.closest && e.target.closest("[data-apply-close]"))) dlg.close();
  });

  /* submit */
  function busy(on) {
    submit.disabled = on;
    form.setAttribute("aria-busy", on ? "true" : "false");
    submit.textContent = on ? "Sending…" : "Submit Application";
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    tried = true;
    say(status, "");
    var bad = Object.keys(CHECKS).filter(function (n) { return !check(n); });
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    var v = function (n) { return form.elements[n].value.trim(); };
    var fd = new FormData();
    fd.append("fullName", v("fullName"));
    fd.append("email", v("email"));
    fd.append("phoneE164", v("phoneE164").replace(/[\s()-]/g, ""));
    fd.append("position", v("position"));
    fd.append("currentLocation", v("location"));
    fd.append("resume", file.files[0], file.files[0].name);
    fd.append("honeypot", form.elements.honeypot.value);
    fd.append("captchaToken", form.elements.captchaToken.value);
    fd.append("captchaAnswer", v("captchaAnswer"));
    busy(true);
    fetch(API + "/apply", { method: "POST", body: fd })
      .then(function (r) { return r.status === 429 ? { success: false, error: { code: "careers_rate_limited", message: "Too many tries. Please try again in a little while." } } : r.json(); })
      .then(function (j) {
        if (j && j.success) {
          form.hidden = true; done.hidden = false;
          done.querySelector(".apply__title").focus();
          return;
        }
        var err = (j && j.error) || {};
        if (err.code === "careers_invalid_resume") { setError("resume", err.message || CHECKS.resume()); file.focus(); return; }
        if (/captcha/i.test(err.code || "")) { setError("captchaAnswer", err.message || "That code didn’t match. Please try the new code."); form.elements.captchaAnswer.focus(); return; }
        say(status, esc(err.message || "Something went wrong.") + " If it keeps happening, email your resume to " + mailLink + ".");
      })
      .catch(function () {
        say(status, "We couldn’t send your application. Please check your connection and try again, or email your resume to " + mailLink + ".");
      })
      .then(function () { busy(false); if (done.hidden) loadCaptcha(); }); // each code works once
  });
})();

/* ---- Home "Our Work": project index, driven by scroll ----
   Wide screens: the section pins under the header at a fixed height and the
   page scroll walks through every project. The position is eased (it glides
   rather than jumps): the list slides inside its rail to keep the current
   row in view, rows fade with their distance from it, the stage wipes to the
   project's photo from the side you are scrolling towards and the counter rolls.
   Micro-interactions: the stage photo tilts towards the pointer, clicking the
   stage opens the current case study, clicking another row glides to it.
   Screens too short to pin, phones and reduced motion: the project nearest
   the middle of the screen is highlighted instead. */
(function () {
  "use strict";
  var wrap = document.querySelector("[data-work-scroll]");
  var box = document.querySelector("[data-work-index]");
  if (!wrap || !box) return;
  var rail = box.querySelector("[data-wi-rail]"), list = box.querySelector(".work-index__list");
  var rows = Array.prototype.slice.call(box.querySelectorAll(".wi"));
  var slides = Array.prototype.slice.call(box.querySelectorAll(".ws__slide"));
  var stage = box.querySelector(".work-stage");
  var now = box.querySelector("[data-ws-now]");
  var header = document.querySelector(".site-header");
  var wide = window.matchMedia("(min-width: 961px)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var n = rows.length, current = 0, pinned = false, step = 0, pinTop = 0;
  var target = 0, pos = 0, raf = 0, centers = [], railH = 0, listH = 0;

  function show(i) {
    if (i === current) return;
    var back = i < current;
    box.classList.toggle("is-back", back); // sets where the next slide wipes in from
    rows[current].classList.remove("is-active");
    rows[i].classList.add("is-active");
    slides.forEach(function (s) { s.classList.remove("is-prev"); });
    slides[current].classList.remove("is-active");
    slides[current].classList.add("is-prev");
    slides[i].classList.add("is-active");
    if (now) {
      now.textContent = String(i + 1).padStart(2, "0");
      now.classList.remove("is-tick", "is-tick-back");
      void now.offsetWidth; // restart the roll
      now.classList.add(back ? "is-tick-back" : "is-tick");
    }
    current = i;
  }

  function paint() {
    rows.forEach(function (r, i) { r.style.setProperty("--d", Math.min(3, Math.abs(i - pos)).toFixed(3)); });
    if (!pinned) return;
    var lo = Math.floor(pos), hi = Math.min(n - 1, lo + 1), c = centers[lo] + (centers[hi] - centers[lo]) * (pos - lo);
    var y = Math.max(railH - listH, Math.min(0, railH / 2 - c));
    list.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
    rail.style.setProperty("--mt", Math.min(56, -y).toFixed(0) + "px");
    rail.style.setProperty("--mb", Math.min(56, y - (railH - listH)).toFixed(0) + "px");
  }

  function frame() {
    raf = 0;
    var d = target - pos;
    pos = reduce || Math.abs(d) < 0.002 ? target : pos + d * 0.14;
    paint();
    show(Math.max(0, Math.min(n - 1, Math.round(pos))));
    if (pos !== target) raf = requestAnimationFrame(frame);
  }
  function go() { if (!raf) raf = requestAnimationFrame(frame); }

  function read() {
    if (pinned) {
      target = Math.min(n - 1, Math.max(0, (pinTop - wrap.getBoundingClientRect().top) / step));
    } else {
      var mid = window.innerHeight * 0.5, best = 0, dist = Infinity;
      rows.forEach(function (row, i) {
        var r = row.getBoundingClientRect(), dd = Math.abs(r.top + r.height / 2 - mid);
        if (dd < dist) { dist = dd; best = i; }
      });
      target = best;
    }
    go();
  }

  function layout() {
    pinned = false;
    wrap.style.height = "";
    box.classList.remove("is-pinned");
    box.style.top = "";
    box.style.removeProperty("--ws-h");
    list.style.transform = "";
    if (reduce || !wide.matches) return read();
    var hh = header ? header.offsetHeight : 0, avail = window.innerHeight - hh;
    if (avail < 500) return read(); // too short to pin: follow the middle of the screen
    var h = Math.min(640, avail - 56);
    box.style.setProperty("--ws-h", h + "px");
    box.classList.add("is-pinned");
    railH = rail.clientHeight;
    listH = list.offsetHeight;
    centers = rows.map(function (r) { return r.offsetTop + r.offsetHeight / 2; });
    step = Math.max(220, Math.round(window.innerHeight * 0.36)); // scroll distance per project
    pinTop = hh + Math.round((avail - h) / 2);
    wrap.style.height = h + (n - 1) * step + "px";
    box.style.top = pinTop + "px";
    pinned = true;
    target = Math.min(n - 1, Math.max(0, (pinTop - wrap.getBoundingClientRect().top) / step));
    pos = target; // no glide after a resize
    paint();
    show(Math.round(pos));
  }

  // the page scroll position that shows project i
  function yFor(i) { return window.scrollY + wrap.getBoundingClientRect().top - pinTop + i * step; }

  window.addEventListener("scroll", read, { passive: true });
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
  rows.forEach(function (row, i) {
    // keyboard: tabbing onto a project scrolls to its step, so scroll and highlight agree
    row.addEventListener("focusin", function () {
      if (!pinned) { target = i; return go(); }
      window.scrollTo({ top: yFor(i), behavior: "auto" });
    });
    // mouse: a click on another row glides to it; a click on the current row opens it
    row.querySelector("a").addEventListener("click", function (e) {
      if (!pinned || i === current || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      window.scrollTo({ top: yFor(i), behavior: "smooth" });
    });
  });

  // the stage: opens the current case study, and its photo leans towards the pointer
  stage.addEventListener("click", function () { var a = rows[current].querySelector("a"); if (a) window.location.href = a.href; });
  if (fine && !reduce) {
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      stage.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      stage.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    stage.addEventListener("pointerleave", function () { stage.style.setProperty("--tx", 0); stage.style.setProperty("--ty", 0); });
  }

  layout();
  window.addEventListener("load", layout); // photos and fonts can change the height
})();

/* ---- Home "How We Work": steps light up on scroll ----
   Wide screens: the section pins under the header while a line fills
   along the path and each step lights up as the line reaches it, then
   the page carries on. Too short to pin / small screens: each step
   lights up as it reaches the lower middle of the screen.
   Reduced motion: every step is shown lit, nothing moves. */
(function () {
  "use strict";
  var sec = document.querySelector("[data-steps-scroll]");
  if (!sec) return;
  var track = sec.querySelector(".steps-scroll__track"), pin = sec.querySelector(".steps-scroll__pin");
  var list = sec.querySelector(".steps"), items = Array.prototype.slice.call(list.querySelectorAll(".step"));
  var header = document.querySelector(".site-header");
  var wide = window.matchMedia("(min-width: 961px)");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var n = items.length, pinned = false, dist = 0, top = 0, ticking = false;
  sec.classList.add("is-scrolly");

  function light(count, p) {
    items.forEach(function (it, i) {
      it.classList.toggle("is-on", i < count);
      it.classList.toggle("is-current", i === count - 1);
    });
    list.style.setProperty("--p", p.toFixed(4));
  }
  function layout() {
    pinned = false;
    track.style.height = "";
    pin.style.top = "";
    sec.classList.remove("is-pinned");
    if (wide.matches) {
      var hh = header ? header.offsetHeight : 0, avail = window.innerHeight - hh, h = pin.offsetHeight;
      if (h + 32 <= avail) {
        dist = Math.round(window.innerHeight * 0.3) * (n - 1); // scroll distance from first step to last
        top = hh + Math.round((avail - h) / 2);
        track.style.height = h + dist + "px";
        pin.style.top = top + "px";
        sec.classList.add("is-pinned");
        pinned = true;
      }
    }
    update();
  }
  function update() {
    ticking = false;
    if (pinned) {
      var p = Math.min(1, Math.max(0, (top - track.getBoundingClientRect().top) / dist));
      // step k lights when the line reaches it; the first is lit once the section is in place
      var count = track.getBoundingClientRect().top <= top + 1 ? Math.min(n, Math.floor(p * (n - 1) + 0.15) + 1) : 0; // lights just as the line arrives
      light(count, p);
      return;
    }
    var line = window.innerHeight * 0.72, count = 0;
    items.forEach(function (it, i) { if (it.getBoundingClientRect().top < line) count = i + 1; });
    light(count, n > 1 ? Math.max(0, count - 1) / (n - 1) : 1);
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
  layout();
  window.addEventListener("load", layout);
})();

/* Case studies: mark the chapter in view in the contents list */
(function () {
  "use strict";
  var links = Array.prototype.slice.call(document.querySelectorAll(".cs__nav a[href^='#']"));
  if (!links.length) return;
  var chapters = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  var ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.35, at = 0;
    chapters.forEach(function (c, i) { if (c && c.getBoundingClientRect().top < line) at = i; });
    links.forEach(function (a, i) { a.classList.toggle("is-current", i === at); if (i === at) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* ---- Work: case studies deck ----
   Wide, tall screens (the CSS makes the cards sticky there): as the next card
   slides up over a card, the covered one shrinks and dims; each card's content
   staggers in as it arrives; the photo drifts against the scroll and leans
   towards the pointer; the side index lights the card in view. Elsewhere only the stagger and the index run. Reduced motion: none. */
(function () {
  "use strict";
  var deck = document.querySelector("[data-cdeck]");
  if (!deck) return;
  var cards = Array.prototype.slice.call(deck.querySelectorAll("[data-cd]"));
  var marks = Array.prototype.slice.call(deck.querySelectorAll(".cd__mark"));
  var links = Array.prototype.slice.call(deck.querySelectorAll("[data-cd-link]"));
  var now = deck.querySelector("[data-cd-now]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var stackMq = window.matchMedia("(min-width: 961px) and (min-height: 640px)");
  var n = cards.length, active = -1, ticking = false;
  if (!reduce) deck.classList.add("is-live"); // content waits for its card to arrive

  function update() {
    ticking = false;
    var vh = window.innerHeight, stack = stackMq.matches && !reduce, at = 0;
    cards.forEach(function (card, i) {
      var r = card.getBoundingClientRect();
      if (!card.classList.contains("is-on") && r.top < vh * 0.72) card.classList.add("is-on");
      if (marks[i].getBoundingClientRect().top < vh * 0.5) at = i;
      var inner = card.firstElementChild, s = 1, dim = 0, py = 0;
      if (stack) {
        var next = cards[i + 1];
        if (next) {
          var cover = Math.min(1, Math.max(0, (r.bottom - next.getBoundingClientRect().top) / r.height));
          s = 1 - cover * 0.07;
          dim = cover * 0.55;
        }
        py = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh)) * -24;
      }
      inner.style.setProperty("--s", s.toFixed(4));
      inner.style.setProperty("--dim", dim.toFixed(3));
      inner.style.setProperty("--py", py.toFixed(1) + "px");
    });
    if (at !== active) {
      active = at;
      links.forEach(function (a, i) {
        a.classList.toggle("is-current", i === at);
        if (i === at) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      if (now) now.textContent = String(at + 1).padStart(2, "0");
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  update();

  // the photo leans towards the pointer
  if (fine && !reduce) cards.forEach(function (card) {
    var media = card.querySelector(".cd__media");
    media.addEventListener("pointermove", function (e) {
      var r = media.getBoundingClientRect();
      media.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      media.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    media.addEventListener("pointerleave", function () { media.style.setProperty("--tx", 0); media.style.setProperty("--ty", 0); });
  });
})();

/* ---- Home "What We Build": the cards are dealt out with the scroll ----
   Each row starts as a stacked hand in the middle of the row – the cards
   overlap, fanned slightly, smaller and lower – and spreads out to its
   columns as the row scrolls up the screen. Progress (0 → 1) is eased every
   frame, and the row arrives one card after another from the middle out.
   0 → 0.6     the hand spreads: each card slides out, straightens and grows
   0.15 → 0.7  its illustration draws itself in solid strokes
   0.7 → 1     the strokes settle into the dotted rest state
   0.45 → 1    the title, text and link slide up
   Scrolling back up gathers the hand again. At 1 a card drops the scroll
   state, so its normal hover (lift, tilt, lines drawing in) applies. A soft
   glow follows the pointer across each card. */
(function () {
  var sec = document.querySelector("[data-wwb]");
  if (!sec) return;
  var grid = sec.querySelector(".card-grid");
  var cards = Array.prototype.slice.call(sec.querySelectorAll(".card"));
  if (!grid || !cards.length) return;

  // pointer glow (mouse only)
  if (window.matchMedia("(hover: hover)").matches) {
    cards.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        el.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      });
    });
  }

  if (!window.requestAnimationFrame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var n = cards.length, cur = [], goal = [], geo = [], raf = 0;
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
  var span = function (p, a, b) { return clamp((p - a) / (b - a)); };

  // where every card sits (offsets ignore the scroll transforms), grouped in rows
  function measure() {
    var rows = [];
    cards.forEach(function (el) {
      var top = el.offsetTop, row = rows.filter(function (r) { return Math.abs(r.top - top) < 4; })[0];
      if (!row) rows.push(row = { top: top, items: [] });
      row.items.push(el);
    });
    rows.forEach(function (row) {
      var mids = row.items.map(function (el) { return el.offsetLeft + el.offsetWidth / 2; });
      var centre = (Math.min.apply(null, mids) + Math.max.apply(null, mids)) / 2;
      var m = (row.items.length - 1) / 2;
      row.items.forEach(function (el, k) {
        var off = k - m; // -1, 0, 1 across a row of three
        geo[cards.indexOf(el)] = {
          top: row.top,
          dx: centre - mids[k],             // slide in from the middle of the row
          rot: off * 7,                     // fanned like a hand of cards
          delay: Math.abs(off) * 0.12,      // the middle card leads, the outer ones follow
          z: 10 - Math.round(Math.abs(off) * 2),
        };
      });
    });
  }
  function targets() {
    var vh = window.innerHeight, base = grid.getBoundingClientRect().top;
    for (var i = 0; i < n; i++) goal[i] = clamp((vh * 0.95 - (base + geo[i].top)) / (vh * 0.42) - geo[i].delay);
  }
  function paint(i, p) {
    var el = cards[i], g = geo[i];
    if (p >= 0.999) {
      if (el.classList.contains("is-scrub")) {
        el.classList.remove("is-scrub");
        ["--wp", "--draw", "--settle", "--body"].forEach(function (k) { el.style.removeProperty(k); });
        el.style.translate = el.style.rotate = el.style.scale = el.style.zIndex = "";
      }
      return;
    }
    var deal = ease(span(p, 0, 0.6)), inv = 1 - deal;
    el.classList.add("is-scrub");
    el.style.setProperty("--wp", deal.toFixed(4));
    el.style.setProperty("--draw", ease(span(p, 0.15, 0.7)).toFixed(4));
    el.style.setProperty("--settle", span(p, 0.7, 1).toFixed(4));
    el.style.setProperty("--body", ease(span(p, 0.45, 1)).toFixed(4));
    el.style.translate = (g.dx * inv).toFixed(1) + "px " + (inv * 110).toFixed(1) + "px";
    el.style.rotate = (g.rot * inv).toFixed(2) + "deg";
    el.style.scale = (0.84 + 0.16 * deal).toFixed(4);
    el.style.zIndex = g.z;
  }
  function frame() {
    raf = 0;
    var moving = false;
    for (var i = 0; i < n; i++) {
      var d = goal[i] - cur[i];
      cur[i] = Math.abs(d) < 0.002 ? goal[i] : cur[i] + d * 0.11;
      if (cur[i] !== goal[i]) moving = true;
      paint(i, cur[i]);
    }
    if (moving) raf = requestAnimationFrame(frame);
  }
  function update() { targets(); if (!raf) raf = requestAnimationFrame(frame); }

  sec.classList.add("is-wwb");
  measure(); targets();
  for (var i = 0; i < n; i++) { cur[i] = goal[i]; paint(i, cur[i]); } // start where the page is
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", function () { measure(); update(); });
  // keyboard: a focused card is shown in place at once
  cards.forEach(function (el, i) { el.addEventListener("focus", function () { cur[i] = goal[i] = 1; paint(i, 1); }); });
})();
