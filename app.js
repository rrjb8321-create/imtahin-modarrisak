// ملف الكود: هنا "مخ" سلمى.
// الفكرة: كل درس فيه مفاهيم مهمة، وكل مفهوم له كلمات مفتاحية.
// لو لقينا الكلمات دي في شرحك يبقى إنت شرحت المفهوم.

// ---------- 1) بيانات الدروس ----------
// lessons: قائمة (Array) من الدروس. كل درس كائن (Object) فيه اسم ومفاهيم.
const lessons = [
  {
    name: "الفاعل",
    concepts: [
      {
        title: "الفاعل اسم مرفوع",
        words: ["مرفوع", "رفع", "ضمه"],
        question: "هو الفاعل بيبقى منصوب ولا مرفوع ولا مجرور؟"
      },
      {
        title: "الفاعل بيجي بعد فعل",
        words: ["بعد الفعل", "يجي بعد فعل", "فعل"],
        question: "طب الفاعل بيجي بعد إيه في الجملة؟"
      },
      {
        title: "الفاعل هو اللي قام بالفعل",
        words: ["قام بالفعل", "اللي عمل", "الذي فعل", "يفعل", "فاعل الفعل", "عمل الفعل", "قام بالعمل"],
        question: "مين بالظبط اللي بنسميه فاعل؟ هو بيعمل إيه؟"
      }
    ]
  },
  {
    name: "المبتدأ والخبر",
    concepts: [
      {
        title: "الجملة الاسمية بتبدأ باسم",
        words: ["جمله اسميه", "تبدأ باسم", "تبتدي باسم", "يبدأ باسم"],
        question: "الجملة اللي فيها مبتدأ وخبر اسمها إيه؟ وبتبدأ بإيه؟"
      },
      {
        title: "المبتدأ مرفوع",
        words: ["المبتدا مرفوع", "المبتدأ مرفوع", "مبتدا مرفوع", "مبتدأ مرفوع", "مرفوعان"],
        question: "إعراب المبتدأ إيه؟ مرفوع ولا منصوب؟"
      },
      {
        title: "الخبر بيكمل معنى المبتدأ",
        words: ["يكمل", "تكمله", "بيكمل", "يتمم", "الفايده", "الفائده"],
        question: "الخبر وظيفته إيه مع المبتدأ؟"
      }
    ]
  },
  {
    name: "كان وأخواتها",
    concepts: [
      {
        title: "بتدخل على الجملة الاسمية",
        words: ["تدخل علي الجمله الاسميه", "تدخل على الجمله الاسميه", "تدخل علي المبتدا", "تدخل على المبتدا", "جمله اسميه"],
        question: "كان بتدخل على أنهي نوع من الجمل؟"
      },
      {
        title: "ترفع المبتدأ وتنصب الخبر",
        words: ["ترفع المبتدا وتنصب الخبر", "ترفع المبتدأ وتنصب الخبر", "ترفع الاسم وتنصب الخبر", "تنصب الخبر"],
        question: "كان بتعمل إيه في المبتدأ؟ وبتعمل إيه في الخبر؟"
      },
      {
        title: "أمثلة من أخواتها",
        words: ["اصبح", "أصبح", "امسي", "أمسى", "ظل", "صار", "ليس", "بات"],
        question: "ممكن تقولي مثال على واحدة من أخوات كان؟"
      }
    ]
  }
];

// ---------- 2) تنضيف النص ----------
// الكلمة العربي ممكن تتكتب بأشكال (أ، إ، ا) أو بتشكيل.
// الدالة دي بتوحد الشكل عشان المقارنة تشتغل صح.
function normalize(text) {
  return text
    .replace(/[\u064B-\u0652]/g, "") // نشيل التشكيل
    .replace(/[أإآ]/g, "ا")          // كل أنواع الألف تبقى ا
    .replace(/ة/g, "ه")              // ة تبقى ه
    .replace(/ى/g, "ي")              // ى تبقى ي
    .replace(/\s+/g, " ")            // أي مسافات كتير تبقى مسافة واحدة
    .trim();
}

// ---------- 3) ملي قائمة الدروس ----------
const lessonSelect = document.getElementById("lessonSelect");
lessons.forEach(function (lesson, index) {
  const option = document.createElement("option"); // نعمل عنصر option جديد
  option.value = index;                            // قيمته رقم الدرس
  option.textContent = lesson.name;                // الكلام اللي بيظهر
  lessonSelect.appendChild(option);                // نحطه في القائمة
});

// ---------- 4) لما الطالب يدوس "اشرح لسلمى" ----------
document.getElementById("teachBtn").addEventListener("click", function () {
  const lesson = lessons[lessonSelect.value];
  const text = normalize(document.getElementById("explanation").value);

  // لو مكتبش حاجة نوقف
  if (text.length < 5) {
    alert("اكتب شرحك الأول!");
    return;
  }

  const hits = [];   // المفاهيم اللي اتشرحت
  const misses = []; // المفاهيم الناقصة

  lesson.concepts.forEach(function (concept) {
    // some: هل أي كلمة مفتاحية موجودة في الشرح؟
    const found = concept.words.some(function (w) {
      return text.includes(normalize(w));
    });
    if (found) { hits.push(concept); } else { misses.push(concept); }
  });

  showResult(hits, misses);
});

// ---------- 5) عرض رد سلمى ----------
function showResult(hits, misses) {
  const total = hits.length + misses.length;
  const percent = Math.round((hits.length / total) * 100); // نسبة الفهم

  // رد سلمى حسب النسبة
  let reply;
  if (percent === 100) {
    reply = "آه فهمت! شرحك كان كامل يا أستاذ، أنا هقدر أحل التمارين لوحدي 🎉";
  } else if (percent > 0) {
    reply = "فهمت جزء كويس، بس لسه عندي سؤال: " + misses[0].question;
  } else {
    reply = "مفهمتش حاجة 😅 ممكن تشرح من الأول؟ " + misses[0].question;
  }
  document.getElementById("studentReply").textContent = reply;

  // شريط الفهم
  const fill = document.getElementById("meterFill");
  fill.style.width = percent + "%";
  fill.style.background = percent === 100 ? "#2f9e44" : percent >= 50 ? "#f59f00" : "#f03e3e";
  document.getElementById("meterText").textContent = percent + "%";

  // القوائم
  fillList("hitList", hits);
  fillList("missList", misses);

  // نظهر الكارت (كان hidden)
  document.getElementById("resultCard").hidden = false;
}

// دالة صغيرة بتملي قائمة بعناوين المفاهيم
function fillList(id, items) {
  const ul = document.getElementById(id);
  ul.innerHTML = "";                       // نفضي القائمة
  if (items.length === 0) {
    ul.innerHTML = "<li>مفيش</li>";
    return;
  }
  items.forEach(function (c) {
    const li = document.createElement("li");
    li.textContent = c.title;
    ul.appendChild(li);
  });
}
