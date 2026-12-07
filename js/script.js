/* ==========================================================================
   SLSU BS AI–NLP — Interactive Motion & UI System (Vanilla JS)
   Designed & Developed by BREAKPOINT Creative Design Agency
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Signature Hero Opening Sequence (< 1.5s, non-blocking)
     ------------------------------------------------------------------------ */
  function initHeroEntrance() {
    if (prefersReducedMotion) return;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add("hero-anim-ready");
        runHeroTokenSequence();
      });
    });
  }

  function runHeroTokenSequence() {
    const accentWord = document.getElementById("heroAccentWord");
    const tokenStream = document.getElementById("heroTokenStream");
    if (!accentWord || !tokenStream) return;

    const tokens = ["[ lang ]", "[ token ]", "[ vector ]", "[ parse ]"];
    accentWord.style.opacity = "0";
    tokenStream.style.opacity = "1";

    let step = 0;
    const stepDuration = 125;

    function nextToken() {
      if (step < tokens.length) {
        tokenStream.textContent = tokens[step];
        if (typeof tokenStream.animate === "function") {
          tokenStream.animate(
            [
              { opacity: 0.35, transform: "translateY(4px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 110, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
          );
        }
        step += 1;
        window.setTimeout(nextToken, stepDuration);
      } else {
        tokenStream.style.opacity = "0";
        tokenStream.textContent = "";
        accentWord.style.opacity = "1";
        if (typeof accentWord.animate === "function") {
          accentWord.animate(
            [
              { opacity: 0, transform: "translateY(8px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
          );
        }
      }
    }

    // Begin token sequence immediately after headline line 2 enters
    window.setTimeout(nextToken, 420);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Progress Bar & Subtle Hero Parallax
     ------------------------------------------------------------------------ */
  function initScrollSystem() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");
    const parallaxTarget = document.getElementById("heroParallaxTarget");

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

      if (parallaxTarget && !prefersReducedMotion && window.innerWidth > 960) {
        const clamped = Math.min(scrollY, 720);
        const offsetY = clamped * 0.045;
        parallaxTarget.style.transform = "translate3d(0, " + offsetY.toFixed(2) + "px, 0)";
      } else if (parallaxTarget) {
        parallaxTarget.style.transform = "";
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
     5. Interactive NLP Experience ("How Machines Understand Language.")
     ------------------------------------------------------------------------ */
  function initNlpExperience() {
    const buttons = Array.from(document.querySelectorAll(".nlp-sentence-btn"));
    const inputText = document.getElementById("nlpInputText");
    const inputLang = document.getElementById("nlpInputLang");
    const inputCaption = document.getElementById("nlpInputCaption");
    const tokenList = document.getElementById("nlpTokenList");
    const tokenCount = document.getElementById("nlpTokenCount");
    const outputIntent = document.getElementById("nlpOutputIntent");
    const outputConcepts = document.getElementById("nlpOutputConcepts");
    const outputMeaning = document.getElementById("nlpOutputMeaning");
    const pipeline = document.getElementById("nlpPipeline");

    if (!buttons.length || !tokenList || !pipeline) return;

    const samples = {
      ai: {
        sentence: "“Artificial intelligence understands language.”",
        language: "English · Declarative",
        caption: "Raw character string received directly from human communication.",
        tokens: [
          { word: "Artificial", role: "Modifier" },
          { word: "intelligence", role: "Subject" },
          { word: "understands", role: "Action" },
          { word: "language", role: "Object" },
          { word: ".", role: "Boundary", punct: true }
        ],
        intent: "Informative Statement (Capability)",
        concepts: "Artificial Intelligence → Comprehension → Human Language",
        meaning:
          "Expresses that computational AI systems are designed to analyze, model, and interpret human linguistic structure."
      },
      bisaya: {
        sentence: "“Maayong buntag!”",
        language: "Cebuano / Bisaya · Salutation",
        caption: "Regional Philippine language phrase demonstrating multilingual NLP representation.",
        tokens: [
          { word: "Maayong", role: "Positive Modifier" },
          { word: "buntag", role: "Time Noun (Morning)" },
          { word: "!", role: "Expressive Tone", punct: true }
        ],
        intent: "Social Greeting (Morning Salutation)",
        concepts: "Good / Pleasant + Morning + Warm Exclamation",
        meaning:
          "Interpreted as “Good morning!”—a warm Cebuano/Visayan greeting conveying goodwill at the start of the day."
      },
      tech: {
        sentence: "“Technology connects people.”",
        language: "English · Relational Statement",
        caption: "Concise subject–verb–object clause expressing social connectivity.",
        tokens: [
          { word: "Technology", role: "Agent / Subject" },
          { word: "connects", role: "Relational Verb" },
          { word: "people", role: "Beneficiary / Object" },
          { word: ".", role: "Boundary", punct: true }
        ],
        intent: "Conceptual Assertion (Human Impact)",
        concepts: "Technology → Bridge / Link → Human Communities",
        meaning:
          "Conveys that digital and computational tools serve as a bridge enabling communication and collaboration among individuals."
      }
    };

    function animateConnectorGroup(groupNum, delayMs) {
      if (prefersReducedMotion) return;
      const paths = pipeline.querySelectorAll('.nlp-conn-line[data-conn-group="' + groupNum + '"]');
      const nodes = pipeline.querySelectorAll('.nlp-conn-node[data-conn-group="' + groupNum + '"]');

      paths.forEach(function (path) {
        if (typeof path.getTotalLength !== "function") return;
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        if (typeof path.animate === "function") {
          path.animate(
            [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
            {
              duration: 420,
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
            [{ opacity: 0.25 }, { opacity: 1 }],
            {
              duration: 240,
              delay: delayMs + 280,
              easing: "ease-out",
              fill: "forwards"
            }
          );
        }
      });
    }

    function renderSample(key, animate) {
      const data = samples[key];
      if (!data) return;

      buttons.forEach(function (btn) {
        const isCurrent = btn.dataset.sentenceKey === key;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      // Stage 01: Input
      inputText.textContent = data.sentence;
      inputLang.textContent = data.language;
      inputCaption.textContent = data.caption;

      if (animate && !prefersReducedMotion && typeof inputText.animate === "function") {
        inputText.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }

      // Connector 1 -> 2
      if (animate) animateConnectorGroup(1, 80);

      // Stage 02: Tokenization
      tokenList.innerHTML = "";
      tokenCount.textContent = data.tokens.length + " tokens";

      data.tokens.forEach(function (tok, idx) {
        const item = document.createElement("div");
        item.className = "nlp-token" + (tok.punct ? " nlp-token--punct" : "");

        const idSpan = document.createElement("span");
        idSpan.className = "nlp-token__id";
        idSpan.textContent = "T0" + (idx + 1);

        const wordSpan = document.createElement("span");
        wordSpan.className = "nlp-token__word";
        wordSpan.textContent = tok.word;

        const roleSpan = document.createElement("span");
        roleSpan.className = "nlp-token__role";
        roleSpan.textContent = tok.role;

        item.appendChild(idSpan);
        item.appendChild(wordSpan);
        item.appendChild(roleSpan);
        tokenList.appendChild(item);

        if (animate && !prefersReducedMotion && typeof item.animate === "function") {
          item.animate(
            [
              { opacity: 0, transform: "translateY(12px) scale(0.96)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ],
            {
              duration: 360,
              delay: 160 + idx * 65,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both"
            }
          );
        }
      });

      // Connector 2 -> 3
      const stage3Delay = 180 + data.tokens.length * 55;
      if (animate) animateConnectorGroup(2, stage3Delay);

      // Stage 03: Output Interpretation
      outputIntent.textContent = data.intent;
      outputConcepts.textContent = data.concepts;
      outputMeaning.textContent = data.meaning;

      const outputRows = pipeline.querySelectorAll(".nlp-output-row");
      if (animate && !prefersReducedMotion) {
        outputRows.forEach(function (row, idx) {
          if (typeof row.animate === "function") {
            row.animate(
              [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "translateY(0)" }
              ],
              {
                duration: 340,
                delay: stage3Delay + 140 + idx * 60,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "both"
              }
            );
          }
        });
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderSample(btn.dataset.sentenceKey, true);
      });
    });

    // Trigger subtle circuit line animation once when pipeline enters viewport
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const pipeObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateConnectorGroup(1, 100);
              animateConnectorGroup(2, 340);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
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
        label: "Machine Learning",
        caption: "Statistical modeling, decision boundaries, empirical generalization, and evaluation methodology."
      },
      {
        index: "03 / 06",
        label: "Natural Language Processing",
        caption: "Syntactic parsing, token representation, semantic embeddings, and multilingual language modeling."
      },
      {
        index: "04 / 06",
        label: "Deep Learning",
        caption: "Multi-layer neural topologies, gradient optimization, and hierarchical representation learning."
      },
      {
        index: "05 / 06",
        label: "Generative AI & LLMs",
        caption: "Transformer self-attention matrices, contextual token generation, and retrieval-augmented systems."
      },
      {
        index: "06 / 06",
        label: "Responsible AI & Ethics",
        caption: "Balanced governance axes for fairness auditing, linguistic inclusivity, privacy, and human oversight."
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
          "Designs, integrates, and deploys intelligent software architectures that bring reasoning, decision support, and automated language capabilities into production environments.",
        skills: [
          "System Architecture & Software Engineering",
          "Model Integration & API Orchestration",
          "Performance Evaluation & Reliability Testing",
          "Responsible Deployment Practices"
        ]
      },
      "nlp-engineer": {
        index: "Pathway 02",
        domain: "Language Technology",
        title: "NLP Engineer",
        description:
          "Specializes in building computational pipelines for text classification, information extraction, semantic search, speech-to-text integration, and multilingual language understanding.",
        skills: [
          "Tokenization & Computational Linguistics",
          "Semantic Embeddings & Information Retrieval",
          "Multilingual & Regional Text Processing",
          "Transformer Fine-Tuning & Evaluation"
        ]
      },
      "ml-engineer": {
        index: "Pathway 03",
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
      "ai-app-dev": {
        index: "Pathway 04",
        domain: "Product Engineering",
        title: "AI Application Developer",
        description:
          "Crafts intuitive web, mobile, and enterprise software products powered by conversational interfaces, intelligent document workflows, and assistive language tools.",
        skills: [
          "Full-Stack Application Development",
          "Conversational UX & Prompt Architecture",
          "Retrieval-Augmented Workflows",
          "Human-Centered Interaction Design"
        ]
      },
      "lang-researcher": {
        index: "Pathway 05",
        domain: "Academic & Applied Research",
        title: "Language Technology Researcher",
        description:
          "Investigates open scientific questions in computational linguistics, neural interpretability, and digital preservation of under-resourced and Philippine regional languages.",
        skills: [
          "Experimental Research & Technical Writing",
          "Corpus Construction & Annotation",
          "Linguistic Analysis & Evaluation Benchmarks",
          "Ethical AI & Fairness Analysis"
        ]
      },
      "data-scientist": {
        index: "Pathway 06",
        domain: "Analytics & Decision Science",
        title: "Data Scientist",
        description:
          "Extracts actionable insights from structured records and unstructured text corpora—combining statistical inference, predictive modeling, and clear analytical storytelling.",
        skills: [
          "Probability, Statistics & Hypothesis Testing",
          "Unstructured Text Mining & Topic Modeling",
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
     10. Footer Year & Initialization
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeroEntrance();
    initScrollSystem();
    initNavigation();
    initMobileMenu();
    initNlpExperience();
    initCurriculumAccordion();
    initCareers();
    initAdmissionModal();
    initScrollReveals();
    initFooterYear();
  });
})();
