const lessons = {
  classes: {
    title: "Create your first class",
    text: "Create a Book class with a title. Make an instance named book and print its title.",
    hint: "Use class, __init__ and self. The book title should be 'Clean Code'.",
    code: 'class Book:\n    def __init__(self, title):\n        self.title = title\n\nbook = Book("Clean Code")\nprint(book.title)\n',
    check: 'assert isinstance(book, Book) and book.title == "Clean Code", "Create a Book instance whose title is Clean Code."'
  },
  inheritance: {
    title: "Reuse behavior with inheritance",
    text: "Create an Animal parent class and a Dog child class. Override speak() so the dog barks.",
    hint: "Dog must inherit from Animal. Create dog = Dog('Milo') and make speak() return 'Woof!'.",
    code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "Some sound"\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof!"\n\ndog = Dog("Milo")\nprint(dog.name, dog.speak())\n',
    check: 'assert isinstance(dog, Animal) and dog.name == "Milo" and dog.speak() == "Woof!", "Dog must inherit from Animal and override speak()."'
  },
  composition: {
    title: "Build objects from other objects",
    text: "Create an Engine and a Car. The Car should receive an Engine and delegate start() to it.",
    hint: "A Car HAS-A Engine. Pass the engine into Car.__init__ and delegate start().",
    code: 'class Engine:\n    def start(self):\n        return "Engine started"\n\nclass Car:\n    def __init__(self, engine):\n        self.engine = engine\n\n    def start(self):\n        return self.engine.start()\n\ncar = Car(Engine())\nprint(car.start())\n',
    check: 'assert isinstance(car.engine, Engine) and car.start() == "Engine started", "Car must contain an Engine and delegate start()."'
  },
  polymorphism: {
    title: "Use one interface, many behaviors",
    text: "Create PDFReport and CSVReport classes. Each must implement export(). Call both through one function.",
    hint: "The publish() function should call report.export() without checking its concrete class.",
    code: 'class PDFReport:\n    def export(self):\n        return "PDF exported"\n\nclass CSVReport:\n    def export(self):\n        return "CSV exported"\n\ndef publish(report):\n    print(report.export())\n\npublish(PDFReport())\npublish(CSVReport())\n',
    check: 'assert callable(publish) and "export" in publish.__code__.co_names and PDFReport().export() == "PDF exported" and CSVReport().export() == "CSV exported", "publish() must call export() and both report classes must implement it."'
  },
  encapsulation: {
    title: "Protect an object's state",
    text: "Create a BankAccount with a private balance. Add deposit() and balance access through a property.",
    hint: "Use self.__balance and @property. Reject zero or negative deposits.",
    code: 'class BankAccount:\n    def __init__(self, opening_balance):\n        if opening_balance < 0:\n            raise ValueError("Invalid opening balance")\n        self.__balance = opening_balance\n\n    @property\n    def balance(self):\n        return self.__balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Deposit must be positive")\n        self.__balance += amount\n\naccount = BankAccount(100)\naccount.deposit(50)\nprint(account.balance)\n',
    check: 'assert account.balance == 150 and "_BankAccount__balance" in account.__dict__, "Use a private __balance field, a balance property and a working deposit()."'
  }
};

const quizzes = {
  classes: {
    question: "What is the main purpose of __init__ in a Python class?",
    options: ["To initialize a new object's attributes", "To delete an object", "To make every method static"],
    answer: 0,
    explanation: "__init__ initializes an instance after it is created, commonly by assigning its attributes."
  },
  inheritance: {
    question: "What does inheritance allow a child class to do?",
    options: ["Automatically become a parent class", "Reuse and extend behavior from a parent class", "Prevent method overriding"],
    answer: 1,
    explanation: "A child class can reuse parent behavior and specialize or override methods."
  },
  composition: {
    question: "A Car object stores an Engine object and delegates start() to it. Which relationship is this?",
    options: ["IS-A", "HAS-A", "IS-EQUAL-TO"],
    answer: 1,
    explanation: "Composition models a HAS-A relationship: one object is built using another object."
  },
  polymorphism: {
    question: "Why can publish(report) work with both PDFReport and CSVReport?",
    options: ["Both objects expose the behavior publish() needs", "Both classes must have the same name", "Python converts both objects into strings"],
    answer: 0,
    explanation: "Polymorphism lets different object types be used through a shared behavior or interface."
  },
  encapsulation: {
    question: "Why expose a balance through a property instead of allowing unrestricted updates?",
    options: ["To make the attribute global", "To remove all methods from the class", "To control access and validate changes to internal state"],
    answer: 2,
    explanation: "Encapsulation protects object invariants by controlling how internal state is read or changed."
  }
};

const STORAGE_KEY = "python-oop-academy-progress-v1";
const XP_PER_MISSION = 20;
const lessonKeys = Object.keys(lessons);
const editor = document.querySelector("#code-editor");
const output = document.querySelector("#output");
const runButton = document.querySelector("#run-button");
const status = document.querySelector("#runtime-status");
const lessonSelect = document.querySelector("#lesson-select");
const charCount = document.querySelector("#char-count");
const feedback = document.querySelector("#feedback");
let pyodide = null;
let progress = loadProgress();
let codePassedFor = null;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const completed = Array.isArray(saved.completed) ? saved.completed.filter((key) => lessonKeys.includes(key)) : [];
    return { completed: [...new Set(completed)] };
  } catch {
    return { completed: [] };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    feedback.textContent = "Progress could not be saved in this browser. You can still complete missions in this session.";
  }
  window.OOP_ACADEMY_SYNC?.notifyProgressChanged();
}

function levelFor(xp) {
  if (xp >= 80) return { number: 3, name: "OOP Practitioner", into: xp - 80 };
  if (xp >= 40) return { number: 2, name: "OOP Apprentice", into: xp - 40 };
  return { number: 1, name: "OOP Novice", into: xp };
}

function updateAcademy() {
  const xp = progress.completed.length * XP_PER_MISSION;
  const level = levelFor(xp);
  const completed = progress.completed.length;
  document.querySelector("#level-name").textContent = level.name;
  document.querySelector("#level-xp").textContent = xp >= 100 ? "All starter missions mastered" : level.into + " / 40 XP in this level";
  document.querySelector(".level-icon").textContent = String(level.number).padStart(2, "0");
  document.querySelector("#xp-total").textContent = xp + " XP earned";
  document.querySelector("#mission-total").textContent = completed + " / " + lessonKeys.length + " missions";
  document.querySelector("#xp-progress").style.width = Math.min(100, (xp / 100) * 100) + "%";
  document.querySelector("#completion-rate").textContent = Math.round((completed / lessonKeys.length) * 100) + "%";
  const key = lessonSelect.value;
  const done = progress.completed.includes(key);
  document.querySelector("#mission-status").textContent = done ? "Mission completed" : "Mission in progress";
  document.querySelector("#mission-status-dot").classList.toggle("done", done);
  document.querySelector("#mission-xp").textContent = done ? "✓ Earned" : "+" + XP_PER_MISSION + " XP";
  renderStudentDashboard();
}

function renderQuiz(key) {
  const quiz = quizzes[key];
  const panel = document.querySelector("#quiz-panel");
  const options = document.querySelector("#quiz-options");
  options.replaceChildren();
  document.querySelector("#quiz-question").textContent = quiz.question;
  quiz.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "quiz-option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "mission-answer";
    radio.value = String(index);
    const text = document.createElement("span");
    text.textContent = option;
    label.append(radio, text);
    options.append(label);
  });
  document.querySelector("#quiz-feedback").textContent = "";
  document.querySelector("#quiz-submit").disabled = false;
  panel.hidden = false;
}

function hideQuiz() {
  document.querySelector("#quiz-panel").hidden = true;
  document.querySelector("#quiz-options").replaceChildren();
  document.querySelector("#quiz-feedback").textContent = "";
}

function submitQuiz() {
  const key = lessonSelect.value;
  if (codePassedFor !== key) {
    document.querySelector("#quiz-feedback").textContent = "Run the coding task successfully before answering this check.";
    return;
  }
  const quiz = quizzes[key];
  const selected = document.querySelector('input[name="mission-answer"]:checked');
  const quizFeedback = document.querySelector("#quiz-feedback");
  if (!selected) {
    quizFeedback.textContent = "Choose an answer before submitting.";
    return;
  }
  if (Number(selected.value) !== quiz.answer) {
    quizFeedback.textContent = "Not quite. Try again. Hint: " + quiz.explanation;
    return;
  }
  quizFeedback.textContent = "Correct! " + quiz.explanation;
  document.querySelector("#quiz-submit").disabled = true;
  if (!progress.completed.includes(key)) {
    progress.completed.push(key);
    saveProgress();
    feedback.textContent = "Mission complete! +" + XP_PER_MISSION + " XP earned for code and concept mastery.";
    updateAcademy();
  } else {
    feedback.textContent = "Correct answer. This mission was already completed — no extra XP awarded.";
  }
}

function setLesson(key) {
  codePassedFor = null;
  stageChallengePassed = false;
  stageQuizPassed = false;
  document.querySelector("#challenge-result").textContent = "Mission changed. Reload a stage starter before attempting its coding check.";
  if (document.querySelector("#mark-stage-complete")) updateStageCompletionButton();
  hideQuiz();
  const lesson = lessons[key];
  document.querySelector("#challenge-title").textContent = lesson.title;
  document.querySelector("#challenge-text").textContent = lesson.text;
  document.querySelector("#challenge-hint").textContent = lesson.hint;
  editor.value = lesson.code;
  updateCount();
  output.textContent = "Your output will appear here…";
  feedback.textContent = progress.completed.includes(key) ? "Mission already completed. Revisit it to practice again." : "Complete the coding task, then pass the concept check to earn XP.";
  updateAcademy();
}

let selectedWorld = 0;
let selectedStage = 1;
let stageChallengePassed = false;
let stageQuizPassed = false;
const STAGE_PROGRESS_KEY = "python-oop-academy-stage-progress-v1";
function loadCompletedStages() {
  try {
    const value = JSON.parse(localStorage.getItem(STAGE_PROGRESS_KEY) || "[]");
    return Array.isArray(value) ? value.filter((n) => Number.isInteger(n) && n >= 1 && n <= 50) : [];
  } catch { return []; }
}
let completedStages = [...new Set(loadCompletedStages())];

function renderStudentDashboard() {
  const worlds = window.OOP_CURRICULUM || [];
  const stages = worlds.flatMap(w => w.stages);
  const count = stages.filter(s => completedStages.includes(s.number)).length;
  const next = stages.find(s => !completedStages.includes(s.number));
  document.querySelector("#dashboard-summary").textContent = count + " / " + stages.length + " stages completed · " + Math.round(100 * count / (stages.length || 1)) + "%";
  const list = document.querySelector("#dashboard-worlds");
  list.replaceChildren();
  for (const world of worlds) {
    const done = world.stages.filter(s => completedStages.includes(s.number)).length;
    const row = document.createElement("div");
    const label = document.createElement("span");
    label.textContent = world.name + " · " + done + "/" + world.stages.length;
    const meter = document.createElement("progress");
    meter.max = world.stages.length; meter.value = done; meter.setAttribute("aria-label", label.textContent);
    row.append(label, meter); list.append(row);
  }
  const badges = [];
  if (count >= 1) badges.push("First step");
  if (count >= 10) badges.push("Explorer");
  if (count >= 25) badges.push("Halfway");
  if (count === 50) badges.push("Curriculum master");
  if (progress.completed.length === 5) badges.push("Mission master");
  document.querySelector("#dashboard-badges").textContent = "Badges: " + (badges.join(" · ") || "Complete a stage to earn your first badge.");
  document.querySelector("#dashboard-next").textContent = next ? "Recommended next: " + next.title : "All stages complete. Review your weakest concepts.";
  document.querySelector("#dashboard-resume").disabled = !next;
  document.querySelector("#dashboard-certificate").disabled = count !== 50 || progress.completed.length !== 5;
}
document.querySelector("#dashboard-resume").addEventListener("click", () => {
  const worlds = window.OOP_CURRICULUM || [];
  const index = worlds.findIndex(w => w.stages.some(s => !completedStages.includes(s.number)));
  if (index < 0) return;
  selectedWorld = index; selectedStage = worlds[index].stages.find(s => !completedStages.includes(s.number)).number;
  renderCurriculum(); document.querySelector("#stage-title").scrollIntoView({block:"center"});
});
document.querySelector("#dashboard-certificate").addEventListener("click", () => {
  if (completedStages.length !== 50 || progress.completed.length !== 5) return;
  const blob = new Blob(["Kodryva — Completion record\n50 curriculum stages and 5 starter missions completed.\nIssued: " + new Date().toISOString().slice(0,10) + "\nSelf-issued learning record; not an accredited qualification.\n"], {type:"text/plain"});
  const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href=url; link.download="kodryva-completion-record.txt"; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
});

function renderCurriculum() {
  renderStudentDashboard();
  const worlds = window.OOP_CURRICULUM || [];
  const worldList = document.querySelector("#world-list");
  worldList.replaceChildren();
  worlds.forEach((world, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "world-button" + (index === selectedWorld ? " active" : "");
    const number = document.createElement("span");
    number.className = "world-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const label = document.createElement("span");
    label.className = "world-label";
    label.textContent = world.name;
    button.append(number, label);
    button.addEventListener("click", () => {
      selectedWorld = index;
      selectedStage = world.stages[0].number;
      renderCurriculum();
    });
    worldList.append(button);
  });
  const world = worlds[selectedWorld];
  document.querySelector("#world-title").textContent = world.name;
  document.querySelector("#world-description").textContent = world.description;
  document.querySelector("#world-stage-count").textContent = world.stages.length + " stages";
  const stageList = document.querySelector("#stage-list");
  stageList.replaceChildren();
  world.stages.forEach((stage) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stage-button" + (stage.number === selectedStage ? " active" : "");
    const number = document.createElement("span");
    number.className = "stage-index";
    number.textContent = String(stage.number).padStart(2, "0");
    const title = document.createElement("span");
    title.className = "stage-label";
    title.textContent = stage.title;
    button.append(number, title);
    if (completedStages.includes(stage.number)) {
      const done = document.createElement("span");
      done.className = "stage-done";
      done.textContent = "✓";
      done.setAttribute("aria-label", "Completed");
      button.append(done);
    } else if (window.OOP_STAGE_LESSONS?.some((lesson) => lesson.n === stage.number)) {
      const ready = document.createElement("span");
      ready.className = "stage-ready";
      ready.textContent = "READY";
      button.append(ready);
    }
    button.addEventListener("click", () => {
      selectedStage = stage.number;
      renderCurriculum();
    });
    stageList.append(button);
  });
  const stage = world.stages.find((item) => item.number === selectedStage) || world.stages[0];
  document.querySelector("#stage-number").textContent = String(stage.number).padStart(2, "0");
  document.querySelector("#stage-title").textContent = stage.title;
  document.querySelector("#stage-objective").textContent = stage.objective;
  document.querySelector("#stage-practice-text").textContent = stage.practice;
  document.querySelector("#open-related-lab").dataset.lab = ["classes", "classes", "inheritance", "polymorphism", "composition"][selectedWorld];
  renderStageLesson(stage.number);
}

let walkthroughLine = 0;
let walkthroughLines = [];

function renderCodeWalkthrough() {
  const target = document.querySelector("#walkthrough-code");
  if (!target) return;
  target.replaceChildren();
  walkthroughLines.forEach((line, index) => {
    const row = document.createElement("span");
    row.className = "walkthrough-line" + (index === walkthroughLine ? " active" : "");
    const number = document.createElement("span");
    number.className = "walkthrough-line-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const code = document.createElement("span");
    code.className = "walkthrough-line-code";
    code.textContent = line || " ";
    row.append(number, code);
    target.append(row);
  });
  document.querySelector("#walkthrough-progress").textContent = "Line " + (walkthroughLine + 1) + " of " + walkthroughLines.length;
  document.querySelector("#walkthrough-prev").disabled = walkthroughLine === 0;
  document.querySelector("#walkthrough-next").disabled = walkthroughLine >= walkthroughLines.length - 1;
  target.querySelector(".active")?.scrollIntoView({ block: "nearest" });
}

function moveWalkthrough(step) {
  if (!walkthroughLines.length) return;
  walkthroughLine = Math.max(0, Math.min(walkthroughLines.length - 1, walkthroughLine + step));
  renderCodeWalkthrough();
}


const UML_MODELS = {
  class: {
    title: "A class is a blueprint; objects are its instances.",
    nodes: [{x:35,y:65,w:220,h:120,title:"Class · Book",rows:["title: str","author: str","open()"]},{x:385,y:30,w:220,h:85,title:"book_a · Book",rows:["title = 'Dune'"]},{x:385,y:155,w:220,h:85,title:"book_b · Book",rows:["title = '1984'"]}],
    edges: [{x1:255,y1:125,x2:385,y2:72},{x1:255,y1:125,x2:385,y2:197}], explanation:"One Book class defines the structure and behavior. book_a and book_b are separate objects with their own attribute values."
  },
  inheritance: {
    title: "Inheritance models an IS-A relationship.",
    nodes: [{x:210,y:20,w:220,h:85,title:"Parent · Animal",rows:["name: str","speak()"]},{x:35,y:165,w:220,h:85,title:"Child · Dog",rows:["bark()","overrides speak()"]},{x:385,y:165,w:220,h:85,title:"Child · Cat",rows:["meow()","overrides speak()"]}],
    edges: [{x1:320,y1:105,x2:145,y2:165},{x1:320,y1:105,x2:495,y2:165}], explanation:"Dog and Cat inherit shared state and behavior from Animal, then specialize the speak() method."
  },
  composition: {
    title: "Composition models ownership: a Car HAS-A Engine.",
    nodes: [{x:35,y:80,w:220,h:110,title:"Car",rows:["engine: Engine","start() delegates"]},{x:385,y:80,w:220,h:110,title:"Engine",rows:["start()","stop()"]}],
    edges: [{x1:255,y1:135,x2:385,y2:135}], explanation:"Car is built from an Engine and delegates engine work to it. In this example, Car owns the Engine component."
  },
  polymorphism: {
    title: "Different classes can satisfy the same contract.",
    nodes: [{x:210,y:20,w:220,h:80,title:"Report · contract",rows:["export()"]},{x:35,y:165,w:220,h:80,title:"PDFReport",rows:["export() → PDF"]},{x:385,y:165,w:220,h:80,title:"CSVReport",rows:["export() → CSV"]}],
    edges: [{x1:320,y1:100,x2:145,y2:165},{x1:320,y1:100,x2:495,y2:165}], explanation:"A caller can invoke export() without checking the concrete report type. Each implementation provides its own behavior."
  },
  encapsulation: {
    title: "Encapsulation protects internal state behind methods and properties.",
    nodes: [{x:210,y:55,w:220,h:155,title:"BankAccount",rows:["- __balance: float","+ balance property","+ deposit(amount)"]}],
    edges: [], explanation:"The minus sign marks internal state; public methods and properties define controlled access. Python name mangling is not strict security, but it helps avoid accidental access."
  }
};

function drawUmlDiagram(key) {
  const model = UML_MODELS[key] || UML_MODELS.class;
  const svg = document.querySelector("#uml-svg");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  svg.replaceChildren();
  const defs = document.createElementNS(ns, "defs");
  const marker = document.createElementNS(ns, "marker");
  marker.setAttribute("id", "uml-arrow");
  marker.setAttribute("markerWidth", "8");
  marker.setAttribute("markerHeight", "8");
  marker.setAttribute("refX", "6");
  marker.setAttribute("refY", "3");
  marker.setAttribute("orient", "auto");
  const arrow = document.createElementNS(ns, "path");
  arrow.setAttribute("d", "M0,0 L0,6 L6,3 z");
  arrow.setAttribute("fill", "#8b9cff");
  marker.append(arrow);
  defs.append(marker);
  svg.append(defs);
  model.edges.forEach((edge) => {
    const line = document.createElementNS(ns, "line");
    for (const attr of ["x1","y1","x2","y2"]) line.setAttribute(attr, String(edge[attr]));
    line.setAttribute("stroke", "#8b9cff");
    line.setAttribute("stroke-width", "2");
    line.setAttribute("marker-end", "url(#uml-arrow)");
    svg.append(line);
  });
  model.nodes.forEach((node) => {
    const group = document.createElementNS(ns, "g");
    const rect = document.createElementNS(ns, "rect");
    for (const [keyName,value] of Object.entries({x:node.x,y:node.y,width:node.w,height:node.h,rx:12,fill:"#172338",stroke:"#53658a","stroke-width":1.5})) rect.setAttribute(keyName,String(value));
    group.append(rect);
    const title = document.createElementNS(ns, "text");
    title.setAttribute("x",String(node.x+14)); title.setAttribute("y",String(node.y+25));
    title.setAttribute("fill","#71e0c1"); title.setAttribute("font-size","14"); title.setAttribute("font-weight","700");
    title.textContent = node.title; group.append(title);
    node.rows.forEach((row,index) => {
      const text = document.createElementNS(ns, "text");
      text.setAttribute("x",String(node.x+14)); text.setAttribute("y",String(node.y+52+index*20));
      text.setAttribute("fill","#edf3ff"); text.setAttribute("font-size","12"); text.textContent = row; group.append(text);
    });
    svg.append(group);
  });
  svg.setAttribute("aria-label",model.title);
  document.querySelector("#uml-explanation").textContent = model.explanation;
  document.querySelectorAll(".uml-tab").forEach((tab) => {
    const active = tab.dataset.diagram === key;
    tab.classList.toggle("active",active);
    tab.setAttribute("aria-pressed",String(active));
  });
}

function suggestedUmlForStage(stageNumber) {
  if (stageNumber >= 11 && stageNumber <= 20) return "inheritance";
  if (stageNumber >= 21 && stageNumber <= 30) return "composition";
  if (stageNumber >= 31 && stageNumber <= 40) return "polymorphism";
  if (stageNumber >= 41) return "encapsulation";
  return "class";
}

const MEMORY_STEPS = [
 {label:"Step 1 · Define a class",description:"Python executes the class statement and creates a class object. The class is now available under the name Dog.",code:"class Dog:\\n    def __init__(self, name):\\n        self.name = name",objects:[["Dog","class object"]]},
 {label:"Step 2 · Instantiate",description:"Calling Dog(\"Milo\") creates a new instance. Python allocates an object and starts initialization.",code:"my_dog = Dog(\"Milo\")",objects:[["Dog","class object"],["0x01 · Dog","new instance"]]},
 {label:"Step 3 · Initialize self",description:"__init__ receives the new instance as self. Assigning self.name stores state on that specific object.",code:"def __init__(self, name):\\n    self.name = name\\n# self → 0x01",objects:[["Dog","class object"],["0x01 · Dog","name = 'Milo'"]]},
 {label:"Step 4 · Call a method",description:"my_dog.bark() resolves the method on the class and binds the instance as self for this call.",code:"my_dog.bark()\\n# self → my_dog",objects:[["Dog","class object"],["0x01 · Dog","name = 'Milo'"],["Call frame","self → 0x01"]]}
];
let memoryStep = 0;
function renderMemoryStep() {
 const step = MEMORY_STEPS[memoryStep];
 document.querySelector("#memory-step-label").textContent = step.label;
 document.querySelector("#memory-step-description").textContent = step.description;
 document.querySelector("#memory-code").textContent = step.code.replace(/\\n/g,"\n");
 const objects = document.querySelector("#memory-objects");
 objects.replaceChildren();
 step.objects.forEach(([name,detail]) => {
   const card = document.createElement("div");
   card.className = "memory-object";
   const title = document.createElement("strong"); title.textContent = name;
   const sub = document.createElement("small"); sub.textContent = detail;
   card.append(title,sub); objects.append(card);
 });
 document.querySelector("#memory-progress").textContent = (memoryStep+1) + " / " + MEMORY_STEPS.length;
 document.querySelector("#memory-prev").disabled = memoryStep === 0;
 document.querySelector("#memory-next").disabled = memoryStep === MEMORY_STEPS.length-1;
}
function moveMemoryStep(delta) {
 memoryStep = Math.max(0,Math.min(MEMORY_STEPS.length-1,memoryStep+delta));
 renderMemoryStep();
}

function renderStageLesson(stageNumber) {
  const lesson = window.OOP_STAGE_LESSONS?.find((item) => item.n === stageNumber);
  const panel = document.querySelector("#stage-lesson-content");
  const roadmapNote = document.querySelector("#roadmap-note");
  const button = document.querySelector("#open-related-lab");
  stageQuizPassed = false;
  stageChallengePassed = false;
  document.querySelector("#mark-stage-complete").disabled = true;
  document.querySelector("#challenge-result").textContent = "";
  document.querySelector("#lesson-result").textContent = "";
  document.querySelector("#lesson-options").replaceChildren();
  if (!lesson) {
    panel.hidden = true;
    roadmapNote.hidden = false;
    roadmapNote.textContent = "Roadmap stage. Its full lesson, coding exercise and assessment will be released in a later update.";
    button.hidden = false;
    return;
  }
  panel.hidden = false;
  roadmapNote.hidden = true;
  button.hidden = true;
  document.querySelector("#lesson-explanation").textContent = lesson.explain;
  drawUmlDiagram(suggestedUmlForStage(stageNumber));
  memoryStep = 0;
  renderMemoryStep();
  document.querySelector("#lesson-example").textContent = lesson.example;
  walkthroughLines = lesson.example.split("\n");
  walkthroughLine = 0;
  renderCodeWalkthrough();
  document.querySelector("#lesson-task").textContent = lesson.task;
  document.querySelector("#lesson-hint").textContent = "Hint: " + lesson.hint;
  const challenge = window.OOP_STAGE_CHALLENGES?.find((item) => item.n === stageNumber);
  document.querySelector("#load-stage-challenge").disabled = !challenge;
  document.querySelector("#run-stage-challenge").disabled = !challenge || !pyodide;
  document.querySelector("#run-stage-challenge").textContent = "Run coding challenge";
  document.querySelector("#lesson-question").textContent = lesson.question;
  lesson.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "lesson-option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "stage-lesson-answer";
    radio.value = String(index);
    const text = document.createElement("span");
    text.textContent = option;
    label.append(radio, text);
    document.querySelector("#lesson-options").append(label);
  });
  document.querySelector("#lesson-check").disabled = false;
  document.querySelector("#mark-stage-complete").textContent = completedStages.includes(stageNumber) ? "Stage completed ✓" : "Complete stage";
  document.querySelector("#mark-stage-complete").disabled = completedStages.includes(stageNumber);
}

function checkStageLesson() {
  const lesson = window.OOP_STAGE_LESSONS?.find((item) => item.n === selectedStage);
  const selected = document.querySelector('input[name="stage-lesson-answer"]:checked');
  const result = document.querySelector("#lesson-result");
  if (!lesson || !selected) {
    result.textContent = "Choose an answer first.";
    return;
  }
  if (Number(selected.value) !== lesson.answer) {
    result.textContent = "Not quite. Review the explanation and try again. " + lesson.why;
    return;
  }
  stageQuizPassed = true;
  result.textContent = "Correct! " + lesson.why + (stageChallengePassed ? " Both checks passed — you can complete this stage." : " Now pass the coding challenge too.");
  updateStageCompletionButton();
  document.querySelector("#lesson-check").disabled = true;
}

function updateStageCompletionButton() {
  document.querySelector("#mark-stage-complete").disabled =
    completedStages.includes(selectedStage) || !(stageQuizPassed && stageChallengePassed);
}

function loadStageChallenge() {
  const challenge = window.OOP_STAGE_CHALLENGES?.find((item) => item.n === selectedStage);
  if (!challenge) return;
  editor.value = challenge.starter;
  updateCount();
  stageChallengePassed = false;
  document.querySelector("#challenge-result").textContent = "Starter code loaded. Complete the task, then run the challenge.";
  document.querySelector("#run-stage-challenge").disabled = !pyodide;
  updateStageCompletionButton();
  editor.focus();
}

async function runStageChallenge() {
  const challenge = window.OOP_STAGE_CHALLENGES?.find((item) => item.n === selectedStage);
  if (!challenge || !pyodide) {
    document.querySelector("#challenge-result").textContent = "Python runtime is not ready yet.";
    return;
  }
  const runStageButton = document.querySelector("#run-stage-challenge");
  const loadButton = document.querySelector("#load-stage-challenge");
  runStageButton.disabled = true;
  loadButton.disabled = true;
  runStageButton.textContent = "Running…";
  stageChallengePassed = false;
  updateStageCompletionButton();
  output.textContent = "";
  document.querySelector("#challenge-result").textContent = "Running your solution and checking the requirements…";
  const sourceSnapshot = editor.value;
  const namespace = pyodide.toPy({});
  try {
    if (challenge.n === 10) {
      await pyodide.runPythonAsync("import os\nif os.path.exists('record.json'):\n    os.remove('record.json')", { globals: namespace, locals: namespace });
    }
    if (challenge.validateOnly) {
      namespace.set("_stage_source", sourceSnapshot);
    } else {
      await pyodide.runPythonAsync(sourceSnapshot, { globals: namespace, locals: namespace });
    }
    await pyodide.runPythonAsync(challenge.check, { globals: namespace, locals: namespace });
    stageChallengePassed = editor.value === sourceSnapshot;
    document.querySelector("#challenge-result").textContent = stageChallengePassed
      ? "Challenge passed! " + (stageQuizPassed ? "Both checks passed — you can complete this stage." : "Now pass the knowledge check too.")
      : "The editor changed while the check was running. Run the latest code again.";
    if (!output.textContent) output.textContent = "All challenge checks passed.";
    updateStageCompletionButton();
  } catch (error) {
    stageChallengePassed = false;
    document.querySelector("#challenge-result").textContent = "Not quite yet. Review the task and hint, then try again.";
    output.textContent += (output.textContent ? "\n" : "") + String(error);
    updateStageCompletionButton();
  } finally {
    namespace.destroy();
    runStageButton.disabled = false;
    loadButton.disabled = false;
    runStageButton.textContent = "Run coding challenge";
  }
}

function completeStageLesson() {
  if (!stageQuizPassed || !stageChallengePassed || completedStages.includes(selectedStage)) return;
  completedStages.push(selectedStage);
  let saveMessage = " Stage completed for this session.";
  try {
    localStorage.setItem(STAGE_PROGRESS_KEY, JSON.stringify(completedStages));
    saveMessage = " Progress saved in this browser.";
  } catch {
    saveMessage = " Browser storage is unavailable, so progress will not persist after reload.";
  }
  renderCurriculum();
  window.OOP_ACADEMY_SYNC?.notifyProgressChanged();
  document.querySelector("#mark-stage-complete").textContent = "Stage completed ✓";
  document.querySelector("#mark-stage-complete").disabled = true;
  document.querySelector("#lesson-result").textContent = "Stage completed!" + saveMessage;
}

function openRelatedLab() {
  const key = document.querySelector("#open-related-lab").dataset.lab || "classes";
  lessonSelect.value = key;
  setLesson(key);
  document.querySelector(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateCount() {
  charCount.textContent = editor.value.length + " characters";
}

function writeOutput(text) {
  output.textContent += text;
  output.scrollTop = output.scrollHeight;
}

async function initializeRuntime() {
  status.textContent = "Loading Python runtime…";
  try {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load Pyodide. Check your internet connection."));
    });
    pyodide = await loadPyodide();
    pyodide.setStdout({ batched: (text) => writeOutput(text + "\n") });
    pyodide.setStderr({ batched: (text) => writeOutput("ERROR: " + text + "\n") });
    status.textContent = "Python ready · runs in this browser";
    runButton.disabled = false;
    document.querySelector("#run-stage-challenge").disabled = false;
  } catch (error) {
    status.textContent = "Runtime unavailable";
    output.textContent = error.message;
  }
}


let debugFrames = [];
let debugIndex = 0;
function renderDebugFrame() {
 const frame = debugFrames[debugIndex]; if (!frame) return;
 document.querySelector("#debug-counter").textContent = "Step " + (debugIndex+1) + " / " + debugFrames.length + " · line " + frame.line;
 document.querySelector("#debug-current-line").textContent = frame.source || "(blank line)";
 const box = document.querySelector("#debug-variables"); box.replaceChildren();
 const entries = Object.entries(frame.locals || {});
 if (!entries.length) { const p=document.createElement("p");p.className="debug-empty";p.textContent="No local variables at this line.";box.append(p); }
 entries.forEach(([name,value])=>{const row=document.createElement("div");row.className="debug-variable";const key=document.createElement("strong");key.textContent=name;const val=document.createElement("code");val.textContent=value;row.append(key,val);box.append(row);});
 document.querySelector("#debug-prev").disabled = debugIndex===0;
 document.querySelector("#debug-next").disabled = debugIndex>=debugFrames.length-1;
}
function moveDebugFrame(delta){if(!debugFrames.length)return;debugIndex=Math.max(0,Math.min(debugFrames.length-1,debugIndex+delta));renderDebugFrame();}
async function startVisualDebugging(){
 const status=document.querySelector("#debug-status");
 if(!pyodide){status.textContent="Python runtime is not ready.";return;}
 const button=document.querySelector("#debug-start");
 button.disabled=true;button.textContent="Tracing…";status.textContent="Preparing Python trace…";
 let namespace;
 debugFrames=[];debugIndex=0;
 document.querySelector("#debug-prev").disabled=true;
 document.querySelector("#debug-next").disabled=true;
 document.querySelector("#debug-variables").replaceChildren();
 document.querySelector("#debug-counter").textContent="Tracing…";
 try{
  namespace=pyodide.runPython("dict()");
  namespace.set("_academy_debug_source",editor.value);
  const result=JSON.parse(await pyodide.runPythonAsync("import sys, json\ndef academy_debug(source):\n    frames = []\n    lines = source.splitlines()\n    def trace(frame, event, arg):\n        if frame.f_code.co_filename != \"<academy-debug>\":\n            return None\n        if event == \"line\":\n            if len(frames) >= 1000:\n                raise RuntimeError(\"Trace limit reached\")\n            values = {}\n            for key, value in frame.f_locals.items():\n                if not key.startswith(\"__\"):\n                    try:\n                        values[key] = repr(value)[:180]\n                    except Exception:\n                        values[key] = \"<unavailable>\"\n            frames.append({\"line\": frame.f_lineno, \"source\": lines[frame.f_lineno-1], \"locals\": values})\n        return trace\n    previous = sys.gettrace()\n    error = \"\"\n    try:\n        sys.settrace(trace)\n        exec(compile(source, \"<academy-debug>\", \"exec\"), {})\n    except Exception as exc:\n        error = str(exc)\n    finally:\n        sys.settrace(previous)\n    return json.dumps({\"frames\": frames, \"error\": error})\nacademy_debug(_academy_debug_source)",{globals:namespace}));
  debugFrames=result.frames;
  if(debugFrames.length) renderDebugFrame();
  else document.querySelector("#debug-counter").textContent="No trace";
  status.textContent=result.error?"Debugger error: "+result.error:debugFrames.length?"Trace complete.":"No executable lines.";
  if(!debugFrames.length) document.querySelector("#debug-current-line").textContent=result.error||"No executable lines.";
 }catch(error){
  document.querySelector("#debug-current-line").textContent=String(error);
  document.querySelector("#debug-counter").textContent="Trace failed";
  status.textContent="Debugger error: "+String(error);
 }finally{namespace?.destroy();button.disabled=false;button.textContent="▶ Start debugging";}
}
async function runCode() {
  if (!pyodide || runButton.disabled) return;
  runButton.disabled = true;
  runButton.textContent = "Running…";
  output.textContent = "";
  feedback.textContent = "Running your code and checking the mission…";
  const namespace = pyodide.toPy({});
  try {
    await pyodide.runPythonAsync(editor.value, { globals: namespace, locals: namespace });
    if (!output.textContent) output.textContent = "Code finished without printed output.";
    const key = lessonSelect.value;
    try {
      await pyodide.runPythonAsync(lessons[key].check, { globals: namespace, locals: namespace });
      codePassedFor = key;
      renderQuiz(key);
      feedback.textContent = "Code checks passed! Answer the concept question to complete this mission and earn XP.";
    } catch (checkError) {
      feedback.textContent = "Code ran, but the mission checks are not complete yet. Read the hint and try again.";
      writeOutput("\nMission check: " + String(checkError));
    }
  } catch (error) {
    feedback.textContent = "Your code has an error. Fix it and run again.";
    writeOutput(String(error));
  } finally {
    namespace.destroy();
    runButton.disabled = false;
    runButton.innerHTML = "<span>▶</span> Run & check";
  }
}

lessonSelect.addEventListener("change", (event) => setLesson(event.target.value));
editor.addEventListener("input", () => {
  updateCount();
  if (document.querySelector("#stage-lesson-content") && !document.querySelector("#stage-lesson-content").hidden) {
    stageChallengePassed = false;
    document.querySelector("#challenge-result").textContent = "Code changed. Run the challenge again to verify this version.";
    updateStageCompletionButton();
  }
});
editor.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.setRangeText("    ", start, end, "end");
    updateCount();
    if (!document.querySelector("#stage-lesson-content").hidden) {
      stageChallengePassed = false;
      document.querySelector("#challenge-result").textContent = "Code changed. Run the challenge again to verify this version.";
      updateStageCompletionButton();
    }
  }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    runCode();
  }
});
runButton.addEventListener("click", runCode);
document.querySelector("#debug-start").addEventListener("click", startVisualDebugging);
document.querySelector("#debug-prev").addEventListener("click", () => moveDebugFrame(-1));
document.querySelector("#debug-next").addEventListener("click", () => moveDebugFrame(1));
document.querySelector("#quiz-submit").addEventListener("click", submitQuiz);
document.querySelector("#open-related-lab").addEventListener("click", openRelatedLab);
document.querySelector("#lesson-check").addEventListener("click", checkStageLesson);
document.querySelector("#walkthrough-prev").addEventListener("click", () => moveWalkthrough(-1));
document.querySelector("#memory-prev").addEventListener("click", () => moveMemoryStep(-1));
document.querySelector("#memory-next").addEventListener("click", () => moveMemoryStep(1));
document.querySelector("#uml-tabs").addEventListener("click", (event) => {
  const tab = event.target.closest("button[data-diagram]");
  if (tab) drawUmlDiagram(tab.dataset.diagram);
});
document.querySelector("#walkthrough-next").addEventListener("click", () => moveWalkthrough(1));
document.querySelector("#mark-stage-complete").addEventListener("click", completeStageLesson);
document.querySelector("#load-stage-challenge").addEventListener("click", loadStageChallenge);
document.querySelector("#run-stage-challenge").addEventListener("click", runStageChallenge);
document.querySelector("#reset-button").addEventListener("click", () => setLesson(lessonSelect.value));
document.querySelector("#clear-button").addEventListener("click", () => { output.textContent = ""; });

setLesson("classes");
renderCurriculum();
initializeRuntime();

function getAcademyProgressSnapshot() {
  return { missions: [...progress.completed], stages: [...completedStages] };
}

function mergeAcademyProgress(snapshot) {
  const remoteMissions = Array.isArray(snapshot?.missions) ? snapshot.missions.filter((key) => lessonKeys.includes(key)) : [];
  const remoteStages = Array.isArray(snapshot?.stages) ? snapshot.stages.filter((number) => Number.isInteger(number) && number >= 1 && number <= 50) : [];
  progress.completed = [...new Set([...progress.completed, ...remoteMissions])];
  completedStages = [...new Set([...completedStages, ...remoteStages])];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    localStorage.setItem(STAGE_PROGRESS_KEY, JSON.stringify(completedStages));
  } catch {
    feedback.textContent = "Cloud progress loaded, but this browser could not save its local copy.";
  }
  updateAcademy();
  renderCurriculum();
}

window.OOP_ACADEMY_SYNC = {
  getSnapshot: getAcademyProgressSnapshot,
  mergeSnapshot: mergeAcademyProgress,
  notifyProgressChanged: () => window.dispatchEvent(new Event("academy:progress-changed"))
};
