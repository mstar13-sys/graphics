/* ==========================================================================
   SLSU BS AI — Interactive Motion & UI System (Vanilla JS)
   Designed & Developed by BREAKPOINT Creative Design Agency
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Subtle Hero Entrance (Non-blocking, Reduced-Motion Safe)
     ------------------------------------------------------------------------ */
  function initHeroEntrance() {
    if (prefersReducedMotion) return;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add("hero-anim-ready");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function initScrollSystem() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");

    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 28);
      }

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        progressBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
      }

      ticking = false;
    }

    function requestTick() {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     3. Animated Sliding Navigation Underline & Section Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const navList = document.getElementById("desktopNavList");
    const indicator = document.getElementById("navIndicator");
    if (!navList || !indicator) return;

    const navLinks = Array.from(navList.querySelectorAll(".nav-link"));
    if (!navLinks.length) return;

    function getActiveLink() {
      return navList.querySelector(".nav-link.is-active") || navLinks[0];
    }

    function moveIndicatorTo(link) {
      if (!link || window.innerWidth <= 1120) {
        indicator.classList.remove("is-visible");
        return;
      }
      const navRect = navList.parentElement.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const left = linkRect.left - navRect.left;
      indicator.style.width = linkRect.width + "px";
      indicator.style.transform = "translate3d(" + left + "px, 0, 0)";
      indicator.classList.add("is-visible");
    }

    navLinks.forEach(function (link) {
      link.addEventListener("mouseenter", function () {
        moveIndicatorTo(link);
      });
      link.addEventListener("focus", function () {
        moveIndicatorTo(link);
      });
    });

    navList.addEventListener("mouseleave", function () {
      moveIndicatorTo(getActiveLink());
    });

    navList.addEventListener("focusout", function (event) {
      if (!navList.contains(event.relatedTarget)) {
        moveIndicatorTo(getActiveLink());
      }
    });

    // Section spy for homepage anchor links
    if (document.body.dataset.page === "home" && "IntersectionObserver" in window) {
      const sectionLinks = navLinks.filter(function (link) {
        return Boolean(link.dataset.navSection && document.getElementById(link.dataset.navSection));
      });

      const sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach(function (link) {
                const match = link.dataset.navSection === id;
                link.classList.toggle("is-active", match);
              });
              moveIndicatorTo(getActiveLink());
            }
          });
        },
        {
          rootMargin: "-35% 0px -50% 0px",
          threshold: 0
        }
      );

      sectionLinks.forEach(function (link) {
        const target = document.getElementById(link.dataset.navSection);
        if (target) sectionObserver.observe(target);
      });
    }

    // Position indicator initially and after fonts load / resize
    moveIndicatorTo(getActiveLink());
    window.addEventListener("resize", function () {
      moveIndicatorTo(getActiveLink());
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        moveIndicatorTo(getActiveLink());
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("menuToggle");
    const closeBtn = document.getElementById("menuClose");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggleBtn || !drawer) return;

    const closeTriggers = drawer.querySelectorAll("[data-close-menu]");

    function openMenu() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-menu-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu(returnFocus) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-menu-open");
      if (returnFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.contains("is-open");
      if (isOpen) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        closeMenu(true);
      });
    }

    closeTriggers.forEach(function (el) {
      el.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive AI Experience ("Intelligence in Action.")
        Three selectable domains: Language AI, Computer Vision, Machine Learning
     ------------------------------------------------------------------------ */
  function initAiExperience() {
    const tablist = document.getElementById("aiDomainTablist");
    const panel = document.getElementById("aiExpPanel");
    const indicator = document.getElementById("aiDomainIndicator");
    const domainDesc = document.getElementById("aiDomainDesc");
    const sampleLabel = document.getElementById("aiSampleLabel");
    const sampleList = document.getElementById("aiSampleList");
    const pipeline = document.getElementById("aiPipeline");
    const stage1Tag = document.getElementById("aiStage1Tag");
    const stage1Body = document.getElementById("aiStage1Body");
    const stage2Tag = document.getElementById("aiStage2Tag");
    const stage2Body = document.getElementById("aiStage2Body");
    const stage3Tag = document.getElementById("aiStage3Tag");
    const outputPrimaryLabel = document.getElementById("aiOutputPrimaryLabel");
    const outputPrimaryValue = document.getElementById("aiOutputPrimaryValue");
    const outputDetails = document.getElementById("aiOutputDetails");
    const takeawayTitle = document.getElementById("aiTakeawayTitle");
    const takeawayText = document.getElementById("aiTakeawayText");

    if (!tablist || !panel || !sampleList || !pipeline) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const LETTERS = ["A", "B", "C"];

    /* Clean, lightweight editorial SVG artwork for Computer Vision specimens */
    function buildLeafSvg() {
      return (
        '<svg class="ai-vision-frame__svg" viewBox="0 0 320 200" fill="none" role="img" aria-label="Editorial botanical illustration of a veined plant leaf">' +
        '<rect width="320" height="200" fill="#F5F8FC"/>' +
        '<g stroke="rgba(11,29,58,0.06)" stroke-width="1">' +
        '<line x1="0" y1="50" x2="320" y2="50"/><line x1="0" y1="100" x2="320" y2="100"/><line x1="0" y1="150" x2="320" y2="150"/>' +
        '<line x1="80" y1="0" x2="80" y2="200"/><line x1="160" y1="0" x2="160" y2="200"/><line x1="240" y1="0" x2="240" y2="200"/>' +
        "</g>" +
        '<path d="M56 156 C78 134, 96 74, 174 42 C216 25, 250 32, 266 36 C256 72, 240 124, 184 150 C138 171, 90 164, 56 156 Z" fill="#E3F0E9" stroke="#0B1D3A" stroke-width="2"/>' +
        '<path d="M40 168 C94 132, 162 88, 258 40" stroke="#0B1D3A" stroke-width="2" stroke-linecap="round"/>' +
        '<g stroke="#0B1D3A" stroke-width="1.3" stroke-opacity="0.7">' +
        '<path d="M108 124 C104 102, 112 84, 126 70"/>' +
        '<path d="M144 102 C142 82, 152 62, 170 48"/>' +
        '<path d="M184 80 C186 64, 198 50, 214 40"/>' +
        '<path d="M118 118 C138 132, 160 138, 182 138"/>' +
        '<path d="M158 94 C180 104, 200 106, 218 102"/>' +
        '<path d="M196 74 C214 78, 228 76, 240 70"/>' +
        "</g>" +
        "</svg>"
      );
    }

    function buildDeskSvg() {
      return (
        '<svg class="ai-vision-frame__svg" viewBox="0 0 320 200" fill="none" role="img" aria-label="Editorial architectural illustration of a laptop, open notebook, and ceramic mug on a study desk">' +
        '<rect width="320" height="200" fill="#F5F8FC"/>' +
        '<line x1="20" y1="164" x2="300" y2="164" stroke="#0B1D3A" stroke-width="1.75"/>' +
        /* Laptop */
        '<rect x="44" y="54" width="122" height="82" rx="3" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="2"/>' +
        '<rect x="52" y="62" width="106" height="64" fill="#EBF2FA" stroke="#0B1D3A" stroke-width="1"/>' +
        '<path d="M32 136 H178 L184 146 H26 Z" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="2"/>' +
        '<line x1="66" y1="80" x2="118" y2="80" stroke="#005BCB" stroke-width="2"/>' +
        '<line x1="66" y1="92" x2="140" y2="92" stroke="#0B1D3A" stroke-width="1.25" stroke-opacity="0.45"/>' +
        '<line x1="66" y1="102" x2="128" y2="102" stroke="#0B1D3A" stroke-width="1.25" stroke-opacity="0.45"/>' +
        /* Open Notebook */
        '<path d="M194 114 L234 108 L234 156 L194 162 Z" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="1.75"/>' +
        '<path d="M234 108 L274 114 L274 162 L234 156 Z" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="1.75"/>' +
        '<line x1="202" y1="126" x2="226" y2="123" stroke="#0B1D3A" stroke-width="1" stroke-opacity="0.4"/>' +
        '<line x1="202" y1="136" x2="226" y2="133" stroke="#0B1D3A" stroke-width="1" stroke-opacity="0.4"/>' +
        '<line x1="242" y1="123" x2="266" y2="126" stroke="#0B1D3A" stroke-width="1" stroke-opacity="0.4"/>' +
        '<line x1="242" y1="133" x2="266" y2="136" stroke="#0B1D3A" stroke-width="1" stroke-opacity="0.4"/>' +
        /* Ceramic Mug */
        '<rect x="248" y="64" width="32" height="36" rx="2" fill="#FFFFFF" stroke="#0B1D3A" stroke-width="1.75"/>' +
        '<path d="M280 72 C290 72, 290 90, 280 90" stroke="#0B1D3A" stroke-width="1.75" fill="none"/>' +
        '<line x1="254" y1="74" x2="274" y2="74" stroke="#005BCB" stroke-width="1.5"/>' +
        "</svg>"
      );
    }

    const AI_DOMAINS = {
      language: {
        tabId: "tab-language",
        description:
          "Artificial intelligence breaks human sentences into structured units called tokens, analyzes grammatical roles, and infers contextual meaning.",
        sampleLabel: "Select a sample sentence",
        stage3Tag: "Illustrative Meaning",
        takeawayTitle: "Language as Structured Data",
        takeawayText:
          "By segmenting text into tokens and grammatical relationships, language AI enables translation, search, and assistive communication across English and regional Philippine languages.",
        samples: [
          {
            label: "“Artificial intelligence understands language.”",
            stage1Tag: "English · Declarative",
            sentence: "“Artificial intelligence understands language.”",
            caption: "Raw character string received directly from human communication.",
            tokens: [
              { word: "Artificial", role: "Modifier" },
              { word: "intelligence", role: "Subject" },
              { word: "understands", role: "Action" },
              { word: "language", role: "Object" },
              { word: ".", role: "End", punct: true }
            ],
            relation: "Modifier + Subject → Action → Object",
            outputPrimaryLabel: "Detected Intent",
            outputPrimary: "Informative Statement (AI Capability)",
            details: [
              { term: "Core Concepts", value: "Artificial Intelligence → Comprehension → Human Language" },
              {
                term: "Interpretation",
                value: "Conveys that AI systems analyze linguistic structure to model and interpret human communication."
              }
            ]
          },
          {
            label: "“Maayong buntag!”",
            stage1Tag: "Cebuano / Bisaya · Salutation",
            sentence: "“Maayong buntag!”",
            caption: "Regional Philippine language greeting illustrating multilingual language understanding.",
            tokens: [
              { word: "Maayong", role: "Positive Modifier" },
              { word: "buntag", role: "Time Noun" },
              { word: "!", role: "Tone", punct: true }
            ],
            relation: "Positive Modifier + Time Noun + Warm Emphasis",
            outputPrimaryLabel: "Detected Intent",
            outputPrimary: "Warm Morning Greeting (“Good morning!”)",
            details: [
              { term: "Core Concepts", value: "Good / Pleasant + Morning + Social Salutation" },
              {
                term: "Interpretation",
                value: "Recognized as a friendly Cebuano/Visayan morning greeting conveying goodwill at the start of the day."
              }
            ]
          },
          {
            label: "“Technology connects people.”",
            stage1Tag: "English · Relational Statement",
            sentence: "“Technology connects people.”",
            caption: "Concise subject–verb–object clause expressing social impact.",
            tokens: [
              { word: "Technology", role: "Subject" },
              { word: "connects", role: "Relational Verb" },
              { word: "people", role: "Object" },
              { word: ".", role: "End", punct: true }
            ],
            relation: "Agent (Technology) → Bridge (Connects) → Communities (People)",
            outputPrimaryLabel: "Detected Intent",
            outputPrimary: "Relational Assertion (Human Connectivity)",
            details: [
              { term: "Core Concepts", value: "Technology → Link / Bridge → Human Communities" },
              {
                term: "Interpretation",
                value: "Expresses that computational tools serve as a bridge enabling collaboration and communication among people."
              }
            ]
          }
        ]
      },

      vision: {
        tabId: "tab-vision",
        description:
          "Computer vision systems inspect pixel regions for edges, shapes, and textures, grouping visual cues to identify objects and scenes.",
        sampleLabel: "Select a visual example",
        stage3Tag: "Scene Classification",
        takeawayTitle: "Pixels to Visual Understanding",
        takeawayText:
          "Instead of seeing images as whole pictures, vision systems extract edges, geometric regions, and textures—supporting applications from agricultural monitoring to medical imaging.",
        samples: [
          {
            label: "SLSU Campus Scene",
            stage1Tag: "Photograph · Outdoor Scene",
            caption: "Southern Leyte State University campus view provided as raw visual input.",
            stage2Tag: "3 detected regions",
            renderBase: function () {
              return '<img class="ai-vision-frame__img" src="assets/images/slsu-campus.jpg" alt="Southern Leyte State University campus building and mountain scenery">';
            },
            overlaySvg:
              '<svg class="ai-vision-overlay" viewBox="0 0 320 200" fill="none" aria-hidden="true">' +
              '<rect x="74" y="64" width="128" height="90" stroke="#005BCB" stroke-width="1.75" fill="rgba(0,91,203,0.08)"/>' +
              '<rect x="74" y="48" width="96" height="16" fill="#005BCB"/>' +
              '<text x="79" y="59" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">01 Academic Bldg</text>' +
              '<rect x="196" y="34" width="114" height="44" stroke="#0B1D3A" stroke-width="1.4" stroke-dasharray="4 3" fill="rgba(11,29,58,0.06)"/>' +
              '<rect x="196" y="18" width="84" height="16" fill="#0B1D3A"/>' +
              '<text x="201" y="29" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">02 Mountain Ridge</text>' +
              '<rect x="14" y="136" width="112" height="50" stroke="#005BCB" stroke-width="1.4" stroke-dasharray="4 3" fill="rgba(0,91,203,0.06)"/>' +
              '<rect x="14" y="120" width="76" height="16" fill="#005BCB"/>' +
              '<text x="19" y="131" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">03 Foliage / Lawn</text>' +
              "</svg>",
            features: ["Architectural Facade", "Blue Roof Geometry", "Natural Foliage", "Mountain Horizon"],
            outputPrimaryLabel: "Illustrative Classification",
            outputPrimary: "University Campus Environment",
            details: [
              { term: "Detected Elements", value: "Multi-story academic building, landscaped lawn, mountain backdrop" },
              {
                term: "Visual Reasoning",
                value: "Combines straight structural lines, uniform window grids, and surrounding greenery to recognize an institutional campus."
              }
            ]
          },
          {
            label: "Botanical Leaf Specimen",
            stage1Tag: "Natural Object · Specimen",
            caption: "Organic plant leaf showing natural contour and branching vein geometry.",
            stage2Tag: "3 structural cues",
            renderBase: buildLeafSvg,
            overlaySvg:
              '<svg class="ai-vision-overlay" viewBox="0 0 320 200" fill="none" aria-hidden="true">' +
              '<path d="M52 158 C76 132, 94 70, 174 38 C218 22, 252 28, 270 34 C260 74, 244 128, 186 154 C138 175, 88 168, 52 158 Z" stroke="#005BCB" stroke-width="1.6" stroke-dasharray="5 3" fill="none"/>' +
              '<circle cx="158" cy="94" r="5" fill="#005BCB"/><circle cx="126" cy="70" r="4" fill="#FFFFFF" stroke="#005BCB" stroke-width="1.75"/>' +
              '<circle cx="218" cy="102" r="4" fill="#FFFFFF" stroke="#005BCB" stroke-width="1.75"/>' +
              '<rect x="16" y="16" width="84" height="16" fill="#005BCB"/>' +
              '<text x="21" y="27" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">01 Outer Contour</text>' +
              '<rect x="194" y="156" width="94" height="16" fill="#0B1D3A"/>' +
              '<text x="199" y="167" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">02 Branching Veins</text>' +
              "</svg>",
            features: ["Central Midrib Axis", "Lateral Vein Network", "Organic Contour", "Bilateral Symmetry"],
            outputPrimaryLabel: "Illustrative Classification",
            outputPrimary: "Botanical Plant Leaf",
            details: [
              { term: "Detected Elements", value: "Primary midrib stem, symmetrical lateral veins, curved blade perimeter" },
              {
                term: "Visual Reasoning",
                value: "Extracts organic edge curvature and repeating branching patterns to distinguish plant specimens from manufactured shapes."
              }
            ]
          },
          {
            label: "Study Workspace Objects",
            stage1Tag: "Everyday Scene · Indoor",
            caption: "Familiar tabletop objects arranged on a flat indoor study surface.",
            stage2Tag: "3 object regions",
            renderBase: buildDeskSvg,
            overlaySvg:
              '<svg class="ai-vision-overlay" viewBox="0 0 320 200" fill="none" aria-hidden="true">' +
              '<rect x="24" y="48" width="164" height="102" stroke="#005BCB" stroke-width="1.6" fill="rgba(0,91,203,0.06)"/>' +
              '<rect x="24" y="32" width="82" height="16" fill="#005BCB"/>' +
              '<text x="29" y="43" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">01 Laptop Device</text>' +
              '<rect x="190" y="104" width="88" height="60" stroke="#0B1D3A" stroke-width="1.4" stroke-dasharray="4 3" fill="rgba(11,29,58,0.05)"/>' +
              '<rect x="190" y="166" width="86" height="16" fill="#0B1D3A"/>' +
              '<text x="195" y="177" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">02 Open Notebook</text>' +
              '<rect x="242" y="58" width="52" height="46" stroke="#005BCB" stroke-width="1.4" stroke-dasharray="4 3" fill="rgba(0,91,203,0.06)"/>' +
              '<rect x="234" y="42" width="60" height="16" fill="#005BCB"/>' +
              '<text x="239" y="53" fill="#FFFFFF" font-family="Source Sans 3, sans-serif" font-size="9.5" font-weight="600">03 Mug</text>' +
              "</svg>",
            features: ["Rectangular Display", "Symmetric Pages", "Cylindrical Handle", "Horizontal Surface"],
            outputPrimaryLabel: "Illustrative Classification",
            outputPrimary: "Indoor Study Workspace",
            details: [
              { term: "Detected Elements", value: "Portable computer, bound notebook, ceramic beverage vessel" },
              {
                term: "Visual Reasoning",
                value: "Recognizes distinct rectangular and cylindrical outlines co-occurring on a tabletop to infer a study setting."
              }
            ]
          }
        ]
      },

      ml: {
        tabId: "tab-ml",
        description:
          "Machine learning algorithms examine historical examples to uncover mathematical patterns, then apply that learned trend to estimate outcomes for new inputs.",
        sampleLabel: "Select a dataset scenario",
        stage3Tag: "Illustrative Prediction",
        takeawayTitle: "Learning Patterns from Data",
        takeawayText:
          "Rather than following hard-coded rules, machine learning adapts a mathematical model to observed data—powering forecasting, diagnostics, and adaptive intelligent systems.",
        samples: [
          {
            label: "Study Hours → Quiz Score",
            stage1Tag: "Linear Pattern · 5 records",
            xLabel: "Study Hours",
            yLabel: "Quiz Score",
            xUnit: "hrs",
            yUnit: "pts",
            minX: 1,
            maxX: 8,
            step: 0.5,
            defaultX: 5.0,
            minY: 50,
            maxY: 100,
            points: [
              { x: 1.5, y: 60 },
              { x: 3.0, y: 69 },
              { x: 4.5, y: 76 },
              { x: 6.0, y: 86 },
              { x: 7.5, y: 93 }
            ],
            predictRaw: function (x) {
              return Math.min(98, 52 + 5.5 * x);
            },
            predict: function (x) {
              return Math.min(98, Math.round(52 + 5.5 * x));
            },
            patternSummary: "Positive linear trend (+5.5 pts per study hour)",
            explanation:
              "Interpolates along the fitted trend line to estimate a quiz score from the chosen preparation time."
          },
          {
            label: "Sunlight Hours → Solar Output",
            stage1Tag: "Linear Pattern · 5 records",
            xLabel: "Peak Sun Hours",
            yLabel: "Daily Output",
            xUnit: "hrs",
            yUnit: "kWh",
            minX: 1,
            maxX: 8,
            step: 0.5,
            defaultX: 5.5,
            minY: 10,
            maxY: 140,
            points: [
              { x: 1.5, y: 32 },
              { x: 3.0, y: 58 },
              { x: 4.5, y: 76 },
              { x: 6.0, y: 101 },
              { x: 7.5, y: 120 }
            ],
            predictRaw: function (x) {
              return 12 + 14.5 * x;
            },
            predict: function (x) {
              return Math.round(12 + 14.5 * x);
            },
            patternSummary: "Proportional growth (~14.5 kWh per peak sun hour)",
            explanation:
              "Uses historical solar readings to estimate campus clean-energy output for varying daylight conditions."
          },
          {
            label: "Dataset Size → Pattern Fit",
            stage1Tag: "Non-Linear Curve · 5 records",
            xLabel: "Examples (×100)",
            yLabel: "Fit Index",
            xUnit: "×100",
            yUnit: "%",
            minX: 1,
            maxX: 8,
            step: 0.5,
            defaultX: 4.5,
            minY: 50,
            maxY: 100,
            points: [
              { x: 1.0, y: 68 },
              { x: 2.5, y: 80 },
              { x: 4.0, y: 86 },
              { x: 6.0, y: 90 },
              { x: 7.5, y: 92 }
            ],
            predictRaw: function (x) {
              return 58 + 36 * (1 - Math.exp(-0.42 * x));
            },
            predict: function (x) {
              return Math.round(58 + 36 * (1 - Math.exp(-0.42 * x)));
            },
            patternSummary: "Diminishing-returns curve (rapid early gain, then plateau)",
            explanation:
              "Illustrates how models learn non-linear relationships where adding early training examples yields larger gains than later ones."
          }
        ]
      }
    };

    let activeDomainKey = "language";
    let activeSampleIndex = 0;
    let activeMlValue = 5.0;

    function updateDomainIndicator(tabEl) {
      if (!indicator || !tabEl) return;
      const navRect = tablist.parentElement.getBoundingClientRect();
      const tabRect = tabEl.getBoundingClientRect();
      indicator.style.width = tabRect.width + "px";
      indicator.style.transform = "translate3d(" + (tabRect.left - navRect.left) + "px, 0, 0)";
      indicator.classList.add("is-visible");
    }

    function animateConnectorGroup(groupNum, delayMs) {
      if (prefersReducedMotion) return;
      const paths = pipeline.querySelectorAll('.ai-conn-line[data-conn-group="' + groupNum + '"]');
      const nodes = pipeline.querySelectorAll('.ai-conn-node[data-conn-group="' + groupNum + '"]');

      paths.forEach(function (path) {
        if (typeof path.getTotalLength !== "function") return;
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        if (typeof path.animate === "function") {
          path.animate(
            [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
            {
              duration: 300,
              delay: delayMs,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "forwards"
            }
          );
        } else {
          path.style.strokeDashoffset = "0";
        }
      });

      nodes.forEach(function (node) {
        if (typeof node.animate === "function") {
          node.animate(
            [{ opacity: 0.3 }, { opacity: 1 }],
            { duration: 200, delay: delayMs + 160, easing: "ease-out", fill: "forwards" }
          );
        }
      });
    }

    function pulseElement(el, delayMs) {
      if (prefersReducedMotion || !el || typeof el.animate !== "function") return;
      el.animate(
        [
          { opacity: 0.35, transform: "translateY(6px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 240, delay: delayMs || 0, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }

    function renderOutput(primaryLabel, primaryValue, detailsList, animate) {
      outputPrimaryLabel.textContent = primaryLabel;
      outputPrimaryValue.textContent = primaryValue;
      outputDetails.innerHTML = "";

      detailsList.forEach(function (row) {
        const div = document.createElement("div");
        div.className = "ai-output-row";
        const dt = document.createElement("dt");
        dt.textContent = row.term;
        const dd = document.createElement("dd");
        dd.textContent = row.value;
        div.appendChild(dt);
        div.appendChild(dd);
        outputDetails.appendChild(div);
      });

      if (animate) {
        pulseElement(outputPrimaryValue.parentElement, 160);
      }
    }

    function renderLanguageSample(sample, animate) {
      stage1Tag.textContent = sample.stage1Tag;
      stage1Body.innerHTML = "";

      const quote = document.createElement("blockquote");
      quote.className = "ai-input-quote";
      quote.textContent = sample.sentence;
      const cap = document.createElement("p");
      cap.className = "ai-stage__caption";
      cap.textContent = sample.caption;
      stage1Body.appendChild(quote);
      stage1Body.appendChild(cap);

      stage2Tag.textContent = "Tokenization · " + sample.tokens.length + " units";
      stage2Body.innerHTML = "";

      const grid = document.createElement("div");
      grid.className = "ai-token-grid";

      sample.tokens.forEach(function (tok, idx) {
        const card = document.createElement("div");
        card.className = "ai-token" + (tok.punct ? " ai-token--punct" : "");

        const idEl = document.createElement("span");
        idEl.className = "ai-token__id";
        idEl.textContent = "T0" + (idx + 1);

        const wordEl = document.createElement("span");
        wordEl.className = "ai-token__word";
        wordEl.textContent = tok.word;

        const roleEl = document.createElement("span");
        roleEl.className = "ai-token__role";
        roleEl.textContent = tok.role;

        card.appendChild(idEl);
        card.appendChild(wordEl);
        card.appendChild(roleEl);
        grid.appendChild(card);

        if (animate && !prefersReducedMotion && typeof card.animate === "function") {
          card.animate(
            [
              { opacity: 0, transform: "translateY(8px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 240, delay: 90 + idx * 45, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
          );
        }
      });

      const rel = document.createElement("p");
      rel.className = "ai-process-relation";
      rel.innerHTML = "<strong>Structure:</strong> " + sample.relation;

      stage2Body.appendChild(grid);
      stage2Body.appendChild(rel);

      renderOutput(sample.outputPrimaryLabel, sample.outputPrimary, sample.details, animate);

      if (animate) {
        pulseElement(quote, 0);
        animateConnectorGroup(1, 40);
        animateConnectorGroup(2, 150);
      }
    }

    function renderVisionSample(sample, animate) {
      stage1Tag.textContent = sample.stage1Tag;
      stage1Body.innerHTML =
        '<div class="ai-vision-frame">' + sample.renderBase() + "</div>" +
        '<p class="ai-stage__caption">' + sample.caption + "</p>";

      stage2Tag.textContent = sample.stage2Tag;
      const chipsHtml = sample.features
        .map(function (f) {
          return '<span class="ai-feature-chip"><span class="ai-feature-chip__dot" aria-hidden="true"></span>' + f + "</span>";
        })
        .join("");

      stage2Body.innerHTML =
        '<div class="ai-vision-frame">' + sample.renderBase() + sample.overlaySvg + "</div>" +
        '<div class="ai-feature-list" aria-label="Highlighted visual features">' + chipsHtml + "</div>";

      renderOutput(sample.outputPrimaryLabel, sample.outputPrimary, sample.details, animate);

      if (animate) {
        pulseElement(stage1Body, 0);
        pulseElement(stage2Body, 90);
        animateConnectorGroup(1, 40);
        animateConnectorGroup(2, 150);
      }
    }

    function buildMlChartSvg(sample, currentX, predictedY) {
      const padL = 42;
      const padR = 18;
      const padT = 18;
      const padB = 34;
      const w = 360;
      const h = 204;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      function mapX(x) {
        return padL + ((x - sample.minX) / (sample.maxX - sample.minX)) * plotW;
      }
      function mapY(y) {
        const clamped = Math.max(sample.minY, Math.min(sample.maxY, y));
        return padT + plotH - ((clamped - sample.minY) / (sample.maxY - sample.minY)) * plotH;
      }

      /* Build smooth unrounded polyline path across domain range */
      const curvePts = [];
      for (let i = 0; i <= 36; i++) {
        const xv = sample.minX + ((sample.maxX - sample.minX) * i) / 36;
        const yv = sample.predictRaw ? sample.predictRaw(xv) : sample.predict(xv);
        curvePts.push(mapX(xv).toFixed(2) + "," + mapY(yv).toFixed(2));
      }

      const rawY = sample.predictRaw ? sample.predictRaw(currentX) : predictedY;
      const px = mapX(currentX);
      const py = mapY(rawY);
      const midY = Math.round((sample.minY + sample.maxY) / 2);

      const dotsHtml = sample.points
        .map(function (pt) {
          return '<circle cx="' + mapX(pt.x).toFixed(1) + '" cy="' + mapY(pt.y).toFixed(1) + '" r="4" fill="#0B1D3A" opacity="0.72"/>';
        })
        .join("");

      const labelText = predictedY + " " + sample.yUnit;
      const pillW = Math.max(46, labelText.length * 6.8 + 12);
      const placeLeft = px > padL + pillW + 18;
      const pillX = placeLeft ? px - pillW - 10 : px + 10;
      const pillY = py < padT + 26 ? py + 8 : py - 24;
      const textX = pillX + pillW / 2;
      const textY = pillY + 13.5;

      return (
        '<svg class="ai-chart-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Illustrative trend chart mapping ' +
        sample.xLabel + " to " + sample.yLabel + '. Highlighted estimate: ' + labelText + " at " + currentX + " " + sample.xUnit + '">' +
        /* Horizontal Gridlines */
        '<g stroke="rgba(11,29,58,0.1)" stroke-width="1">' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + (w - padR) + '" y2="' + padT + '"/>' +
        '<line x1="' + padL + '" y1="' + (padT + plotH / 2).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + (padT + plotH / 2).toFixed(1) + '"/>' +
        "</g>" +
        /* Axes */
        '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (w - padR) + '" y2="' + (padT + plotH) + '" stroke="#0B1D3A" stroke-width="1.25"/>' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="#0B1D3A" stroke-width="1.25"/>' +
        /* Axis Ticks */
        '<g fill="#475569" font-family="Source Sans 3, sans-serif" font-size="10.5">' +
        '<text x="' + (padL - 6) + '" y="' + (padT + 4) + '" text-anchor="end">' + sample.maxY + "</text>" +
        '<text x="' + (padL - 6) + '" y="' + (padT + plotH / 2 + 4).toFixed(1) + '" text-anchor="end">' + midY + "</text>" +
        '<text x="' + (padL - 6) + '" y="' + (padT + plotH + 3) + '" text-anchor="end">' + sample.minY + "</text>" +
        '<text x="' + (padL + plotW / 2).toFixed(1) + '" y="' + (h - 6) + '" text-anchor="middle" font-weight="600">' + sample.xLabel + " (" + sample.xUnit + ")</text>" +
        "</g>" +
        /* Trend Curve */
        '<polyline points="' + curvePts.join(" ") + '" fill="none" stroke="#005BCB" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round"/>' +
        /* Historical Observations */
        dotsHtml +
        /* Active Projection Crosshairs */
        '<line x1="' + px.toFixed(1) + '" y1="' + (padT + plotH) + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#005BCB" stroke-width="1.25" stroke-dasharray="4 3"/>' +
        '<line x1="' + padL + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#005BCB" stroke-width="1.25" stroke-dasharray="4 3"/>' +
        /* Highlighted Prediction Node & Crisp Value Pill */
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6" fill="#FFFFFF" stroke="#005BCB" stroke-width="2.5"/>' +
        '<rect x="' + pillX.toFixed(1) + '" y="' + pillY.toFixed(1) + '" width="' + pillW.toFixed(1) + '" height="19" rx="3" fill="#FFFFFF" stroke="#005BCB" stroke-width="1"/>' +
        '<text x="' + textX.toFixed(1) + '" y="' + textY.toFixed(1) + '" text-anchor="middle" fill="#005BCB" font-family="Source Sans 3, sans-serif" font-size="11" font-weight="700">' + labelText + "</text>" +
        "</svg>"
      );
    }

    function updateMlPrediction(sample, val, animate) {
      const predicted = sample.predict(val);
      const valBadge = document.getElementById("aiMlValBadge");
      const chartContainer = document.getElementById("aiMlChartWrap");
      if (valBadge) valBadge.textContent = val.toFixed(1) + " " + sample.xUnit;
      if (chartContainer) chartContainer.innerHTML = buildMlChartSvg(sample, val, predicted);

      renderOutput(
        "Estimated " + sample.yLabel + " (at " + val.toFixed(1) + " " + sample.xUnit + ")",
        "~" + predicted + " " + sample.yUnit,
        [
          { term: "Learned Pattern", value: sample.patternSummary },
          { term: "How It Works", value: sample.explanation }
        ],
        animate
      );
    }

    function renderMlSample(sample, animate) {
      activeMlValue = sample.defaultX;
      stage1Tag.textContent = sample.stage1Tag;

      const rowsHtml = sample.points
        .slice(0, 4)
        .map(function (pt) {
          return "<tr><td>" + pt.x.toFixed(1) + " " + sample.xUnit + "</td><td>" + pt.y + " " + sample.yUnit + "</td></tr>";
        })
        .join("");

      stage1Body.innerHTML =
        '<table class="ai-ml-table" aria-label="Sample historical dataset">' +
        "<thead><tr><th>" + sample.xLabel + "</th><th>" + sample.yLabel + "</th></tr></thead>" +
        "<tbody>" + rowsHtml + "</tbody>" +
        "</table>" +
        '<div class="ai-ml-slider-box">' +
        '<div class="ai-ml-slider-head">' +
        '<label class="ai-ml-slider-label" for="aiMlRangeInput">Test New ' + sample.xLabel + "</label>" +
        '<span class="ai-ml-slider-val" id="aiMlValBadge">' + activeMlValue.toFixed(1) + " " + sample.xUnit + "</span>" +
        "</div>" +
        '<input type="range" class="ai-ml-range" id="aiMlRangeInput" min="' + sample.minX + '" max="' + sample.maxX + '" step="' + sample.step + '" value="' + activeMlValue + '">' +
        '<div class="ai-ml-slider-bounds"><span>' + sample.minX + " " + sample.xUnit + "</span><span>" + sample.maxX + " " + sample.xUnit + "</span></div>" +
        "</div>";

      stage2Tag.textContent = "Pattern & Trend Fit";
      stage2Body.innerHTML =
        '<div class="ai-chart-wrap" id="aiMlChartWrap"></div>' +
        '<p class="ai-stage__caption">Navy dots show historical examples; the blue curve fits the overall pattern to project the highlighted estimate.</p>';

      updateMlPrediction(sample, activeMlValue, animate);

      const rangeInput = document.getElementById("aiMlRangeInput");
      if (rangeInput) {
        rangeInput.addEventListener("input", function () {
          activeMlValue = parseFloat(rangeInput.value);
          updateMlPrediction(sample, activeMlValue, false);
        });
      }

      if (animate) {
        pulseElement(stage1Body, 0);
        pulseElement(stage2Body, 80);
        animateConnectorGroup(1, 40);
        animateConnectorGroup(2, 150);
      }
    }

    function renderActiveSample(animate) {
      const domain = AI_DOMAINS[activeDomainKey];
      if (!domain) return;
      const sample = domain.samples[activeSampleIndex] || domain.samples[0];

      const sampleBtns = Array.from(sampleList.querySelectorAll(".ai-sample-btn"));
      sampleBtns.forEach(function (btn, idx) {
        const isCurrent = idx === activeSampleIndex;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      stage3Tag.textContent = domain.stage3Tag;

      if (activeDomainKey === "language") {
        renderLanguageSample(sample, animate);
      } else if (activeDomainKey === "vision") {
        renderVisionSample(sample, animate);
      } else if (activeDomainKey === "ml") {
        renderMlSample(sample, animate);
      }
    }

    function renderDomain(domainKey, animate) {
      const domain = AI_DOMAINS[domainKey];
      if (!domain) return;

      activeDomainKey = domainKey;
      activeSampleIndex = 0;

      tabs.forEach(function (tab) {
        const isCurrent = tab.dataset.domain === domainKey;
        tab.classList.toggle("is-active", isCurrent);
        tab.setAttribute("aria-selected", String(isCurrent));
        tab.setAttribute("tabindex", isCurrent ? "0" : "-1");
        if (isCurrent) updateDomainIndicator(tab);
      });

      panel.setAttribute("aria-labelledby", domain.tabId);
      domainDesc.textContent = domain.description;
      sampleLabel.textContent = domain.sampleLabel;
      takeawayTitle.textContent = domain.takeawayTitle;
      takeawayText.textContent = domain.takeawayText;

      /* Rebuild sample selector buttons for this domain */
      sampleList.innerHTML = "";
      domain.samples.forEach(function (sample, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ai-sample-btn" + (idx === 0 ? " is-active" : "");
        btn.dataset.sampleIndex = String(idx);
        btn.setAttribute("aria-pressed", String(idx === 0));

        const idxSpan = document.createElement("span");
        idxSpan.className = "ai-sample-btn__index";
        idxSpan.textContent = LETTERS[idx] || String(idx + 1);

        const textSpan = document.createElement("span");
        textSpan.className = "ai-sample-btn__text";
        textSpan.textContent = sample.label;

        btn.appendChild(idxSpan);
        btn.appendChild(textSpan);
        btn.addEventListener("click", function () {
          activeSampleIndex = idx;
          renderActiveSample(true);
        });
        sampleList.appendChild(btn);
      });

      renderActiveSample(animate);
    }

    /* Tab Click & Accessible Keyboard Navigation (ArrowLeft, ArrowRight, Home, End) */
    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        if (tab.dataset.domain !== activeDomainKey) {
          renderDomain(tab.dataset.domain, true);
        }
      });

      tab.addEventListener("keydown", function (event) {
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIdx = 0;
        if (event.key === "End") nextIdx = tabs.length - 1;

        if (nextIdx !== null) {
          event.preventDefault();
          const targetTab = tabs[nextIdx];
          targetTab.focus();
          renderDomain(targetTab.dataset.domain, true);
        }
      });
    });

    /* Initial Render & Indicator Sync */
    renderDomain("language", false);

    window.addEventListener("resize", function () {
      const currentTab = tablist.querySelector('[role="tab"].is-active');
      if (currentTab) updateDomainIndicator(currentTab);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        const currentTab = tablist.querySelector('[role="tab"].is-active');
        if (currentTab) updateDomainIndicator(currentTab);
      });
    }

    /* Subtle circuit reveal once when exhibit enters viewport */
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const pipeObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateConnectorGroup(1, 80);
              animateConnectorGroup(2, 260);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      pipeObserver.observe(pipeline);
    }
  }

  /* ------------------------------------------------------------------------
     6. Core Curriculum Pillars Accordion + Geometric SVG Animations
     ------------------------------------------------------------------------ */
  function initCurriculumAccordion() {
    const accordion = document.getElementById("curriculumAccordion");
    if (!accordion) return;

    const items = Array.from(accordion.querySelectorAll(".accordion-item"));
    const diagrams = Array.from(document.querySelectorAll(".geo-diagram"));
    const diagramIndex = document.getElementById("diagramIndex");
    const diagramLabel = document.getElementById("diagramLabel");
    const diagramCaption = document.getElementById("diagramCaption");

    const pillarMeta = [
      {
        index: "01 / 06",
        label: "AI Fundamentals",
        caption: "Search algorithms, formal logic, knowledge representation, and intelligent agent architecture."
      },
      {
        index: "02 / 06",
        label: "Machine Learning & Data Science",
        caption: "Statistical modeling, decision boundaries, empirical generalization, and data-driven evaluation."
      },
      {
        index: "03 / 06",
        label: "Natural Language Processing",
        caption: "Syntactic parsing, token representation, semantic embeddings, and multilingual text analysis."
      },
      {
        index: "04 / 06",
        label: "Deep Learning & Computer Vision",
        caption: "Multi-layer neural topologies, visual perception, gradient optimization, and representation learning."
      },
      {
        index: "05 / 06",
        label: "Generative AI & Intelligent Systems",
        caption: "Transformer self-attention matrices, generative architectures, and applied intelligent systems."
      },
      {
        index: "06 / 06",
        label: "Responsible AI & Ethics",
        caption: "Balanced governance axes for fairness auditing, transparency, privacy, and human oversight."
      }
    ];

    function animateDiagramSvg(svgEl) {
      if (!svgEl || prefersReducedMotion) return;
      const lines = svgEl.querySelectorAll(".geo-line");
      const nodes = svgEl.querySelectorAll(".geo-node");

      lines.forEach(function (line, i) {
        if (typeof line.getTotalLength !== "function") return;
        const len = line.getTotalLength();
        if (typeof line.animate === "function") {
          line.animate(
            [
              { strokeDasharray: len + " " + len, strokeDashoffset: len },
              { strokeDasharray: len + " " + len, strokeDashoffset: 0 }
            ],
            {
              duration: 520,
              delay: i * 24,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both"
            }
          );
        }
      });

      nodes.forEach(function (node, i) {
        if (typeof node.animate === "function") {
          node.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            {
              duration: 320,
              delay: 140 + i * 28,
              easing: "ease-out",
              fill: "both"
            }
          );
        }
      });
    }

    function activatePillar(targetIndex) {
      items.forEach(function (item, idx) {
        const trigger = item.querySelector(".accordion-trigger");
        const isTarget = idx === targetIndex;
        item.classList.toggle("is-open", isTarget);
        if (trigger) trigger.setAttribute("aria-expanded", String(isTarget));
      });

      diagrams.forEach(function (svg, idx) {
        const isTarget = idx === targetIndex;
        svg.classList.toggle("is-active", isTarget);
        if (isTarget) animateDiagramSvg(svg);
      });

      const meta = pillarMeta[targetIndex];
      if (meta) {
        if (diagramIndex) diagramIndex.textContent = meta.index;
        if (diagramLabel) diagramLabel.textContent = meta.label;
        if (diagramCaption) diagramCaption.textContent = meta.caption;
      }
    }

    items.forEach(function (item, idx) {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", function () {
        activatePillar(idx);
      });

      trigger.addEventListener("keydown", function (event) {
        let nextIdx = null;
        if (event.key === "ArrowDown") nextIdx = (idx + 1) % items.length;
        if (event.key === "ArrowUp") nextIdx = (idx - 1 + items.length) % items.length;
        if (event.key === "Home") nextIdx = 0;
        if (event.key === "End") nextIdx = items.length - 1;

        if (nextIdx !== null) {
          event.preventDefault();
          const nextBtn = items[nextIdx].querySelector(".accordion-trigger");
          if (nextBtn) nextBtn.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Career Opportunities Interactive Detail Switcher
     ------------------------------------------------------------------------ */
  function initCareers() {
    const rows = Array.from(document.querySelectorAll(".career-row"));
    const inner = document.getElementById("careerDetailInner");
    const indexEl = document.getElementById("careerDetailIndex");
    const domainEl = document.getElementById("careerDetailDomain");
    const titleEl = document.getElementById("careerDetailTitle");
    const descEl = document.getElementById("careerDetailDesc");
    const skillsEl = document.getElementById("careerDetailSkills");

    if (!rows.length || !inner) return;

    const careersData = {
      "ai-engineer": {
        index: "Pathway 01",
        domain: "Systems & Architecture",
        title: "AI Engineer",
        description:
          "Designs, integrates, and deploys intelligent software architectures that bring reasoning, decision support, perception, and automation into production environments.",
        skills: [
          "System Architecture & Software Engineering",
          "Model Integration & API Orchestration",
          "Performance Evaluation & Reliability Testing",
          "Responsible Deployment Practices"
        ]
      },
      "ml-engineer": {
        index: "Pathway 02",
        domain: "Modeling & Infrastructure",
        title: "Machine Learning Engineer",
        description:
          "Develops scalable training pipelines, optimizes model inference efficiency, and monitors statistical performance across evolving real-world datasets.",
        skills: [
          "Statistical Modeling & Optimization",
          "Data Pipelines & Feature Engineering",
          "Experiment Tracking & Model Validation",
          "Scalable Inference Engineering"
        ]
      },
      "cv-engineer": {
        index: "Pathway 03",
        domain: "Perception & Visual AI",
        title: "Computer Vision Engineer",
        description:
          "Builds neural perception systems for image classification, object detection, spatial understanding, and visual quality analysis across industry and research domains.",
        skills: [
          "Convolutional & Vision Transformer Models",
          "Image Processing & Spatial Analysis",
          "Real-Time Inference Optimization",
          "Multimodal Sensor Integration"
        ]
      },
      "nlp-engineer": {
        index: "Pathway 04",
        domain: "Language Systems",
        title: "NLP Engineer",
        description:
          "Develops computational pipelines for text classification, information extraction, semantic search, and multilingual language understanding within broader AI products.",
        skills: [
          "Tokenization & Text Representation",
          "Semantic Embeddings & Information Retrieval",
          "Multilingual & Regional Text Processing",
          "Language Model Adaptation & Evaluation"
        ]
      },
      "ai-researcher": {
        index: "Pathway 05",
        domain: "Academic & Applied Research",
        title: "AI Research Scientist",
        description:
          "Investigates open scientific questions in machine learning theory, neural interpretability, multimodal reasoning, and socially responsible artificial intelligence.",
        skills: [
          "Experimental Research & Technical Writing",
          "Algorithm Design & Mathematical Modeling",
          "Benchmarking & Model Interpretability",
          "Ethical AI & Fairness Analysis"
        ]
      },
      "data-scientist": {
        index: "Pathway 06",
        domain: "Analytics & Decision Science",
        title: "Data Scientist",
        description:
          "Extracts actionable insights from structured and unstructured datasets—combining statistical inference, predictive modeling, and clear analytical storytelling.",
        skills: [
          "Probability, Statistics & Hypothesis Testing",
          "Predictive Analytics & Pattern Discovery",
          "Exploratory Data Analysis & Visualization",
          "Domain-Informed Decision Modeling"
        ]
      }
    };

    let activeKey = "ai-engineer";
    let swapTimer = null;

    function selectCareer(key) {
      if (key === activeKey || !careersData[key]) return;
      activeKey = key;

      rows.forEach(function (row) {
        const isCurrent = row.dataset.career === key;
        row.classList.toggle("is-active", isCurrent);
        row.setAttribute("aria-selected", String(isCurrent));
      });

      const data = careersData[key];
      window.clearTimeout(swapTimer);

      const applyContent = function () {
        indexEl.textContent = data.index;
        domainEl.textContent = data.domain;
        titleEl.textContent = data.title;
        descEl.textContent = data.description;
        skillsEl.innerHTML = "";
        data.skills.forEach(function (skill) {
          const li = document.createElement("li");
          li.textContent = skill;
          skillsEl.appendChild(li);
        });
        inner.classList.remove("is-swapping");
      };

      if (prefersReducedMotion) {
        applyContent();
      } else {
        inner.classList.add("is-swapping");
        swapTimer = window.setTimeout(applyContent, 140);
      }
    }

    rows.forEach(function (row, idx) {
      row.addEventListener("mouseenter", function () {
        selectCareer(row.dataset.career);
      });

      row.addEventListener("focus", function () {
        selectCareer(row.dataset.career);
      });

      row.addEventListener("click", function () {
        selectCareer(row.dataset.career);
      });

      row.addEventListener("keydown", function (event) {
        let nextIdx = null;
        if (event.key === "ArrowDown") nextIdx = (idx + 1) % rows.length;
        if (event.key === "ArrowUp") nextIdx = (idx - 1 + rows.length) % rows.length;
        if (nextIdx !== null) {
          event.preventDefault();
          rows[nextIdx].focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible Admission Information Modal (Focus Trap & Keyboard Support)
     ------------------------------------------------------------------------ */
  function initAdmissionModal() {
    const modal = document.getElementById("admissionModal");
    if (!modal) return;

    const openButtons = document.querySelectorAll("[data-open-admission-modal]");
    const closeTriggers = modal.querySelectorAll("[data-close-admission-modal], #closeAdmissionModal");
    const closeBtn = document.getElementById("closeAdmissionModal");

    let lastFocusedElement = null;

    function getFocusableElements() {
      return Array.from(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    function openModal(trigger) {
      lastFocusedElement = trigger || document.activeElement;
      modal.hidden = false;
      document.body.classList.add("is-modal-open");
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("is-modal-open");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn);
      });
    });

    closeTriggers.forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Viewport-Triggered Editorial Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll(".reveal-rule, .reveal-clip, .reveal-text, .reveal-fade");
    if (!revealEls.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-in-view");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.1
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     10. Footer Year, Back to Top & Initialization
     ------------------------------------------------------------------------ */
  function initFooterUtilities() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeroEntrance();
    initScrollSystem();
    initNavigation();
    initMobileMenu();
    initAiExperience();
    initCurriculumAccordion();
    initCareers();
    initAdmissionModal();
    initScrollReveals();
    initFooterUtilities();
  });
})();
