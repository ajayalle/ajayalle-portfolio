
  /*
    OPTIONAL LIVE AI BACKEND
    For a real LLM agent, define:
      window.AJAY_AI_ENDPOINT = "/api/ai";
    The browser sends { message, recruiterMode } to that endpoint.
    Keep API keys on your server — never put provider keys in this HTML.
  */

  // Nav scroll state
  const nav = document.getElementById('siteNav');
  const finalFooter = document.querySelector('.final-footer');

    const footerNavObserver = new IntersectionObserver(
     ([entry]) => {
        nav.classList.toggle('hide-ending-nav', entry.isIntersecting);
    },
    {
        threshold: 0.15
    }
    );

    if (finalFooter) {
    footerNavObserver.observe(finalFooter);
    }
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, {passive:true});

  // Mobile menu
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // Highlight the currently visible section in the vertical navigation.
  const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const trackedSections = sectionLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const setActiveNav = (id) => {
    sectionLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  };

  if (trackedSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveNav(visible.target.id);
    }, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: [0, .15, .4, .7]
    });
    trackedSections.forEach(section => navObserver.observe(section));
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.14});
  revealEls.forEach(el => io.observe(el));

  // Hero parallax (subtle)
  const heroBgType = document.getElementById('heroBgType');
  const heroPortrait = document.querySelector('.hero-slideshow');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      heroBgType.style.opacity = String(Math.max(.45, 1 - y*0.0007));
      heroPortrait.style.transform = `translateY(${y*0.06}px) scale(${1 + Math.min(y*0.00015,0.03)})`;
    }
  }, {passive:true});



  // Animated Journey Road
  // Works consistently on desktop and mobile.
  const road = document.querySelector('.road');
  const roadProgress = document.getElementById('roadProgress');
  const roadStops = Array.from(document.querySelectorAll('[data-road-stop]'));

  function updateJourneyRoad() {
    if (!road || !roadProgress || !roadStops.length) return;

    const rect = road.getBoundingClientRect();
    const viewportCenter = window.innerHeight * 0.52;

    // Progress follows the user's scroll through the whole road.
    const startY = rect.top + window.scrollY;
    const usableHeight = Math.max(rect.height, 1);
    const currentY = window.scrollY + viewportCenter;

    let progress = ((currentY - startY) / usableHeight) * 100;
    progress = Math.max(0, Math.min(100, progress));
    roadProgress.style.height = `${progress}%`;

    // Activate the milestone nearest the visual center of the screen.
    let closestIndex = 0;
    let closestDistance = Infinity;

    roadStops.forEach((stop, index) => {
      const r = stop.getBoundingClientRect();
      const markerCenter = r.top + Math.min(60, r.height * .18);
      const distance = Math.abs(markerCenter - viewportCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    roadStops.forEach((stop, index) => {
      stop.classList.toggle('active', index === closestIndex);
    });
  }

  let journeyTicking = false;
  function requestJourneyUpdate() {
    if (journeyTicking) return;
    journeyTicking = true;
    requestAnimationFrame(() => {
      updateJourneyRoad();
      journeyTicking = false;
    });
  }

  window.addEventListener('scroll', requestJourneyUpdate, {passive:true});
  window.addEventListener('resize', requestJourneyUpdate);
  window.addEventListener('load', updateJourneyRoad);
  updateJourneyRoad();

  // Hero portrait slideshow
  // One PNG is visible at a time. It changes every 3.5 seconds with a cinematic fade.
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  let heroSlideIndex = 0;
  const HERO_SLIDE_DURATION = 3500;
  const heroSlideshow = document.querySelector('.hero-slideshow');

  /*
    The uploaded PNGs are:
      1–3: portrait orientation
      4: landscape orientation

    The wrapper is resized from each image's NATURAL aspect ratio so no image
    is stretched or cropped into a fixed box.
  */
  function fitHeroToImage(img, animate = true) {
    if (!heroSlideshow || !img) return;

    const maxWidth = Math.min(window.innerWidth * 0.72, 520);
    const maxHeight = Math.min(window.innerHeight * 0.58, 590);

    const ratio = img.naturalWidth && img.naturalHeight
      ? img.naturalWidth / img.naturalHeight
      : 3 / 4;

    let width = maxWidth;
    let height = width / ratio;

    if (height > maxHeight) {
      height = maxHeight;
      width = height * ratio;
    }

    if (window.innerWidth <= 760) {
      const mobileMaxWidth = Math.min(window.innerWidth * 0.78, 440);
      const mobileMaxHeight = Math.min(window.innerHeight * 0.48, 500);

      width = mobileMaxWidth;
      height = width / ratio;

      if (height > mobileMaxHeight) {
        height = mobileMaxHeight;
        width = height * ratio;
      }
    }

    heroSlideshow.style.width = `${Math.round(width)}px`;
    heroSlideshow.style.height = `${Math.round(height)}px`;
  }

  function showHeroSlide(index) {
    if (!heroSlides.length) return;

    const current = heroSlides[heroSlideIndex];
    if (current) current.classList.remove('active');

    heroSlideIndex = (index + heroSlides.length) % heroSlides.length;
    const next = heroSlides[heroSlideIndex];

    const activate = () => {
      fitHeroToImage(next);
      requestAnimationFrame(() => next.classList.add('active'));
    };

    if (next.complete && next.naturalWidth) {
      activate();
    } else {
      next.addEventListener('load', activate, {once:true});
    }
  }

  function initHeroSlideshow() {
    if (!heroSlides.length) return;

    const first = heroSlides[0];

    const start = () => {
      fitHeroToImage(first, false);
      first.classList.add('active');

      setInterval(() => {
        showHeroSlide(heroSlideIndex + 1);
      }, HERO_SLIDE_DURATION);
    };

    if (first.complete && first.naturalWidth) {
      start();
    } else {
      first.addEventListener('load', start, {once:true});
    }
  }

  initHeroSlideshow();

  window.addEventListener('resize', () => {
    const active = heroSlides[heroSlideIndex];
    if (active) fitHeroToImage(active);
  });

  // ===================== CERTIFICATES =====================
  // Add certificates here. Put each certificate file in /certificates/.
  // file can be a .pdf, .png, .jpg, .jpeg or .webp.
  const certificates = [
    {
      category: "AICTE Internship",
      name: "Python With AI",
      org: "EWB EDU TECH PVT. LTD.",
      year: "2026",
      file: "EWB_Certificate_ALLE_AJAY_CHANDRASHEKHAR_EWB-INT-2026-01609.pdf"
    },
    {
      category: "Cloud / Data / AI",
      name: "Azure Cloud, Data & AI",
      org: "Microsoft",
      year: "2026",
      file: "Microsoft certificate.pdf"
    },
    {
      category: "AI & Green Skills",
      name: "Foundation Course on Artificial Intelligence and Green Skills",
      org: "Edunet Foundation — Skill4Future",
      year: "2025",
      file: "Edunet certificate.pdf"
    },
    {
      category: "Python",
      name: "The Joy of Computing Using Python",
      org: "NPTEL / SWAYAM",
      year: "2025",
      file: "The Joy of Computing using Python.pdf"
    },
    {
        category: "AI Foundation",
        name: "AI FUNDAMENTALS",
        org: "NavGurukul",
        year: "2026",
        file: "AI WORKSHOP (1).pdf"
    },
    {
      category: "COURSE",
      name: "AI/ML FOR GEODATA ANALYTICS",
      org: "IIRS ISRO",
      year: "2026",
      file: "AI ML for Geodata Analytics.pdf"
    },
    {
      category: "Generative AI",
      name: "Generative AI Mastermind",
      org: "Outskill",
      year: "2026",
      file: "Alle_Ajay_Chandrashekhar_Certificate.pdf"
    },
    {
      category: "AI Classroom",
      name: "AI Foundation Course",
      org: "JIO",
      year: "2026",
      file: "Jio AI Classroom Badge.pdf"
    },
    {
      category: "Emerging Technology",
      name: "Drone Technology: Foundation and Applications",
      org: "Bootcamp Program",
      year: "2025",
      file: "19_Alle Ajay Chandrashekhar_certificate.pdf"
    }
  ];

  const certGrid = document.getElementById("certGrid");
  const certModal = document.getElementById("certModal");
  const certModalTitle = document.getElementById("certModalTitle");
  const certModalContent = document.getElementById("certModalContent");
  const certModalClose = document.getElementById("certModalClose");

  function renderCertificates(){
    if(!certGrid) return;

    certGrid.innerHTML = certificates.map((cert, index) => `
      <article class="cert-card" data-cert-index="${index}" tabindex="0">
        <div>
          <div class="cert-cat">${cert.category}</div>
          <div class="cert-name">${cert.name}</div>
          <div class="cert-org">${cert.org}</div>
        </div>
        <div class="cert-foot">
          <span class="cert-year">${cert.year}</span>
          <button class="cert-btn" type="button" data-cert-view="${index}">
            View →
          </button>
        </div>
      </article>
    `).join("");

    certGrid.querySelectorAll("[data-cert-view]").forEach(button => {
      button.addEventListener("click", () => openCertificate(Number(button.dataset.certView)));
    });
  }

  function openCertificate(index){
    const cert = certificates[index];
    if(!cert || !certModal) return;

    certModalTitle.textContent = cert.name;
    certModalContent.innerHTML = "";

    const file = cert.file || "";
    const lower = file.toLowerCase();

    if(lower.endsWith(".pdf")){
      const iframe = document.createElement("iframe");
      iframe.src = file;
      iframe.title = cert.name;
      certModalContent.appendChild(iframe);
    }else if(/\.(png|jpe?g|webp|gif)$/i.test(lower)){
      const image = document.createElement("img");
      image.src = file;
      image.alt = cert.name;
      certModalContent.appendChild(image);
    }else{
      const message = document.createElement("div");
      message.className = "cert-empty";
      message.innerHTML = `
        Certificate file not found or unsupported.<br>
        Add a PDF or image file in the <strong>certificates</strong> folder.
      `;
      certModalContent.appendChild(message);
    }

    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
  }

  function closeCertificate(){
    if(!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden","true");
    certModalContent.innerHTML="";
    document.body.style.overflow="";
  }

  certModalClose?.addEventListener("click", closeCertificate);
  certModal?.addEventListener("click", e => {
    if(e.target === certModal) closeCertificate();
  });
  document.addEventListener("keydown", e => {
    if(e.key === "Escape") closeCertificate();
  });

  renderCertificates();

  // ===================== TOUCH HIGHLIGHTS =====================
  const interactiveItems = document.querySelectorAll(
    ".skill-item, .project, .edu-row, .cert-card"
  );

  interactiveItems.forEach(item => {
    item.addEventListener("pointerdown", () => {
      interactiveItems.forEach(el => el.classList.remove("touch-active"));
      item.classList.add("touch-active");
      setTimeout(() => item.classList.remove("touch-active"), 900);
    }, {passive:true});
  });


  /* =========================================================
     AJAY 2.0 — ADVANCED INTERACTIONS
     ========================================================= */

  // Project case studies
  const caseStudies = {
    "wifi":{
      kicker:"ESP32 × AUTOMATION",
      title:"WI-FI ATTENDANCE SYSTEM",
      boxes:[
        ["Problem","Manual attendance takes time and can introduce errors. The goal was to automate classroom attendance using devices already carried by students."],
        ["Solution","ESP32 modules detect known device MAC addresses and send attendance events to Google Apps Script, which updates Google Sheets."],
        ["My Role","Hardware setup, ESP32 programming, attendance logic, Google Apps Script integration and spreadsheet workflow."],
        ["Stack","ESP32 · Arduino IDE · Wi-Fi · Google Apps Script · Google Sheets"],
        ["Engineering Challenge","Creating a reliable flow from device detection to cloud-side record updates while keeping the classroom workflow simple."],
        ["Interview Talking Point","Explain the complete data flow: device → ESP32 → Apps Script → Google Sheet, plus how false positives and duplicate records can be handled."]
      ]
    },
    "smart-home":{
      kicker:"COMPUTER VISION × EMBEDDED",
      title:"SMART HOME AUTOMATION",
      boxes:[
        ["Problem","Create a home automation system that can work without internet and still support multiple control methods."],
        ["Solution","A Raspberry Pi camera performs gesture recognition with OpenCV and MediaPipe, while Arduino handles control. IR and manual switches act as backup inputs."],
        ["My Role","Computer vision and gesture-recognition component."],
        ["Stack","Python · OpenCV · MediaPipe · Raspberry Pi · Arduino"],
        ["Engineering Challenge","Making gesture recognition usable in a real environment and translating visual gestures into dependable hardware commands."],
        ["Interview Talking Point","Be ready to explain the camera pipeline, landmark detection, gesture classification and how the command reaches the controller."]
      ]
    },
    "cla":{
      kicker:"DIGITAL DESIGN × VERILOG",
      title:"4-BIT CARRY LOOK-AHEAD ADDER",
      boxes:[
        ["Problem","Ripple-carry addition becomes slower as carry propagation moves through each stage."],
        ["Solution","A 4-bit Carry Look-Ahead Adder calculates carry signals using propagate and generate logic, reducing serial carry dependency."],
        ["My Role","Designed and verified the Verilog implementation and simulation."],
        ["Stack","Verilog · Digital Electronics · EDA Playground"],
        ["Engineering Challenge","Getting the carry equations, module structure and testbench verification correct."],
        ["Interview Talking Point","Explain generate G = A·B, propagate P = A⊕B, and how these terms produce the carry equations."]
      ]
    },
    "python":{
      kicker:"PYTHON × PROBLEM SOLVING",
      title:"PYTHON PROJECTS",
      boxes:[
        ["Library Book Management","A practical CRUD-style project for managing books and library records."],
        ["Task Scheduler","A programming exercise focused on organizing tasks and execution logic."],
        ["Traffic Simulation","A Python-based simulation concept for modelling traffic behaviour and movement."],
        ["Why It Matters","These smaller projects demonstrate the habit of turning concepts into working programs rather than only studying syntax."],
        ["Next Step","Selected projects can be upgraded with tests, persistence, APIs and web interfaces."]
      ]
    }
  };

  const caseModal = document.getElementById("caseModal");
  const caseTitle = document.getElementById("caseTitle");
  const caseSub = document.getElementById("caseSub");
  const caseGrid = document.getElementById("caseGrid");
  const caseClose = document.getElementById("caseClose");

  function openCase(key){
    const data = caseStudies[key];
    if(!data || !caseModal) return;
    caseSub.textContent = data.kicker;
    caseTitle.textContent = data.title;
    caseGrid.innerHTML = data.boxes.map(([h,p]) => `
      <div class="case-box"><h4>${h}</h4><p>${p}</p></div>
    `).join("");
    caseModal.classList.add("open");
    caseModal.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
  }
  function closeCase(){
    caseModal?.classList.remove("open");
    caseModal?.setAttribute("aria-hidden","true");
    if(!document.querySelector(".ai-overlay.open,.dev-overlay.open,.cert-modal.open")) document.body.style.overflow="";
  }
  document.querySelectorAll("[data-case]").forEach(btn=>{
    btn.addEventListener("click",()=>openCase(btn.dataset.case));
  });
  caseClose?.addEventListener("click",closeCase);
  caseModal?.addEventListener("click",e=>{if(e.target===caseModal)closeCase();});

  // AJAY AI — offline portfolio-aware agent with optional secure backend.
  const AI_ENDPOINT = window.AJAY_AI_ENDPOINT || "";
  const aiOverlay=document.getElementById("aiOverlay");
  const aiLauncher=document.getElementById("aiLauncher");
  const aiClose=document.getElementById("aiClose");
  const aiMessages=document.getElementById("aiMessages");
  const aiInput=document.getElementById("aiInput");
  const aiSend=document.getElementById("aiSend");
  const recruiterMode=document.getElementById("recruiterMode");

  // Strict project-specific AJAY AI mode.
  let activeAIProject = null;

  const projectAIKnowledge = {
    "wifi": {
      title:"Wi-Fi Based Attendance System",
      keywords:/wifi|wi-fi|attendance|esp32|mac|device detection|google sheets|google apps script|arduino|iot|automation|attendance record|classroom/,
      answer:`This is Ajay's Wi-Fi Based Attendance System.

Purpose: Automate classroom attendance using Wi-Fi/device detection instead of manual attendance.

How it works: ESP32 modules detect known student devices through MAC addresses. Attendance events are sent to Google Apps Script, which updates Google Sheets.

Technologies: ESP32, Arduino IDE, Wi-Fi, Google Apps Script and Google Sheets.

Ajay's role: Hardware setup, ESP32 programming, attendance logic, Google Apps Script integration and the spreadsheet workflow.

Engineering focus: Reliable device detection, attendance logic, avoiding false positives/duplicate records, and connecting hardware to the cloud-side record system.`
    },
    "smart-home": {
      title:"Smart Home Automation",
      keywords:/smart home|home automation|raspberry pi|opencv|mediapipe|gesture|gesture recognition|arduino|ir remote|manual switch|computer vision|offline|without internet/,
      answer:`This is Ajay's Smart Home Automation project.

Purpose: Create a home automation system that can work without internet and still provide multiple control methods.

How it works: A Raspberry Pi camera captures gestures. OpenCV and MediaPipe are used for computer vision and gesture recognition. The recognized command is passed to Arduino for hardware control. IR remote and manual switches provide backup control.

Technologies: Python, OpenCV, MediaPipe, Raspberry Pi and Arduino.

Ajay's role: Computer vision and gesture-recognition component.

Engineering focus: Making gesture recognition usable in a real environment and translating visual gestures into dependable hardware commands.`
    },
    "cla": {
      title:"4-bit Carry Look-Ahead Adder",
      keywords:/carry look|carry look-ahead|adder|4-bit|4 bit|verilog|digital logic|digital electronics|eda playground/,
      answer:`This is Ajay's 4-bit Carry Look-Ahead Adder project.

Purpose: Implement a 4-bit Carry Look-Ahead Adder as a digital logic design project.

Implementation: The design is written in Verilog and simulated and verified for correctness.

Technologies: Verilog, Digital Electronics and EDA Playground.

What it demonstrates: Digital logic design, carry-generation concepts, hardware description language usage and simulation-based verification.`
    },
    "python": {
      title:"Python Projects",
      keywords:/python|library book|book management|task scheduler|traffic simulation|crud|simulation|programming|problem solving/,
      answer:`This is Ajay's Python Projects group.

It includes:
• Library Book Management
• Task Scheduler
• Traffic Simulation

These are practical programming projects demonstrating Python programming, problem solving, CRUD-style logic, task organization and simulation.`
    }
  };

  const portfolioKnowledge = {
    about:"Ajay is an Electronics & Communication Engineering student focused increasingly on software, Python, AI/ML, embedded systems and practical problem solving. His approach is to learn by building real projects.",
    projects:"Featured projects include a,\n01. Wi-Fi Based Attendance System using ESP32, MAC-address detection, Google Apps Script and Google Sheets;\n02. Smart Home Automation using Raspberry Pi, OpenCV, MediaPipe and Arduino;\n03. 4-bit Carry Look-Ahead Adder in Verilog.",
    skills:"Python, problem solving, basic data structures, C/C++, ESP32, Arduino IDE, embedded systems, microcontrollers, Google Apps Script, Google Sheets, Git/GitHub, web technologies, digital electronics and communication systems.",
    experience:"Ajay's portfolio lists a Python With AI internship at EWB EDU TECH PVT. LTD. involving  Programming fundamentals, data analysis, problem-solving, and project development.",
    education:"Bachelor of Engineering in Electronics & Communication Engineering, 2024–2027.\nDiploma in Electrical Engineering, 2020–2023.",
    contact:"Email: ajaychandrashekharalle@gmail.com. GitHub: github.com/ajayalle. LinkedIn: linkedin.com/in/alle-ajay.",
    resume:"The resume button is in the resume section, You can check from there."
  };

  function addAiMessage(text,type="bot"){
    const div=document.createElement("div");
    div.className=`ai-msg ${type}`;
    const label=document.createElement("small");
    label.textContent=type==="bot"?"AJAY AI":"YOU";
    const message=document.createElement("span");
    message.textContent=String(text);
    div.append(label,message);
    aiMessages.appendChild(div);
    aiMessages.scrollTop=aiMessages.scrollHeight;
    return div;
  }

  function openAI(prefill=""){
    aiOverlay.classList.add("open");
    aiOverlay.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";

    if(!aiMessages.children.length){
      addAiMessage("Hi! I'm Ajay's portfolio assistant. Ask me about his projects, skills, experience, education, resume or contact details.");
    }

    if(activeAIProject && projectAIKnowledge[activeAIProject]){
      addAiMessage(`Project mode: ${projectAIKnowledge[activeAIProject].title}. I can answer questions about this project only.`);
    }

    if(prefill){aiInput.value=prefill;sendAI();}
    else setTimeout(()=>aiInput?.focus(),80);
  }
  function closeAI(){
    activeAIProject=null;
    aiOverlay.classList.remove("open");
    aiOverlay.setAttribute("aria-hidden","true");
    if(!document.querySelector(".case-modal.open,.dev-overlay.open,.cert-modal.open")) document.body.style.overflow="";
  }

  function localAI(q, project=activeAIProject){
    const s=q.toLowerCase().trim();

    // STRICT PROJECT MODE
    if(project && projectAIKnowledge[project]){
      const p=projectAIKnowledge[project];

      if(p.keywords.test(s) ||
         /this project|this system|this application|this work|explain it|explain the project|tell me about it|how does it work|what is it|purpose|technology|technologies|tech stack|my role|ajay.?s role|challenge|problem|solution|implementation/.test(s)){
        return p.answer;
      }

      return `I'm currently in Ask AI mode for "${p.title}". I can answer questions about this project only.`;
    }

    if(/open|show|go to|navigate/.test(s)){
      if(/about/.test(s)){
        document.getElementById("about")?.scrollIntoView({behavior:"smooth"});
        return "Opening the About section.";
      }
      if(/project|work/.test(s)){
        document.getElementById("work")?.scrollIntoView({behavior:"smooth"});
        return "Opening Selected Work.";
      }
      if(/skill|expertise/.test(s)){
        document.getElementById("skills")?.scrollIntoView({behavior:"smooth"});
        return "Opening Expertise.";
      }
      if(/contact/.test(s)){
        document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});
        return "Opening Contact.";
      }
    }

    // GENERAL PORTFOLIO MODE
    // IMPORTANT: specific topics are checked BEFORE the broad "Ajay/about"
    // rule so questions such as "How can I contact Ajay?" don't become
    // an About response just because they contain the word "Ajay".

    if(/contact|email|linkedin|github|hire|reach|connect/.test(s)){
      return portfolioKnowledge.contact;
    }

    if(/skill|skills|technology|technologies|tech stack|stack|programming language|language|tools|expertise/.test(s)){
      return portfolioKnowledge.skills;
    }

    if(/experience|intern|internship|ewb edu tech pvt. ltd.|python with ai/.test(s)){
      return portfolioKnowledge.experience;
    }

    if(/education|degree|college|diploma|engineering|ece/.test(s)){
      return portfolioKnowledge.education;
    }

    if(/resume|cv|curriculum vitae/.test(s)){
      return portfolioKnowledge.resume;
    }

    if(/project|projects|build|built|work|attendance|smart home|adder|carry look|python project/.test(s)){
      return portfolioKnowledge.projects;
    }

    if(/who is|who's|about ajay|about me|introduction|profile|tell me about ajay|tell me about yourself/.test(s)){
      return portfolioKnowledge.about;
    }


    return "I can answer questions about Ajay's About, Projects, Skills, Experience, Education, Resume and Contact. Try asking a specific question.";
  }

  async function sendAI(){
    const q=aiInput?.value.trim();
    if(!q)return;
    const project=activeAIProject;
    const isRecruiter=!!recruiterMode?.checked;
    addAiMessage(q,"user");
    aiInput.value="";
    // Project-specific answers stay within the local project knowledge.
    if(project){
      addAiMessage(localAI(q,project));
      return;
    }
    if(AI_ENDPOINT){
      const pending=addAiMessage("Thinking…","bot");
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      try{
        const r=await fetch(AI_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q,recruiterMode:isRecruiter}),signal:controller.signal});
        if(!r.ok)throw new Error("AI service request failed");
        const data=await r.json();
        if(typeof data?.reply!=="string" || !data.reply.trim())throw new Error("Invalid AI reply");
        addAiMessage(data.reply);
        return;
      }catch(err){
        addAiMessage("The live AI endpoint is unavailable, so I'm switching to portfolio mode.");
      }finally{
        clearTimeout(timeout);
        pending.remove();
      }
    }
    addAiMessage(localAI(q,project));
  }
  aiLauncher?.addEventListener("click",()=>{activeAIProject=null;openAI();});
  aiClose?.addEventListener("click",closeAI);
  aiOverlay?.addEventListener("click",e=>{if(e.target===aiOverlay)closeAI();});
  aiSend?.addEventListener("click",sendAI);
  aiInput?.addEventListener("keydown",e=>{if(e.key==="Enter")sendAI();});
  document.querySelectorAll("[data-ai-quick]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const map={about:"Tell me about Ajay",projects:"What projects has Ajay built?",skills:"What are Ajay's skills?",resume:"Where is Ajay's resume?",contact:"How can I contact Ajay?"};
      aiInput.value=map[btn.dataset.aiQuick]||"Tell me about Ajay";
      sendAI();
    });
  });
  document.querySelectorAll("[data-ai-project]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const key=btn.dataset.aiProject;
      activeAIProject=projectAIKnowledge[key] ? key : null;
      openAI(`Explain this project: ${projectAIKnowledge[key]?.title || "this project"}`);
    });
  });

  // Recruiter mode changes the assistant's tone immediately.
  recruiterMode?.addEventListener("change",()=>{
    addAiMessage(recruiterMode.checked
      ? "Recruiter Mode enabled. I'll prioritize role fit, evidence, projects and technical strengths."
      : "Recruiter Mode disabled. Back to general portfolio assistance.");
  });

  // Dev Mode
  const devOverlay=document.getElementById("devOverlay");
  const devTrigger=document.getElementById("devTrigger");
  const devClose=document.getElementById("devClose");
  const devInput=document.getElementById("devInput");
  const devRun=document.getElementById("devRun");
  const devOutput=document.getElementById("devOutput");

  const devHelp = `Available commands:
help       show commands
about      portfolio summary
projects   list featured projects
skills     show current stack
github     open GitHub
linkedin   open LinkedIn
resume     open resume
ai         open AJAY AI
contact    jump to contact
clear      clear console
exit       close dev mode`;

  function devPrint(text){
    if(devOutput) devOutput.textContent += (devOutput.textContent ? "\n\n" : "") + text;
    devOutput.scrollTop=devOutput.scrollHeight;
  }
  function runDevCommand(raw){
    const cmd=raw.trim().toLowerCase();
    if(!cmd)return;
    devPrint(`> ${cmd}`);
    if(cmd==="help")devPrint(devHelp);
    else if(cmd==="about")devPrint("AJAY.DEV — Electronics × Software × AI/ML. Built around practical projects and continuous learning.");
    else if(cmd==="projects")devPrint("01 Wi-Fi Attendance System\n02 Smart Home Automation\n03 4-bit Carry Look-Ahead Adder\n04 Python Projects");
    else if(cmd==="skills")devPrint("Python · C/C++ · JavaScript · ESP32 · Arduino · OpenCV · MediaPipe · Git/GitHub · Embedded · IoT");
    else if(cmd==="github"){window.open("https://github.com/ajayalle","_blank","noopener");devPrint("Opening GitHub…");}
    else if(cmd==="linkedin"){window.open("https://linkedin.com/in/alle-ajay","_blank","noopener");devPrint("Opening LinkedIn…");}
    else if(cmd==="resume"){document.querySelector(".resume-cta")?.scrollIntoView({behavior:"smooth"});devPrint("Resume section opened.");}
    else if(cmd==="ai"){closeDev();activeAIProject=null;openAI();}
    else if(cmd==="contact"){closeDev();document.getElementById("contact")?.scrollIntoView({behavior:"smooth"});}
    else if(cmd==="clear"){devOutput.textContent="";}
    else if(cmd==="exit")closeDev();
    else devPrint(`command not found: ${cmd}\nType "help" for available commands.`);
    if(devInput)devInput.value="";
  }
  function openDev(){
    devOverlay.classList.add("open");
    devOverlay.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    if(!devOutput.textContent)devPrint("AJAY.DEV MODE initialized.\nType \"help\" to begin.");
    setTimeout(()=>devInput?.focus(),80);
  }
  function closeDev(){
    devOverlay.classList.remove("open");
    devOverlay.setAttribute("aria-hidden","true");
    if(!document.querySelector(".case-modal.open,.ai-overlay.open,.cert-modal.open")) document.body.style.overflow="";
  }
  devTrigger?.addEventListener("click",openDev);
  devClose?.addEventListener("click",closeDev);
  devOverlay?.addEventListener("click",e=>{if(e.target===devOverlay)closeDev();});
  devRun?.addEventListener("click",()=>runDevCommand(devInput.value));
  devInput?.addEventListener("keydown",e=>{if(e.key==="Enter")runDevCommand(devInput.value);});
  document.addEventListener("keydown",e=>{
    if(e.ctrlKey && e.shiftKey && e.key.toLowerCase()==="a"){e.preventDefault();openDev();}
    if(e.key==="Escape"){closeCase();closeAI();closeDev();}
  });

  // Add a tiny recruiter-mode result in the AI when enabled.
  const resumeButtons=document.querySelectorAll('a[href="#"]');
  resumeButtons.forEach(btn=>{
    if(btn.textContent.toLowerCase().includes("download resume")){
      btn.addEventListener("click",e=>{
        e.preventDefault();
        openAI("How can I access Ajay's resume?");
      });
    }
  });

