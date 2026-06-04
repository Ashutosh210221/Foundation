/* ===== She Can Foundation — interactions ===== */
(function () {
  "use strict";

  /* Current year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Sticky navbar background on scroll */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* Mobile menu toggle */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function closeMenu() {
    links.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* Scroll-reveal using IntersectionObserver */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Animated stat counters */
  var counters = document.querySelectorAll(".num");
  function animateCount(el) {
    var target = +el.getAttribute("data-target");
    var dur = 1600;
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var cObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (el) { cObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = (+el.getAttribute("data-target")).toLocaleString(); });
  }

  /* Volunteer modal */
  var modal = document.getElementById("joinModal");
  var openBtn = document.getElementById("openJoin");

  function openModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var first = modal.querySelector("input");
    if (first) setTimeout(function () { first.focus(); }, 60);
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openBtn) openBtn.addEventListener("click", openModal);

  /* Any nav/section link pointing to #join also opens the modal */
  document.querySelectorAll('a[href="#join"]').forEach(function (a) {
    a.addEventListener("click", function () {
      setTimeout(openModal, 350); // let smooth-scroll finish first
    });
  });

  modal.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* Form handling with light validation */
  var form = document.getElementById("joinForm");
  var msg = document.getElementById("formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name;
    var email = form.email;
    var valid = true;

    [name, email].forEach(function (f) { f.classList.remove("invalid"); });
    msg.textContent = "";
    msg.className = "form-msg";

    if (!name.value.trim()) { name.classList.add("invalid"); valid = false; }
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!emailOk) { email.classList.add("invalid"); valid = false; }

    if (!valid) {
      msg.textContent = "Please add a name and a valid email.";
      msg.classList.add("err");
      return;
    }

    msg.textContent = "🎉 Thank you, " + name.value.trim().split(" ")[0] + "! We'll be in touch soon.";
    msg.classList.add("ok");
    form.reset();
    setTimeout(closeModal, 2200);
  });

  /* ===== Advanced UI / animations ===== */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Preloader fade-out */
  window.addEventListener("load", function () {
    var pre = document.getElementById("preloader");
    if (pre) setTimeout(function () { pre.classList.add("hidden"); }, 500);
  });

  /* Scroll progress bar */
  var progress = document.getElementById("scrollProgress");
  function updateProgress() {
    var h = document.documentElement;
    var scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = (scrolled * 100) + "%";
  }
  window.addEventListener("scroll", updateProgress);
  updateProgress();

  /* Cursor glow */
  var glow = document.getElementById("cursorGlow");
  if (glow && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", function (e) {
      glow.style.opacity = "1";
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
    document.addEventListener("mouseleave", function () { glow.style.opacity = "0"; });
  }

  /* Floating petals */
  var petalBox = document.getElementById("petals");
  if (petalBox && !reduceMotion) {
    var glyphs = ["🌸", "🌷", "✿", "❀", "🌺"];
    for (var i = 0; i < 14; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = (7 + Math.random() * 8) + "s";
      p.style.animationDelay = (-Math.random() * 12) + "s";
      p.style.fontSize = (0.8 + Math.random() * 1.1) + "rem";
      petalBox.appendChild(p);
    }
  }

  /* Word rotator */
  var rotator = document.getElementById("rotator");
  if (rotator) {
    var words = ["change the world.", "lead with courage.", "rise & thrive.", "dream without limits."];
    var wi = 0;
    function showWord() {
      rotator.innerHTML = '<span class="word">' + words[wi] + "</span>";
      wi = (wi + 1) % words.length;
    }
    showWord();
    if (!reduceMotion) setInterval(showWord, 2600);
  }

  /* 3D tilt on cards */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      var glowEl = card.querySelector(".card-glow");
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left;
        var y = e.clientY - r.top;
        var rx = ((y / r.height) - 0.5) * -10;
        var ry = ((x / r.width) - 0.5) * 10;
        card.style.transform = "perspective(800px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
        if (glowEl) { glowEl.style.left = x + "px"; glowEl.style.top = y + "px"; }
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* Ripple effect on buttons */
  document.querySelectorAll(".btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var r = btn.getBoundingClientRect();
      var size = Math.max(r.width, r.height);
      var span = document.createElement("span");
      span.className = "ripple";
      span.style.width = span.style.height = size + "px";
      span.style.left = (e.clientX - r.left - size / 2) + "px";
      span.style.top = (e.clientY - r.top - size / 2) + "px";
      btn.appendChild(span);
      setTimeout(function () { span.remove(); }, 600);
    });
  });

  /* Testimonials carousel */
  var track = document.getElementById("quoteTrack");
  var dotsBox = document.getElementById("quoteDots");
  if (track && dotsBox) {
    var slides = track.children.length;
    var current = 0;
    var timer;
    for (var d = 0; d < slides; d++) {
      (function (idx) {
        var dot = document.createElement("button");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", "Story " + (idx + 1));
        dot.addEventListener("click", function () { goTo(idx); resetTimer(); });
        dotsBox.appendChild(dot);
      })(d);
    }
    function goTo(idx) {
      current = idx;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      dotsBox.querySelectorAll("button").forEach(function (b, i) {
        b.classList.toggle("active", i === idx);
      });
    }
    function next() { goTo((current + 1) % slides); }
    function resetTimer() {
      if (reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(next, 5000);
    }
    goTo(0);
    resetTimer();
  }

  /* Back to top */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
