/* ==========================================================
   أكاديمية الهضبة التعليمية — Interactive Application Logic
   ========================================================== */

const ACADEMY_PHONE = '01146192879';
const ACADEMY_WA = '201146192879';

// Escape user-controlled values before placing them in receipt markup.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

const COURSES = [
  {
    id: 'physics-3sec',
    category: 'secondary',
    categoryLabel: 'الثانوية العامة',
    mode: 'حضوري / أونلاين',
    title: 'الفيزياء المتكاملة — الصف الثالث الثانوي',
    instructor: 'أ. أحمد حسن',
    sessions: '٨ حصص شهرياً + اختبار أسبوعي',
    schedule: 'السبت والثلاثاء — ٦:٠٠ مساءً',
    price: 450,
    period: 'شهرياً',
    rating: '4.9',
    image: 'assets/science.jpg',
    description: 'شرح عميق لجميع الفصول بالربط العملي مع حل أفكار الكتب الخارجية ونماذج الوزارة.',
    syllabus: [
      'التيار الكهربائي وقانون أوم وكيرشوف بتطبيقات متدرجة',
      'التأثير المغناطيسي للتيار وأجهزة القياس الكهربي',
      'الحث الكهرومغناطيسي ودوائر التيار المتردد',
      'مراجعة الفيزياء الحديثة وحل نماذج امتحانات شاملة'
    ]
  },
  {
    id: 'math-3sec',
    category: 'secondary',
    categoryLabel: 'الثانوية العامة',
    mode: 'حضوري / أونلاين',
    title: 'الرياضيات البحتة والتطبيقية — تأسيس ومراجعة',
    instructor: 'أ. طارق الشافعي',
    sessions: '٨ حصص شهرياً + بنك أسئلة PDF',
    schedule: 'الأحد والأربعاء — ٧:٣٠ مساءً',
    price: 420,
    period: 'شهرياً',
    rating: '4.9',
    image: 'assets/science.jpg',
    description: 'تبسيط التفاضل والتكامل والجبر والهندسة الفراغية بخطوات حل واضحة وسريعة.',
    syllabus: [
      'أساسيات الجبر والهندسة الفراغية من البداية',
      'قواعد الاشتقاق والتكامل وتطبيقاتها الهندسية',
      'مهارات الحل السريع وإدارة وقت الامتحان',
      'امتحانات محاكاة شهرية بتصحيح تفصيلي'
    ]
  },
  {
    id: 'arabic-3prep',
    category: 'prep',
    categoryLabel: 'المرحلة الإعدادية',
    mode: 'حضوري بالأكاديمية',
    title: 'اللغة العربية والنحو — الشهادة الإعدادية',
    instructor: 'أ. سارة محمود',
    sessions: '٨ حصص شهرياً + ملخصات مطبوعة',
    schedule: 'الإثنين والخميس — ٥:٠٠ مساءً',
    price: 300,
    period: 'شهرياً',
    rating: '4.8',
    image: 'assets/arabic.jpg',
    description: 'إتقان قواعد النحو والإعراب والنصوص والقراءة المتحررة لضمان الدرجة النهائية.',
    syllabus: [
      'المنادى والبدل وأسلوبا المدح والذم بأسلوب تفاعلي',
      'التدريب الأسبوعي على قطع النحو والإعراب الكامل',
      'تحليل النصوص الأدبية وأسئلة التعبير الوظيفي',
      'مراجعات شاملة وحل امتحانات المحافظات السابقة'
    ]
  },
  {
    id: 'prep-sciences',
    category: 'prep',
    categoryLabel: 'المرحلة الإعدادية',
    mode: 'حضوري / أونلاين',
    title: 'تأسيس العلوم والرياضيات — الصفين ١ و٢ إعدادي',
    instructor: 'أ. أحمد حسن وأ. طارق الشافعي',
    sessions: '٨ حصص شهرياً',
    schedule: 'السبت والإثنين — ٤:٣٠ عصراً',
    price: 280,
    period: 'شهرياً',
    rating: '4.8',
    image: 'assets/arabic.jpg',
    description: 'تجهيز قوي وتدرّج مريح يبني ثقة الطالب ويهيّئه للتفوّق في الشهادة الإعدادية.',
    syllabus: [
      'تبسيط المفاهيم الأساسية في الجبر والهندسة',
      'شرح تفاعلي لوحدات العلوم مع أسئلة فهم وتطبيق',
      'أوراق عمل أسبوعية ومتابعة حل الواجبات',
      'تقييم شهري وتقرير مبسّط لولي الأمر'
    ]
  },
  {
    id: 'english-conv',
    category: 'languages',
    categoryLabel: 'اللغات والمحادثة',
    mode: 'مجموعات صغيرة / أونلاين',
    title: 'اللغة الإنجليزية والمحادثة — المستوى التأسيسي والمتوسط',
    instructor: 'م. ريم عبد الله',
    sessions: '١٢ حصة خلال الدورة (٦ أسابيع)',
    schedule: 'الأحد والثلاثاء — ٨:٠٠ مساءً',
    price: 650,
    period: 'للدورة كاملة',
    rating: '4.9',
    image: 'assets/languages.jpg',
    description: 'كورس عملي يركز على التحدث بثقة وتحسين النطق والاستماع من خلال مواقف يومية.',
    syllabus: [
      'كسر حاجز التحدث وتكوين جمل طبيعية في المواقف اليومية',
      'تطوير النطق الصحيح والاستماع لمحادثات حقيقية',
      'قواعد اللغة الأساسية بدون حفظ جامد',
      'جلسة تقييم نهائية وشهادة إتمام مستوى من الأكاديمية'
    ]
  },
  {
    id: 'coding-web',
    category: 'coding',
    categoryLabel: 'البرمجة والتقنية',
    mode: 'حضوري / أونلاين',
    title: 'أساسيات البرمجة وتصميم مواقع الويب للطلاب',
    instructor: 'م. ريم عبد الله',
    sessions: '١٠ ورش عملية (٥ أسابيع)',
    schedule: 'الخميس — ٦:٣٠ مساءً',
    price: 750,
    period: 'للدورة كاملة',
    rating: '5.0',
    image: 'assets/coding.jpg',
    description: 'مدخل عملي ممتع لبناء صفحات ويب حقيقية وتنمية التفكير المنطقي للطلاب من ١٢ سنة.',
    syllabus: [
      'بناء هيكل صفحات الويب باستخدام HTML الحديثة',
      'تنسيق الصفحات والألوان والتجاوب مع الموبايل بـ CSS',
      'إضافة التفاعل والحركة باستخدام JavaScript',
      'تنفيذ مشروع موقع شخصي كامل ونشره كخاتمة للدورة'
    ]
  }
];

const REPORT_SAMPLES = [
  {
    attendance: '96%',
    quizAvg: '18.5 / 20',
    rank: 'الثالث',
    bars: [
      { label: 'الفيزياء (الوحدة الثانية)', value: 92, gold: false },
      { label: 'الرياضيات البحتة', value: 88, gold: false },
      { label: 'حل الواجبات الأسبوعية', value: 95, gold: true }
    ],
    note: 'أداء ممتاز هذا الأسبوع؛ يُنصح بمراجعة مسألتين إضافيتين على قانون كيرشوف قبل اختبار الأسبوع القادم.'
  },
  {
    attendance: '100%',
    quizAvg: '19 / 20',
    rank: 'الأولى',
    bars: [
      { label: 'اللغة العربية والنحو', value: 96, gold: false },
      { label: 'العلوم والرياضيات', value: 91, gold: false },
      { label: 'المشاركة والتفاعل داخل الحصة', value: 98, gold: true }
    ],
    note: 'التزام رائع بالحضور والواجبات. مستوى مريم في قطع النحو والإعراب متقدم جداً ومطمئن.'
  },
  {
    attendance: '92%',
    quizAvg: '8.8 / 10',
    rank: 'ممتاز',
    bars: [
      { label: 'الطلاقة في المحادثة', value: 84, gold: false },
      { label: 'الفهم والاستماع', value: 90, gold: false },
      { label: 'الحصيلة اللغوية الجديدة', value: 87, gold: true }
    ],
    note: 'تحسّن واضح في الثقة أثناء التحدث؛ يُفضّل الاستماع لملف الصوت اليومي لمدة ١٥ دقيقة.'
  }
];

let activeFilter = 'all';
let searchQuery = '';

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function renderCourses() {
  const grid = document.getElementById('courses-grid');
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = COURSES.filter((course) => {
    const matchCategory = activeFilter === 'all' || course.category === activeFilter;
    const matchSearch =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.instructor.toLowerCase().includes(q) ||
      course.categoryLabel.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="font-family:var(--font-display); font-weight:700; color:var(--teal-900); margin-bottom:0.35rem;">لم نجد كورسات مطابقة لبحثك</p>
        <p style="font-size:0.9rem;">جرّب كلمة بحث مختلفة أو اضغط "الكل" لعرض جميع البرامج المتاحة.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (course) => `
      <article class="course-card">
        <div class="course-media">
          <img src="${course.image}" alt="${course.title}" />
          <span class="course-badge">${course.categoryLabel}</span>
          <span class="course-mode">${course.mode}</span>
        </div>
        <div class="course-body">
          <div class="course-meta-top">
            <span>${course.sessions}</span>
            <span class="course-rating">★ ${course.rating}</span>
          </div>
          <h3>${course.title}</h3>
          <p class="course-instructor">${course.instructor}</p>
          <p class="course-desc">${course.description}</p>
          <div class="course-footer">
            <div class="course-price">
              <strong class="tabular">${course.price} ج.م</strong>
              <span>${course.period}</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-open-course="${course.id}">
              التفاصيل والتسجيل
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    const isActive = tab.dataset.filter === filter;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  renderCourses();
}

function renderReport(index) {
  const sample = REPORT_SAMPLES[index] || REPORT_SAMPLES[0];
  const summaryEl = document.getElementById('report-summary');
  const progressEl = document.getElementById('report-progress');
  const noteEl = document.getElementById('report-note');
  if (!summaryEl || !progressEl || !noteEl) return;

  summaryEl.innerHTML = `
    <div class="report-kpi"><strong class="tabular">${sample.attendance}</strong><span>نسبة الحضور</span></div>
    <div class="report-kpi"><strong class="tabular">${sample.quizAvg}</strong><span>متوسط الاختبارات</span></div>
    <div class="report-kpi"><strong>${sample.rank}</strong><span>الترتيب / التقدير</span></div>
  `;

  progressEl.innerHTML = sample.bars
    .map(
      (bar) => `
      <div>
        <div class="progress-row-head">
          <span>${bar.label}</span>
          <span class="tabular">${bar.value}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${bar.gold ? 'gold' : ''}" style="width:${bar.value}%"></div>
        </div>
      </div>
    `
    )
    .join('');

  noteEl.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
    <span><strong>ملاحظة المعلم:</strong> ${sample.note}</span>
  `;
}

function openCourseModal(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;

  const modal = document.getElementById('course-modal');
  const img = document.getElementById('modal-course-img');
  const body = document.getElementById('modal-course-body');

  img.src = course.image;
  img.alt = course.title;

  body.innerHTML = `
    <span class="eyebrow">${course.categoryLabel} • ${course.mode}</span>
    <h3 id="modal-course-title">${course.title}</h3>
    <div class="modal-meta-row">
      <span><strong>المعلم:</strong> ${course.instructor}</span>
      <span><strong>المواعيد:</strong> ${course.schedule}</span>
      <span><strong>التقييم:</strong> ★ ${course.rating}</span>
    </div>
    <p style="color:var(--ink-700); font-size:0.95rem; margin-bottom:1rem;">${course.description}</p>
    <h4 style="font-size:0.98rem; color:var(--teal-900);">أبرز محاور الكورس:</h4>
    <ul class="syllabus-list">
      ${course.syllabus
        .map(
          (item) => `
          <li>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${item}</span>
          </li>
        `
        )
        .join('')}
    </ul>
    <div class="modal-actions">
      <div class="course-price">
        <strong class="tabular">${course.price} ج.م</strong>
        <span>${course.period} — ${course.sessions}</span>
      </div>
      <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
        <a href="https://wa.me/${ACADEMY_WA}?text=${encodeURIComponent(`مرحباً، أرغب في الاستفسار والتسجيل في: ${course.title} (${course.schedule})`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
          استفسر واتساب
        </a>
        <button type="button" class="btn btn-primary btn-sm" id="modal-enroll-btn">
          سجّل في هذا الكورس
        </button>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('modal-enroll-btn').addEventListener('click', () => {
    closeModals();
    const stageSelect = document.getElementById('student-stage');
    const courseInput = document.getElementById('course-select');
    if (stageSelect) stageSelect.value = course.categoryLabel;
    if (courseInput) courseInput.value = course.title;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('student-name')?.focus(), 450);
  });
}

function closeModals() {
  document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.remove('open'));
  document.body.style.overflow = '';
}

function setupEvents() {
  // Sticky header shadow
  const header = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    () => {
      header?.classList.toggle('scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Mobile drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Track cards scroll & filter
  document.querySelectorAll('[data-track-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.trackFilter);
      document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter));
  });

  // Search input
  document.getElementById('course-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCourses();
  });

  // Course modal trigger (delegated)
  document.getElementById('courses-grid')?.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-course]');
    if (trigger) openCourseModal(trigger.dataset.openCourse);
  });

  // Report switcher
  document.querySelectorAll('.report-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.report-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderReport(Number(tab.dataset.student));
    });
  });

  // Copy phone button
  document.getElementById('copy-phone-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ACADEMY_PHONE);
      showToast(`تم نسخ الرقم: ${ACADEMY_PHONE}`);
    } catch {
      showToast(`رقم التواصل: ${ACADEMY_PHONE}`);
    }
  });

  // Modal close buttons & backdrop
  document.getElementById('close-course-modal')?.addEventListener('click', closeModals);
  document.getElementById('close-receipt-modal')?.addEventListener('click', closeModals);
  document.getElementById('receipt-done-btn')?.addEventListener('click', closeModals);
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModals();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });

  // Enrollment form
  const form = document.getElementById('enrollment-form');
  const errorBox = document.getElementById('form-error');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('student-name').value.trim();
    const phone = document.getElementById('student-phone').value.trim();
    const stage = document.getElementById('student-stage').value;
    const mode = document.getElementById('study-mode').value;
    const courseName = document.getElementById('course-select').value.trim() || 'لم يُحدد بعد';
    const notes = document.getElementById('student-notes').value.trim();

    const consent = document.getElementById('privacy-consent');
    if (!consent?.checked) {
      errorBox.textContent = 'من فضلك وافق على سياسة الخصوصية قبل تجهيز طلب الحجز.';
      errorBox.classList.add('visible');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (name.length < 3) {
      errorBox.textContent = 'من فضلك أدخل اسم الطالب أو ولي الأمر بشكل صحيح.';
      errorBox.classList.add('visible');
      return;
    }
    if (digits.length < 10) {
      errorBox.textContent = 'من فضلك أدخل رقم موبايل صحيح مكوّن من ١٠ أو ١١ رقم.';
      errorBox.classList.add('visible');
      return;
    }
    if (!stage) {
      errorBox.textContent = 'من فضلك اختر المرحلة الدراسية أو المسار المطلوب.';
      errorBox.classList.add('visible');
      return;
    }

    errorBox.classList.remove('visible');
    const refCode = `HDB-${Math.floor(1000 + Math.random() * 9000)}`;

    const waText = [
      'مرحباً أكاديمية الهضبة التعليمية، أرغب في تأكيد طلب الحجز:',
      `رقم الطلب: ${refCode}`,
      `الاسم: ${name}`,
      `الهاتف: ${phone}`,
      `المرحلة/المسار: ${stage}`,
      `الكورس المطلوب: ${courseName}`,
      `نظام الحضور: ${mode}`,
      notes ? `ملاحظات: ${notes}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    document.getElementById('receipt-details').innerHTML = `
      <div class="receipt-row"><span>رقم الطلب:</span><strong dir="ltr" class="tabular">${refCode}</strong></div>
      <div class="receipt-row"><span>الاسم:</span><strong>${escapeHTML(name)}</strong></div>
      <div class="receipt-row"><span>رقم الطالب:</span><strong dir="ltr" class="tabular">${escapeHTML(phone)}</strong></div>
      <div class="receipt-row"><span>المسار:</span><strong>${escapeHTML(stage)}</strong></div>
      <div class="receipt-row"><span>نظام الحضور:</span><strong>${escapeHTML(mode)}</strong></div>
      <div class="receipt-row"><span>رقم الأكاديمية:</span><strong dir="ltr" class="tabular">${ACADEMY_PHONE}</strong></div>
    `;

    document.getElementById('receipt-whatsapp-link').href = `https://wa.me/${ACADEMY_WA}?text=${encodeURIComponent(waText)}`;
    document.getElementById('receipt-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
    form.reset();
  });

  // Scroll reveal observer
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCourses();
  renderReport(0);
  setupEvents();
});
