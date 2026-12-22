import { db } from './firebase-config.js';
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  updateDoc,
  arrayUnion,
  deleteField,
  getDocFromServer,
  writeBatch,
  deleteDoc,
  query,
  where,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const REGISTRATIONS_COLLECTION = 'registrations';

const form = document.getElementById('registration-form');
const editingIdInput = document.getElementById('editing-id');
const photoInput = document.getElementById('photo');
const previewImage = document.getElementById('photo-preview');
const previewText = document.getElementById('preview-text');
const resultBox = document.getElementById('result');
const cancelEditButton = document.getElementById('cancel-edit');
const recordsList = document.getElementById('records-list');
const recordsEmpty = document.getElementById('records-empty');
const recordsSection = document.querySelector('.records-section');
const leftPanel = document.querySelector('.left-panel');
const rightPanel = document.querySelector('.right-panel');
const searchInput = document.getElementById('search-input');
const searchTypeInputs = document.querySelectorAll('input[name="search-type"]');
const gradeFilter = document.getElementById('gradeFilter');
const modalOverlay = document.getElementById('record-modal');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close');
const versionModalOverlay = document.getElementById('version-modal');
const versionModalBody = document.getElementById('version-modal-body');
const versionModalCloseBtn = document.getElementById('version-modal-close');
const dailyRecordEditModal = document.getElementById('daily-record-edit-modal');
const dailyRecordEditClose = document.getElementById('daily-record-edit-close');
const dailyEditStudentName = document.getElementById('daily-edit-student-name');
const dailyEditMeta = document.getElementById('daily-edit-meta');
const dailyEditTeacherSelect = document.getElementById('daily-edit-teacher-select');
const dailyEditTeacherInput = document.getElementById('daily-edit-teacher-input');
const dailyEditLessonPrice = document.getElementById('daily-edit-lesson-price');
const dailyEditPhoneNumber = document.getElementById('daily-edit-phone-number');
const dailyEditGuardianNumber = document.getElementById('daily-edit-guardian-number');
const dailyEditPaymentMethod = document.getElementById('daily-edit-payment-method');
const dailyEditRemainingPrice = document.getElementById('daily-edit-remaining-price');
const dailyEditBookPrice = document.getElementById('daily-edit-book-price');
const dailyEditBookRemainingPrice = document.getElementById('daily-edit-book-remaining-price');
const dailyEditPresence = document.getElementById('daily-edit-presence');
const dailyEditNotes = document.getElementById('daily-edit-notes');
const dailyEditSaveBtn = document.getElementById('daily-edit-save-btn');
const dailyEditDeleteBtn = document.getElementById('daily-edit-delete-btn');
let currentDailyEditRecordId = null;
const studentCodeInput = document.getElementById('student-code');
const studentNameInput = document.getElementById('student-name');
const registrationDateInput = document.getElementById('registration-date');
const dayNameText = document.getElementById('day-name');
const openAccountsButton = document.getElementById('open-accounts-button');
const openScheduleButton = document.getElementById('open-schedule-button');
const drawerOverlay = document.getElementById('accounts-drawer-overlay');
const drawerCloseButton = document.getElementById('drawer-close');
const scheduleOverlay = document.getElementById('schedule-overlay');
const scheduleCloseButton = document.getElementById('schedule-close');
const scheduleSendSection = document.getElementById('schedule-send-section');
const scheduleSendTeacher = document.getElementById('schedule-send-teacher');
const scheduleSendGrade = document.getElementById('schedule-send-grade');
const scheduleSendWhatsappNumber = document.getElementById('schedule-send-whatsapp-number');
const scheduleSendButton = document.getElementById('schedule-send-button');
const accountDateFrom = document.getElementById('account-date-from');
const accountDateTo = document.getElementById('account-date-to');
const accountResetButton = document.getElementById('account-reset');
const accountStudentFilter = document.getElementById('account-student-filter');
const accountTeacherFilter = document.getElementById('account-teacher-filter');
const accountAttendanceFilter = document.getElementById('account-attendance-filter');
const accountWhatsappStatusFilter = document.getElementById('account-whatsapp-status-filter');
const accountTeacherMultiselect = document.getElementById('account-teacher-multiselect');
const accountGradeMultiselect = document.getElementById('account-grade-multiselect');
const recordsTeacherFilter = document.getElementById('records-teacher-filter');
const recordsAttendanceFilter = document.getElementById('records-attendance-filter');
const recordsSubjectFilter = document.getElementById('records-subject-filter');
const recordsDateFrom = document.getElementById('records-date-from');
const recordsDateTo = document.getElementById('records-date-to');
const generateCodeButton = document.getElementById('generate-code');
const teacherInput = document.getElementById('teacher-name');
const teacherNameSelect = document.getElementById('teacher-name-select');
const roomInput = document.getElementById('room-number');
const phoneNumberInput = document.getElementById('phone-number');
const guardianNumberInput = document.getElementById('guardian-number');
const phoneDuplicateWarning = document.getElementById('phone-duplicate-warning');
const guardianDuplicateWarning = document.getElementById('guardian-duplicate-warning');
const dailyEditPhoneDuplicateWarning = document.getElementById('daily-edit-phone-duplicate-warning');
const dailyEditGuardianDuplicateWarning = document.getElementById('daily-edit-guardian-duplicate-warning');
const openDuplicatePhonesButton = document.getElementById('open-duplicate-phones-button');
const phonesCountBadge = document.getElementById('phones-count-badge');
const phonesOverlay = document.getElementById('phones-overlay');
const phonesPanelCloseBtn = document.getElementById('phones-panel-close');
const phonesSearchInput = document.getElementById('phones-search-input');
const phonesExportPdfBtn = document.getElementById('phones-export-pdf-btn');
const phonesSummary = document.getElementById('phones-summary');
const phonesEmpty = document.getElementById('phones-empty');
const phonesGroups = document.getElementById('phones-groups');
const openAppointmentButton = document.getElementById('open-appointment-button');
const appointmentOverlay = document.getElementById('appointment-overlay');
const appointmentPanelCloseBtn = document.getElementById('appointment-panel-close');
const appointmentAddTeacherBtn = document.getElementById('appointment-add-teacher-btn');
const appointmentTeacherForm = document.getElementById('appointment-teacher-form');
const appointmentTeacherFormId = document.getElementById('appointment-teacher-form-id');
const appointmentTeacherFormName = document.getElementById('appointment-teacher-form-name');
const appointmentTeacherFormPhone = document.getElementById('appointment-teacher-form-phone');
const appointmentTeacherFormSubject = document.getElementById('appointment-teacher-form-subject');
const appointmentTeacherFormSave = document.getElementById('appointment-teacher-form-save');
const appointmentTeacherFormCancel = document.getElementById('appointment-teacher-form-cancel');
const appointmentTeachersGrid = document.getElementById('appointment-teachers-grid');
const appointmentTeachersEmpty = document.getElementById('appointment-teachers-empty');
const appointmentSendTeacherSelect = document.getElementById('appointment-send-teacher-select');
const appointmentSendSubjectDisplay = document.getElementById('appointment-send-subject-display');
const appointmentGradesGrid = document.getElementById('appointment-grades-grid');
const appointmentDate = document.getElementById('appointment-date');
const appointmentDayName = document.getElementById('appointment-day-name');
const appointmentRoomNumber = document.getElementById('appointment-room-number');
const appointmentFromTime = document.getElementById('appointment-from-time');
const appointmentToTime = document.getElementById('appointment-to-time');
const appointmentSendBtn = document.getElementById('appointment-send-btn');
const openAbsentButton = document.getElementById('open-absent-button');
const absentCountBadge = document.getElementById('absent-count-badge');
const absentOverlay = document.getElementById('absent-overlay');
const absentPanelCloseBtn = document.getElementById('absent-panel-close');
const absentNotifToggle = document.getElementById('absent-notif-toggle');
const absentSearchInput = document.getElementById('absent-search-input');
const absentGradeFilter = document.getElementById('absent-grade-filter');
const absentTeacherFilter = document.getElementById('absent-teacher-filter');
const absentDateFrom = document.getElementById('absent-date-from');
const absentDateTo = document.getElementById('absent-date-to');
const absentStreakFilter = document.getElementById('absent-streak-filter');
const absentExportPdfBtn = document.getElementById('absent-export-pdf-btn');
const absentResetBtn = document.getElementById('absent-reset-btn');
const absentSummary = document.getElementById('absent-summary');
const absentGrid = document.getElementById('absent-grid');
const absentEmpty = document.getElementById('absent-empty');
const absentDeleteModal = document.getElementById('absent-delete-modal');
const absentDeleteModalClose = document.getElementById('absent-delete-modal-close');
const absentDeleteModalSubtitle = document.getElementById('absent-delete-modal-subtitle');
const absentDeleteDismissBtn = document.getElementById('absent-delete-dismiss-btn');
const absentDeleteFullBtn = document.getElementById('absent-delete-full-btn');
const absentDeleteCancelBtn = document.getElementById('absent-delete-cancel-btn');
let currentAbsentDeleteTarget = null;
const loginOverlay = document.getElementById('login-overlay');
const loginForm = document.getElementById('login-form');
const loginUsername = document.getElementById('login-username');
const loginPassword = document.getElementById('login-password');
const loginError = document.getElementById('login-error');
const logoutButton = document.getElementById('logout-button');
const appContainer = document.querySelector('.container');

const APP_USERNAME = 'fallmark';
const APP_PASSWORD = 'Mnw@5593';

// registrations يتم تحديثه تلقائيًا وفوريًا من Firestore عبر onSnapshot
// بمجرد ما أي جهاز يضيف/يعدل/يحذف سجل، كل الأجهزة الأخرى المفتوحة تشوف
// التحديث لحظيًا بدون أي حاجة لعمل refresh يدوي.
//
// تحسين مهم لتقليل عدد القراءات (reads) في فايرستور: الاستماع اللحظي
// (onSnapshot) بقى مقتصر بس على آخر 30 يوم من التسجيلات — وده اللي فعليًا
// محتاج يكون "حي" لحظة بلحظة (تسجيل حضور/غياب جديد، حسابات يومية حديثة،
// تنبيهات الغياب المتكرر...). التسجيلات الأقدم من كده بتتحمّل *مرة واحدة
// بس* لكل جلسة (قراءة عادية getDocs، مش استماع دائم)، وبتتضاف لنفس
// المصفوفة registrations اللي بيستخدمها كل السيستم (البيانات المسجلة،
// الحسابات اليومية، الطلاب الغائبين، الأرقام المتشابهة...) — يعني مفيش
// أي ميزة أو بيانات بتضيع أو بتتقلل، بس التكلفة والحمل بيقلوا جدًا لأن
// البيانات القديمة مبقتش بتتراقب باستمرار مع كل تغيير بسيط في أي مكان.
let registrations = [];
let recentRegistrations = [];
let archivedRegistrations = [];
let isFirstSnapshot = true;

const REALTIME_WINDOW_DAYS = 30;
function getRealtimeCutoffDateString() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - REALTIME_WINDOW_DAYS);
  const year = cutoff.getFullYear();
  const month = String(cutoff.getMonth() + 1).padStart(2, '0');
  const day = String(cutoff.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
const realtimeCutoffDate = getRealtimeCutoffDateString();

function applyMergedRegistrationsAndRender() {
  registrations = [...archivedRegistrations, ...recentRegistrations];
  renderRegistrations(searchInput.value, gradeFilter.value);

  // نظام الطلاب الغائبين وأرقام التليفونات المتشابهة بيتزامنوا تلقائيًا
  // مع أي تحديث (لحظي أو أرشيفي)، بنفس الطريقة المعتادة.
  if (typeof updateAbsentCountBadge === 'function') {
    updateAbsentCountBadge();
    if (absentOverlay && absentOverlay.classList.contains('active')) {
      renderAbsentStudentsPanel();
    }
  }
  if (typeof updatePhonesCountBadge === 'function') {
    updatePhonesCountBadge();
    if (phonesOverlay && phonesOverlay.classList.contains('active')) {
      renderDuplicatePhonesPanel();
    }
  }
}

// تحميل أرشيف التسجيلات الأقدم من نافذة الـ30 يوم — مرة واحدة بس لكل
// جلسة/فتح صفحة، عشان تفضل كل بيانات النظام (طلاب قدامى، تاريخ حسابات
// قديم...) متاحة زي ما هي بالظبط، من غير ما نستمع عليها باستمرار.
getDocs(query(collection(db, REGISTRATIONS_COLLECTION), where('registrationDate', '<', realtimeCutoffDate)))
  .then((snapshot) => {
    archivedRegistrations = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
    applyMergedRegistrationsAndRender();
  })
  .catch((error) => {
    console.error('تعذر تحميل أرشيف التسجيلات القديمة:', error);
  });

const registrationsQuery = query(
  collection(db, REGISTRATIONS_COLLECTION),
  where('registrationDate', '>=', realtimeCutoffDate)
);

onSnapshot(registrationsQuery, (snapshot) => {
  const newRecentRecords = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
  const newRecentIds = new Set(newRecentRecords.map((item) => item.id));
  // أي سجل كان جوه نافذة الـ30 يوم وبقى مش موجود في اللقطة الجديدة (لأن
  // تاريخه عدّى حد النافذة مع مرور الوقت أثناء فتح الصفحة لمدة طويلة)،
  // بننقله لمصفوفة الأرشيف محليًا بدل ما يختفي، من غير أي قراءة إضافية.
  recentRegistrations.forEach((oldRecord) => {
    if (!newRecentIds.has(oldRecord.id) && !archivedRegistrations.some((item) => item.id === oldRecord.id)) {
      archivedRegistrations.push(oldRecord);
    }
  });
  recentRegistrations = newRecentRecords;
  applyMergedRegistrationsAndRender();

  if (typeof checkAndNotifyConsecutiveAbsences === 'function') {
    checkAndNotifyConsecutiveAbsences(isFirstSnapshot);
  }

  if (isFirstSnapshot) {
    isFirstSnapshot = false;
    clearForm();
  }
}, (error) => {
  console.error('خطأ في الاتصال بقاعدة البيانات:', error);
  resultBox.textContent = 'تعذر الاتصال بقاعدة البيانات. تأكد من إعدادات Firebase وقواعد Firestore.';
  resultBox.style.display = 'block';
});

let currentEditedId = null;
let currentPhotoDataUrl = null;

function generateId() {
  if (window.crypto && window.crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `rec-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
}

function getTodayDateString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// وقت التسجيل بيتسجل تلقائيًا من النظام نفسه لحظة إنشاء أي تسجيل جديد
// (مش حقل بيتكتب يدويًا)، عشان يبان بالظبط الساعة كام حصل التسجيل/التحضير.
function getCurrentTimeString() {
  return new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function generateStudentCode() {
  const usedCodes = new Set(registrations.map((record) => record.studentCode).filter(Boolean));
  let number = 1;
  while (usedCodes.has(`${number}`) || usedCodes.has(`FM${number}`)) {
    number += 1;
  }
  return `${number}`;
}

function updateDayName() {
  const value = registrationDateInput.value;
  if (!value) {
    dayNameText.textContent = '-';
    return;
  }
  const date = new Date(value);
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  dayNameText.textContent = days[date.getDay()];
}

// حفظ/تحديث سجل واحد في Firestore
async function saveRecordToFirestore(record) {
  await setDoc(doc(db, REGISTRATIONS_COLLECTION, record.id), record);
}

// بعد أي حذف (سواء سجل واحد أو حذف جماعي)، بنشيل الـ id بتاعه فورًا من
// نسختنا المحلية (recentRegistrations و archivedRegistrations) ونعيد
// الرسم على طول. ده ضروري لأن أرشيف التسجيلات الأقدم من 30 يوم متحمّلش
// إلا مرة واحدة (مش استماع لحظي)، فلو مسحنا سجل قديم من غير الخطوة دي،
// هيفضل ظاهر في الشاشة (في نفس التاب اللي عملت فيه الحذف) لحد ما تعمل
// Refresh يدوي — وده اللي كان بيحصل قبل الإصلاح ده.
function removeIdsFromLocalRegistrations(idsToRemove) {
  const idsSet = new Set(idsToRemove);
  const beforeCount = recentRegistrations.length + archivedRegistrations.length;
  recentRegistrations = recentRegistrations.filter((item) => !idsSet.has(item.id));
  archivedRegistrations = archivedRegistrations.filter((item) => !idsSet.has(item.id));
  const afterCount = recentRegistrations.length + archivedRegistrations.length;
  if (afterCount !== beforeCount) {
    applyMergedRegistrationsAndRender();
  }
}

async function deleteRecordFromFirestore(id) {
  await deleteDoc(doc(db, REGISTRATIONS_COLLECTION, id));
  removeIdsFromLocalRegistrations([id]);
}

function lockApp() {
  loginOverlay.classList.add('active');
  appContainer.classList.add('hidden');
  logoutButton.style.display = 'none';
}

function unlockApp() {
  loginOverlay.classList.remove('active');
  appContainer.classList.remove('hidden');
  logoutButton.style.display = 'inline-flex';
}

function handleLogin(event) {
  event.preventDefault();
  const username = loginUsername.value.trim();
  const password = loginPassword.value.trim();

  if (username === APP_USERNAME && password === APP_PASSWORD) {
    sessionStorage.setItem('fullMarkLoggedIn', 'true');
    unlockApp();
    loginError.textContent = '';
    loginForm.reset();
  } else {
    loginError.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة.';
  }
}

// خريطة "السجل الأحدث" لكل طالب (rootId): بما إن كل عملية حضور/غياب بتنشئ
// سجل/نسخة مستقلة، فبنستخدم الدالة دي في أي مكان محتاج "آخر بيانات معروفة"
// عن كل طالب (بيانات الاتصال، الصف، المدرس...) من غير تكرار نفس منطق
// التجميع في كل مكان (نظام الغائبين، اكتشاف الأرقام المتشابهة، تنبيه
// تكرار رقم التليفون).
function getRepresentativeRecordsMap() {
  const familyMap = new Map();
  registrations.forEach((record) => {
    if (record.renewal) return; // سجلات "تجديد الاشتراك" إضافية ومبتغيّرش كارت الطالب الأساسي
    const rootId = resolveRecordRootId(record);
    const existing = familyMap.get(rootId);
    if (!existing || (record.registrationDate || '') >= (existing.registrationDate || '') &&
        (record.registrationTime || '') >= (existing.registrationTime || '')) {
      familyMap.set(rootId, record);
    }
  });
  return familyMap;
}

// بيرجع نسخة "أرقام فقط" من رقم التليفون للمقارنة (بتتجاهل المسافات/الرموز
// وأي فروق تنسيق شكلية)، وبترفض أي رقم قصير جدًا (أقل من 8 أرقام) عشان
// منمنعش تنبيهات وهمية وقت لسه المستخدم بيكتب أول شوية أرقام بس.
function normalizePhoneForMatch(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 8 ? digits : '';
}

/* =====================================================================
   استخراج أرقام التليفونات المتشابهة بين الطلاب (رقم الطالب/ولي الأمر)
   ===================================================================== */

// بيبني، لكل رقم تليفون، خريطة "طالب واحد لكل rootId" (مش صف منفصل لكل
// دور اتطابق بيه الرقم)، عشان لو نفس الطالب رقمه الشخصي ورقم ولي أمره
// هما نفس الرقم، يظهر مرة واحدة بس في القايمة (مع ذكر إنه اتطابق كـ"رقم
// الطالب ورقم ولي الأمر" مع بعض)، مش صفين منفصلين لنفس الطالب.
function computeDuplicatePhoneGroups() {
  const familyMap = getRepresentativeRecordsMap();
  const phoneMap = new Map(); // normalizedPhone -> Map(rootId -> studentEntry)

  familyMap.forEach((record, rootId) => {
    const roleEntries = [
      { value: record.phoneNumber, role: 'رقم الطالب' },
      { value: record.guardianNumber, role: 'رقم ولي الأمر' },
    ];
    roleEntries.forEach(({ value, role }) => {
      const normalized = normalizePhoneForMatch(value);
      if (!normalized) return;
      if (!phoneMap.has(normalized)) phoneMap.set(normalized, new Map());
      const studentsMap = phoneMap.get(normalized);
      if (!studentsMap.has(rootId)) {
        studentsMap.set(rootId, {
          rootId,
          studentName: record.studentName || '',
          studentCode: record.studentCode || '',
          classGrade: record.classGrade || '',
          teacherName: record.teacherName || '',
          rawPhone: value,
          roles: new Set(),
        });
      }
      studentsMap.get(rootId).roles.add(role);
    });
  });

  const groups = [];
  phoneMap.forEach((studentsMap, normalizedPhone) => {
    // بنعتبره "رقم متشابه/مكرر" بس لو ظهر عند أكتر من طالب مختلف (rootId
    // مختلف) — رقم طالب وولي أمره نفس الرقم مش مشكلة ومش بيتحسب هنا.
    if (studentsMap.size > 1) {
      const entries = Array.from(studentsMap.values()).map((entry) => ({
        ...entry,
        roleLabel: Array.from(entry.roles).join(' و '),
      }));
      groups.push({
        phone: entries[0].rawPhone,
        normalizedPhone,
        entries,
        studentsCount: entries.length,
      });
    }
  });

  groups.sort((a, b) => b.studentsCount - a.studentsCount);
  return groups;
}

function getFilteredDuplicatePhoneGroups() {
  let groups = computeDuplicatePhoneGroups();
  const searchRaw = phonesSearchInput.value.trim();
  if (searchRaw) {
    const searchDigits = normalizePhoneForMatch(searchRaw) || searchRaw.replace(/\s+/g, '');
    groups = groups.filter((group) => group.normalizedPhone.includes(searchDigits.replace(/\D/g, '')) || group.phone.includes(searchRaw));
  }
  return groups;
}

function buildPhoneGroupCardHtml(group) {
  const rows = group.entries
    .map((entry) => `
      <div class="phone-group-row">
        <span class="phone-group-role">${entry.roleLabel}</span>
        <span class="phone-group-name">${entry.studentName || '-'}</span>
        <span class="phone-group-code">كود: ${entry.studentCode || '-'}</span>
        <span class="phone-group-teacher">${entry.teacherName || '-'}</span>
      </div>
    `)
    .join('');

  return `
    <div class="phone-group-card">
      <div class="phone-group-header">
        <span class="phone-group-number">📞 ${group.phone}</span>
        <span class="phone-group-count-badge">${group.studentsCount} طلاب</span>
      </div>
      <div class="phone-group-rows">${rows}</div>
    </div>
  `;
}

function renderDuplicatePhonesPanel() {
  const groups = getFilteredDuplicatePhoneGroups();
  phonesGroups.innerHTML = groups.map(buildPhoneGroupCardHtml).join('');
  phonesEmpty.style.display = groups.length ? 'none' : 'block';
  phonesSummary.innerHTML = groups.length
    ? `<span class="absent-summary-chip">عدد الأرقام المكررة: ${groups.length}</span>`
    : '';
  updatePhonesCountBadge();
}

function updatePhonesCountBadge() {
  const count = computeDuplicatePhoneGroups().length;
  if (count > 0) {
    phonesCountBadge.textContent = String(count);
    phonesCountBadge.style.display = 'inline-flex';
  } else {
    phonesCountBadge.style.display = 'none';
  }
  updateHeaderToolsBadge();
}

// شارة موحدة على زرار "🧰 الأدوات" نفسه، بتجمع كل التنبيهات (غياب متكرر +
// أرقام متشابهة) في رقم واحد، عشان المستخدم يعرف إن فيه حاجة تستاهل يفتح
// القائمة يشوفها من غير ما يفتح كل قايمة لوحدها كل مرة.
function updateHeaderToolsBadge() {
  const headerToolsBadge = document.getElementById('header-tools-badge');
  if (!headerToolsBadge) return;
  const absentCount = absentCountBadge && absentCountBadge.style.display !== 'none'
    ? parseInt(absentCountBadge.textContent, 10) || 0
    : 0;
  const phonesCount = phonesCountBadge && phonesCountBadge.style.display !== 'none'
    ? parseInt(phonesCountBadge.textContent, 10) || 0
    : 0;
  const total = absentCount + phonesCount;
  if (total > 0) {
    headerToolsBadge.textContent = String(total);
    headerToolsBadge.style.display = 'inline-flex';
  } else {
    headerToolsBadge.style.display = 'none';
  }
}

const headerToolsMenu = document.getElementById('header-tools-menu');
const headerToolsToggle = document.getElementById('header-tools-toggle');
headerToolsToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  headerToolsMenu.classList.toggle('open');
});
document.addEventListener('click', (event) => {
  if (headerToolsMenu.classList.contains('open') && !headerToolsMenu.contains(event.target)) {
    headerToolsMenu.classList.remove('open');
  }
});
// أي زرار جوه القائمة لما يتضغط، نقفل القائمة نفسها على طول (الأوفرلاي
// اللي بيفتحه هو اللي هيفضل ظاهر).
document.getElementById('header-tools-dropdown').addEventListener('click', (event) => {
  if (event.target.closest('.header-tools-item')) {
    headerToolsMenu.classList.remove('open');
  }
});

phonesSearchInput.addEventListener('input', renderDuplicatePhonesPanel);

openDuplicatePhonesButton.addEventListener('click', () => {
  renderDuplicatePhonesPanel();
  phonesOverlay.classList.add('active');
  phonesOverlay.setAttribute('aria-hidden', 'false');
});

function closeDuplicatePhonesPanel() {
  phonesOverlay.classList.remove('active');
  phonesOverlay.setAttribute('aria-hidden', 'true');
}
phonesPanelCloseBtn.addEventListener('click', closeDuplicatePhonesPanel);
phonesOverlay.addEventListener('click', (event) => {
  if (event.target === phonesOverlay) closeDuplicatePhonesPanel();
});

// تصدير قائمة الأرقام المتشابهة (حسب فلتر البحث الحالي) لملف PDF: كل رقم
// تليفون بيتحط كصف عنوان، وتحته صف لكل طالب فريد بيشارك في الرقم ده
// (بنفس منطق إخفاء تكرار نفس الطالب اللي بيتطبق على عرض الشاشة).
async function exportDuplicatePhonesToPDF() {
  const groups = getFilteredDuplicatePhoneGroups();
  if (!groups.length) {
    alert('لا يوجد أرقام متشابهة مطابقة للبحث الحالي لتصديرها.');
    return;
  }

  const container = document.getElementById('pdf-export-container');
  const sheet = document.getElementById('pdf-report-sheet');
  const tbody = document.getElementById('pdf-export-tbody');
  const theadRow = document.getElementById('pdf-report-thead-row');
  if (!container || !sheet || !tbody || !theadRow || !window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  container.querySelectorAll('img').forEach((img) => img.remove());

  const previousText = phonesExportPdfBtn.textContent;
  const previousTheadHtml = theadRow.innerHTML;
  phonesExportPdfBtn.disabled = true;
  phonesExportPdfBtn.textContent = '⏳ جاري تجهيز الملف...';

  const hiddenOverlays = hideOtherFullscreenOverlays(container);
  container.classList.add('active');

  theadRow.innerHTML = `
    <th>#</th>
    <th>اسم الطالب</th>
    <th>الكود</th>
    <th>الصف</th>
    <th>المدرس</th>
    <th>نوع الرقم المطابق</th>
  `;

  try {
    const now = new Date();
    const generatedAt = now.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('pdf-export-generated-at').textContent = `تاريخ التصدير: ${generatedAt}`;
    document.querySelector('#pdf-report-sheet .pdf-report-title-block p').textContent = 'تقرير أرقام التليفونات المتشابهة';
    document.getElementById('pdf-export-count').textContent = `عدد الأرقام المكررة: ${groups.length}`;

    const groupHeaderRowHtml = (group) => `
      <tr>
        <td colspan="6" style="background:#0ea5e9; color:#ffffff; font-weight:800; text-align:center;">
          📞 ${group.phone} — (${group.studentsCount} طلاب)
        </td>
      </tr>
    `;
    const studentRowHtml = (entry, number) => `
      <tr>
        <td>${number}</td>
        <td>${entry.studentName || '-'}</td>
        <td>${entry.studentCode || '-'}</td>
        <td>${entry.classGrade || '-'}</td>
        <td>${entry.teacherName || '-'}</td>
        <td>${entry.roleLabel || '-'}</td>
      </tr>
    `;

    // تقسيم الصفحات على حدود المجموعات نفسها (مش نص مجموعة في صفحة والباقي
    // في صفحة تانية)، عشان كل رقم وطلابه يفضلوا مع بعض في نفس الصفحة قد
    // الإمكان.
    const ROWS_PER_PAGE = 18;
    const pages = [];
    let currentPageGroups = [];
    let currentPageRowCount = 0;
    groups.forEach((group) => {
      const groupRowCount = 1 + group.entries.length;
      if (currentPageGroups.length && currentPageRowCount + groupRowCount > ROWS_PER_PAGE) {
        pages.push(currentPageGroups);
        currentPageGroups = [];
        currentPageRowCount = 0;
      }
      currentPageGroups.push(group);
      currentPageRowCount += groupRowCount;
    });
    if (currentPageGroups.length) pages.push(currentPageGroups);

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();

    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      let rowNumber = 1;
      const pageHtml = pages[pageIndex]
        .map((group) => {
          const studentsRowsHtml = group.entries
            .map((entry) => studentRowHtml(entry, rowNumber++))
            .join('');
          return groupHeaderRowHtml(group) + studentsRowsHtml;
        })
        .join('');
      tbody.innerHTML = pageHtml;

      await waitForContainerImages(sheet);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم تقرير الأرقام المتشابهة (الحاوية طلعت فاضية). جرّب تاني.');
      }

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    const fileDate = now.toISOString().slice(0, 10);
    pdf.save(`ارقام-متشابهة-${fileDate}.pdf`);
  } catch (error) {
    console.error('Duplicate phones PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    container.classList.remove('active');
    restoreHiddenOverlays(hiddenOverlays);
    theadRow.innerHTML = previousTheadHtml;
    phonesExportPdfBtn.disabled = false;
    phonesExportPdfBtn.textContent = previousText;
  }
}
phonesExportPdfBtn.addEventListener('click', exportDuplicatePhonesToPDF);

/* =====================================================================
   تنبيه فوري (غير مانع) عند كتابة رقم تليفون طالب/ولي أمر يكون بالفعل
   مسجّل عند طالب مختلف — بيقول اسم الطالب وكوده من غير ما يمنع الحفظ.
   ===================================================================== */

function findOtherStudentsByPhone(phoneValue, excludeRootId) {
  const normalized = normalizePhoneForMatch(phoneValue);
  if (!normalized) return [];

  const familyMap = getRepresentativeRecordsMap();
  const matches = [];
  familyMap.forEach((record, rootId) => {
    if (rootId === excludeRootId) return;
    const studentPhoneNorm = normalizePhoneForMatch(record.phoneNumber);
    const guardianPhoneNorm = normalizePhoneForMatch(record.guardianNumber);
    if (studentPhoneNorm === normalized || guardianPhoneNorm === normalized) {
      matches.push({
        studentName: record.studentName || '-',
        studentCode: record.studentCode || '-',
        matchedAs: studentPhoneNorm === normalized ? 'رقم الطالب' : 'رقم ولي الأمر',
      });
    }
  });
  return matches;
}

function renderPhoneDuplicateWarning(warningEl, phoneValue, excludeRootId) {
  const matches = findOtherStudentsByPhone(phoneValue, excludeRootId);
  if (!matches.length) {
    warningEl.style.display = 'none';
    warningEl.textContent = '';
    return;
  }
  const shown = matches.slice(0, 3);
  const listText = shown
    .map((match) => `"${match.studentName}" (كود: ${match.studentCode}) — بتاع ${match.matchedAs}`)
    .join('، ');
  const extra = matches.length > shown.length ? ` و${matches.length - shown.length} طالب/طلاب آخرين` : '';
  warningEl.textContent = `⚠️ هذا الرقم مسجل بالفعل عند: ${listText}${extra}.`;
  warningEl.style.display = 'block';
}

// بيحدد rootId الطالب اللي بيتعدل حاليًا في الفورم الرئيسي (علشان ميحذرش
// إن الرقم "مكرر" مع نفس الطالب اللي بيعدل بياناته هو نفسه).
function getCurrentFormExcludedRootId() {
  const editingId = currentEditedId || editingIdInput.value;
  if (!editingId) return null;
  const existingRecord = registrations.find((item) => item.id === editingId);
  return existingRecord ? resolveRecordRootId(existingRecord) : null;
}

phoneNumberInput.addEventListener('input', () => {
  renderPhoneDuplicateWarning(phoneDuplicateWarning, phoneNumberInput.value, getCurrentFormExcludedRootId());
});
guardianNumberInput.addEventListener('input', () => {
  renderPhoneDuplicateWarning(guardianDuplicateWarning, guardianNumberInput.value, getCurrentFormExcludedRootId());
});

dailyEditPhoneNumber.addEventListener('input', () => {
  const rootId = currentDailyEditRecordId
    ? resolveRecordRootId(registrations.find((item) => item.id === currentDailyEditRecordId))
    : null;
  renderPhoneDuplicateWarning(dailyEditPhoneDuplicateWarning, dailyEditPhoneNumber.value, rootId);
});
dailyEditGuardianNumber.addEventListener('input', () => {
  const rootId = currentDailyEditRecordId
    ? resolveRecordRootId(registrations.find((item) => item.id === currentDailyEditRecordId))
    : null;
  renderPhoneDuplicateWarning(dailyEditGuardianDuplicateWarning, dailyEditGuardianNumber.value, rootId);
});

/* =====================================================================
   نظام مواعيد المدرسين: ملف ثابت لكل مدرس (الاسم/التليفون/المادة) +
   إرسال ميعاد حصة (صف/يوم/توقيت/قاعة) على واتساب بضغطة زر.
   ملحوظة مهمة: زي باقي إعدادات السيستم (أسماء المدرسين، جدول الحجز،
   الطلاب المخفيين من الغائبين...)، بيانات ملفات المدرسين بتتخزن جوه
   مستند واحد في app_state (مش Collection مستقلة)، عشان قواعد الأمان في
   فايرستور مسموح بيها بس على "registrations" و"app_state".
   ===================================================================== */
const TEACHER_PROFILES_DOC_REF = doc(db, 'app_state', 'teacher_profiles');
let teacherProfiles = [];

onSnapshot(TEACHER_PROFILES_DOC_REF, (snap) => {
  teacherProfiles = (snap.exists() && Array.isArray(snap.data().profiles)) ? snap.data().profiles : [];
  teacherProfiles.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ar'));
  renderAppointmentTeachersGrid();
  populateAppointmentSendTeacherSelect();
}, (error) => {
  console.error('تعذر تحميل ملفات المدرسين:', error);
});

async function saveTeacherProfilesList(updatedProfiles) {
  await setDoc(TEACHER_PROFILES_DOC_REF, { profiles: updatedProfiles });
}

function openAppointmentPanel() {
  appointmentOverlay.classList.add('active');
  appointmentOverlay.setAttribute('aria-hidden', 'false');
}
function closeAppointmentPanel() {
  appointmentOverlay.classList.remove('active');
  appointmentOverlay.setAttribute('aria-hidden', 'true');
  hideAppointmentTeacherForm();
}
openAppointmentButton.addEventListener('click', openAppointmentPanel);
appointmentPanelCloseBtn.addEventListener('click', closeAppointmentPanel);
appointmentOverlay.addEventListener('click', (event) => {
  if (event.target === appointmentOverlay) closeAppointmentPanel();
});

// ---------- ملفات المدرسين (بيانات ثابتة: الاسم/التليفون/المادة) ----------
function showAppointmentTeacherForm(profile = null) {
  appointmentTeacherFormId.value = profile ? profile.id : '';
  appointmentTeacherFormName.value = profile ? (profile.name || '') : '';
  appointmentTeacherFormPhone.value = profile ? (profile.phone || '') : '';
  appointmentTeacherFormSubject.value = profile ? (profile.subject || '') : '';
  appointmentTeacherForm.style.display = 'grid';
  appointmentTeacherFormName.focus();
}
function hideAppointmentTeacherForm() {
  appointmentTeacherForm.style.display = 'none';
  appointmentTeacherFormId.value = '';
  appointmentTeacherFormName.value = '';
  appointmentTeacherFormPhone.value = '';
  appointmentTeacherFormSubject.value = '';
}
appointmentAddTeacherBtn.addEventListener('click', () => showAppointmentTeacherForm(null));
appointmentTeacherFormCancel.addEventListener('click', hideAppointmentTeacherForm);

appointmentTeacherFormSave.addEventListener('click', async () => {
  const name = appointmentTeacherFormName.value.trim();
  const phone = appointmentTeacherFormPhone.value.trim();
  const subject = appointmentTeacherFormSubject.value.trim();
  if (!name || !phone || !subject) {
    alert('من فضلك اكتب اسم المدرس، رقم التليفون، والمادة قبل الحفظ.');
    return;
  }

  const existingId = appointmentTeacherFormId.value;
  const profileId = existingId || generateId();
  appointmentTeacherFormSave.disabled = true;
  try {
    const updatedProfiles = existingId
      ? teacherProfiles.map((item) => (item.id === existingId ? { id: profileId, name, phone, subject } : item))
      : [...teacherProfiles, { id: profileId, name, phone, subject }];
    await saveTeacherProfilesList(updatedProfiles);
    // نضيف الاسم لقائمة أسماء المدرسين العامة المستخدمة في باقي السيستم
    // كمان (لو مش موجود بالفعل)، عشان يبقى متاح في كل قوائم اختيار المدرس.
    try { await unhideTeacherName(name); } catch (error) { console.error(error); }
    if (!getAllTeacherNames().includes(name)) {
      try {
        await setDoc(TEACHER_NAMES_DOC_REF, { names: [...getAllTeacherNames(), name] });
      } catch (error) {
        console.error('تعذر إضافة اسم المدرس لقائمة الأسماء العامة:', error);
      }
    }
    hideAppointmentTeacherForm();
  } catch (error) {
    console.error('تعذر حفظ ملف المدرس:', error);
    alert('تعذر حفظ ملف المدرس. تأكد من الاتصال بالإنترنت وحاول تاني.');
  } finally {
    appointmentTeacherFormSave.disabled = false;
  }
});

async function deleteAppointmentTeacherProfile(profile) {
  const confirmed = confirm(`هل تريد حذف ملف المدرس "${profile.name}"؟ (ده مش هيأثر على أي تسجيلات طلاب موجودة بالفعل باسمه)`);
  if (!confirmed) return;
  try {
    const updatedProfiles = teacherProfiles.filter((item) => item.id !== profile.id);
    await saveTeacherProfilesList(updatedProfiles);
  } catch (error) {
    console.error('تعذر حذف ملف المدرس:', error);
    alert('تعذر حذف ملف المدرس. حاول تاني.');
  }
}

function buildAppointmentTeacherCardHtml(profile) {
  return `
    <div class="appointment-teacher-card" data-id="${profile.id}">
      <div class="appointment-teacher-card-avatar">${getInitials(profile.name)}</div>
      <div class="appointment-teacher-card-info">
        <span class="appointment-teacher-card-name">${profile.name || '-'}</span>
        <span class="appointment-teacher-card-meta">📚 ${profile.subject || '-'}</span>
        <span class="appointment-teacher-card-meta">📱 ${profile.phone || '-'}</span>
      </div>
      <div class="appointment-teacher-card-actions">
        <button type="button" class="appointment-teacher-edit-btn" data-action="edit-teacher" data-id="${profile.id}">✏️</button>
        <button type="button" class="appointment-teacher-delete-btn" data-action="delete-teacher" data-id="${profile.id}">🗑️</button>
      </div>
    </div>
  `;
}

function renderAppointmentTeachersGrid() {
  appointmentTeachersGrid.innerHTML = teacherProfiles.map(buildAppointmentTeacherCardHtml).join('');
  appointmentTeachersEmpty.style.display = teacherProfiles.length ? 'none' : 'block';
}

appointmentTeachersGrid.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-action]');
  if (!btn) return;
  const profile = teacherProfiles.find((item) => item.id === btn.dataset.id);
  if (!profile) return;
  if (btn.dataset.action === 'edit-teacher') {
    showAppointmentTeacherForm(profile);
  } else if (btn.dataset.action === 'delete-teacher') {
    deleteAppointmentTeacherProfile(profile);
  }
});

// ---------- إرسال ميعاد الحصة على واتساب ----------
function populateAppointmentSendTeacherSelect() {
  const previousValue = appointmentSendTeacherSelect.value;
  appointmentSendTeacherSelect.innerHTML = `
    <option value="">اختر المدرس</option>
    ${teacherProfiles.map((profile) => `<option value="${profile.id}">${profile.name}</option>`).join('')}
  `;
  if (previousValue && teacherProfiles.some((profile) => profile.id === previousValue)) {
    appointmentSendTeacherSelect.value = previousValue;
  }
  updateAppointmentSubjectDisplay();
}

function updateAppointmentSubjectDisplay() {
  const profile = teacherProfiles.find((item) => item.id === appointmentSendTeacherSelect.value);
  appointmentSendSubjectDisplay.value = profile ? (profile.subject || '') : '';
}
appointmentSendTeacherSelect.addEventListener('change', updateAppointmentSubjectDisplay);

function updateAppointmentDayName() {
  const value = appointmentDate.value;
  if (!value) {
    appointmentDayName.textContent = '-';
    return;
  }
  const [year, month, dayNum] = value.split('-').map(Number);
  const date = new Date(year, month - 1, dayNum);
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  appointmentDayName.textContent = days[date.getDay()];
}
appointmentDate.addEventListener('change', updateAppointmentDayName);

function formatPhoneForWhatsapp(phoneValue) {
  const digits = String(phoneValue || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '20' + digits.substring(1);
  if (!digits.startsWith('20')) return '20' + digits;
  return digits;
}

function formatTimeArabic(timeValue) {
  if (!timeValue) return '';
  const [hourStr, minuteStr] = timeValue.split(':');
  let hour = parseInt(hourStr, 10);
  const suffix = hour >= 12 ? 'م' : 'ص';
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${minuteStr} ${suffix}`;
}

appointmentSendBtn.addEventListener('click', () => {
  const profile = teacherProfiles.find((item) => item.id === appointmentSendTeacherSelect.value);
  if (!profile) {
    alert('من فضلك اختر المدرس أولًا (لو لسه معملتلوش ملف، ضيفه من قسم "ملفات المدرسين" فوق).');
    return;
  }
  const selectedGrades = Array.from(appointmentGradesGrid.querySelectorAll('input[type="checkbox"]:checked')).map((el) => el.value);
  if (!selectedGrades.length) {
    alert('من فضلك اختر صف دراسي واحد على الأقل.');
    return;
  }
  if (!appointmentDate.value) {
    alert('من فضلك حدد تاريخ الحصة.');
    return;
  }
  if (!appointmentFromTime.value || !appointmentToTime.value) {
    alert('من فضلك حدد توقيت الحصة (من - إلى).');
    return;
  }
  if (!appointmentRoomNumber.value.trim()) {
    alert('من فضلك اكتب رقم القاعة.');
    return;
  }

  const formattedPhone = formatPhoneForWhatsapp(profile.phone);
  if (!formattedPhone) {
    alert('رقم تليفون المدرس ده غير صحيح. عدّله من ملف المدرس أولًا.');
    return;
  }

  const message = [
    '📅 *تذكير بموعد الحصة*',
    '',
    `👨‍🏫 *المدرس:* ${profile.name}`,
    `📚 *المادة:* ${profile.subject || '-'}`,
    `🏫 *الصف الدراسي:* ${selectedGrades.join('، ')}`,
    `📆 *اليوم:* ${appointmentDayName.textContent} - ${appointmentDate.value}`,
    `⏰ *الميعاد:* من ${formatTimeArabic(appointmentFromTime.value)} إلى ${formatTimeArabic(appointmentToTime.value)}`,
    `🚪 *رقم القاعة:* ${appointmentRoomNumber.value.trim()}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  const opened = window.open(whatsappUrl, '_blank');
  if (!opened) {
    alert('تعذر فتح واتساب (المتصفح منع فتح نافذة جديدة). برجاء السماح بالنوافذ المنبثقة وحاول تاني.');
  }
});

/* =====================================================================
   نظام الموظفين: تسجيل حضور/انصراف بالبصمة (اسم مستخدم + كلمة مرور لكل
   موظف)، بالإضافة لإدارة الخصومات والساعات الإضافية والاستئذان والراتب
   الإجمالي لكل موظف من الإدارة. البيانات كلها بتتخزن في مستند واحد جوه
   app_state (زي باقي إعدادات السيستم) عشان تتوافق مع قواعد الأمان.
   ===================================================================== */
const EMPLOYEES_DOC_REF = doc(db, 'app_state', 'employees_data');

const EMPLOYEE_CREDENTIALS = {
  shroQ: { password: '123456', displayName: 'شروق' },
  Oula: { password: '654321', displayName: 'علا' },
};

// الأدمن بس هو اللي عنده صلاحية إضافة/تعديل الخصومات والساعات الإضافية
// والاستئذان والحوافز الشهرية والراتب. الموظفين (شروق وعلا) بيدخلوا بحسابهم
// الخاص بس عشان يسجلوا حضور/انصراف بالبصمة ويشوفوا بياناتهم للعرض فقط.
const ADMIN_CREDENTIALS = { username: 'mahmoud', password: 'M123' };

const ARABIC_DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function getArabicDayNameForDate(dateStr) {
  if (!dateStr) return '-';
  const [year, month, dayNum] = dateStr.split('-').map(Number);
  return ARABIC_DAY_NAMES[new Date(year, month - 1, dayNum).getDay()];
}

// كلمة مرور الموظف: لو الأدمن غيّرها بتتخزن في سجل الموظف (password)،
// وإلا بنستخدم الافتراضية اللي في EMPLOYEE_CREDENTIALS.
function getEmployeePassword(username) {
  return (employeesData[username] && employeesData[username].password) || EMPLOYEE_CREDENTIALS[username].password;
}

// الرواتب الشهرية (تراكمية): salaries = { m202610: { month:'2026-10', amount, updatedAt } }
const ARABIC_MONTH_NAMES = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function salaryKey(month) { return `m${String(month).replace('-', '')}`; }
function formatSalaryMonth(month) {
  const [y, m] = String(month).split('-').map(Number);
  return `${ARABIC_MONTH_NAMES[(m || 1) - 1]} ${y}`;
}
function getSalaryList(employee) {
  return Object.values((employee && employee.salaries) || {})
    .filter((x) => x && x.month)
    .sort((a, b) => b.month.localeCompare(a.month));
}
function getSalaryTotal(employee) {
  return getSalaryList(employee).reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
}

function createEmptyEmployeeRecord(username) {
  return {
    username,
    displayName: EMPLOYEE_CREDENTIALS[username]?.displayName || username,
    totalSalary: 0,
    attendanceLog: [],
    deductions: [],
    overtime: [],
    permissions: [],
    incentives: [],
    evaluations: {},
    salaries: {},
    commissions: [],
  };
}

let employeesData = {
  shroQ: createEmptyEmployeeRecord('shroQ'),
  Oula: createEmptyEmployeeRecord('Oula'),
};
let currentEmployeeSession = sessionStorage.getItem('fullMarkEmployeeSession') || null;
let currentAdminSession = sessionStorage.getItem('fullMarkEmployeeAdminSession') === 'true';
let pendingLoginUsername = null;
let selectedAdminEmployeeUsername = 'shroQ';
// حالة "التعديل الجاري" في شاشة الأدمن: أي سجل (حضور/خصم/ساعات إضافية/
// استئذان/حافز) بيتفتح للتعديل بيتسجل هنا، عشان الصف ده بس يتحول لفورم
// تعديل جوه الجدول، والباقي يفضل زي ما هو. section بيحدد نوع السجل،
// و key بيحدد أنهي سجل بالظبط (id للسجلات اللي عندها id، أو idx لسجلات
// الحضور اللي متسجلة بترتيب ثابت في المصفوفة).
let adminEditState = null;
// فلتر التاريخ الخاص بسجل الحضور والانصراف في شاشة الأدمن — بيفضل محفوظ
// هنا عشان يستمر حتى لو الجدول اتعاد رسمه (بعد تعديل/حذف سجل مثلاً).
let attendanceFilterFrom = '';
let attendanceFilterTo = '';

/* =====================================================================
   🛡️ حماية بيانات الموظفين من المسح التلقائي
   السبب اللي كان بيمسح البيانات: لو الجهاز فتح والنت ضعيف/مقطوع، فايرستور كان
   بيرجّع "المستند مش موجود" من الكاش، والكود كان بيكتب سجلات فاضية فوق
   المستند كله أول ما النت يرجع. دلوقتي:
   1) مفيش أي كتابة بتحصل إلا بعد التأكد إن البيانات المحلية جاية من السيرفر فعلًا.
   2) لو المستند مش موجود فعلًا على السيرفر بننشئه بحقول أساسية بس (من غير
      مصفوفات فاضية) وبـ merge، فمستحيل يمسح حاجة.
   3) أي كتابة لمصفوفة كاملة بتتقارن بآخر نسخة مؤكدة من السيرفر، وبتترفض لو
      المصفوفة صغرت أكتر من عنصر واحد (يعني مش حذف عادي).
   4) نسخ احتياطية تلقائية يومية + زر استرجاع للأدمن.
   ===================================================================== */
let employeesServerSynced = false;
let lastServerEmployees = null;
let lastEmployeesSnapshotJson = null;
let employeesSyncAlertAt = 0;
let ensuringEmployeesDoc = false;

function notifyEmployeesBlocked(message) {
  const now = Date.now();
  if (now - employeesSyncAlertAt < 4000) return;
  employeesSyncAlertAt = now;
  alert(message);
}

function assertEmployeesSynced() {
  if (employeesServerSynced) return;
  notifyEmployeesBlocked('⚠️ بيانات الموظفين لسه ما اتحمّلتش من السيرفر (غالبًا النت ضعيف أو مقطوع). مش هيتم الحفظ دلوقتي عشان منكتبش فوق بيانات موجودة. اتأكد من الاتصال وحاول تاني.');
  throw new Error('employees-data-not-synced');
}

async function guardedEmployeesUpdate(payload) {
  assertEmployeesSynced();
  await updateDoc(EMPLOYEES_DOC_REF, payload);
}

async function ensureEmployeesDocExists() {
  if (ensuringEmployeesDoc) return;
  ensuringEmployeesDoc = true;
  try {
    const fresh = await getDocFromServer(EMPLOYEES_DOC_REF); // بيفشل لو مفيش اتصال، وده المطلوب
    if (!fresh.exists()) {
      const base = {};
      Object.keys(EMPLOYEE_CREDENTIALS).forEach((username) => {
        base[username] = { username, displayName: EMPLOYEE_CREDENTIALS[username].displayName };
      });
      await setDoc(EMPLOYEES_DOC_REF, base, { merge: true });
    }
  } catch (error) {
    console.error('تعذر التأكد من مستند بيانات الموظفين:', error);
  } finally {
    ensuringEmployeesDoc = false;
  }
}

function countEmployeeRecords(data) {
  let total = 0;
  Object.keys(EMPLOYEE_CREDENTIALS).forEach((username) => {
    const e = (data && data[username]) || {};
    ['attendanceLog', 'deductions', 'overtime', 'permissions', 'incentives', 'commissions'].forEach((k) => {
      total += Array.isArray(e[k]) ? e[k].length : 0;
    });
    total += Object.keys(e.salaries || {}).length + Object.keys(e.evaluations || {}).length;
  });
  return total;
}

/* ---------- النسخ الاحتياطية ---------- */
const EMPLOYEES_BACKUP_PREFIX = 'employees_backup_';
const EMPLOYEES_BACKUP_KEEP_DAYS = 30;
function formatLocalDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function backupDocRef(day) {
  return doc(db, 'app_state', EMPLOYEES_BACKUP_PREFIX + day);
}

// نسخة واحدة لكل يوم، بتتحدّث بس لو عدد السجلات زاد (عمرها ما بتتبدّل بنسخة
// أقل/فاضية). بتشتغل مرة كل ساعة كحد أقصى من كل جهاز، وأي فشل (مثلاً بسبب
// قواعد الأمان) بيتجاهل بهدوء.
async function backupEmployeesIfNeeded(data) {
  try {
    const total = countEmployeeRecords(data);
    if (!total) return;
    const lastCheck = Number(localStorage.getItem('fmEmpBackupCheckAt') || 0);
    if (Date.now() - lastCheck < 60 * 60 * 1000) return;
    localStorage.setItem('fmEmpBackupCheckAt', String(Date.now()));
    const today = getTodayDateString();
    const ref = backupDocRef(today);
    const existing = await getDocFromServer(ref).catch(() => null);
    if (existing && existing.exists() && Number(existing.data().total || 0) >= total) return;
    await setDoc(ref, { day: today, savedAt: Date.now(), total, payload: JSON.stringify(data) });
    const old = new Date();
    old.setDate(old.getDate() - EMPLOYEES_BACKUP_KEEP_DAYS - 1);
    await deleteDoc(backupDocRef(formatLocalDate(old))).catch(() => {});
  } catch (error) {
    console.warn('تعذر حفظ نسخة احتياطية لبيانات الموظفين:', error);
  }
}

async function renderEmployeeBackupsList(btn) {
  const box = document.getElementById('employee-backups-list');
  if (!box) return;
  btn.disabled = true;
  box.innerHTML = '<p class="employee-attendance-summary">جاري التحميل...</p>';
  try {
    const days = [];
    for (let i = 0; i < EMPLOYEES_BACKUP_KEEP_DAYS; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(formatLocalDate(d));
    }
    const snaps = await Promise.all(days.map((day) => getDocFromServer(backupDocRef(day)).catch(() => null)));
    const rows = snaps
      .map((snap, i) => (snap && snap.exists() ? { day: days[i], total: snap.data().total || 0 } : null))
      .filter(Boolean)
      .map((x) => `
        <tr>
          <td>${x.day} - ${getArabicDayNameForDate(x.day)}</td>
          <td>${x.total}</td>
          <td><button class="appointment-save-btn" data-action="restore-backup" data-day="${x.day}" type="button">♻️ استرجاع</button></td>
        </tr>`)
      .join('');
    box.innerHTML = rows
      ? `<div class="employee-table-wrap"><table class="employee-table"><thead><tr><th>تاريخ النسخة</th><th>عدد السجلات</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
      : '<p class="employee-attendance-summary">لا توجد نسخ احتياطية بعد (بتتعمل تلقائيًا كل يوم أول ما يتفتح النظام ومعاه بيانات).</p>';
  } catch (error) {
    console.error('تعذر تحميل النسخ الاحتياطية:', error);
    box.innerHTML = '<p class="employee-attendance-summary">تعذر تحميل النسخ. اتأكد من الاتصال وحاول تاني.</p>';
  } finally {
    btn.disabled = false;
  }
}

async function restoreEmployeeFromBackup(username, day, btn) {
  btn.disabled = true;
  try {
    const snap = await getDocFromServer(backupDocRef(day));
    if (!snap.exists()) { alert('النسخة دي مش موجودة.'); return; }
    const parsed = JSON.parse(snap.data().payload || '{}');
    if (!parsed[username]) { alert('النسخة دي مفيهاش بيانات للموظف ده.'); return; }
    const name = employeesData[username].displayName;
    if (!confirm(`استرجاع كل بيانات ${name} (حضور، تقييمات، رواتب، خصومات...) كما كانت في نسخة ${day}؟\n\n⚠️ أي حاجة اتسجلت بعد التاريخ ده هتتبدّل ببيانات النسخة. هنحفظ نسخة من الوضع الحالي الأول للأمان.`)) return;
    assertEmployeesSynced();
    await setDoc(backupDocRef('pre_restore'), {
      day: getTodayDateString(), savedAt: Date.now(),
      total: countEmployeeRecords(lastServerEmployees || {}),
      payload: JSON.stringify(lastServerEmployees || {}),
    }).catch((e) => console.warn('تعذر حفظ نسخة ما قبل الاسترجاع:', e));
    await guardedEmployeesUpdate({ [username]: parsed[username] });
    alert('✅ تم استرجاع البيانات.');
  } catch (error) {
    console.error('تعذر الاسترجاع:', error);
    if (error.message !== 'employees-data-not-synced') alert('تعذر الاسترجاع. حاول تاني.');
  } finally {
    btn.disabled = false;
  }
}

onSnapshot(EMPLOYEES_DOC_REF, { includeMetadataChanges: true }, (snap) => {
  const fromCache = snap.metadata.fromCache;

  // المستند مش موجود: لو ده من الكاش ممكن يكون مجرد ضعف في النت، فمنعملش
  // أي حاجة. لو السيرفر نفسه قال مش موجود، ننشئه بحقول أساسية بس.
  if (!snap.exists()) {
    employeesServerSynced = false;
    if (!fromCache) ensureEmployeesDocExists();
    return;
  }

  const data = snap.data() || {};
  const wasSynced = employeesServerSynced;
  employeesServerSynced = !fromCache;
  if (!fromCache) {
    lastServerEmployees = JSON.parse(JSON.stringify(data));
    if (!snap.metadata.hasPendingWrites) backupEmployeesIfNeeded(data);
  }

  // مفيش إعادة رسم لو مفيش تغيير فعلي (عشان تغييرات الـ metadata بس)
  const json = JSON.stringify(data);
  if (json === lastEmployeesSnapshotJson && wasSynced === employeesServerSynced) return;
  lastEmployeesSnapshotJson = json;

  Object.keys(EMPLOYEE_CREDENTIALS).forEach((username) => {
    employeesData[username] = { ...createEmptyEmployeeRecord(username), ...(data[username] || {}) };
  });
  renderEmployeeSelectGrid();
  renderEmployeeAdminTabs();
  if (employeesOverlay.classList.contains('active')) {
    showEmployeeSessionView();
    if (currentAdminSession) {
      renderEmployeeAdminBody();
    }
  }
  evaluationConfigItems = normalizeEvalItems(data.evaluationConfig && data.evaluationConfig.items);
  refreshEvaluationModal();
}, (error) => {
  employeesServerSynced = false;
  console.error('تعذر تحميل بيانات الموظفين:', error);
});

// ⚠️ مهم جدًا لسلامة البيانات: بدل ما نكتب مستند الموظفين بالكامل (اللي كان
// بيعرّض بيانات أي موظف تاني لخطر "الكتابة فوق" بيانات حديثة لو جهازين/
// تابين مختلفين بيحفظوا في نفس اللحظة تقريبًا — وده اللي كان بيسبب اختفاء
// تسجيلات حضور قديمة من غير ما تتمسح فعليًا)، كل تحديث بقى بيستهدف الحقل
// الخاص بالموظف ده بس (مسار متداخل زي "shroQ.attendanceLog")، فمش ممكن
// يأثر على بيانات الموظف التاني أو أي حقل تاني خالص.
async function updateEmployeeField(username, fieldPath, value) {
  assertEmployeesSynced();
  // حماية من الكتابة بمصفوفة "ناقصة": لو المصفوفة الجديدة أصغر من آخر نسخة
  // مؤكدة من السيرفر بأكتر من عنصر واحد، ده مش حذف عادي، فبنرفض.
  const base = lastServerEmployees && lastServerEmployees[username] && lastServerEmployees[username][fieldPath];
  if (Array.isArray(value) && Array.isArray(base) && value.length < base.length - 1) {
    notifyEmployeesBlocked('⚠️ تم إيقاف الحفظ لحماية بياناتك: النسخة اللي على الجهاز ده ناقصة مقارنة بالسيرفر. حدّث الصفحة (Ctrl+Shift+R) وحاول تاني.');
    throw new Error('suspicious-array-shrink');
  }
  await updateDoc(EMPLOYEES_DOC_REF, { [`${username}.${fieldPath}`]: value });
}

// للإضافة البحتة (تسجيل حضور/انصراف جديد، خصم جديد...): بنستخدم arrayUnion
// اللي فايرستور بينفذها بشكل ذري (atomic) على السيرفر نفسه، فمفيش أي
// احتمال إطلاقًا إن إضافتين من جهازين مختلفين في نفس اللحظة يمسحوا بعض،
// حتى لو النسخة المحلية عند حد منهم كانت قديمة شوية وقت الحفظ.
async function appendToEmployeeArray(username, fieldPath, entry) {
  await updateDoc(EMPLOYEES_DOC_REF, { [`${username}.${fieldPath}`]: arrayUnion(entry) });
}

const openEmployeesButton = document.getElementById('open-employees-button');
const employeesOverlay = document.getElementById('employees-overlay');
const employeesPanelCloseBtn = document.getElementById('employees-panel-close');

openEmployeesButton.addEventListener('click', () => {
  employeesOverlay.classList.add('active');
  employeesOverlay.setAttribute('aria-hidden', 'false');
  renderEmployeeSelectGrid();
  showEmployeeSessionView();
  renderEmployeeAdminTabs();
  showAdminSessionView();
});
function closeEmployeesPanel() {
  employeesOverlay.classList.remove('active');
  employeesOverlay.setAttribute('aria-hidden', 'true');
}
employeesPanelCloseBtn.addEventListener('click', closeEmployeesPanel);
employeesOverlay.addEventListener('click', (event) => {
  if (event.target === employeesOverlay) closeEmployeesPanel();
});

/* ---------- تسجيل حضور/انصراف الموظف بالبصمة (اسم مستخدم + كلمة مرور) --------- */
function renderEmployeeSelectGrid() {
  const grid = document.getElementById('employee-select-grid');
  grid.innerHTML = Object.keys(EMPLOYEE_CREDENTIALS)
    .map((username) => `
      <button type="button" class="employee-select-card" data-username="${username}">
        <span class="employee-select-avatar">${EMPLOYEE_CREDENTIALS[username].displayName.charAt(0)}</span>
        <span>${EMPLOYEE_CREDENTIALS[username].displayName}</span>
      </button>
    `)
    .join('');
}
document.getElementById('employee-select-grid').addEventListener('click', (event) => {
  const btn = event.target.closest('.employee-select-card');
  if (!btn) return;
  pendingLoginUsername = btn.dataset.username;
  document.getElementById('employee-login-name').textContent = `تسجيل دخول: ${EMPLOYEE_CREDENTIALS[pendingLoginUsername].displayName}`;
  document.getElementById('employee-login-password').value = '';
  document.getElementById('employee-login-error').textContent = '';
  document.getElementById('employee-login-form').style.display = 'grid';
  document.getElementById('employee-login-password').focus();
});
document.getElementById('employee-login-cancel').addEventListener('click', () => {
  document.getElementById('employee-login-form').style.display = 'none';
  pendingLoginUsername = null;
});
document.getElementById('employee-login-submit').addEventListener('click', () => {
  const password = document.getElementById('employee-login-password').value;
  if (!pendingLoginUsername || password !== getEmployeePassword(pendingLoginUsername)) {
    document.getElementById('employee-login-error').textContent = 'كلمة المرور غير صحيحة.';
    return;
  }
  currentEmployeeSession = pendingLoginUsername;
  sessionStorage.setItem('fullMarkEmployeeSession', currentEmployeeSession);
  pendingLoginUsername = null;
  document.getElementById('employee-login-form').style.display = 'none';
  showEmployeeSessionView();
});

function getEmployeeCurrentStatus(username) {
  const log = employeesData[username].attendanceLog || [];
  if (!log.length) return 'out';
  return log[log.length - 1].type;
}

function showEmployeeSessionView() {
  const loginView = document.getElementById('employee-login-view');
  const sessionView = document.getElementById('employee-session-view');
  if (currentEmployeeSession) {
    loginView.style.display = 'none';
    sessionView.style.display = 'block';
    renderEmployeeSessionView();
  } else {
    loginView.style.display = 'block';
    sessionView.style.display = 'none';
  }
}

function renderEmployeeSessionView() {
  const username = currentEmployeeSession;
  if (!username) return;
  const employee = employeesData[username];
  document.getElementById('employee-session-name').textContent = `👋 أهلًا، ${employee.displayName}`;

  const status = getEmployeeCurrentStatus(username);
  const statusBadge = document.getElementById('employee-status-badge');
  const clockBtn = document.getElementById('employee-clock-btn');
  if (status === 'in') {
    statusBadge.textContent = '🟢 الحالة الحالية: حاضر';
    statusBadge.className = 'employee-status-badge status-in';
    clockBtn.textContent = '🚪 تسجيل انصراف الآن';
    clockBtn.className = 'employee-clock-btn clock-out';
  } else {
    statusBadge.textContent = '⚪ الحالة الحالية: منصرف';
    statusBadge.className = 'employee-status-badge status-out';
    clockBtn.textContent = '✅ تسجيل حضور الآن';
    clockBtn.className = 'employee-clock-btn clock-in';
  }

  const logList = document.getElementById('employee-log-list');
  const recentLog = [...(employee.attendanceLog || [])].reverse().slice(0, 12);
  logList.innerHTML = recentLog.length
    ? recentLog
        .map((entry) => `
          <div class="employee-log-row ${entry.type === 'in' ? 'log-in' : 'log-out'}">
            <span>${entry.type === 'in' ? '✅ حضور' : '🚪 انصراف'}</span>
            <span>${entry.dayName} - ${entry.date}</span>
            <span>${entry.time}</span>
          </div>
        `)
        .join('')
    : '<p class="employee-log-empty">لسه معملتش أي تسجيل حضور.</p>';

  renderEmployeeReadonlySections(employee);
}

// عرض بس (بدون أي فورم إضافة أو زرار حذف/تعديل) لبيانات الموظف اللي
// كتبها الأدمن: الراتب، الخصومات، الساعات الإضافية، الاستئذان، الحوافز.
function renderEmployeeReadonlySections(employee) {
  const container = document.getElementById('employee-readonly-sections');
  if (!container) return;

  const buildTable = (headers, rows, emptyColspan) => `
    <div class="employee-table-wrap">
      <table class="employee-table">
        <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${rows || `<tr><td colspan="${emptyColspan}" class="employee-empty-cell">لا يوجد بيانات.</td></tr>`}</tbody>
      </table>
    </div>
  `;

  const deductionRows = [...(employee.deductions || [])]
    .reverse()
    .map((item) => `<tr><td>${item.reason}</td><td>${item.date}</td><td>${item.amount}</td></tr>`)
    .join('');

  const overtimeRows = [...(employee.overtime || [])]
    .reverse()
    .map((item) => `<tr><td>${item.day}</td><td>${item.date}</td><td>${item.hours}</td><td>${item.amount}</td></tr>`)
    .join('');

  const permissionRows = [...(employee.permissions || [])]
    .reverse()
    .map((item) => `
      <tr>
        <td>${item.day}</td><td>${item.date}</td><td>${item.hours}</td><td>${item.amount}</td>
        <td>${item.compensation ? `${item.compensation.day} - ${item.compensation.date} - ${item.compensation.time}` : '—'}</td>
      </tr>
    `)
    .join('');

  const commissionReadonlyRows = [...(employee.commissions || [])]
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    .map((x) => `<tr><td>${cmEsc(x.studentName)}</td><td style="direction:ltr;white-space:nowrap;">${cmEsc(x.phone) || '—'}</td><td>${cmEsc(x.date)}</td><td>${Number(x.amount) || 0}</td><td>${cmEsc(x.grade) || '—'}</td><td>${cmEsc(x.teacherName) || '—'}</td><td>${cmEsc(x.subject) || '—'}</td></tr>`)
    .join('');

  const salaryReadonlyRows = getSalaryList(employee)
    .map((x) => `<tr><td>${formatSalaryMonth(x.month)}</td><td>${x.amount} جنيه</td></tr>`)
    .join('') || (employee.totalSalary ? `<tr><td>راتب مسجل سابقًا</td><td>${employee.totalSalary} جنيه</td></tr>` : '');

  const incentiveRows = [...(employee.incentives || [])]
    .reverse()
    .map((item) => `<tr><td>${item.reason}</td><td>${item.date}</td><td>${item.amount}</td></tr>`)
    .join('');

  container.innerHTML = `
    <div class="employee-card">
      <h4>💰 الرواتب الشهرية</h4>
      ${buildTable(['الشهر', 'الراتب'], salaryReadonlyRows, 2)}
      <p class="employee-readonly-salary">إجمالي الرواتب المسجلة: ${getSalaryTotal(employee)} جنيه</p>
    </div>
    <div class="employee-card">
      <h4>🎁 الحوافز الشهرية</h4>
      ${buildTable(['السبب', 'التاريخ', 'المبلغ'], incentiveRows, 3)}
    </div>
    <div class="employee-card">
      <h4>🤝 عمولة طلاب جدد</h4>
      ${buildTable(['اسم الطالب', 'رقم التليفون', 'التاريخ', 'المبلغ', 'السنة الدراسية', 'المدرس', 'المادة'], commissionReadonlyRows, 7)}
      <p class="employee-readonly-salary">إجمالي العمولات: ${getCommissionTotal(employee)} جنيه</p>
    </div>
    <div class="employee-card">
      <h4>➖ الخصومات</h4>
      ${buildTable(['السبب', 'التاريخ', 'المبلغ'], deductionRows, 3)}
    </div>
    <div class="employee-card">
      <h4>➕ الساعات الإضافية</h4>
      ${buildTable(['اليوم', 'التاريخ', 'الساعات', 'المبلغ'], overtimeRows, 4)}
    </div>
    <div class="employee-card">
      <h4>🕐 ساعات الاستئذان</h4>
      ${buildTable(['اليوم', 'التاريخ', 'الساعات', 'المبلغ', 'التعويض'], permissionRows, 5)}
    </div>
  `;
}

document.getElementById('employee-clock-btn').addEventListener('click', async () => {
  const username = currentEmployeeSession;
  if (!username) return;
  const status = getEmployeeCurrentStatus(username);
  const newType = status === 'in' ? 'out' : 'in';
  const entry = {
    id: generateId(),
    type: newType,
    date: getTodayDateString(),
    time: getCurrentTimeString(),
    dayName: getArabicDayNameForDate(getTodayDateString()),
  };
  const btn = document.getElementById('employee-clock-btn');
  btn.disabled = true;
  employeesData[username].attendanceLog = [...(employeesData[username].attendanceLog || []), entry];
  try {
    await appendToEmployeeArray(username, 'attendanceLog', entry);
  } catch (error) {
    console.error('تعذر تسجيل الحضور/الانصراف:', error);
    alert('تعذر حفظ التسجيل. تأكد من الاتصال بالإنترنت وحاول تاني.');
    employeesData[username].attendanceLog.pop();
  } finally {
    btn.disabled = false;
    renderEmployeeSessionView();
  }
});

document.getElementById('employee-session-logout').addEventListener('click', () => {
  currentEmployeeSession = null;
  sessionStorage.removeItem('fullMarkEmployeeSession');
  showEmployeeSessionView();
});

/* ---------- إدارة الموظفين (خصومات/ساعات إضافية/استئذان/راتب) ---------- */
/* ---------- دخول/خروج الأدمن (بصلاحية كاملة على الإضافة والتعديل) ---------- */
function showAdminSessionView() {
  const loginView = document.getElementById('employee-admin-login-view');
  const content = document.getElementById('employee-admin-content');
  if (currentAdminSession) {
    loginView.style.display = 'none';
    content.style.display = 'block';
    renderEmployeeAdminTabs();
    renderEmployeeAdminBody();
  } else {
    loginView.style.display = 'block';
    content.style.display = 'none';
  }
}

document.getElementById('employee-admin-login-submit').addEventListener('click', () => {
  const username = document.getElementById('employee-admin-username').value.trim();
  const password = document.getElementById('employee-admin-password').value;
  const errorEl = document.getElementById('employee-admin-login-error');
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    currentAdminSession = true;
    sessionStorage.setItem('fullMarkEmployeeAdminSession', 'true');
    errorEl.textContent = '';
    document.getElementById('employee-admin-username').value = '';
    document.getElementById('employee-admin-password').value = '';
    showAdminSessionView();
  } else {
    errorEl.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة.';
  }
});

document.getElementById('employee-admin-logout').addEventListener('click', () => {
  currentAdminSession = false;
  sessionStorage.removeItem('fullMarkEmployeeAdminSession');
  showAdminSessionView();
});

function renderEmployeeAdminTabs() {
  const tabs = document.getElementById('employee-admin-tabs');
  tabs.innerHTML = Object.keys(EMPLOYEE_CREDENTIALS)
    .map((username) => `
      <button type="button" class="employee-tab-btn${username === selectedAdminEmployeeUsername ? ' active' : ''}" data-username="${username}">
        ${EMPLOYEE_CREDENTIALS[username].displayName}
      </button>
    `)
    .join('');
}
document.getElementById('employee-admin-tabs').addEventListener('click', (event) => {
  const btn = event.target.closest('.employee-tab-btn');
  if (!btn) return;
  selectedAdminEmployeeUsername = btn.dataset.username;
  renderEmployeeAdminTabs();
  renderEmployeeAdminBody();
});

function buildAttendanceRow(entry, idx) {
  const key = entry.id || `idx-${idx}`;
  const isEditing = adminEditState && adminEditState.section === 'attendance' && adminEditState.key === key;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td>
          <select id="employee-edit-attendance-type">
            <option value="in"${entry.type === 'in' ? ' selected' : ''}>✅ حضور</option>
            <option value="out"${entry.type === 'out' ? ' selected' : ''}>🚪 انصراف</option>
          </select>
        </td>
        <td>${entry.dayName}</td>
        <td><input id="employee-edit-attendance-date" type="date" value="${entry.date || ''}"/></td>
        <td><input id="employee-edit-attendance-time" placeholder="مثال: 3:45 م" type="text" value="${entry.time || ''}"/></td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-attendance" data-key="${key}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>
    `;
  }
  return `
    <tr>
      <td>${entry.type === 'in' ? '✅ حضور' : '🚪 انصراف'}</td>
      <td>${entry.dayName}</td>
      <td>${entry.date}</td>
      <td>${entry.time}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-attendance" data-key="${key}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-attendance" data-key="${key}" type="button">🗑️</button>
      </td>
    </tr>
  `;
}

function buildDeductionRow(item) {
  const isEditing = adminEditState && adminEditState.section === 'deductions' && adminEditState.key === item.id;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td><input id="employee-edit-deduction-reason" type="text" value="${item.reason || ''}"/></td>
        <td><input id="employee-edit-deduction-date" type="date" value="${item.date || ''}"/></td>
        <td><input id="employee-edit-deduction-amount" min="0" step="0.01" type="number" value="${item.amount || 0}"/></td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-deduction" data-id="${item.id}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>
    `;
  }
  return `
    <tr>
      <td>${item.reason}</td>
      <td>${item.date}</td>
      <td>${item.amount}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-deduction" data-id="${item.id}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-deduction" data-id="${item.id}" type="button">🗑️</button>
      </td>
    </tr>
  `;
}

function buildOvertimeRow(item) {
  const isEditing = adminEditState && adminEditState.section === 'overtime' && adminEditState.key === item.id;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td>${item.day}</td>
        <td><input id="employee-edit-overtime-date" type="date" value="${item.date || ''}"/></td>
        <td><input id="employee-edit-overtime-hours" min="0" step="0.5" type="number" value="${item.hours || 0}"/></td>
        <td><input id="employee-edit-overtime-amount" min="0" step="0.01" type="number" value="${item.amount || 0}"/></td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-overtime" data-id="${item.id}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>
    `;
  }
  return `
    <tr>
      <td>${item.day}</td>
      <td>${item.date}</td>
      <td>${item.hours}</td>
      <td>${item.amount}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-overtime" data-id="${item.id}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-overtime" data-id="${item.id}" type="button">🗑️</button>
      </td>
    </tr>
  `;
}

function buildPermissionRow(item) {
  const isEditing = adminEditState && adminEditState.section === 'permissions' && adminEditState.key === item.id;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td>${item.day}</td>
        <td><input id="employee-edit-permission-date" type="date" value="${item.date || ''}"/></td>
        <td><input id="employee-edit-permission-hours" min="0" step="0.5" type="number" value="${item.hours || 0}"/></td>
        <td><input id="employee-edit-permission-amount" min="0" step="0.01" type="number" value="${item.amount || 0}"/></td>
        <td>
          <label class="employee-compensation-toggle" style="margin-bottom:4px;">
            <input id="employee-edit-permission-compensation-toggle" type="checkbox"${item.compensation ? ' checked' : ''}/>
            تعويض؟
          </label>
          <div class="employee-inline-form employee-form-2col" id="employee-edit-compensation-fields" style="${item.compensation ? '' : 'display:none;'}">
            <input id="employee-edit-compensation-date" type="date" value="${item.compensation ? item.compensation.date : ''}"/>
            <input id="employee-edit-compensation-time" type="time" value="${item.compensation ? item.compensation.time : ''}"/>
          </div>
        </td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-permission" data-id="${item.id}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>
    `;
  }
  return `
    <tr>
      <td>${item.day}</td>
      <td>${item.date}</td>
      <td>${item.hours}</td>
      <td>${item.amount}</td>
      <td>${item.compensation ? `${item.compensation.day} - ${item.compensation.date} - ${item.compensation.time}` : '—'}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-permission" data-id="${item.id}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-permission" data-id="${item.id}" type="button">🗑️</button>
      </td>
    </tr>
  `;
}

/* ---------- عمولة طلاب جدد (الأدمن يتحكم، والموظف يشوف بس) ---------- */
const COMMISSION_GRADES = ['1 ابتدائي', '2 ابتدائي', '3 ابتدائي', '4 ابتدائي', '5 ابتدائي', '6 ابتدائي', '1 اعدادي', '2 اعدادي', '3 اعدادي', '1 ثانوي', '2 ثانوي', '3 ثانوي'];
/* =====================================================================
   مواد دراسية يضيفها المستخدم بنفسه (app_state/custom_subjects)
   - القائمة الأساسية ثابتة في الصفحة، والمواد المضافة بتظهر تحتها وفي الفلتر.
   - حذف مادة مضافة بيشيلها من القوائم بس، وأي سجل طالب بيحتفظ بموادّه.
   ===================================================================== */
const CUSTOM_SUBJECTS_DOC_REF = doc(db, 'app_state', 'custom_subjects');
let customSubjects = [];

function getBuiltInSubjectNames() {
  const names = [];
  document.querySelectorAll('.checkbox-grid input[name="subjects"]').forEach((cb) => {
    if (!cb.closest('.custom-subject') && !cb.dataset.temp) names.push(cb.value);
  });
  return names;
}

function ensureSubjectCheckbox(name) {
  const exists = [...document.querySelectorAll('input[name="subjects"]')].some((cb) => cb.value === name);
  if (exists) return;
  const grid = document.getElementById('subjects-grid');
  if (!grid) return;
  const label = document.createElement('label');
  label.className = 'subject-item';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.name = 'subjects';
  cb.value = name;
  cb.dataset.temp = '1';
  label.appendChild(cb);
  label.appendChild(document.createTextNode(' ' + name));
  grid.appendChild(label);
}

function renderCustomSubjects() {
  const grid = document.getElementById('subjects-grid');
  const filter = document.getElementById('records-subject-filter');
  if (grid) {
    const checked = new Set([...grid.querySelectorAll('.custom-subject input:checked, input[data-temp]:checked')].map((cb) => cb.value));
    grid.querySelectorAll('.custom-subject, label:has(input[data-temp])').forEach((el) => el.remove());
    customSubjects.forEach((name) => {
      const label = document.createElement('label');
      label.className = 'subject-item custom-subject';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.name = 'subjects';
      cb.value = name;
      cb.checked = checked.has(name);
      const text = document.createElement('span');
      text.textContent = ' ' + name;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'custom-subject-del';
      del.title = 'حذف المادة من القائمة';
      del.dataset.name = name;
      del.textContent = '✕';
      label.append(cb, text, del);
      grid.appendChild(label);
    });
  }
  if (filter) {
    const current = filter.value;
    filter.querySelectorAll('option[data-custom="1"]').forEach((o) => o.remove());
    customSubjects.forEach((name) => {
      if ([...filter.options].some((o) => o.value === name)) return;
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      opt.dataset.custom = '1';
      filter.appendChild(opt);
    });
    filter.value = [...filter.options].some((o) => o.value === current) ? current : 'all';
  }
}

onSnapshot(CUSTOM_SUBJECTS_DOC_REF, (snap) => {
  customSubjects = snap.exists() && Array.isArray(snap.data().names) ? snap.data().names : [];
  renderCustomSubjects();
}, (error) => {
  console.error('تعذر تحميل المواد المضافة:', error);
});

async function addCustomSubject() {
  const input = document.getElementById('new-subject-input');
  const name = (input.value || '').replace(/\s+/g, ' ').trim();
  if (!name) { input.focus(); return; }
  const key = (v) => String(v).replace(/\s+/g, '').toLowerCase();
  const all = [...getBuiltInSubjectNames(), ...customSubjects];
  if (all.some((n) => key(n) === key(name))) {
    alert('المادة دي موجودة بالفعل في القائمة.');
    return;
  }
  try {
    const next = [...customSubjects, name];
    await setDoc(CUSTOM_SUBJECTS_DOC_REF, { names: next });
    customSubjects = next;
    renderCustomSubjects();
    const added = [...document.querySelectorAll('#subjects-grid .custom-subject input[name="subjects"]')].find((cb) => cb.value === name);
    if (added) added.checked = true;
    input.value = '';
  } catch (error) {
    console.error('تعذر إضافة المادة:', error);
    alert('تعذر إضافة المادة، تأكد من الاتصال بالإنترنت وحاول تاني.');
  }
}

document.addEventListener('click', async (event) => {
  if (event.target.closest('#add-subject-btn')) {
    addCustomSubject();
    return;
  }
  const del = event.target.closest('.custom-subject-del');
  if (!del) return;
  event.preventDefault();
  const name = del.dataset.name;
  if (!confirm(`حذف المادة "${name}" من قائمة المواد؟\n(سجلات الطلاب اللي فيها المادة دي مش هتتغيّر)`)) return;
  try {
    const next = customSubjects.filter((n) => n !== name);
    await setDoc(CUSTOM_SUBJECTS_DOC_REF, { names: next });
    customSubjects = next;
    renderCustomSubjects();
  } catch (error) {
    console.error('تعذر حذف المادة:', error);
    alert('تعذر حذف المادة، تأكد من الاتصال بالإنترنت وحاول تاني.');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && event.target && event.target.id === 'new-subject-input') {
    event.preventDefault();
    addCustomSubject();
  }
});

const COMMISSION_SUBJECTS = ['عربي', 'رياضة', 'انجليزي', 'علوم', 'دراسات', 'تاريخ', 'جغرافيا', 'فيزياء', 'كيمياء', 'موسوعة', 'أحياء', 'علوم متكاملة', 'يوسي ماث', 'إحصاء', 'إدارة أعمال', 'محاسبة', 'القرآن الكريم'];
function cmEsc(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function getCommissionTotal(employee) {
  return (employee.commissions || []).reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
}
function commissionGradeOptions(selected) {
  return '<option value="">اختر السنة الدراسية</option>' + COMMISSION_GRADES
    .map((g) => `<option value="${g}"${g === selected ? ' selected' : ''}>${g}</option>`).join('');
}
function commissionDatalists() {
  let teachers = [];
  try { teachers = getAllTeacherNames(); } catch (e) { teachers = []; }
  return `
    <datalist id="commission-teachers-list">${teachers.map((t) => `<option value="${cmEsc(t)}"></option>`).join('')}</datalist>
    <datalist id="commission-subjects-list">${[...COMMISSION_SUBJECTS, ...customSubjects].map((t) => `<option value="${cmEsc(t)}"></option>`).join('')}</datalist>`;
}
function readCommissionFields(prefix) {
  const val = (name) => document.getElementById(`${prefix}-${name}`).value.trim();
  return {
    studentName: val('student'),
    phone: val('phone'),
    date: val('date'),
    amount: parseFloat(document.getElementById(`${prefix}-amount`).value),
    grade: val('grade'),
    teacherName: val('teacher'),
    subject: val('subject'),
  };
}
function buildCommissionRow(item) {
  const isEditing = adminEditState && adminEditState.section === 'commissions' && adminEditState.key === item.id;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td><input id="employee-edit-commission-student" type="text" value="${cmEsc(item.studentName)}"/></td>
        <td><input id="employee-edit-commission-phone" type="tel" value="${cmEsc(item.phone)}"/></td>
        <td><input id="employee-edit-commission-date" type="date" value="${cmEsc(item.date)}"/></td>
        <td><input id="employee-edit-commission-amount" min="0" step="0.01" type="number" value="${Number(item.amount) || 0}"/></td>
        <td><select id="employee-edit-commission-grade">${commissionGradeOptions(item.grade)}</select></td>
        <td><input id="employee-edit-commission-teacher" list="commission-teachers-list" type="text" value="${cmEsc(item.teacherName)}"/></td>
        <td><input id="employee-edit-commission-subject" list="commission-subjects-list" type="text" value="${cmEsc(item.subject)}"/></td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-commission" data-id="${item.id}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>`;
  }
  return `
    <tr>
      <td>${cmEsc(item.studentName)}</td>
      <td style="direction:ltr;white-space:nowrap;">${cmEsc(item.phone) || '—'}</td>
      <td>${cmEsc(item.date)}</td>
      <td>${Number(item.amount) || 0}</td>
      <td>${cmEsc(item.grade) || '—'}</td>
      <td>${cmEsc(item.teacherName) || '—'}</td>
      <td>${cmEsc(item.subject) || '—'}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-commission" data-id="${item.id}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-commission" data-id="${item.id}" type="button">🗑️</button>
      </td>
    </tr>`;
}

function buildIncentiveRow(item) {
  const isEditing = adminEditState && adminEditState.section === 'incentives' && adminEditState.key === item.id;
  if (isEditing) {
    return `
      <tr class="employee-editing-row">
        <td><input id="employee-edit-incentive-reason" type="text" value="${item.reason || ''}"/></td>
        <td><input id="employee-edit-incentive-date" type="date" value="${item.date || ''}"/></td>
        <td><input id="employee-edit-incentive-amount" min="0" step="0.01" type="number" value="${item.amount || 0}"/></td>
        <td>
          <button class="employee-row-save-btn" data-action="save-edit-incentive" data-id="${item.id}" type="button">💾</button>
          <button class="employee-row-cancel-btn" data-action="cancel-edit" type="button">❌</button>
        </td>
      </tr>
    `;
  }
  return `
    <tr>
      <td>${item.reason}</td>
      <td>${item.date}</td>
      <td>${item.amount}</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-incentive" data-id="${item.id}" type="button">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-incentive" data-id="${item.id}" type="button">🗑️</button>
      </td>
    </tr>
  `;
}

function renderEmployeeAdminBody() {
  const username = selectedAdminEmployeeUsername;
  const employee = employeesData[username];
  const body = document.getElementById('employee-admin-body');

  // فلترة سجل الحضور/الانصراف حسب الفترة المحددة (لو موجودة)، عشان
  // الأدمن يقدر يرجع لأي تاريخ يراجع فيه السجلات. لو مفيش فلتر، بنكتفي
  // بعرض آخر 20 سجل بس (زي الوضع الافتراضي المعتاد).
  const hasAttendanceFilter = Boolean(attendanceFilterFrom || attendanceFilterTo);
  const allAttendanceEntries = (employee.attendanceLog || []).map((entry, idx) => ({ entry, idx }));
  const filteredAttendanceEntries = allAttendanceEntries.filter(({ entry }) => {
    if (attendanceFilterFrom && (entry.date || '') < attendanceFilterFrom) return false;
    if (attendanceFilterTo && (entry.date || '') > attendanceFilterTo) return false;
    return true;
  });
  const attendanceEntriesToShow = hasAttendanceFilter
    ? [...filteredAttendanceEntries].reverse()
    : [...allAttendanceEntries].reverse().slice(0, 20);
  const attendanceRows = attendanceEntriesToShow
    .map(({ entry, idx }) => buildAttendanceRow(entry, idx))
    .join('') || '<tr><td colspan="5" class="employee-empty-cell">لا يوجد تسجيلات في هذه الفترة.</td></tr>';
  const attendanceSummaryText = hasAttendanceFilter
    ? `معروض ${filteredAttendanceEntries.length} سجل في الفترة المحددة`
    : `آخر ${Math.min(20, allAttendanceEntries.length)} سجل من إجمالي ${allAttendanceEntries.length}`;

  const deductionRows = [...(employee.deductions || [])].reverse().map(buildDeductionRow).join('') ||
    '<tr><td colspan="4" class="employee-empty-cell">لا يوجد خصومات.</td></tr>';

  const overtimeRows = [...(employee.overtime || [])].reverse().map(buildOvertimeRow).join('') ||
    '<tr><td colspan="5" class="employee-empty-cell">لا يوجد ساعات إضافية.</td></tr>';

  const permissionRows = [...(employee.permissions || [])].reverse().map(buildPermissionRow).join('') ||
    '<tr><td colspan="6" class="employee-empty-cell">لا يوجد استئذانات.</td></tr>';

  const incentiveRows = [...(employee.incentives || [])].reverse().map(buildIncentiveRow).join('') ||
    '<tr><td colspan="4" class="employee-empty-cell">لا يوجد حوافز مسجلة.</td></tr>';

  const commissionRows = [...(employee.commissions || [])]
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    .map(buildCommissionRow).join('') ||
    '<tr><td colspan="8" class="employee-empty-cell">لا يوجد عمولات مسجلة.</td></tr>';

  const salaryAdminRows = getSalaryList(employee).map((x) => `
    <tr>
      <td>${formatSalaryMonth(x.month)}</td>
      <td>${x.amount} جنيه</td>
      <td>
        <button class="employee-row-edit-btn" data-action="edit-salary" data-month="${x.month}" type="button" title="تعديل">✏️</button>
        <button class="employee-row-delete-btn" data-action="delete-salary" data-month="${x.month}" type="button" title="حذف">🗑️</button>
      </td>
    </tr>`).join('') ||
    `<tr><td colspan="3" class="employee-empty-cell">${employee.totalSalary ? `راتب مسجل سابقًا بدون شهر: ${employee.totalSalary} جنيه — سجّله لشهره من الخانة أعلاه.` : 'لا يوجد رواتب مسجلة.'}</td></tr>`;

  body.innerHTML = `
    <div class="employee-card employee-eval-entry">
      <h4>⭐ تقييم الموظف</h4>
      <p class="employee-eval-hint">تقييم يومي بنقاط وملاحظات لكل بند، مع تعديل أي تاريخ سابق وإدارة البنود — بيتفتح في نافذة منفصلة.</p>
      <button class="employee-eval-open-btn" data-eval-open="admin" type="button">⭐ فتح تقييم ${employee.displayName}</button>
    </div>

    <div class="employee-card">
      <h4>💰 الرواتب الشهرية (تراكمي) <span class="employee-immutable-note">(كل شهر بيتسجل لوحده ومبيتمسحش غير بإذنك)</span></h4>
      <div class="employee-inline-form">
        <input id="employee-salary-month" type="month" value="${getTodayDateString().slice(0, 7)}"/>
        <input id="employee-salary-input" min="0" step="0.01" type="number" placeholder="راتب الشهر" value="${getSalaryList(employee).length ? '' : (employee.totalSalary || '')}"/>
        <button class="appointment-save-btn" data-action="save-salary" type="button">💾 حفظ راتب الشهر</button>
      </div>
      <p class="employee-attendance-summary">إجمالي الرواتب المسجلة: <b>${getSalaryTotal(employee)}</b> جنيه — عدد الشهور: ${getSalaryList(employee).length}</p>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>الشهر</th><th>الراتب</th><th></th></tr></thead>
          <tbody>${salaryAdminRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>🔑 تغيير كلمة مرور ${employee.displayName}</h4>
      <div class="employee-inline-form">
        <input id="employee-new-password" type="text" autocomplete="off" placeholder="كلمة المرور الجديدة (4 أحرف على الأقل)"/>
        <button class="appointment-save-btn" data-action="change-password" type="button">🔑 تغيير</button>
      </div>
    </div>

    <div class="employee-card">
      <h4>🕒 سجل الحضور والانصراف <span class="employee-immutable-note">(الأدمن يقدر يعدّل أو يحذف أي سجل)</span></h4>
      <div class="employee-attendance-filter-row">
        <div class="employee-filter-field">
          <label for="employee-attendance-filter-from">من تاريخ</label>
          <input id="employee-attendance-filter-from" type="date" value="${attendanceFilterFrom}"/>
        </div>
        <div class="employee-filter-field">
          <label for="employee-attendance-filter-to">إلى تاريخ</label>
          <input id="employee-attendance-filter-to" type="date" value="${attendanceFilterTo}"/>
        </div>
        <button class="secondary-button" id="employee-attendance-filter-reset" type="button">إعادة تعيين</button>
        <button class="secondary-button" id="employee-attendance-export-pdf-btn" style="border-color:#22c55e;" type="button">📄 تصدير PDF</button>
      </div>
      <p class="employee-attendance-summary">${attendanceSummaryText}</p>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>النوع</th><th>اليوم</th><th>التاريخ</th><th>الوقت</th><th></th></tr></thead>
          <tbody>${attendanceRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>➖ الخصومات</h4>
      <div class="employee-inline-form employee-form-3col">
        <input id="employee-deduction-reason" placeholder="سبب الخصم" type="text"/>
        <input id="employee-deduction-date" type="date"/>
        <input id="employee-deduction-amount" min="0" placeholder="مبلغ الخصم" step="0.01" type="number"/>
      </div>
      <button class="appointment-add-btn" data-action="add-deduction" type="button">➕ إضافة خصم</button>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>السبب</th><th>التاريخ</th><th>المبلغ</th><th></th></tr></thead>
          <tbody>${deductionRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>➕ ساعات العمل الإضافية</h4>
      <div class="employee-inline-form employee-form-3col">
        <input id="employee-overtime-date" type="date"/>
        <input id="employee-overtime-hours" min="0" placeholder="عدد الساعات" step="0.5" type="number"/>
        <input id="employee-overtime-amount" min="0" placeholder="المبلغ" step="0.01" type="number"/>
      </div>
      <button class="appointment-add-btn" data-action="add-overtime" type="button">➕ إضافة ساعات إضافية</button>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>اليوم</th><th>التاريخ</th><th>الساعات</th><th>المبلغ</th><th></th></tr></thead>
          <tbody>${overtimeRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>🕐 ساعات الاستئذان</h4>
      <div class="employee-inline-form employee-form-3col">
        <input id="employee-permission-date" type="date"/>
        <input id="employee-permission-hours" min="0" placeholder="عدد الساعات" step="0.5" type="number"/>
        <input id="employee-permission-amount" min="0" placeholder="المبلغ" step="0.01" type="number"/>
      </div>
      <label class="employee-compensation-toggle">
        <input id="employee-permission-compensation-toggle" type="checkbox"/>
        تعويض الاستئذان ده في يوم آخر؟
      </label>
      <div class="employee-inline-form employee-form-2col" id="employee-compensation-fields" style="display:none;">
        <input id="employee-compensation-date" type="date"/>
        <input id="employee-compensation-time" type="time"/>
      </div>
      <button class="appointment-add-btn" data-action="add-permission" type="button">➕ إضافة استئذان</button>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>اليوم</th><th>التاريخ</th><th>الساعات</th><th>المبلغ</th><th>التعويض</th><th></th></tr></thead>
          <tbody>${permissionRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>🎁 الحوافز الشهرية</h4>
      <div class="employee-inline-form employee-form-3col">
        <input id="employee-incentive-reason" placeholder="سبب الحافز" type="text"/>
        <input id="employee-incentive-date" type="date"/>
        <input id="employee-incentive-amount" min="0" placeholder="مبلغ الحافز" step="0.01" type="number"/>
      </div>
      <button class="appointment-add-btn" data-action="add-incentive" type="button">➕ إضافة حافز</button>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>السبب</th><th>التاريخ</th><th>المبلغ</th><th></th></tr></thead>
          <tbody>${incentiveRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>🤝 عمولة طلاب جدد</h4>
      ${commissionDatalists()}
      <div class="employee-inline-form employee-form-3col">
        <input id="employee-commission-student" placeholder="اسم الطالب" type="text"/>
        <input id="employee-commission-phone" placeholder="رقم تليفونه" type="tel"/>
        <input id="employee-commission-date" type="date" value="${getTodayDateString()}"/>
        <input id="employee-commission-amount" min="0" placeholder="المبلغ" step="0.01" type="number"/>
        <select id="employee-commission-grade">${commissionGradeOptions('')}</select>
        <input id="employee-commission-teacher" list="commission-teachers-list" placeholder="اسم المدرس" type="text"/>
        <input id="employee-commission-subject" list="commission-subjects-list" placeholder="اسم المادة" type="text"/>
      </div>
      <button class="appointment-add-btn" data-action="add-commission" type="button">➕ إضافة عمولة</button>
      <p class="employee-attendance-summary">عدد الطلاب: <b>${(employee.commissions || []).length}</b> — إجمالي العمولات: <b>${getCommissionTotal(employee)}</b> جنيه</p>
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>اسم الطالب</th><th>رقم التليفون</th><th>التاريخ</th><th>المبلغ</th><th>السنة الدراسية</th><th>المدرس</th><th>المادة</th><th></th></tr></thead>
          <tbody>${commissionRows}</tbody>
        </table>
      </div>
    </div>

    <div class="employee-card">
      <h4>♻️ النسخ الاحتياطية واسترجاع ${employee.displayName}</h4>
      <p class="employee-eval-hint">بيتعمل نسخة احتياطية تلقائية كل يوم (محفوظة 30 يوم). تقدر ترجّع بيانات الموظف ده (حضور، تقييمات، رواتب، خصومات...) من أي نسخة، ومفيش حاجة بتتغيّر غير بضغطتك وتأكيدك.</p>
      <button class="appointment-add-btn" data-action="load-backups" type="button">📂 عرض النسخ المتاحة</button>
      <div id="employee-backups-list"></div>
    </div>
  `;
}


/* =====================================================================
   تقييم الموظفين (يومي) — البنود قابلة للتعديل من الأدمن.
   - البنود الافتراضية: 10 بنود × 10 نقاط. الأدمن يقدر يضيف/يعدّل/يحذف بنود
     ويغيّر أقصى نقاط كل بند (⚙️ إدارة البنود). التعديل بيتخزن مرة واحدة
     مشتركة لكل الأجهزة في مستند employees_data (حقل evaluationConfig).
   - كل تقييم محفوظ بيخزّن معاه نسخة من البنود وقت الحفظ (items)، فتغيير
     البنود بعد كده مبيبوّظش التقييمات القديمة.
   - الأدمن: يدخل/يعدّل/يحذف تقييم أي تاريخ، مع ملاحظة اختيارية لكل بند.
   - الموظف: بيشوف تقييماته هو بس (عرض فقط) من نافذة منبثقة.
   - التخزين: employeesData[username].evaluations = { d20261001: { date,
     items, scores:{id:n}, notes:{id:text}, updatedAt } } (سجل لكل يوم).
   ===================================================================== */
const DEFAULT_EVALUATION_ITEMS = [
  { id: 'i1', label: 'الالتزام في ساعات الحضور والانصراف', max: 10 },
  { id: 'i2', label: 'العمل على السيستم بكفاءة', max: 10 },
  { id: 'i3', label: 'قلة الأخطاء', max: 10 },
  { id: 'i4', label: 'سرعة الرد على الواتس اب', max: 10 },
  { id: 'i5', label: 'المبالغ المالية تكون مظبوطة (مافيش نقص أو زيادة)', max: 10 },
  { id: 'i6', label: 'تنظيم المكان والهدوء', max: 10 },
  { id: 'i7', label: 'الأسلوب اللائق في التعامل مع أولياء الأمور والأساتذة (ماحدش يشتكي منكم)', max: 10 },
  { id: 'i8', label: 'متابعة فلوس تجديد الاشتراك شهريًا وعدم تأخيرها', max: 10 },
  { id: 'i9', label: 'المعرفة (يكون عندك المعلومة وفاهم إزاي تساعد الطالب أو المدرس)', max: 10 },
  { id: 'i10', label: 'تبقوا عارفين إزاي تشغلوا المكان (الشاشات، البروجيكتور وهكذا)', max: 10 },
];

let evaluationConfigItems = null; // null = البنود الافتراضية
let evalModalState = null; // { mode, username, date, from, to, formItems, configOpen, configDraft }
let evalOverlayEl = null;

function normalizeEvalItems(items) {
  const clean = (Array.isArray(items) ? items : [])
    .map((it) => ({
      id: String(it && it.id ? it.id : ''),
      label: String((it && it.label) || '').trim(),
      max: Math.max(1, Number(it && it.max) || 10),
    }))
    .filter((it) => it.id && it.label);
  return clean.length ? clean : null;
}
function getCurrentEvaluationItems() {
  return (evaluationConfigItems || DEFAULT_EVALUATION_ITEMS).map((it) => ({ ...it }));
}
function getEvaluationItems(ev) {
  return normalizeEvalItems(ev && ev.items) || DEFAULT_EVALUATION_ITEMS.map((it) => ({ ...it }));
}
function getItemsMaxTotal(items) {
  return items.reduce((s, it) => s + it.max, 0);
}

function evalEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}
function evalKey(date) {
  return `d${String(date).replace(/-/g, '')}`;
}
function getEmployeeEvaluationMap(username) {
  return (employeesData[username] && employeesData[username].evaluations) || {};
}
function getEmployeeEvaluationList(username) {
  return Object.values(getEmployeeEvaluationMap(username))
    .filter((ev) => ev && ev.date && ev.scores)
    .sort((a, b) => b.date.localeCompare(a.date));
}
function getEvaluationTotal(ev) {
  return getEvaluationItems(ev).reduce((sum, it) => sum + (Number(ev.scores[it.id]) || 0), 0);
}
function getEvaluationMaxTotal(ev) {
  return getItemsMaxTotal(getEvaluationItems(ev));
}
function formatEvalNumber(n) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function getEvalTone(ratio) {
  if (ratio >= 0.8) return 'good';
  if (ratio >= 0.5) return 'mid';
  return 'low';
}

function ensureEvaluationOverlay() {
  if (evalOverlayEl) return evalOverlayEl;
  evalOverlayEl = document.createElement('div');
  evalOverlayEl.className = 'eval-overlay';
  evalOverlayEl.setAttribute('aria-hidden', 'true');
  evalOverlayEl.innerHTML = `
    <div class="eval-panel" role="dialog" aria-modal="true">
      <button class="eval-panel-close" id="eval-panel-close" type="button" aria-label="إغلاق">×</button>
      <div id="eval-panel-body"></div>
    </div>
  `;
  document.body.appendChild(evalOverlayEl);
  evalOverlayEl.addEventListener('click', (event) => {
    if (event.target === evalOverlayEl || event.target.id === 'eval-panel-close') {
      closeEvaluationModal();
      return;
    }
    handleEvaluationClick(event);
  });
  evalOverlayEl.addEventListener('input', handleEvaluationInput);
  evalOverlayEl.addEventListener('change', handleEvaluationChange);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && evalOverlayEl.classList.contains('active')) closeEvaluationModal();
  });
  return evalOverlayEl;
}

function loadFormItemsForDate() {
  const existing = getEmployeeEvaluationMap(evalModalState.username)[evalKey(evalModalState.date)];
  evalModalState.formItems = existing ? getEvaluationItems(existing) : getCurrentEvaluationItems();
}

function openEvaluationModal(mode, username) {
  if (mode === 'admin' && !currentAdminSession) return;
  if (mode === 'employee' && (!currentEmployeeSession || currentEmployeeSession !== username)) return;
  evalModalState = {
    mode, username, date: getTodayDateString(), from: '', to: '',
    formItems: [], configOpen: false, configDraft: null,
  };
  if (mode === 'admin') loadFormItemsForDate();
  const overlay = ensureEvaluationOverlay();
  renderEvaluationModal();
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeEvaluationModal() {
  if (!evalOverlayEl) return;
  evalOverlayEl.classList.remove('active');
  evalOverlayEl.setAttribute('aria-hidden', 'true');
  evalModalState = null;
}

function renderEvaluationModal() {
  if (!evalModalState) return;
  const { mode, username } = evalModalState;
  const employee = employeesData[username];
  const body = document.getElementById('eval-panel-body');
  body.innerHTML = `
    <div class="eval-header">
      <h2>⭐ ${mode === 'admin' ? `تقييم الموظف: ${evalEscape(employee.displayName)}` : 'تقييمي'}</h2>
      <p>${mode === 'admin'
        ? 'اختار أي تاريخ (حالي أو سابق) وسجّل أو عدّل النقاط. ومن "إدارة البنود" تقدر تضيف بنود جديدة أو تعدّل نقاط كل بند.'
        : 'ده تقييمك اليومي اللي كتبه الأدمن (عرض فقط).'}</p>
    </div>
    ${mode === 'admin' ? '<div id="eval-config-area"></div><div id="eval-form-area"></div>' : ''}
    <div class="eval-history">
      <h3>${mode === 'admin' ? '🗂️ سجل التقييمات' : '📅 تقييماتي'}</h3>
      <div class="eval-filter-row">
        <div class="eval-field">
          <label for="eval-filter-from">من تاريخ</label>
          <input id="eval-filter-from" type="date" value="${evalModalState.from}"/>
        </div>
        <div class="eval-field">
          <label for="eval-filter-to">إلى تاريخ</label>
          <input id="eval-filter-to" type="date" value="${evalModalState.to}"/>
        </div>
        <button class="eval-btn eval-btn-ghost" data-eval-action="reset-filter" type="button">إعادة تعيين</button>
      </div>
      <div id="eval-history-list"></div>
    </div>
    ${mode === 'employee' ? '<button class="eval-btn eval-btn-close" data-eval-action="close" type="button">✔️ تمت المراجعة - إغلاق</button>' : ''}
  `;
  if (mode === 'admin') {
    renderEvaluationConfig();
    renderEvaluationForm();
  }
  renderEvaluationHistoryList();
}

/* ---------- إدارة البنود (الأدمن) ---------- */
function renderEvaluationConfig() {
  const area = document.getElementById('eval-config-area');
  if (!area || !evalModalState) return;
  if (!evalModalState.configOpen) {
    area.innerHTML = '<button class="eval-btn eval-btn-ghost eval-config-open" data-eval-action="open-config" type="button">⚙️ إدارة بنود التقييم (إضافة / تعديل النقاط)</button>';
    return;
  }
  const draft = evalModalState.configDraft;
  const rows = draft.map((it, idx) => `
    <div class="eval-config-row">
      <span class="eval-item-num">${idx + 1}</span>
      <input class="eval-config-label" data-cfg-label="${idx}" type="text" value="${evalEscape(it.label)}" placeholder="اسم البند"/>
      <div class="eval-score-box">
        <input class="eval-score-input" data-cfg-max="${idx}" type="number" min="1" step="1" value="${it.max}"/>
        <span class="eval-item-max">نقطة</span>
      </div>
      <button class="employee-row-delete-btn eval-row-btn" data-eval-action="cfg-delete" data-idx="${idx}" type="button" title="حذف البند">🗑️</button>
    </div>`).join('');
  area.innerHTML = `
    <div class="eval-form-card eval-config-card">
      <h3>⚙️ إدارة بنود التقييم</h3>
      <p class="eval-config-hint">التعديل هنا بيسري على التقييمات الجديدة. التقييمات المحفوظة قبل كده بتفضل بنفس بنودها ونقاطها.</p>
      <div class="eval-items">${rows}</div>
      <p class="eval-total-bar eval-config-total"><span>إجمالي النقاط</span><strong id="eval-config-total">${getItemsMaxTotal(draft)}</strong></p>
      <div class="eval-actions">
        <button class="eval-btn eval-btn-ghost" data-eval-action="cfg-add" type="button">➕ إضافة بند</button>
        <button class="eval-btn eval-btn-save" data-eval-action="cfg-save" type="button">💾 حفظ البنود</button>
        <button class="eval-btn eval-btn-ghost" data-eval-action="cfg-defaults" type="button">↩️ الرجوع للبنود الأصلية</button>
        <button class="eval-btn eval-btn-ghost" data-eval-action="cfg-close" type="button">إغلاق</button>
      </div>
      <p class="eval-message" id="eval-config-message"></p>
    </div>`;
}

function syncConfigDraftFromDom() {
  if (!evalModalState || !evalModalState.configDraft) return;
  evalModalState.configDraft.forEach((it, idx) => {
    const l = document.querySelector(`[data-cfg-label="${idx}"]`);
    const m = document.querySelector(`[data-cfg-max="${idx}"]`);
    if (l) it.label = l.value;
    if (m) it.max = Math.max(1, parseFloat(m.value) || 1);
  });
}

function setConfigMessage(text, isError) {
  const el = document.getElementById('eval-config-message');
  if (!el) return;
  el.textContent = text;
  el.className = `eval-message${isError ? ' error' : ' ok'}`;
}

/* ---------- فورم التقييم (الأدمن) ---------- */
function renderEvaluationForm(prefill) {
  if (!evalModalState || evalModalState.mode !== 'admin') return;
  const { username, date, formItems } = evalModalState;
  const existing = getEmployeeEvaluationMap(username)[evalKey(date)];
  const scores = (prefill && prefill.scores) || (existing && existing.scores) || {};
  const notes = (prefill && prefill.notes) || (existing && existing.notes) || {};
  const area = document.getElementById('eval-form-area');
  const maxTotal = getItemsMaxTotal(formItems);

  const currentItems = getCurrentEvaluationItems();
  const differs = existing && JSON.stringify(formItems) !== JSON.stringify(currentItems);

  const itemsHtml = formItems.map((item, idx) => {
    const score = scores[item.id];
    const note = notes[item.id] || '';
    return `
      <div class="eval-item">
        <div class="eval-item-head">
          <span class="eval-item-num">${idx + 1}</span>
          <span class="eval-item-label">${evalEscape(item.label)}</span>
          <div class="eval-score-box">
            <input class="eval-score-input" data-score="${item.id}" data-max="${item.max}" type="number" inputmode="decimal"
                   min="0" max="${item.max}" step="0.5" placeholder="—"
                   value="${score === undefined || score === null ? '' : score}"/>
            <span class="eval-item-max">/ ${item.max}</span>
          </div>
          <button class="eval-note-toggle${note ? ' has-note' : ''}" data-eval-action="toggle-note" data-item="${item.id}" type="button" title="ملاحظة">📝</button>
        </div>
        <textarea class="eval-note-input" data-note="${item.id}" rows="2" placeholder="ملاحظة على هذا البند (اختياري)"
                  style="display:${note ? 'block' : 'none'};">${evalEscape(note)}</textarea>
      </div>`;
  }).join('');

  area.innerHTML = `
    <div class="eval-form-card">
      <div class="eval-date-row">
        <div class="eval-field">
          <label for="eval-date-input">📅 تاريخ التقييم</label>
          <input id="eval-date-input" type="date" value="${date}"/>
        </div>
        <span class="eval-day-name">${getArabicDayNameForDate(date)}</span>
        <span class="eval-status-chip ${existing ? 'existing' : 'new'}">${existing ? '✏️ تقييم محفوظ - تعديل' : '🆕 تقييم جديد'}</span>
      </div>
      ${differs ? '<div class="eval-differs-note">بنود هذا اليوم مختلفة عن البنود الحالية. <button class="eval-link-btn" data-eval-action="use-current-items" type="button">استخدم البنود الحالية</button></div>' : ''}
      <div class="eval-items">${itemsHtml}</div>
      <div class="eval-total-bar">
        <span>المجموع</span>
        <strong id="eval-total-value">0 / ${maxTotal}</strong>
      </div>
      <div class="eval-actions">
        <button class="eval-btn eval-btn-save" data-eval-action="save" type="button">💾 حفظ التقييم</button>
        ${existing ? '<button class="eval-btn eval-btn-danger" data-eval-action="delete" type="button">🗑️ حذف تقييم هذا اليوم</button>' : ''}
      </div>
      <p class="eval-message" id="eval-message"></p>
    </div>`;
  updateEvaluationTotal();
}

function readEvaluationForm() {
  const scores = {};
  const notes = {};
  evalModalState.formItems.forEach((item) => {
    const sEl = document.querySelector(`[data-score="${item.id}"]`);
    const nEl = document.querySelector(`[data-note="${item.id}"]`);
    if (sEl && sEl.value !== '') {
      scores[item.id] = Math.min(item.max, Math.max(0, parseFloat(sEl.value) || 0));
    }
    const note = nEl ? nEl.value.trim() : '';
    if (note) notes[item.id] = note;
  });
  return { scores, notes };
}

function updateEvaluationTotal() {
  const el = document.getElementById('eval-total-value');
  if (!el || !evalModalState) return;
  const maxTotal = getItemsMaxTotal(evalModalState.formItems);
  const { scores } = readEvaluationForm();
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  el.textContent = `${formatEvalNumber(total)} / ${maxTotal}`;
  el.className = `eval-tone-${getEvalTone(total / maxTotal)}`;
}

function setEvaluationMessage(text, isError) {
  const el = document.getElementById('eval-message');
  if (!el) return;
  el.textContent = text;
  el.className = `eval-message${isError ? ' error' : ' ok'}`;
}

/* ---------- السجل + الفلتر ---------- */
function renderEvaluationHistoryList() {
  if (!evalModalState) return;
  const { mode, username, from, to } = evalModalState;
  const container = document.getElementById('eval-history-list');
  if (!container) return;
  const all = getEmployeeEvaluationList(username);
  const list = all.filter((ev) => (!from || ev.date >= from) && (!to || ev.date <= to));

  if (!list.length) {
    container.innerHTML = `<p class="eval-empty">${all.length ? 'لا يوجد تقييمات في هذه الفترة.' : 'لا يوجد تقييمات مسجلة حتى الآن.'}</p>`;
    return;
  }
  const avgRatio = list.reduce((s, ev) => s + getEvaluationTotal(ev) / getEvaluationMaxTotal(ev), 0) / list.length;
  const summary = `
    <div class="eval-summary">
      <span>عدد التقييمات: <b>${list.length}</b></span>
      <span>المتوسط: <b class="eval-tone-${getEvalTone(avgRatio)}">${Math.round(avgRatio * 100)}%</b></span>
    </div>`;

  if (mode === 'admin') {
    const rows = list.map((ev) => {
      const total = getEvaluationTotal(ev);
      const max = getEvaluationMaxTotal(ev);
      return `
        <tr${ev.date === evalModalState.date ? ' class="eval-row-active"' : ''}>
          <td>${ev.date}</td>
          <td>${getArabicDayNameForDate(ev.date)}</td>
          <td><b class="eval-tone-${getEvalTone(total / max)}">${formatEvalNumber(total)} / ${max}</b></td>
          <td><button class="employee-row-edit-btn eval-row-btn" data-eval-action="edit" data-date="${ev.date}" type="button" title="تعديل">✏️</button></td>
        </tr>`;
    }).join('');
    container.innerHTML = `${summary}
      <div class="employee-table-wrap">
        <table class="employee-table">
          <thead><tr><th>التاريخ</th><th>اليوم</th><th>المجموع</th><th></th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    return;
  }

  const cards = list.map((ev) => {
    const total = getEvaluationTotal(ev);
    const max = getEvaluationMaxTotal(ev);
    const tone = getEvalTone(total / max);
    const itemRows = getEvaluationItems(ev).map((item, idx) => {
      const has = ev.scores[item.id] !== undefined && ev.scores[item.id] !== null;
      const score = has ? Number(ev.scores[item.id]) : null;
      const note = (ev.notes && ev.notes[item.id]) || '';
      return `
        <div class="eval-view-item">
          <div class="eval-view-head">
            <span class="eval-item-num">${idx + 1}</span>
            <span class="eval-item-label">${evalEscape(item.label)}</span>
            <b class="eval-tone-${has ? getEvalTone(score / item.max) : 'none'}">${has ? `${formatEvalNumber(score)} / ${item.max}` : '—'}</b>
          </div>
          ${note ? `<p class="eval-view-note">📝 ${evalEscape(note)}</p>` : ''}
        </div>`;
    }).join('');
    return `
      <details class="eval-day-card">
        <summary>
          <span>📅 ${getArabicDayNameForDate(ev.date)} - ${ev.date}</span>
          <b class="eval-day-total eval-tone-${tone}">${formatEvalNumber(total)} / ${max}</b>
        </summary>
        <div class="eval-day-items">${itemRows}</div>
      </details>`;
  }).join('');
  container.innerHTML = `${summary}<div class="eval-day-list">${cards}</div>`;
}

function handleEvaluationInput(event) {
  const target = event.target;
  if (!target.matches) return;
  if (target.matches('[data-score]')) {
    const max = parseFloat(target.dataset.max) || 10;
    if (target.value !== '') {
      const n = parseFloat(target.value);
      if (!Number.isNaN(n)) {
        if (n > max) target.value = max;
        if (n < 0) target.value = 0;
      }
    }
    updateEvaluationTotal();
  } else if (target.matches('[data-cfg-max]')) {
    syncConfigDraftFromDom();
    const el = document.getElementById('eval-config-total');
    if (el) el.textContent = getItemsMaxTotal(evalModalState.configDraft);
  }
}

function handleEvaluationChange(event) {
  if (!evalModalState) return;
  const id = event.target.id;
  if (id === 'eval-date-input') {
    if (!event.target.value) return;
    evalModalState.date = event.target.value;
    loadFormItemsForDate();
    renderEvaluationForm();
    renderEvaluationHistoryList();
  } else if (id === 'eval-filter-from') {
    evalModalState.from = event.target.value;
    renderEvaluationHistoryList();
  } else if (id === 'eval-filter-to') {
    evalModalState.to = event.target.value;
    renderEvaluationHistoryList();
  }
}

async function handleEvaluationClick(event) {
  const btn = event.target.closest('[data-eval-action]');
  if (!btn || !evalModalState) return;
  const action = btn.dataset.evalAction;

  if (action === 'close') { closeEvaluationModal(); return; }
  if (action === 'reset-filter') {
    evalModalState.from = '';
    evalModalState.to = '';
    document.getElementById('eval-filter-from').value = '';
    document.getElementById('eval-filter-to').value = '';
    renderEvaluationHistoryList();
    return;
  }
  // باقي الإجراءات للأدمن فقط
  if (evalModalState.mode !== 'admin' || !currentAdminSession) return;

  /* --- إدارة البنود --- */
  if (action === 'open-config') {
    evalModalState.configOpen = true;
    evalModalState.configDraft = getCurrentEvaluationItems();
    renderEvaluationConfig();
    return;
  }
  if (action === 'cfg-close') {
    evalModalState.configOpen = false;
    evalModalState.configDraft = null;
    renderEvaluationConfig();
    return;
  }
  if (action === 'cfg-add') {
    syncConfigDraftFromDom();
    evalModalState.configDraft.push({ id: `c${Date.now().toString(36)}`, label: '', max: 10 });
    renderEvaluationConfig();
    const inputs = document.querySelectorAll('.eval-config-label');
    if (inputs.length) inputs[inputs.length - 1].focus();
    return;
  }
  if (action === 'cfg-delete') {
    syncConfigDraftFromDom();
    if (evalModalState.configDraft.length <= 1) {
      setConfigMessage('لازم يفضل بند واحد على الأقل.', true);
      return;
    }
    evalModalState.configDraft.splice(Number(btn.dataset.idx), 1);
    renderEvaluationConfig();
    return;
  }
  if (action === 'cfg-defaults') {
    if (!window.confirm('الرجوع للبنود الأصلية (10 بنود × 10 نقاط)؟ التقييمات المحفوظة مش هتتأثر.')) return;
    evalModalState.configDraft = DEFAULT_EVALUATION_ITEMS.map((it) => ({ ...it }));
    renderEvaluationConfig();
    return;
  }
  if (action === 'cfg-save') {
    syncConfigDraftFromDom();
    const items = evalModalState.configDraft.map((it) => ({ id: it.id, label: it.label.trim(), max: it.max }));
    if (items.some((it) => !it.label)) {
      setConfigMessage('اكتب اسم لكل بند أو احذف البند الفاضي.', true);
      return;
    }
    btn.disabled = true;
    try {
      await guardedEmployeesUpdate({ evaluationConfig: { items } });
      evaluationConfigItems = items;
      // لو اليوم المفتوح ملوش تقييم محفوظ، الفورم يتحدّث بالبنود الجديدة
      const hadValues = readEvaluationForm();
      const existing = getEmployeeEvaluationMap(evalModalState.username)[evalKey(evalModalState.date)];
      if (!existing) {
        evalModalState.formItems = getCurrentEvaluationItems();
        renderEvaluationForm(hadValues);
      } else {
        renderEvaluationForm(hadValues);
      }
      setConfigMessage('✅ تم حفظ البنود.', false);
      btn.disabled = false;
    } catch (error) {
      console.error('تعذر حفظ بنود التقييم:', error);
      btn.disabled = false;
      setConfigMessage('تعذر حفظ البنود، حاول مرة أخرى.', true);
    }
    return;
  }

  /* --- التقييم اليومي --- */
  if (action === 'use-current-items') {
    const values = readEvaluationForm();
    evalModalState.formItems = getCurrentEvaluationItems();
    renderEvaluationForm(values);
    return;
  }
  if (action === 'toggle-note') {
    const textarea = document.querySelector(`[data-note="${btn.dataset.item}"]`);
    const show = textarea.style.display === 'none';
    textarea.style.display = show ? 'block' : 'none';
    if (show) textarea.focus();
    return;
  }
  if (action === 'edit') {
    evalModalState.date = btn.dataset.date;
    loadFormItemsForDate();
    renderEvaluationForm();
    renderEvaluationHistoryList();
    document.getElementById('eval-form-area').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const { username, date } = evalModalState;
  const key = evalKey(date);

  if (action === 'save') {
    const { scores, notes } = readEvaluationForm();
    if (!Object.keys(scores).length && !Object.keys(notes).length) {
      setEvaluationMessage('أدخل درجة أو ملاحظة واحدة على الأقل قبل الحفظ.', true);
      return;
    }
    const entry = {
      date,
      items: evalModalState.formItems.map((it) => ({ id: it.id, label: it.label, max: it.max })),
      scores, notes, updatedAt: Date.now(),
    };
    btn.disabled = true;
    try {
      await updateEmployeeField(username, `evaluations.${key}`, entry);
      employeesData[username].evaluations = { ...getEmployeeEvaluationMap(username), [key]: entry };
      renderEvaluationForm();
      renderEvaluationHistoryList();
      setEvaluationMessage('✅ تم حفظ التقييم.', false);
    } catch (error) {
      console.error('تعذر حفظ التقييم:', error);
      btn.disabled = false;
      setEvaluationMessage('تعذر حفظ التقييم، حاول مرة أخرى.', true);
    }
    return;
  }

  if (action === 'delete') {
    if (!window.confirm(`متأكد إنك عايز تحذف تقييم يوم ${date}؟`)) return;
    btn.disabled = true;
    try {
      await updateEmployeeField(username, `evaluations.${key}`, deleteField());
      const next = { ...getEmployeeEvaluationMap(username) };
      delete next[key];
      employeesData[username].evaluations = next;
      loadFormItemsForDate();
      renderEvaluationForm();
      renderEvaluationHistoryList();
      setEvaluationMessage('🗑️ تم حذف التقييم.', false);
    } catch (error) {
      console.error('تعذر حذف التقييم:', error);
      btn.disabled = false;
      setEvaluationMessage('تعذر حذف التقييم، حاول مرة أخرى.', true);
    }
  }
}

// بتتنادى من onSnapshot: بتحدّث قائمة السجل فقط (من غير ما تلمس الفورم
// اللي الأدمن ممكن يكون بيكتب فيه) وبتقفل النافذة لو الجلسة انتهت.
function refreshEvaluationModal() {
  if (!evalModalState || !evalOverlayEl || !evalOverlayEl.classList.contains('active')) return;
  if (evalModalState.mode === 'admin' && !currentAdminSession) { closeEvaluationModal(); return; }
  if (evalModalState.mode === 'employee' && currentEmployeeSession !== evalModalState.username) { closeEvaluationModal(); return; }
  renderEvaluationHistoryList();
}

document.getElementById('employee-admin-body').addEventListener('click', (event) => {
  if (!event.target.closest('[data-eval-open]')) return;
  openEvaluationModal('admin', selectedAdminEmployeeUsername);
});
document.getElementById('employee-open-evaluation-btn').addEventListener('click', () => {
  if (currentEmployeeSession) openEvaluationModal('employee', currentEmployeeSession);
});

document.getElementById('employee-admin-body').addEventListener('change', (event) => {
  if (event.target.id === 'employee-permission-compensation-toggle') {
    document.getElementById('employee-compensation-fields').style.display = event.target.checked ? 'grid' : 'none';
  }
  if (event.target.id === 'employee-edit-permission-compensation-toggle') {
    document.getElementById('employee-edit-compensation-fields').style.display = event.target.checked ? 'grid' : 'none';
  }
  if (event.target.id === 'employee-attendance-filter-from') {
    attendanceFilterFrom = event.target.value;
    renderEmployeeAdminBody();
  }
  if (event.target.id === 'employee-attendance-filter-to') {
    attendanceFilterTo = event.target.value;
    renderEmployeeAdminBody();
  }
});

// تصدير سجل الحضور والانصراف (حسب الفلتر الحالي، أو آخر 20 لو مفيش فلتر)
// للموظف المختار حاليًا، بنفس آلية تصدير PDF المستخدمة في باقي السيستم.
async function exportEmployeeAttendanceToPDF() {
  const exportBtn = document.getElementById('employee-attendance-export-pdf-btn');
  const username = selectedAdminEmployeeUsername;
  const employee = employeesData[username];
  const hasFilter = Boolean(attendanceFilterFrom || attendanceFilterTo);

  const allEntries = employee.attendanceLog || [];
  const entriesToExport = hasFilter
    ? allEntries.filter((entry) => {
        if (attendanceFilterFrom && (entry.date || '') < attendanceFilterFrom) return false;
        if (attendanceFilterTo && (entry.date || '') > attendanceFilterTo) return false;
        return true;
      })
    : allEntries;
  const sortedEntries = [...entriesToExport].reverse();

  if (!sortedEntries.length) {
    alert('لا يوجد سجلات حضور/انصراف مطابقة لهذه الفترة لتصديرها.');
    return;
  }

  const container = document.getElementById('pdf-export-container');
  const sheet = document.getElementById('pdf-report-sheet');
  const tbody = document.getElementById('pdf-export-tbody');
  const theadRow = document.getElementById('pdf-report-thead-row');
  if (!container || !sheet || !tbody || !theadRow || !window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  container.querySelectorAll('img').forEach((img) => img.remove());

  const previousText = exportBtn.textContent;
  const previousTheadHtml = theadRow.innerHTML;
  exportBtn.disabled = true;
  exportBtn.textContent = '⏳ جاري تجهيز الملف...';

  const hiddenOverlays = hideOtherFullscreenOverlays(container);
  container.classList.add('active');

  theadRow.innerHTML = `
    <th>#</th>
    <th>النوع</th>
    <th>اليوم</th>
    <th>التاريخ</th>
    <th>الوقت</th>
  `;

  try {
    const now = new Date();
    const generatedAt = now.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('pdf-export-generated-at').textContent = `تاريخ التصدير: ${generatedAt}`;
    const rangeLabel = attendanceFilterFrom && attendanceFilterTo
      ? `من ${attendanceFilterFrom} إلى ${attendanceFilterTo}`
      : attendanceFilterFrom
        ? `من ${attendanceFilterFrom}`
        : attendanceFilterTo
          ? `حتى ${attendanceFilterTo}`
          : 'كل الفترة المتاحة';
    document.querySelector('#pdf-report-sheet .pdf-report-title-block p').textContent =
      `سجل الحضور والانصراف — ${employee.displayName} (${rangeLabel})`;
    document.getElementById('pdf-export-count').textContent = `عدد السجلات: ${sortedEntries.length}`;

    const rowHtml = (entry, number) => `
      <tr>
        <td>${number}</td>
        <td>${entry.type === 'in' ? '✅ حضور' : '🚪 انصراف'}</td>
        <td>${entry.dayName || '-'}</td>
        <td>${entry.date || '-'}</td>
        <td>${entry.time || '-'}</td>
      </tr>
    `;

    const ROWS_PER_PAGE = 26;
    const chunks = [];
    for (let i = 0; i < sortedEntries.length; i += ROWS_PER_PAGE) {
      chunks.push(sortedEntries.slice(i, i + ROWS_PER_PAGE));
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();

    for (let pageIndex = 0; pageIndex < chunks.length; pageIndex++) {
      const chunk = chunks[pageIndex];
      tbody.innerHTML = chunk
        .map((entry, idx) => rowHtml(entry, pageIndex * ROWS_PER_PAGE + idx + 1))
        .join('');

      await waitForContainerImages(sheet);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم تقرير الحضور والانصراف (الحاوية طلعت فاضية). جرّب تاني.');
      }

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    const fileDate = now.toISOString().slice(0, 10);
    pdf.save(`حضور-انصراف-${employee.displayName}-${fileDate}.pdf`);
  } catch (error) {
    console.error('Employee attendance PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    container.classList.remove('active');
    restoreHiddenOverlays(hiddenOverlays);
    theadRow.innerHTML = previousTheadHtml;
    exportBtn.disabled = false;
    exportBtn.textContent = previousText;
  }
}

document.getElementById('employee-admin-body').addEventListener('click', async (event) => {
  if (event.target.id === 'employee-attendance-filter-reset') {
    attendanceFilterFrom = '';
    attendanceFilterTo = '';
    renderEmployeeAdminBody();
    return;
  }
  if (event.target.id === 'employee-attendance-export-pdf-btn') {
    await exportEmployeeAttendanceToPDF();
    return;
  }

  const btn = event.target.closest('button[data-action]');
  if (!btn) return;
  const username = selectedAdminEmployeeUsername;
  const action = btn.dataset.action;

  if (action === 'save-salary') {
    const month = document.getElementById('employee-salary-month').value;
    const raw = document.getElementById('employee-salary-input').value;
    const amount = parseFloat(raw);
    if (!month || raw === '' || Number.isNaN(amount) || amount < 0) {
      alert('اختار الشهر واكتب مبلغ الراتب.');
      return;
    }
    const key = salaryKey(month);
    const existing = (employeesData[username].salaries || {})[key];
    if (existing && !confirm(`راتب ${formatSalaryMonth(month)} مسجل بالفعل (${existing.amount} جنيه). تستبدله بـ ${amount} جنيه؟`)) return;
    btn.disabled = true;
    try {
      const entry = { month, amount, updatedAt: Date.now() };
      const nextSalaries = { ...(employeesData[username].salaries || {}), [key]: entry };
      const latest = getSalaryList({ salaries: nextSalaries })[0];
      await guardedEmployeesUpdate({
        [`${username}.salaries.${key}`]: entry,
        [`${username}.totalSalary`]: latest ? latest.amount : 0,
      });
      employeesData[username].salaries = nextSalaries;
      employeesData[username].totalSalary = latest ? latest.amount : 0;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ الراتب:', error);
      alert('تعذر حفظ الراتب. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'edit-salary') {
    const entry = (employeesData[username].salaries || {})[salaryKey(btn.dataset.month)];
    if (!entry) return;
    document.getElementById('employee-salary-month').value = entry.month;
    const input = document.getElementById('employee-salary-input');
    input.value = entry.amount;
    input.focus();
    return;
  }

  if (action === 'delete-salary') {
    const month = btn.dataset.month;
    const key = salaryKey(month);
    const entry = (employeesData[username].salaries || {})[key];
    if (!entry) return;
    if (!confirm(`متأكد إنك عايز تمسح راتب ${formatSalaryMonth(month)} (${entry.amount} جنيه) للموظف ${employeesData[username].displayName}؟`)) return;
    btn.disabled = true;
    try {
      const nextSalaries = { ...(employeesData[username].salaries || {}) };
      delete nextSalaries[key];
      const latest = getSalaryList({ salaries: nextSalaries })[0];
      await guardedEmployeesUpdate({
        [`${username}.salaries.${key}`]: deleteField(),
        [`${username}.totalSalary`]: latest ? latest.amount : 0,
      });
      employeesData[username].salaries = nextSalaries;
      employeesData[username].totalSalary = latest ? latest.amount : 0;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حذف الراتب:', error);
      alert('تعذر حذف الراتب. حاول تاني.');
      btn.disabled = false;
    }
    return;
  }

  if (action === 'change-password') {
    const input = document.getElementById('employee-new-password');
    const newPassword = input.value.trim();
    if (newPassword.length < 4) {
      alert('كلمة المرور لازم تكون 4 أحرف على الأقل.');
      return;
    }
    if (!confirm(`تغيير كلمة مرور ${employeesData[username].displayName}؟ الموظف هيحتاج الكلمة الجديدة في دخوله الجاي.`)) return;
    btn.disabled = true;
    try {
      await updateEmployeeField(username, 'password', newPassword);
      employeesData[username].password = newPassword;
      input.value = '';
      alert('✅ تم تغيير كلمة المرور.');
    } catch (error) {
      console.error('تعذر تغيير كلمة المرور:', error);
      alert('تعذر تغيير كلمة المرور. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'load-backups') {
    await renderEmployeeBackupsList(btn);
    return;
  }
  if (action === 'restore-backup') {
    await restoreEmployeeFromBackup(username, btn.dataset.day, btn);
    return;
  }

  if (action === 'add-deduction') {
    const reason = document.getElementById('employee-deduction-reason').value.trim();
    const date = document.getElementById('employee-deduction-date').value;
    const amount = parseFloat(document.getElementById('employee-deduction-amount').value);
    if (!reason || !date || !amount) {
      alert('من فضلك اكتب سبب الخصم وتاريخه ومبلغه كاملين.');
      return;
    }
    const confirmed = confirm(
      `تأكيد: هيتم تسجيل خصم بمبلغ ${amount} بسبب "${reason}" بتاريخ ${date}.\n\nمتأكد؟`
    );
    if (!confirmed) return;
    btn.disabled = true;
    try {
      const newDeduction = { id: generateId(), reason, date, amount, createdAt: new Date().toISOString() };
      employeesData[username].deductions = [...(employeesData[username].deductions || []), newDeduction];
      await appendToEmployeeArray(username, 'deductions', newDeduction);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ الخصم:', error);
      alert('تعذر حفظ الخصم. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'add-overtime') {
    const date = document.getElementById('employee-overtime-date').value;
    const hours = parseFloat(document.getElementById('employee-overtime-hours').value);
    const amount = parseFloat(document.getElementById('employee-overtime-amount').value) || 0;
    if (!date || !hours) {
      alert('من فضلك حدد التاريخ وعدد الساعات الإضافية على الأقل.');
      return;
    }
    btn.disabled = true;
    try {
      const newOvertime = { id: generateId(), day: getArabicDayNameForDate(date), date, hours, amount };
      employeesData[username].overtime = [...(employeesData[username].overtime || []), newOvertime];
      await appendToEmployeeArray(username, 'overtime', newOvertime);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ الساعات الإضافية:', error);
      alert('تعذر حفظ الساعات الإضافية. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'add-permission') {
    const date = document.getElementById('employee-permission-date').value;
    const hours = parseFloat(document.getElementById('employee-permission-hours').value);
    const amount = parseFloat(document.getElementById('employee-permission-amount').value) || 0;
    if (!date || !hours) {
      alert('من فضلك حدد تاريخ وعدد ساعات الاستئذان على الأقل.');
      return;
    }
    const wantsCompensation = document.getElementById('employee-permission-compensation-toggle').checked;
    let compensation = null;
    if (wantsCompensation) {
      const compDate = document.getElementById('employee-compensation-date').value;
      const compTime = document.getElementById('employee-compensation-time').value;
      if (!compDate || !compTime) {
        alert('من فضلك حدد تاريخ ووقت التعويض، أو ألغِ تفعيل خانة التعويض.');
        return;
      }
      compensation = { day: getArabicDayNameForDate(compDate), date: compDate, time: compTime };
    }
    btn.disabled = true;
    try {
      const newPermission = { id: generateId(), day: getArabicDayNameForDate(date), date, hours, amount, compensation };
      employeesData[username].permissions = [...(employeesData[username].permissions || []), newPermission];
      await appendToEmployeeArray(username, 'permissions', newPermission);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ الاستئذان:', error);
      alert('تعذر حفظ الاستئذان. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'add-commission') {
    const f = readCommissionFields('employee-commission');
    if (!f.studentName || !f.date || !f.amount) {
      alert('من فضلك اكتب اسم الطالب والتاريخ والمبلغ على الأقل.');
      return;
    }
    btn.disabled = true;
    const entry = { id: generateId(), ...f };
    try {
      employeesData[username].commissions = [...(employeesData[username].commissions || []), entry];
      await appendToEmployeeArray(username, 'commissions', entry);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ العمولة:', error);
      alert('تعذر حفظ العمولة. حاول تاني.');
      employeesData[username].commissions = (employeesData[username].commissions || []).filter((x) => x.id !== entry.id);
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'save-edit-commission') {
    const id = btn.dataset.id;
    const f = readCommissionFields('employee-edit-commission');
    if (!f.studentName || !f.date || !f.amount) {
      alert('من فضلك اكتب اسم الطالب والتاريخ والمبلغ على الأقل.');
      return;
    }
    btn.disabled = true;
    const previousList = employeesData[username].commissions || [];
    try {
      employeesData[username].commissions = previousList.map((item) => (item.id === id ? { ...item, ...f } : item));
      await updateEmployeeField(username, 'commissions', employeesData[username].commissions);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].commissions = previousList;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'add-incentive') {
    const reason = document.getElementById('employee-incentive-reason').value.trim();
    const date = document.getElementById('employee-incentive-date').value;
    const amount = parseFloat(document.getElementById('employee-incentive-amount').value);
    if (!reason || !date || !amount) {
      alert('من فضلك اكتب سبب الحافز وتاريخه ومبلغه كاملين.');
      return;
    }
    btn.disabled = true;
    try {
      const newIncentive = { id: generateId(), reason, date, amount };
      employeesData[username].incentives = [...(employeesData[username].incentives || []), newIncentive];
      await appendToEmployeeArray(username, 'incentives', newIncentive);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ الحافز:', error);
      alert('تعذر حفظ الحافز. حاول تاني.');
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'delete-overtime' || action === 'delete-permission' || action === 'delete-incentive' || action === 'delete-deduction' || action === 'delete-commission') {
    const listKey = action === 'delete-commission' ? 'commissions'
      : action === 'delete-overtime' ? 'overtime'
      : action === 'delete-permission' ? 'permissions'
      : action === 'delete-incentive' ? 'incentives'
      : 'deductions';
    const confirmed = confirm('هل تريد حذف هذا السجل؟');
    if (!confirmed) return;
    btn.disabled = true;
    const previousList = employeesData[username][listKey] || [];
    try {
      const updatedList = previousList.filter((item) => item.id !== btn.dataset.id);
      employeesData[username][listKey] = updatedList;
      await updateEmployeeField(username, listKey, updatedList);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر الحذف:', error);
      alert('تعذر الحذف. حاول تاني.');
      employeesData[username][listKey] = previousList;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'delete-attendance') {
    const confirmed = confirm('هل تريد حذف سجل الحضور/الانصراف ده؟');
    if (!confirmed) return;
    btn.disabled = true;
    const previousLog = employeesData[username].attendanceLog || [];
    try {
      const updatedLog = previousLog.filter(
        (entry, idx) => (entry.id || `idx-${idx}`) !== btn.dataset.key
      );
      employeesData[username].attendanceLog = updatedLog;
      await updateEmployeeField(username, 'attendanceLog', updatedLog);
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حذف سجل الحضور:', error);
      alert('تعذر الحذف. حاول تاني.');
      employeesData[username].attendanceLog = previousLog;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  // فتح وضع التعديل لصف معيّن (بيحوّل الصف نفسه لفورم تعديل جوه الجدول).
  if (action.startsWith('edit-')) {
    const sectionMap = {
      attendance: 'attendance',
      deduction: 'deductions',
      overtime: 'overtime',
      permission: 'permissions',
      incentive: 'incentives',
      commission: 'commissions',
    };
    const section = sectionMap[action.replace('edit-', '')];
    if (!section) return;
    adminEditState = { section, key: btn.dataset.key || btn.dataset.id };
    renderEmployeeAdminBody();
    return;
  }

  if (action === 'cancel-edit') {
    adminEditState = null;
    renderEmployeeAdminBody();
    return;
  }

  if (action === 'save-edit-attendance') {
    const key = btn.dataset.key;
    const type = document.getElementById('employee-edit-attendance-type').value;
    const date = document.getElementById('employee-edit-attendance-date').value;
    const time = document.getElementById('employee-edit-attendance-time').value.trim();
    if (!date || !time) {
      alert('من فضلك اكتب التاريخ والوقت.');
      return;
    }
    btn.disabled = true;
    const previousLog = employeesData[username].attendanceLog || [];
    try {
      employeesData[username].attendanceLog = previousLog.map((entry, idx) => {
        if ((entry.id || `idx-${idx}`) !== key) return entry;
        return { ...entry, type, date, time, dayName: getArabicDayNameForDate(date) };
      });
      await updateEmployeeField(username, 'attendanceLog', employeesData[username].attendanceLog);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].attendanceLog = previousLog;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'save-edit-deduction') {
    const id = btn.dataset.id;
    const reason = document.getElementById('employee-edit-deduction-reason').value.trim();
    const date = document.getElementById('employee-edit-deduction-date').value;
    const amount = parseFloat(document.getElementById('employee-edit-deduction-amount').value);
    if (!reason || !date || !amount) {
      alert('من فضلك اكتب سبب الخصم وتاريخه ومبلغه كاملين.');
      return;
    }
    btn.disabled = true;
    const previousList = employeesData[username].deductions || [];
    try {
      employeesData[username].deductions = previousList.map((item) =>
        item.id === id ? { ...item, reason, date, amount } : item
      );
      await updateEmployeeField(username, 'deductions', employeesData[username].deductions);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].deductions = previousList;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'save-edit-overtime') {
    const id = btn.dataset.id;
    const date = document.getElementById('employee-edit-overtime-date').value;
    const hours = parseFloat(document.getElementById('employee-edit-overtime-hours').value);
    const amount = parseFloat(document.getElementById('employee-edit-overtime-amount').value) || 0;
    if (!date || !hours) {
      alert('من فضلك اكتب التاريخ وعدد الساعات.');
      return;
    }
    btn.disabled = true;
    const previousList = employeesData[username].overtime || [];
    try {
      employeesData[username].overtime = previousList.map((item) =>
        item.id === id ? { ...item, date, hours, amount, day: getArabicDayNameForDate(date) } : item
      );
      await updateEmployeeField(username, 'overtime', employeesData[username].overtime);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].overtime = previousList;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'save-edit-permission') {
    const id = btn.dataset.id;
    const date = document.getElementById('employee-edit-permission-date').value;
    const hours = parseFloat(document.getElementById('employee-edit-permission-hours').value);
    const amount = parseFloat(document.getElementById('employee-edit-permission-amount').value) || 0;
    if (!date || !hours) {
      alert('من فضلك اكتب التاريخ وعدد الساعات.');
      return;
    }
    const wantsCompensation = document.getElementById('employee-edit-permission-compensation-toggle').checked;
    let compensation = null;
    if (wantsCompensation) {
      const compDate = document.getElementById('employee-edit-compensation-date').value;
      const compTime = document.getElementById('employee-edit-compensation-time').value;
      if (!compDate || !compTime) {
        alert('من فضلك حدد تاريخ ووقت التعويض، أو ألغِ تفعيل خانة التعويض.');
        return;
      }
      compensation = { day: getArabicDayNameForDate(compDate), date: compDate, time: compTime };
    }
    btn.disabled = true;
    const previousList = employeesData[username].permissions || [];
    try {
      employeesData[username].permissions = previousList.map((item) =>
        item.id === id ? { ...item, date, hours, amount, day: getArabicDayNameForDate(date), compensation } : item
      );
      await updateEmployeeField(username, 'permissions', employeesData[username].permissions);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].permissions = previousList;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (action === 'save-edit-incentive') {
    const id = btn.dataset.id;
    const reason = document.getElementById('employee-edit-incentive-reason').value.trim();
    const date = document.getElementById('employee-edit-incentive-date').value;
    const amount = parseFloat(document.getElementById('employee-edit-incentive-amount').value);
    if (!reason || !date || !amount) {
      alert('من فضلك اكتب سبب الحافز وتاريخه ومبلغه كاملين.');
      return;
    }
    btn.disabled = true;
    const previousList = employeesData[username].incentives || [];
    try {
      employeesData[username].incentives = previousList.map((item) =>
        item.id === id ? { ...item, reason, date, amount } : item
      );
      await updateEmployeeField(username, 'incentives', employeesData[username].incentives);
      adminEditState = null;
      renderEmployeeAdminBody();
    } catch (error) {
      console.error('تعذر حفظ التعديل:', error);
      alert('تعذر حفظ التعديل. حاول تاني.');
      employeesData[username].incentives = previousList;
    } finally {
      btn.disabled = false;
    }
  }
});

function resolveRecordRootId(record) {
  if (!record) return null;
  // لو السجل عنده rootId مخزّن صراحةً، ده أضمن مصدر للتجميع لأنه
  // مش بيعتمد على سلامة سلسلة parentId (اللي ممكن تتقطع لو نسخة وسطى اتحذفت).
  if (record.rootId) return record.rootId;

  // Fallback لسجلات قديمة اتسجلت قبل إضافة rootId: نحاول نمشي في سلسلة
  // parentId زي الأول. لو السلسلة مقطوعة (parent محذوف)، بنرجع أقرب جد لسه موجود.
  let current = record;
  const visited = new Set();
  while (current && current.parentId && !visited.has(current.id)) {
    visited.add(current.id);
    const parent = registrations.find((item) => item.id === current.parentId);
    if (!parent) break;
    current = parent;
  }
  return current ? (current.rootId || current.id) : record.id;
}

function getRecordVersions(record) {
  const rootId = resolveRecordRootId(record);
  return registrations
    .filter((item) => resolveRecordRootId(item) === rootId)
    .sort((a, b) => {
      const dateA = a.registrationDate || '';
      const dateB = b.registrationDate || '';
      if (dateA === dateB) return 0;
      return dateA < dateB ? -1 : 1;
    });
}

let currentModalRecord = null;
let currentVersionPopupRecord = null;

function buildRecordCardBodyHtml(record) {
  return `
    <h3>${record.studentName}</h3>
    <div class="modal-row">
      <div>
        <span><strong>اسم الطالب:</strong> ${record.studentName}</span>
        <span><strong>كود الطالب:</strong> ${record.studentCode}</span>
        <span><strong>رقم الطالب:</strong> ${record.phoneNumber}</span>
        <span><strong>رقم ولى الأمر:</strong> ${record.guardianNumber}</span>
        <span><strong>طريقة الدفع:</strong> ${record.paymentMethod || 'غير محدد'}</span>
        <span><strong>التاريخ:</strong> ${record.registrationDate}${record.registrationTime ? ` — ${record.registrationTime}` : ''}</span>
        <span><strong>رقم السجل:</strong> ${record.id}</span>
        <span><strong>الصف الدراسي:</strong> ${record.classGrade}</span>
        <span><strong>اسم المدرس:</strong> ${record.teacherName || '-'}</span>
        <span><strong>رقم القاعة:</strong> ${record.roomNumber || '-'}</span>
      </div>
      <div>
        <img class="modal-card-image" src="${record.photoDataUrl || ''}" alt="${record.studentName}" />
      </div>
    </div>
    <div class="modal-row">
      <span><strong>العنوان:</strong> ${record.address}</span>
      <span><strong>سعر الحصة:</strong> ${record.lessonPrice}</span>
      <span><strong>المبلغ المتبقي:</strong> ${record.remainingPrice}</span>
      <span><strong>سعر الحجز:</strong> ${record.bookPrice}</span>
      <span><strong>المتبقي من سعر الحجز:</strong> ${record.bookRemainingPrice ?? 0}</span>
      <span><strong>الحضور:</strong> ${record.presence || 'غير محدد'}</span>
      <span><strong>المواد:</strong> ${formatSubjects(record.subjects)}</span>
    </div>
    ${record.notes ? `
    <div class="modal-row">
      <span style="width:100%;"><strong>📝 ملاحظات:</strong> ${record.notes}</span>
    </div>` : ''}
  `;
}

function buildActionButtonsHtml(record) {
  return `
    <div style="display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap;">
      <button type="button" class="modal-edit-button" data-action="edit" data-record-id="${record.id}">فتح للتعديل</button>
      <button type="button" class="modal-edit-button" data-action="whatsapp" data-record-id="${record.id}" style="background: #25d366;">ارسال عبر واتس</button>
      <button type="button" class="modal-edit-button" data-action="delete" data-record-id="${record.id}" style="background: #ef4444;">🗑️ حذف</button>
    </div>
  `;
}

function buildVersionsListHtml(record) {
  const versions = getRecordVersions(record);
  if (versions.length <= 1) return '';
  return `
    <div class="modal-row" style="flex-direction: column; align-items: stretch; margin-top: 6px;">
      <strong style="margin-bottom: 10px; font-size: 17px;">🗂️ سجل نسخ التعديل لهذا الطالب (${versions.length} نسخة)</strong>
      <div class="version-list">
        ${versions.map((version, index) => `
          <div class="version-item${version.id === record.id ? ' is-current' : ''}">
            <button type="button" class="version-view-button" data-version-id="${version.id}">
              <span class="version-index-badge">تسجيل ${index + 1}</span>
              <span class="version-item-date">📅 ${version.registrationDate || 'غير محدد'}${version.id === record.id ? '<span class="version-current-badge">النسخة الحالية</span>' : ''}</span>
              <span class="version-item-details">${version.renewal ? '🔄 تجديد اشتراك — المبلغ: ' + (version.bookPrice ?? 0) + ' — ' : ''}المادة: ${formatSubjects(version.subjects)} — الحضور: ${version.renewal ? '-' : (version.presence || 'غير محدد')} — المتبقي: ${version.remainingPrice ?? 0} — المدرس: ${version.teacherName || '-'}</span>
            </button>
            <button type="button" class="version-delete-button" data-version-id="${version.id}" title="حذف هذه النسخة">✕</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function openRecordModal(record) {
  currentModalRecord = record;
  modalBody.innerHTML = `
    ${buildRecordCardBodyHtml(record)}
    ${buildVersionsListHtml(record)}
    ${buildActionButtonsHtml(record)}
  `;
  modalOverlay.classList.add('active');
  modalOverlay.setAttribute('aria-hidden', 'false');
}

function openVersionPopup(record) {
  currentVersionPopupRecord = record;
  versionModalBody.innerHTML = `
    ${buildRecordCardBodyHtml(record)}
    ${buildActionButtonsHtml(record)}
  `;
  versionModalOverlay.classList.add('active');
  versionModalOverlay.setAttribute('aria-hidden', 'false');
}

function closeVersionPopup() {
  versionModalOverlay.classList.remove('active');
  versionModalOverlay.setAttribute('aria-hidden', 'true');
  currentVersionPopupRecord = null;
}

function openDailyRecordEditModal(recordId) {
  const record = registrations.find((item) => item.id === recordId);
  if (!record) return;

  currentDailyEditRecordId = recordId;
  dailyEditStudentName.textContent = record.studentName || '-';
  dailyEditMeta.textContent = `كود: ${record.studentCode || '-'} — الصف: ${record.classGrade || '-'} — بتاريخ: ${record.registrationDate || '-'}${record.registrationTime ? ` (${record.registrationTime})` : ''}`;
  syncDailyEditTeacherSelectFromValue(record.teacherName);
  dailyEditPhoneNumber.value = record.phoneNumber || '';
  dailyEditGuardianNumber.value = record.guardianNumber || '';
  dailyEditPaymentMethod.value = record.paymentMethod || '';
  dailyEditLessonPrice.value = record.lessonPrice ?? 0;
  dailyEditRemainingPrice.value = record.remainingPrice ?? 0;
  dailyEditBookPrice.value = record.bookPrice ?? 0;
  dailyEditBookRemainingPrice.value = record.bookRemainingPrice ?? 0;
  dailyEditPresence.value = record.presence || 'غير محدد';
  dailyEditNotes.value = record.notes || '';

  dailyRecordEditModal.classList.add('active');
  dailyRecordEditModal.setAttribute('aria-hidden', 'false');
}

function closeDailyRecordEditModal() {
  dailyRecordEditModal.classList.remove('active');
  dailyRecordEditModal.setAttribute('aria-hidden', 'true');
  currentDailyEditRecordId = null;
}

async function saveDailyRecordEdit() {
  if (!currentDailyEditRecordId) return;
  const record = registrations.find((item) => item.id === currentDailyEditRecordId);
  if (!record) return;

  dailyEditSaveBtn.disabled = true;
  dailyEditSaveBtn.textContent = '⏳ جاري الحفظ...';
  try {
    // بنعدّل نفس السجل مباشرة (من غير إنشاء نسخة جديدة) لأنه تصحيح لبيانات
    // هذا التسجيل بالذات، وبيتزامن تلقائيًا مع كارت الطالب لأنه نفس المستند.
    const chosenTeacherName = dailyEditTeacherSelect.value === '__other__'
      ? (dailyEditTeacherInput.value.trim() || record.teacherName)
      : (dailyEditTeacherSelect.value || record.teacherName);

    const updatedRecord = {
      ...record,
      teacherName: chosenTeacherName,
      phoneNumber: dailyEditPhoneNumber.value.trim() || record.phoneNumber,
      guardianNumber: dailyEditGuardianNumber.value.trim() || record.guardianNumber,
      paymentMethod: dailyEditPaymentMethod.value || '',
      lessonPrice: dailyEditLessonPrice.value || '0',
      remainingPrice: dailyEditRemainingPrice.value || '0',
      bookPrice: dailyEditBookPrice.value || '0',
      bookRemainingPrice: dailyEditBookRemainingPrice.value || '0',
      presence: dailyEditPresence.value || 'غير محدد',
      notes: dailyEditNotes.value.trim(),
    };
    await saveRecordToFirestore(updatedRecord);
    closeDailyRecordEditModal();
  } catch (error) {
    console.error(error);
    alert('حدث خطأ أثناء الحفظ. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
  } finally {
    dailyEditSaveBtn.disabled = false;
    dailyEditSaveBtn.textContent = '💾 حفظ التعديل';
  }
}

async function deleteDailyRecordEdit() {
  if (!currentDailyEditRecordId) return;
  const record = registrations.find((item) => item.id === currentDailyEditRecordId);
  if (!record) return;

  if (!confirm(`هل تريد حذف تسجيل "${record.studentName}" بتاريخ ${record.registrationDate} فعلاً؟ لا يمكن التراجع بعد الحذف.`)) {
    return;
  }
  await deleteRecordVersion(currentDailyEditRecordId);
  closeDailyRecordEditModal();
}

dailyRecordEditClose.addEventListener('click', closeDailyRecordEditModal);
dailyRecordEditModal.addEventListener('click', (event) => {
  if (event.target === dailyRecordEditModal) closeDailyRecordEditModal();
});
dailyEditSaveBtn.addEventListener('click', saveDailyRecordEdit);
dailyEditDeleteBtn.addEventListener('click', deleteDailyRecordEdit);

document.getElementById('daily-records').addEventListener('click', (event) => {
  const resetFilterBtn = event.target.closest('[data-action="reset-daily-filter"]');
  if (resetFilterBtn) {
    event.stopPropagation();
    delete activeDailyDetailFilters[resetFilterBtn.dataset.date];
    renderDailyAccounts();
    return;
  }
  const statusBadge = event.target.closest('.daily-record-row-status-badge');
  if (statusBadge) {
    event.stopPropagation();
    toggleWhatsappSentStatus(statusBadge.dataset.recordId);
    return;
  }
  const whatsappBtn = event.target.closest('.daily-record-row-whatsapp-btn');
  if (whatsappBtn) {
    event.stopPropagation();
    const record = registrations.find((item) => item.id === whatsappBtn.dataset.recordId);
    if (record) sendStudentDataToWhatsapp(record);
    return;
  }
  const row = event.target.closest('.daily-record-row');
  if (row) openDailyRecordEditModal(row.dataset.recordId);
});
document.getElementById('daily-records').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  if (event.target.closest('.daily-record-row-whatsapp-btn')) return;
  if (event.target.closest('.daily-record-row-status-badge')) return;
  const row = event.target.closest('.daily-record-row');
  if (row) {
    event.preventDefault();
    openDailyRecordEditModal(row.dataset.recordId);
  }
});

function closeRecordModal() {
  modalOverlay.classList.remove('active');
  modalOverlay.setAttribute('aria-hidden', 'true');
  closeVersionPopup();
}

function formatSubjects(subjects) {
  return subjects && subjects.length ? subjects.join('، ') : 'لا توجد مواد محددة';
}

// النص ده لازم يتضاف في كل رسالة واتساب بيبعتها النظام (تسجيل، حسابات
// يومية، جدول حجز...)، قبل توقيع "تم الإرسال من نظام أكاديمية Full Mark"
// مباشرة.
const WHATSAPP_REPLY_REMINDER_TEXT = 'رجاء عند وصول رسالة الحضور الرد عليها (تم) لاستمرار الخدمة وعدم توقفها';

function buildRenewalMessageForRecord(record) {
  return `
*تجديد الاشتراك - أكاديمية Full Mark*

👤 الاسم: ${record.studentName}
📌 الكود: ${record.studentCode}
👨‍🏫 المدرس: ${record.teacherName || '-'}
📖 المواد: ${formatSubjects(record.subjects)}
📅 تاريخ التجديد: ${record.registrationDate}${record.registrationTime ? ` (الساعة ${record.registrationTime})` : ''}

🔄 تم تجديد اشتراك الطالب
📄 سعر الحجز: ${record.bookPrice}

---
${WHATSAPP_REPLY_REMINDER_TEXT}
تم الإرسال من نظام أكاديمية Full Mark
  `.trim();
}

function buildWhatsappMessageForRecord(record) {
  if (record.renewal) return buildRenewalMessageForRecord(record);
  return `
*بيانات الطالب - أكاديمية Full Mark*

👤 الاسم: ${record.studentName}
📌 الكود: ${record.studentCode}
📞 رقم الطالب: ${record.phoneNumber}
📚 الصف الدراسي: ${record.classGrade}
👨‍🏫 المدرس: ${record.teacherName || '-'}
🏛️ رقم القاعة: ${record.roomNumber || '-'}
📅 تاريخ التسجيل: ${record.registrationDate}${record.registrationTime ? ` (الساعة ${record.registrationTime})` : ''}
📖 المواد: ${formatSubjects(record.subjects)}
💳 طريقة الدفع: ${record.paymentMethod || 'غير محدد'}

💰 سعر الحصة: ${record.lessonPrice}
💵 المبلغ المتبقي: ${record.remainingPrice}
📄 سعر الحجز: ${record.bookPrice}
📑 المتبقي من سعر الحجز: ${record.bookRemainingPrice ?? 0}

📍 العنوان: ${record.address}
✅ الحضور: ${record.presence || 'غير محدد'}

---
${WHATSAPP_REPLY_REMINDER_TEXT}
تم الإرسال من نظام أكاديمية Full Mark
  `.trim();
}

// بتفتح واتساب فورًا وبشكل متزامن (sync) — لازم تتنفذ في نفس اللحظة اللي
// جوه معالج ضغطة المستخدم (click handler) مباشرة، من غير أي await قبلها.
// لو استنينا حاجة async (زي حفظ فايرستور) الأول وبعدين فتحنا واتساب،
// المتصفح ممكن يعتبر إن "تفاعل المستخدم" (user gesture) انتهى ويمنع فتح
// النافذة بصمت من غير ما نلاحظ — وده كان سبب "أحيانًا الواتس ميفتحش".
// فبنفتح واتساب هنا الأول قبل أي حفظ، ونستخدم نتيجة window.open نفسها
// (فتحت ولا اتمنعت) كمصدر تلقائي 100% لعلامة "تم الإرسال".
function openWhatsappForRecord(record) {
  if (!record.guardianNumber) {
    alert('لا يوجد رقم واتس اب لولي الأمر');
    return false;
  }

  const phoneNumber = record.guardianNumber.replace(/\D/g, '');
  let formattedPhone = phoneNumber;

  if (phoneNumber.startsWith('0')) {
    formattedPhone = '20' + phoneNumber.substring(1);
  } else if (!phoneNumber.startsWith('20')) {
    formattedPhone = '20' + phoneNumber;
  }

  const encodedMessage = encodeURIComponent(buildWhatsappMessageForRecord(record));
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;

  // window.open بيرجع null (أو undefined) لو المتصفح منع فتح نافذة/تبويب
  // جديدة (popup blocker). دي أدق إشارة متاحة لينا من غير API واتساب
  // نفسه إن كان فعلاً هيتفتح ولا لأ.
  const opened = window.open(whatsappUrl, '_blank');
  return Boolean(opened);
}

// الدالة دي هي اللي بتُستخدم من الأزرار (كارت، حسابات يومية...): بتفتح
// واتساب فورًا (sync)، وبعدين تلقائيًا (من غير أي تدخل يدوي) بتحفظ حالة
// "تم الإرسال" الحقيقية في فايرستور على نفس السجل حسب نتيجة الفتح الفعلية.
async function sendStudentDataToWhatsapp(record) {
  const opened = openWhatsappForRecord(record);

  if (!opened) {
    if (record.guardianNumber) {
      alert('تعذر فتح واتساب لهذا الطالب (المتصفح منع فتح نافذة جديدة). لم يتم تحديده كـ "تم الإرسال" — برجاء السماح بالنوافذ المنبثقة أو إرسال الرسالة يدويًا.');
    }
    if (record.whatsappSent) {
      record.whatsappSent = false;
      try {
        await saveRecordToFirestore(record);
      } catch (error) {
        console.error('تعذر تحديث حالة إرسال الواتساب:', error);
      }
    }
    return false;
  }

  // اتفتحت فعلاً: نسجّل تلقائيًا إن الرسالة اتبعتت عشان تبان علامة
  // "✔ تم الإرسال" على الكارت، ونحفظها في Firestore بنفس بيانات السجل.
  try {
    record.whatsappSent = true;
    await saveRecordToFirestore(record);
  } catch (error) {
    console.error('تعذر حفظ حالة إرسال الواتساب:', error);
  }

  return true;
}

// تبديل حالة "تم الإرسال" يدويًا من على الكارت — احتياطي بس (مش الطريقة
// الأساسية)، لحالات نادرة زي إن واتساب اتفتح فعلاً (مفيش حظر من المتصفح)
// لكن رقم ولي الأمر غلط أو مش مسجل على واتساب، فمحتاجين وسيلة يصححوا بيها
// العلامة يدويًا لو لاحظوا كده بعدين.
async function toggleWhatsappSentStatus(recordId) {
  const record = registrations.find((item) => item.id === recordId);
  if (!record) return;
  record.whatsappSent = !record.whatsappSent;
  try {
    await saveRecordToFirestore(record);
  } catch (error) {
    console.error('تعذر تحديث حالة إرسال الواتساب:', error);
    record.whatsappSent = !record.whatsappSent; // رجّع الحالة القديمة لو الحفظ فشل
  }
}

function normalizeTeacherName(name) {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[أإآ]/g, 'ا');
}

function getUniqueTeacherEntries() {
  const map = new Map(); // normalizedKey -> اسم العرض (أول ظهور)
  registrations.forEach((record) => {
    const raw = (record.teacherName || '').trim();
    if (!raw) return;
    const key = normalizeTeacherName(raw);
    if (!map.has(key)) map.set(key, raw);
  });
  return Array.from(map.entries())
    .map(([key, name]) => ({ key, name }))
    .sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}

function getSelectedAccountTeacherKeys() {
  return Array.from(
    accountTeacherMultiselect.querySelectorAll('input[type="checkbox"]:checked')
  ).map((input) => input.value);
}

function getSelectedAccountGrades() {
  return Array.from(
    accountGradeMultiselect.querySelectorAll('input[type="checkbox"]:checked')
  ).map((input) => input.value);
}

function populateAccountTeacherMultiselect() {
  const uniqueTeachers = getUniqueTeacherEntries();

  const existingKeys = Array.from(
    accountTeacherMultiselect.querySelectorAll('input[type="checkbox"]')
  ).map((input) => input.value);
  const newKeys = uniqueTeachers.map((entry) => entry.key);
  const sameSet = existingKeys.length === newKeys.length
    && existingKeys.every((value, index) => value === newKeys[index]);
  if (sameSet) return;

  const previouslySelected = new Set(getSelectedAccountTeacherKeys());

  if (!uniqueTeachers.length) {
    accountTeacherMultiselect.innerHTML = '<div class="teacher-checkbox-empty">لا يوجد مدرسين مسجلين بعد.</div>';
    return;
  }

  accountTeacherMultiselect.innerHTML = uniqueTeachers
    .map(({ key, name }) => `
      <label class="teacher-checkbox-option">
        <input type="checkbox" value="${key}" ${previouslySelected.has(key) ? 'checked' : ''} />
        <span class="teacher-checkbox-box"></span>
        ${name}
      </label>
    `)
    .join('');
}

function getFilteredAccountRegistrations() {
  const dateFrom = accountDateFrom.value;
  const dateTo = accountDateTo.value;
  const studentFilter = accountStudentFilter.value.trim().toLowerCase();
  const teacherFilter = accountTeacherFilter.value.trim().toLowerCase();
  const attendanceFilter = accountAttendanceFilter.value;
  const selectedTeacherKeys = getSelectedAccountTeacherKeys();

  let filteredRegistrations = registrations;

  if (dateFrom) {
    filteredRegistrations = filteredRegistrations.filter(record => record.registrationDate && record.registrationDate >= dateFrom);
  }
  if (dateTo) {
    filteredRegistrations = filteredRegistrations.filter(record => record.registrationDate && record.registrationDate <= dateTo);
  }
  if (studentFilter) {
    filteredRegistrations = filteredRegistrations.filter(record =>
      String(record.studentName || '').toLowerCase().includes(studentFilter)
    );
  }
  if (teacherFilter) {
    filteredRegistrations = filteredRegistrations.filter(record =>
      String(record.teacherName || '').toLowerCase().includes(teacherFilter)
    );
  }
  if (attendanceFilter && attendanceFilter !== 'all') {
    filteredRegistrations = filteredRegistrations.filter(record =>
      (record.presence || 'غير محدد') === attendanceFilter
    );
  }
  const whatsappStatusFilter = accountWhatsappStatusFilter.value;
  if (whatsappStatusFilter === 'sent') {
    filteredRegistrations = filteredRegistrations.filter(record => Boolean(record.whatsappSent));
  } else if (whatsappStatusFilter === 'not-sent') {
    filteredRegistrations = filteredRegistrations.filter(record => !record.whatsappSent);
  }
  if (selectedTeacherKeys.length) {
    filteredRegistrations = filteredRegistrations.filter(record =>
      selectedTeacherKeys.includes(normalizeTeacherName(record.teacherName))
    );
  }
  const selectedGrades = getSelectedAccountGrades();
  if (selectedGrades.length) {
    filteredRegistrations = filteredRegistrations.filter(record =>
      selectedGrades.some(gradeValue => matchesGradeFilter(record, gradeValue))
    );
  }

  return filteredRegistrations;
}

function sendAccountsToWhatsapp() {
  const whatsappNumber = document.getElementById('account-whatsapp-number').value.trim();

  if (!whatsappNumber) {
    alert('يرجى إدخال رقم الواتس اب');
    return;
  }

  const phoneNumber = whatsappNumber.replace(/\D/g, '');
  let formattedPhone = phoneNumber;

  if (phoneNumber.startsWith('0')) {
    formattedPhone = '20' + phoneNumber.substring(1);
  } else if (!phoneNumber.startsWith('20')) {
    formattedPhone = '20' + phoneNumber;
  }

  const filteredRegistrations = getFilteredAccountRegistrations();

  const summary = computeDailyAccounts(filteredRegistrations);
  const dates = Object.keys(summary).sort((a, b) => {
    if (a === 'غير محدد') return 1;
    if (b === 'غير محدد') return -1;
    return new Date(b) - new Date(a);
  });

  if (!dates.length) {
    alert('لا توجد حسابات لإرسالها');
    return;
  }

  let messageContent = `*تقرير الحسابات اليومية - أكاديمية Full Mark*\n\n`;

  dates.forEach((dateKey) => {
    const daySummary = summary[dateKey];
    messageContent += `📅 *تاريخ: ${daySummary.date}*\n`;
    messageContent += `   📊 عدد التسجيلات: ${daySummary.count}\n`;
    messageContent += `   💰 إجمالي سعر الحصص: ${formatCurrency(daySummary.lessonTotal)}\n`;
    messageContent += `   💵 إجمالي المبلغ المدفوع: ${formatCurrency(daySummary.paidTotal)}\n`;
    messageContent += `   📌 إجمالي المبلغ المتبقي: ${formatCurrency(daySummary.remainingTotal)}\n`;
    messageContent += `   📄 إجمالي سعر الحجز: ${formatCurrency(daySummary.bookTotal)}\n`;
    messageContent += `   📑 إجمالي المتبقي من سعر الحجز: ${formatCurrency(daySummary.bookRemainingTotal)}\n\n`;

    messageContent += `   *التفاصيل:*\n`;
    daySummary.records.forEach((record, recordIndex) => {
      const lessonPrice = parseFloat(record.lessonPrice) || 0;
      const remainingPrice = parseFloat(record.remainingPrice) || 0;
      const bookPrice = parseFloat(record.bookPrice) || 0;
      const bookRemainingPrice = parseFloat(record.bookRemainingPrice) || 0;
      messageContent += `   • ${record.studentName} (${record.studentCode}) - ${record.classGrade || '-'} - ${record.teacherName || '-'} - الحضور: ${record.presence || 'غير محدد'}${record.registrationTime ? ` - ⏰ ${record.registrationTime}` : ''}\n`;
      messageContent += `     سعر الحصة: ${formatCurrency(lessonPrice)} | المتبقي: ${formatCurrency(remainingPrice)} | سعر الحجز: ${formatCurrency(bookPrice)} | متبقي الحجز: ${formatCurrency(bookRemainingPrice)}\n`;
      if (recordIndex < daySummary.records.length - 1) {
        messageContent += `   ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`;
      }
    });

    messageContent += `\n${'─'.repeat(50)}\n\n`;
  });

  messageContent += `${WHATSAPP_REPLY_REMINDER_TEXT}\nتم الإرسال من نظام أكاديمية Full Mark`;

  const encodedMessage = encodeURIComponent(messageContent);
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');
}

function normalizeText(value) {
  return String(value || '').trim().replace(/\u200F/g, '').toLowerCase();
}

const GRADE_FILTER_MAP = {
  'primary-1': '1 ابتدائي',
  'primary-2': '2 ابتدائي',
  'primary-3': '3 ابتدائي',
  'primary-4': '4 ابتدائي',
  'primary-5': '5 ابتدائي',
  'primary-6': '6 ابتدائي',
  'prep-1': '1 اعدادي',
  'prep-2': '2 اعدادي',
  'prep-3': '3 اعدادي',
  'sec-1': '1 ثانوي',
  'sec-2': '2 ثانوي',
  'sec-3': '3 ثانوي'
};

function matchesGradeFilter(record, gradeFilterValue) {
  if (!gradeFilterValue || gradeFilterValue === 'all') return true;

  if (gradeFilterValue === 'غير محدد') {
    return normalizeText(record.classGrade) === normalizeText('غير محدد');
  }

  const expectedGrade = normalizeText(GRADE_FILTER_MAP[gradeFilterValue]);
  return normalizeText(record.classGrade).includes(expectedGrade);
}

const TEACHER_NAME_PRESETS = [
  'رباب فتحى', 'عبدالله جاد', 'احمد عادل', 'روان ايمن', 'خالد المصرى',
  'شعبان كامل', 'حسام محمود', 'محمد عماد', 'محمد فراج', 'ريم فوزى',
  'محمد السيناوى', 'اسلام فارس', 'احمد ثابت', 'محمد صلاح', 'هند الصيفي',
];

function handleTeacherSelectChange() {
  const val = teacherNameSelect.value;
  if (val === '__add_new__') {
    handleAddNewTeacherName();
    return;
  }
  if (val === '__delete_teacher__') {
    teacherNameSelect.value = '';
    teacherInput.style.display = 'none';
    teacherInput.value = '';
    openTeacherDeleteModal();
    return;
  }
  if (val === '__other__') {
    teacherInput.style.display = 'block';
    teacherInput.value = '';
    teacherInput.focus();
  } else {
    teacherInput.style.display = 'none';
    teacherInput.value = val;
  }
}

function syncTeacherSelectFromValue(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) {
    teacherNameSelect.value = '';
    teacherInput.value = '';
    teacherInput.style.display = 'none';
    return;
  }
  if (getAllTeacherNames().includes(trimmed)) {
    teacherNameSelect.value = trimmed;
    teacherInput.value = trimmed;
    teacherInput.style.display = 'none';
  } else {
    // اسم مش موجود في القائمة الجاهزة (سجل قديم مثلًا) → نفعّل خيار "اسم آخر"
    // ونعرض الحقل النصي معبّى بالاسم الأصلي عشان مايضيعش.
    teacherNameSelect.value = '__other__';
    teacherInput.value = trimmed;
    teacherInput.style.display = 'block';
  }
}

teacherNameSelect.addEventListener('change', handleTeacherSelectChange);

// ==========================================================
// أسماء مدرسين إضافية بيضيفها المستخدم بنفسه من داخل النظام (بدل ما تكون
// القائمة ثابتة في الكود بس). بتتخزن في Firestore (app_state/teacher_names)
// وترجع تلقائيًا تظهر لكل الأجهزة/المستخدمين، وبتتضاف لقائمة الاختيار
// المنسدلة وقائمة أداة "توحيد أسماء المدرسين" مع بعض.
// ==========================================================
const TEACHER_NAMES_DOC_REF = doc(db, 'app_state', 'teacher_names');
let dynamicTeacherNames = [];
let pendingTeacherNameToSelect = null;

// أسماء مدرسين اتشالت من القوائم بقرار المستخدم (بتتخزن في مستند منفصل
// app_state/teacher_names_hidden). الحذف بيشيل الاسم من قوائم الاختيار بس —
// مفيش أي سجل طالب بيتمسح أو بيتغير.
let hiddenTeacherKeys = [];

function getAllTeacherNames() {
  const combined = [...TEACHER_NAME_PRESETS, ...dynamicTeacherNames];
  const seen = new Set();
  return combined.filter((name) => {
    const key = normalizeForTeacherMatch(name);
    if (hiddenTeacherKeys.includes(key)) return false;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function populateTeacherSelectOptions() {
  const previousValue = teacherNameSelect.value;
  const sortedNames = [...getAllTeacherNames()].sort((a, b) => a.localeCompare(b, 'ar'));

  teacherNameSelect.innerHTML = `
    <option value="">اختر المدرس</option>
    ${sortedNames.map((name) => `<option value="${name}">${name}</option>`).join('')}
    <option value="__add_new__">➕ إضافة مدرس جديد للقائمة</option>
    <option value="__other__">✏️ اسم آخر (اكتب يدويًا)</option>
    <option value="__delete_teacher__">🗑️ حذف مدرس من القائمة</option>
  `;

  if (previousValue && (sortedNames.includes(previousValue) || previousValue === '__other__')) {
    teacherNameSelect.value = previousValue;
  }
}

// بتفتح للمستخدم مربع بسيط يكتب فيه اسم المدرس الجديد، وبعد ما يتأكد إنه مش
// مكرر، بتحفظه في Firestore بشكل دائم عشان يظهر تلقائيًا في القائمة لكل
// الأجهزة من غير ما حد يحتاج يعدّل في الكود تاني.
async function handleAddNewTeacherName() {
  const name = prompt('اكتب اسم المدرس الجديد اللي عايز تضيفه لقائمة المدرسين بشكل دائم (هيظهر تلقائيًا لكل المستخدمين):');
  if (!name || !name.trim()) {
    teacherNameSelect.value = '';
    handleTeacherSelectChange();
    return;
  }

  const trimmed = name.trim();
  const allNames = getAllTeacherNames();
  const existingMatch = allNames.find((n) => normalizeForTeacherMatch(n) === normalizeForTeacherMatch(trimmed));

  if (existingMatch) {
    alert(`الاسم ده موجود بالفعل في القائمة باسم "${existingMatch}".`);
    teacherNameSelect.value = existingMatch;
    handleTeacherSelectChange();
    return;
  }

  try {
    await unhideTeacherName(trimmed);
    const updatedNames = [...dynamicTeacherNames.filter((n) => normalizeForTeacherMatch(n) !== normalizeForTeacherMatch(trimmed)), trimmed];
    await setDoc(TEACHER_NAMES_DOC_REF, { names: updatedNames });
    // هنسيب اختيار القيمة الفعلي لحد ما الـ onSnapshot يرجع بالقائمة المحدثة
    // ويختارها تلقائيًا، عشان نضمن إن القيمة اتحفظت فعلاً في Firestore.
    pendingTeacherNameToSelect = trimmed;
  } catch (error) {
    console.error('تعذر إضافة اسم المدرس:', error);
    alert('تعذر إضافة اسم المدرس، تأكد من الاتصال بالإنترنت وحاول تاني.');
    teacherNameSelect.value = '';
    handleTeacherSelectChange();
  }
}

const TEACHER_HIDDEN_DOC_REF = doc(db, 'app_state', 'teacher_names_hidden');

function refreshTeacherNameLists() {
  populateTeacherSelectOptions();
  if (typeof populateDailyEditTeacherSelectOptions === 'function') populateDailyEditTeacherSelectOptions();
  if (typeof populateRecordsTeacherFilterOptions === 'function') populateRecordsTeacherFilterOptions();
}

onSnapshot(TEACHER_HIDDEN_DOC_REF, (snap) => {
  hiddenTeacherKeys = snap.exists() && Array.isArray(snap.data().keys) ? snap.data().keys : [];
  refreshTeacherNameLists();
  const modal = document.getElementById('teacher-delete-overlay');
  if (modal && modal.classList.contains('active')) renderTeacherDeleteList();
}, (error) => {
  console.error('تعذر تحميل قائمة المدرسين المحذوفة:', error);
});

async function unhideTeacherName(name) {
  const key = normalizeForTeacherMatch(name);
  if (!hiddenTeacherKeys.includes(key)) return;
  hiddenTeacherKeys = hiddenTeacherKeys.filter((k) => k !== key);
  await setDoc(TEACHER_HIDDEN_DOC_REF, { keys: hiddenTeacherKeys });
}

async function hideTeacherName(name) {
  const key = normalizeForTeacherMatch(name);
  if (hiddenTeacherKeys.includes(key)) return;
  const nextKeys = [...hiddenTeacherKeys, key];
  await setDoc(TEACHER_HIDDEN_DOC_REF, { keys: nextKeys });
  hiddenTeacherKeys = nextKeys;
}

function ensureTeacherDeleteModal() {
  let overlay = document.getElementById('teacher-delete-overlay');
  if (overlay) return overlay;
  overlay = document.createElement('div');
  overlay.id = 'teacher-delete-overlay';
  overlay.className = 'teacher-delete-overlay';
  overlay.innerHTML = `
    <div class="teacher-delete-panel" role="dialog" aria-modal="true">
      <button type="button" class="teacher-delete-close" id="teacher-delete-close" aria-label="إغلاق">×</button>
      <h3>🗑️ حذف مدرس من القائمة</h3>
      <p class="teacher-delete-note">الحذف بيشيل الاسم من قوائم الاختيار بس — سجلات الطلاب القديمة بتفضل زي ما هي. تقدر ترجّع أي اسم بإضافته تاني من "➕ إضافة مدرس جديد".</p>
      <div class="teacher-delete-list" id="teacher-delete-list"></div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', async (event) => {
    if (event.target === overlay || event.target.closest('#teacher-delete-close')) {
      overlay.classList.remove('active');
      return;
    }
    const btn = event.target.closest('.teacher-delete-item-btn');
    if (!btn) return;
    const name = btn.dataset.name;
    if (!confirm(`حذف المدرس "${name}" من قوائم الاختيار؟\n(مش هيتمسح أي سجل طالب)`)) return;
    btn.disabled = true;
    try {
      await hideTeacherName(name);
      refreshTeacherNameLists();
      renderTeacherDeleteList();
    } catch (error) {
      console.error('تعذر حذف اسم المدرس:', error);
      alert('تعذر حذف اسم المدرس، تأكد من الاتصال بالإنترنت وحاول تاني.');
      btn.disabled = false;
    }
  });
  return overlay;
}

function renderTeacherDeleteList() {
  const list = document.getElementById('teacher-delete-list');
  if (!list) return;
  const names = [...getAllTeacherNames()].sort((a, b) => a.localeCompare(b, 'ar'));
  list.innerHTML = names.length
    ? names.map((name) => `
        <div class="teacher-delete-item">
          <span>${name}</span>
          <button type="button" class="teacher-delete-item-btn" data-name="${String(name).replace(/"/g, '&quot;')}">حذف</button>
        </div>`).join('')
    : '<p class="teacher-delete-note">لا يوجد مدرسين في القائمة.</p>';
}

function openTeacherDeleteModal() {
  const overlay = ensureTeacherDeleteModal();
  renderTeacherDeleteList();
  overlay.classList.add('active');
}

onSnapshot(TEACHER_NAMES_DOC_REF, (snap) => {
  dynamicTeacherNames = snap.exists() && Array.isArray(snap.data().names) ? snap.data().names : [];
  populateTeacherSelectOptions();
  if (typeof populateDailyEditTeacherSelectOptions === 'function') {
    populateDailyEditTeacherSelectOptions();
  }
  if (typeof populateRecordsTeacherFilterOptions === 'function') {
    populateRecordsTeacherFilterOptions();
  }
  if (pendingTeacherNameToSelect && getAllTeacherNames().includes(pendingTeacherNameToSelect)) {
    teacherNameSelect.value = pendingTeacherNameToSelect;
    handleTeacherSelectChange();
    pendingTeacherNameToSelect = null;
  }
}, (error) => {
  console.error('تعذر تحميل قائمة أسماء المدرسين المخصصة:', error);
});

// ==========================================================
// تعديل اسم المدرس من داخل "الحسابات اليومية" (كارت تعديل السجل اليومي):
// نفس قائمة المدرسين المستخدمة في فورم التسجيل الرئيسي، مع نفس فكرة
// "اسم آخر (اكتب يدويًا)" لو الاسم مش موجود في القائمة الجاهزة.
// ==========================================================
function populateDailyEditTeacherSelectOptions() {
  const previousValue = dailyEditTeacherSelect.value;
  const sortedNames = [...getAllTeacherNames()].sort((a, b) => a.localeCompare(b, 'ar'));

  dailyEditTeacherSelect.innerHTML = `
    <option value="">اختر المدرس</option>
    ${sortedNames.map((name) => `<option value="${name}">${name}</option>`).join('')}
    <option value="__other__">✏️ اسم آخر (اكتب يدويًا)</option>
  `;

  if (previousValue && (sortedNames.includes(previousValue) || previousValue === '__other__')) {
    dailyEditTeacherSelect.value = previousValue;
  }
}

function handleDailyEditTeacherSelectChange() {
  const val = dailyEditTeacherSelect.value;
  if (val === '__other__') {
    dailyEditTeacherInput.style.display = 'block';
    dailyEditTeacherInput.value = '';
    dailyEditTeacherInput.focus();
  } else {
    dailyEditTeacherInput.style.display = 'none';
    dailyEditTeacherInput.value = val;
  }
}
dailyEditTeacherSelect.addEventListener('change', handleDailyEditTeacherSelectChange);

// بيحدد قيمة القائمة المنسدلة (أو "اسم آخر" + الحقل النصي) بناءً على اسم
// المدرس الحالي المسجّل في السجل ده بالذات.
function syncDailyEditTeacherSelectFromValue(name) {
  const trimmed = (name || '').trim();
  populateDailyEditTeacherSelectOptions();
  if (!trimmed) {
    dailyEditTeacherSelect.value = '';
    dailyEditTeacherInput.value = '';
    dailyEditTeacherInput.style.display = 'none';
    return;
  }
  if (getAllTeacherNames().includes(trimmed)) {
    dailyEditTeacherSelect.value = trimmed;
    dailyEditTeacherInput.value = trimmed;
    dailyEditTeacherInput.style.display = 'none';
  } else {
    dailyEditTeacherSelect.value = '__other__';
    dailyEditTeacherInput.value = trimmed;
    dailyEditTeacherInput.style.display = 'block';
  }
}

// مطابقة أوسع (للتوحيد الجماعي بس) بتتجاهل فروق الألف/الهمزة والألف
// المقصورة/الياء والمسافات الزيادة، عشان تلقط أكبر عدد ممكن من الاختلافات
// الإملائية لنفس الاسم من غير ما تخلط بين اسمين مختلفين فعلاً.
function normalizeForTeacherMatch(name) {
  return String(name || '')
    .trim()
    .replace(/[\u0640\u064B-\u065F]/g, '') // إزالة التطويل والتشكيل لو موجود
    .replace(/\s+/g, '') // إزالة كل المسافات تمامًا (يحل مثلاً "عبد الله" مقابل "عبدالله")
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي');
}

async function normalizeAllTeacherNames() {
  const presetLookup = new Map(
    getAllTeacherNames().map((preset) => [normalizeForTeacherMatch(preset), preset])
  );

  const changes = [];
  registrations.forEach((record) => {
    const raw = (record.teacherName || '').trim();
    if (!raw) return;
    const key = normalizeForTeacherMatch(raw);
    const canonical = presetLookup.get(key);
    // نصلح بس الأسماء اللي بتطابق (بعد التوحيد) اسم موجود فعلاً في القائمة
    // المعتمدة، عشان مانخلطش بين اسمين مختلفين فعلاً بالغلط.
    if (canonical && canonical !== raw) {
      changes.push({ id: record.id, studentName: record.studentName, oldName: raw, newName: canonical });
    }
  });

  if (!changes.length) {
    alert('كل أسماء المدرسين متطابقة بالفعل مع القائمة المعتمدة، مفيش حاجة محتاجة تعديل.');
    return;
  }

  const preview = changes
    .slice(0, 8)
    .map((change) => `• "${change.oldName}" ← "${change.newName}" (${change.studentName})`)
    .join('\n');
  const moreText = changes.length > 8 ? `\n... و ${changes.length - 8} تسجيل إضافي` : '';

  const confirmed = confirm(
    `هيتم توحيد اسم المدرس في ${changes.length} تسجيل ليصبح مطابقًا تمامًا للقائمة المعتمدة:\n\n${preview}${moreText}\n\nهل تريد المتابعة؟ (لن يتم تعديل أي بيانات أخرى غير اسم المدرس)`
  );
  if (!confirmed) return;

  const normalizeButton = document.getElementById('normalize-teacher-names-btn');
  if (normalizeButton) {
    normalizeButton.disabled = true;
    normalizeButton.textContent = '⏳ جاري التوحيد...';
  }

  try {
    // الكتابة على دفعات (Firestore بيحد أقصى 500 عملية لكل batch)
    const BATCH_SIZE = 400;
    for (let i = 0; i < changes.length; i += BATCH_SIZE) {
      const chunk = changes.slice(i, i + BATCH_SIZE);
      const batch = writeBatch(db);
      chunk.forEach((change) => {
        batch.update(doc(db, REGISTRATIONS_COLLECTION, change.id), { teacherName: change.newName });
      });
      await batch.commit();
    }
    alert(`تم توحيد اسم المدرس في ${changes.length} تسجيل بنجاح. باقي بيانات التسجيلات لم تتأثر.`);
  } catch (error) {
    console.error(error);
    alert('حدث خطأ أثناء التوحيد. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
  } finally {
    if (normalizeButton) {
      normalizeButton.disabled = false;
      normalizeButton.textContent = '🔧 توحيد أسماء المدرسين في كل التسجيلات';
    }
  }
}

document.getElementById('normalize-teacher-names-btn').addEventListener('click', normalizeAllTeacherNames);

async function waitForContainerImages(container) {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', () => {
          // لو الشعار فشل يتحمل، نخفيه بدل ما يظهر أيقونة صورة مكسورة في الملف
          img.style.display = 'none';
          done();
        }, { once: true });
        // لو لأي سبب الصورة اتعلقت، منستناش أكتر من ثانية ونكمل من غيرها
        setTimeout(done, 1000);
      });
    })
  );
}

// html2canvas بيتعامل بشكل غلط أحيانًا لو كان فيه أكتر من عنصر position:fixed
// بيغطي الشاشة كلها ظاهر في نفس اللحظة (زي درج "الحسابات اليومية" المفتوح +
// طبقة تصدير الـ PDF فوقه) — بيلخبط حساب الأبعاد ويرجّع كانفاس فاضي حتى لو
// إصلاح السكرول شغال. الحل: نخفي مؤقتًا أي أوفرلاي تاني شغال (غير طبقة الـ
// PDF نفسها) وقت التصوير، ونرجّعه تاني فور ما نخلص.
function hideOtherFullscreenOverlays(exceptElement) {
  const overlaySelectors = ['.drawer-overlay.active', '.schedule-overlay.active', '.modal-overlay.active'];
  const hiddenOverlays = [];
  overlaySelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (el === exceptElement) return;
      hiddenOverlays.push(el);
      el.classList.remove('active');
    });
  });
  return hiddenOverlays;
}

function restoreHiddenOverlays(hiddenOverlays) {
  hiddenOverlays.forEach((el) => el.classList.add('active'));
}

// دالة عامة مشتركة لتصدير أي قائمة سجلات (بنفس شكل بيانات التسجيل) لملف PDF.
// بتُستخدم لكل من: "البيانات المسجلة" المفلترة، و"الحسابات اليومية" المفلترة.
async function exportRecordsListToPDF(records, options) {
  const {
    button,
    countLabel = 'عدد الطلاب',
    reportSubtitle = 'تقرير بيانات الطلاب المسجلة',
    fileNamePrefix = 'بيانات-الطلاب',
    idleButtonText = '📄 تصدير PDF',
    includeGuardianPhone = false,
  } = options;

  if (!records.length) {
    alert('لا يوجد بيانات مطابقة للفلاتر الحالية لتصديرها.');
    return;
  }

  const container = document.getElementById('pdf-export-container');
  const sheet = document.getElementById('pdf-report-sheet');
  const tbody = document.getElementById('pdf-export-tbody');
  if (!container || !sheet || !tbody || !window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  // حماية إضافية: نشيل أي صورة موجودة جوه حاوية التقرير قبل التصوير (احتياطًا
  // من أي نسخة قديمة مخزّنة في كاش المتصفح لسه فيها صورة الشعار)، عشان التصدير
  // يفضل شغال حتى لو الصفحة لسه محتاجة hard refresh.
  container.querySelectorAll('img').forEach((img) => img.remove());

  const previousText = button.textContent;
  button.disabled = true;
  button.textContent = '⏳ جاري تجهيز الملف...';

  // لو مطلوب عمود رقم ولي الأمر: بنضيف عنوانه للجدول وقت التصدير بس، وبنرجّع
  // العناوين الأصلية في الآخر عشان باقي أنواع التصدير ما تتأثرش.
  const theadRow = document.getElementById('pdf-report-thead-row');
  const reportTable = sheet.querySelector('.pdf-report-table');
  const previousTheadHtml = theadRow ? theadRow.innerHTML : '';
  if (includeGuardianPhone && theadRow) {
    const ths = Array.from(theadRow.children);
    const codeTh = ths.find((th) => th.textContent.trim() === 'الكود');
    const guardianTh = document.createElement('th');
    guardianTh.textContent = 'رقم ولي الأمر';
    if (codeTh) codeTh.after(guardianTh); else theadRow.appendChild(guardianTh);
    if (reportTable) reportTable.classList.add('with-guardian-phone');
  }

  // نخفي أي أوفرلاي تاني شغال (زي درج الحسابات اليومية اللي زرار التصدير ده
  // نفسه جواه) عشان يفضل فيه أوفرلاي واحد بس position:fixed ظاهر وقت التصوير.
  const hiddenOverlays = hideOtherFullscreenOverlays(container);

  // بنظهر التقرير فعليًا فوق الشاشة (كطبقة) وقت التصوير بس، لأن html2canvas
  // بيفشل في تصوير عناصر مخفية برّه حدود الشاشة المرئية بإحداثيات بعيدة.
  container.classList.add('active');

  try {
    const now = new Date();
    const generatedAt = now.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('pdf-export-generated-at').textContent = `تاريخ التصدير: ${generatedAt}`;
    document.querySelector('#pdf-report-sheet .pdf-report-title-block p').textContent = reportSubtitle;
    document.getElementById('pdf-export-count').textContent = `${countLabel}: ${records.length}`;

    const rowHtml = (record, number) => `
      <tr>
        <td>${number}</td>
        <td>${record.studentName || '-'}</td>
        <td>${record.studentCode || '-'}</td>
        ${includeGuardianPhone ? `<td class="pdf-phone-cell">${record.guardianNumber || '-'}</td>` : ''}
        <td>${record.classGrade || '-'}</td>
        <td>${record.teacherName || '-'}</td>
        <td>${formatSubjects(record.subjects)}</td>
        <td>${record.renewal ? '🔄 تجديد اشتراك' : (record.presence || 'غير محدد')}</td>
        <td>${formatCurrency(parseFloat(record.lessonPrice) || 0)}</td>
        <td>${formatCurrency(parseFloat(record.remainingPrice) || 0)}</td>
        <td>${formatCurrency(parseFloat(record.bookPrice) || 0)}</td>
        <td>${formatCurrency(parseFloat(record.bookRemainingPrice) || 0)}</td>
        <td>${record.registrationDate || '-'}${record.registrationTime ? ` (${record.registrationTime})` : ''}</td>
      </tr>
    `;

    // بنقسّم الطلاب على صفحات (عدد صفوف ثابت لكل صفحة) عشان كل صفحة تتصور
    // كصورة كاملة لوحدها، فمفيش صف بيتقطع نص في نص بين صفحة والتانية.
    const ROWS_PER_PAGE = 16;
    const chunks = [];
    for (let i = 0; i < records.length; i += ROWS_PER_PAGE) {
      chunks.push(records.slice(i, i + ROWS_PER_PAGE));
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();

    for (let pageIndex = 0; pageIndex < chunks.length; pageIndex++) {
      const chunk = chunks[pageIndex];
      tbody.innerHTML = chunk
        .map((record, idx) => rowHtml(record, pageIndex * ROWS_PER_PAGE + idx + 1))
        .join('');

      // نتأكد إن شعار الأكاديمية اتحمل فعليًا قبل التصوير (سبب شائع لفشل
      // html2canvas)، وناخد فريم كمان عشان الجدول يترسم بالكامل.
      await waitForContainerImages(sheet);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        // مهم جدًا: العنصر ده جوه حاوية position:fixed، و html2canvas بيحسب
        // موضع العناصر الـ fixed بناءً على قيمة سكرول الصفحة وقت التصوير.
        // لو المستخدم كان مسكرول لتحت (زي وهو فاتح درج الحسابات اليومية) بيطلع
        // كانفاس فاضي (0×0) أو مقطوع. الحل الموثّق لمكتبة html2canvas: تعويض
        // قيمة السكرول الحالية بالسالب عشان تحسب الموضع الصح من غير ما نحتاج
        // نسكرول الصفحة فعليًا (وده بالظبط سبب ظهور رسالة "الحاوية طلعت فاضية").
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم محتوى التقرير (الحاوية طلعت فاضية). جرّب تاني، ولو استمرت المشكلة ابعتلي هذه الرسالة.');
      }

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    const fileDate = now.toISOString().slice(0, 10);
    pdf.save(`${fileNamePrefix}-${fileDate}.pdf`);
  } catch (error) {
    console.error('PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    container.classList.remove('active');
    restoreHiddenOverlays(hiddenOverlays);
    if (theadRow) theadRow.innerHTML = previousTheadHtml;
    if (reportTable) reportTable.classList.remove('with-guardian-phone');
    button.disabled = false;
    button.textContent = idleButtonText || previousText;
  }
}

async function exportFilteredRecordsToPDF() {
  const exportBtn = document.getElementById('export-filtered-pdf-btn');
  const { representativeRecords } = getFilteredRepresentativeRecords(searchInput.value, gradeFilter.value);
  await exportRecordsListToPDF(representativeRecords, {
    button: exportBtn,
    countLabel: 'عدد الطلاب',
    reportSubtitle: 'تقرير بيانات الطلاب المسجلة',
    fileNamePrefix: 'بيانات-الطلاب',
    idleButtonText: '📄 تصدير البيانات المفلترة PDF',
  });
}

// تصدير مبسّط: اسم الطالب ورقمه ورقم ولي أمره بس (من غير باقي التفاصيل)،
// بناءً على نفس الفلاتر الحالية المطبّقة على "البيانات المسجلة". بيستخدم
// نفس آلية التصوير المستخدمة في باقي تقارير السيستم، مع تبديل عناوين
// الأعمدة مؤقتًا لتناسب الاسم والأرقام بس، وإرجاعها زي ما كانت بعد كده.
async function exportPhoneListToPDF() {
  const exportBtn = document.getElementById('export-phone-list-pdf-btn');
  const { representativeRecords } = getFilteredRepresentativeRecords(searchInput.value, gradeFilter.value);

  if (!representativeRecords.length) {
    alert('لا يوجد بيانات مطابقة للفلاتر الحالية لتصديرها.');
    return;
  }

  const container = document.getElementById('pdf-export-container');
  const sheet = document.getElementById('pdf-report-sheet');
  const tbody = document.getElementById('pdf-export-tbody');
  const theadRow = document.getElementById('pdf-report-thead-row');
  if (!container || !sheet || !tbody || !theadRow || !window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  container.querySelectorAll('img').forEach((img) => img.remove());

  const previousText = exportBtn.textContent;
  const previousTheadHtml = theadRow.innerHTML;
  exportBtn.disabled = true;
  exportBtn.textContent = '⏳ جاري تجهيز الملف...';

  const hiddenOverlays = hideOtherFullscreenOverlays(container);
  container.classList.add('active');

  theadRow.innerHTML = `
    <th>#</th>
    <th>اسم الطالب</th>
    <th>رقم الطالب</th>
    <th>رقم ولي الأمر</th>
  `;

  try {
    const now = new Date();
    const generatedAt = now.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('pdf-export-generated-at').textContent = `تاريخ التصدير: ${generatedAt}`;
    document.querySelector('#pdf-report-sheet .pdf-report-title-block p').textContent = 'أسماء وأرقام تليفونات الطلاب';
    document.getElementById('pdf-export-count').textContent = `عدد الطلاب: ${representativeRecords.length}`;

    const rowHtml = (record, number) => `
      <tr>
        <td>${number}</td>
        <td>${record.studentName || '-'}</td>
        <td style="direction:ltr; unicode-bidi:isolate;">${record.phoneNumber || '-'}</td>
        <td style="direction:ltr; unicode-bidi:isolate;">${record.guardianNumber || '-'}</td>
      </tr>
    `;

    const ROWS_PER_PAGE = 26;
    const chunks = [];
    for (let i = 0; i < representativeRecords.length; i += ROWS_PER_PAGE) {
      chunks.push(representativeRecords.slice(i, i + ROWS_PER_PAGE));
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();

    for (let pageIndex = 0; pageIndex < chunks.length; pageIndex++) {
      const chunk = chunks[pageIndex];
      tbody.innerHTML = chunk
        .map((record, idx) => rowHtml(record, pageIndex * ROWS_PER_PAGE + idx + 1))
        .join('');

      await waitForContainerImages(sheet);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم تقرير الأسماء والأرقام (الحاوية طلعت فاضية). جرّب تاني.');
      }

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    const fileDate = now.toISOString().slice(0, 10);
    pdf.save(`اسماء-وارقام-الطلاب-${fileDate}.pdf`);
  } catch (error) {
    console.error('Phone list PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    container.classList.remove('active');
    restoreHiddenOverlays(hiddenOverlays);
    theadRow.innerHTML = previousTheadHtml;
    exportBtn.disabled = false;
    exportBtn.textContent = previousText;
  }
}
document.getElementById('export-phone-list-pdf-btn').addEventListener('click', exportPhoneListToPDF);

async function exportDailyAccountsToPDF() {
  const exportBtn = document.getElementById('export-accounts-pdf-btn');
  const filteredRegistrations = getFilteredAccountRegistrations();
  const sortedRegistrations = [...filteredRegistrations].sort((a, b) => {
    const dateCompare = String(b.registrationDate || '').localeCompare(String(a.registrationDate || ''));
    if (dateCompare !== 0) return dateCompare;
    return String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ar');
  });
  await exportRecordsListToPDF(sortedRegistrations, {
    button: exportBtn,
    countLabel: 'عدد التسجيلات',
    reportSubtitle: 'تقرير الحسابات اليومية (حسب الفلاتر الحالية)',
    fileNamePrefix: 'الحسابات-اليومية',
    idleButtonText: '📄 تصدير الحسابات المعروضة PDF',
    includeGuardianPhone: true,
  });
}

// تصدير "جدول الحجز" (ابتدائي / اعدادي / ثانوي / كورسات) لملف PDF واحد، كل
// قسم في صفحة مستقلة بنفس التنسيق الظاهر على الشاشة، باستخدام نفس أسلوب
// التصوير المضبوط (تعويض سكرول الصفحة) عشان الصفحة الناتجة ما تطلعش فاضية.
async function exportScheduleToPDF() {
  const exportBtn = document.getElementById('export-schedule-pdf-btn');
  const sections = Array.from(document.querySelectorAll('.schedule-section'));

  if (!sections.length) {
    alert('لا يوجد جدول حجز لتصديره.');
    return;
  }
  if (!window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  const modal = document.querySelector('.schedule-modal');
  const scheduleOverlay = document.getElementById('schedule-overlay');
  const previousScrollTop = modal ? modal.scrollTop : 0;
  const previousText = exportBtn.textContent;
  exportBtn.disabled = true;

  // احتياطًا: لو فيه أوفرلاي تاني (زي درج الحسابات) فاضل شغال بالغلط في
  // الخلفية، بنخفيه وقت التصوير عشان نتجنب تعارض عناصر position:fixed متعددة.
  const hiddenOverlays = hideOtherFullscreenOverlays(scheduleOverlay);

  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('l', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    for (let index = 0; index < sections.length; index++) {
      const section = sections[index];
      exportBtn.textContent = `⏳ جاري تصدير القسم ${index + 1} من ${sections.length}...`;

      // نرجّع سكرول المودال لأول القسم عشان html2canvas يقدر يحسب مكانه صح.
      if (modal) modal.scrollTop = 0;
      section.scrollIntoView({ block: 'start' });
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(section, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        // نفس إصلاح تعويض سكرول الصفحة المستخدم في تصدير البيانات المسجلة،
        // لازم هنا كمان لأن القسم ده جوه مودال (.schedule-overlay) بموضع
        // position:fixed.
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم جدول الحجز (الحاوية طلعت فاضية). جرّب تاني، ولو استمرت المشكلة ابعتلي هذه الرسالة.');
      }

      const imgData = canvas.toDataURL('image/png');
      let drawWidth = pageWidth;
      let drawHeight = (canvas.height * pageWidth) / canvas.width;
      if (drawHeight > pageHeight) {
        const ratio = pageHeight / drawHeight;
        drawHeight = pageHeight;
        drawWidth = pageWidth * ratio;
      }

      if (index > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', (pageWidth - drawWidth) / 2, 0, drawWidth, drawHeight);
    }

    const fileDate = new Date().toISOString().slice(0, 10);
    pdf.save(`جدول-الحجز-${fileDate}.pdf`);
  } catch (error) {
    console.error('Schedule PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    if (modal) modal.scrollTop = previousScrollTop;
    restoreHiddenOverlays(hiddenOverlays);
    exportBtn.disabled = false;
    exportBtn.textContent = previousText;
  }
}

document.getElementById('export-filtered-pdf-btn').addEventListener('click', exportFilteredRecordsToPDF);
document.getElementById('export-accounts-pdf-btn').addEventListener('click', exportDailyAccountsToPDF);
document.getElementById('export-schedule-pdf-btn').addEventListener('click', exportScheduleToPDF);

function getSelectedSearchType() {
  const checked = Array.from(searchTypeInputs).find((input) => input.checked);
  return checked ? checked.value : 'name';
}

function matchSearch(record, query, searchType = 'name') {
  if (!query) return true;
  const q = query.trim().toLowerCase();

  if (searchType === 'code') {
    return String(record.studentCode || '').toLowerCase().includes(q);
  }
  if (searchType === 'phone') {
    return (
      String(record.phoneNumber || '').toLowerCase().includes(q) ||
      String(record.guardianNumber || '').toLowerCase().includes(q)
    );
  }
  // الافتراضي: بحث بالاسم
  return String(record.studentName || '').toLowerCase().includes(q);
}

function computeDailyAccounts(filteredRegistrations) {
  return filteredRegistrations.reduce((summary, record) => {
    const dateKey = record.registrationDate || 'غير محدد';
    const lessonPrice = parseFloat(record.lessonPrice) || 0;
    const remainingPrice = parseFloat(record.remainingPrice) || 0;
    const bookPrice = parseFloat(record.bookPrice) || 0;
    const bookRemainingPrice = parseFloat(record.bookRemainingPrice) || 0;
    const paidAmount = Math.max(0, lessonPrice - remainingPrice);

    if (!summary[dateKey]) {
      summary[dateKey] = {
        date: dateKey,
        count: 0,
        lessonTotal: 0,
        remainingTotal: 0,
        paidTotal: 0,
        bookTotal: 0,
        bookRemainingTotal: 0,
        records: [],
      };
    }

    const daySummary = summary[dateKey];
    daySummary.count += 1;
    daySummary.lessonTotal += lessonPrice;
    daySummary.remainingTotal += remainingPrice;
    daySummary.paidTotal += paidAmount;
    daySummary.bookTotal += bookPrice;
    daySummary.bookRemainingTotal += bookRemainingPrice;
    daySummary.records.push(record);

    return summary;
  }, {});
}

// إجمالي شامل لكل الفلوس عبر الفترة المحددة كلها (مش مقسّم على أيام) —
// بيستخدم لما المستخدم يحدد "من تاريخ" و/أو "إلى تاريخ" في الحسابات
// اليومية، عشان يشوف الإجمالي الكلي للفترة دي مرة واحدة.
function computePeriodTotals(records) {
  return records.reduce((totals, record) => {
    const lessonPrice = parseFloat(record.lessonPrice) || 0;
    const remainingPrice = parseFloat(record.remainingPrice) || 0;
    const bookPrice = parseFloat(record.bookPrice) || 0;
    const bookRemainingPrice = parseFloat(record.bookRemainingPrice) || 0;
    totals.count += 1;
    totals.lessonTotal += lessonPrice;
    totals.remainingTotal += remainingPrice;
    totals.paidTotal += Math.max(0, lessonPrice - remainingPrice);
    totals.bookTotal += bookPrice;
    totals.bookRemainingTotal += bookRemainingPrice;
    return totals;
  }, { count: 0, lessonTotal: 0, remainingTotal: 0, paidTotal: 0, bookTotal: 0, bookRemainingTotal: 0 });
}

function formatCurrency(value) {
  return Number(value).toLocaleString('ar-EG', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
}

// حالة "الفلتر التلقائي" لكل يوم على حدة: لما تضغط على أي سطر إجمالي في
// كارت اليوم (زي "إجمالي سعر الحصص")، بنسجل هنا إن اليوم ده دلوقتي فلتره
// النشط هو ده، عشان لما البانل يترسم تاني (سواء بضغطة تانية أو تحديث
// لحظي من فايرستور) الفلتر يفضل شغال لحد ما يتم إلغاؤه صراحةً.
const DAILY_DETAIL_FILTERS = {
  all: { label: 'كل التسجيلات', test: () => true },
  lesson: {
    label: 'إجمالي سعر الحصص',
    test: (r) => (parseFloat(r.lessonPrice) || 0) > 0,
  },
  remaining: {
    label: 'إجمالي المبلغ المتبقي',
    test: (r) => (parseFloat(r.remainingPrice) || 0) > 0,
  },
  paid: {
    label: 'إجمالي المبلغ المدفوع',
    test: (r) => Math.max(0, (parseFloat(r.lessonPrice) || 0) - (parseFloat(r.remainingPrice) || 0)) > 0,
  },
  book: {
    label: 'إجمالي سعر الحجز',
    test: (r) => (parseFloat(r.bookPrice) || 0) > 0,
  },
  bookRemaining: {
    label: 'إجمالي المتبقي من سعر الحجز',
    test: (r) => (parseFloat(r.bookRemainingPrice) || 0) > 0,
  },
};
const activeDailyDetailFilters = {};

function renderDailyAccounts() {
  populateAccountTeacherMultiselect();
  const filteredRegistrations = getFilteredAccountRegistrations();

  const summary = computeDailyAccounts(filteredRegistrations);
  const summaryContainer = document.getElementById('daily-summary');
  const recordsContainer = document.getElementById('daily-records');

  summaryContainer.innerHTML = '';
  recordsContainer.innerHTML = '';

  const dates = Object.keys(summary).sort((a, b) => {
    if (a === 'غير محدد') return 1;
    if (b === 'غير محدد') return -1;
    return new Date(b) - new Date(a);
  });

  if (!dates.length) {
    summaryContainer.innerHTML = `<div class="daily-summary-card"><h4>لا توجد بيانات لهذا اليوم.</h4></div>`;
    return;
  }

  const summaryGrid = document.createElement('div');
  summaryGrid.className = 'daily-summary-grid';

  // لو المستخدم حدد "من تاريخ" و/أو "إلى تاريخ"، بنعرض كارت إجمالي شامل
  // لكل الفلوس في الفترة المحددة كلها (مش مقسّم على أيام)، فوق التقسيم
  // اليومي مباشرة.
  const dateFromValue = accountDateFrom.value;
  const dateToValue = accountDateTo.value;
  if (dateFromValue || dateToValue) {
    const periodTotals = computePeriodTotals(filteredRegistrations);
    const rangeLabel = dateFromValue && dateToValue
      ? `من ${dateFromValue} إلى ${dateToValue}`
      : dateFromValue
        ? `من ${dateFromValue}`
        : `حتى ${dateToValue}`;

    const periodCard = document.createElement('div');
    periodCard.className = 'daily-summary-card period-total-card';
    periodCard.innerHTML = `
      <h4>📊 إجمالي الفترة المحددة (${rangeLabel})</h4>
      <div class="daily-summary-item"><span>عدد التسجيلات: <strong>${periodTotals.count}</strong></span></div>
      <div class="daily-summary-item"><span>إجمالي سعر الحصص: <strong>${formatCurrency(periodTotals.lessonTotal)}</strong></span></div>
      <div class="daily-summary-item"><span>إجمالي المبلغ المتبقي: <strong>${formatCurrency(periodTotals.remainingTotal)}</strong></span></div>
      <div class="daily-summary-item"><span>إجمالي المبلغ المدفوع: <strong>${formatCurrency(periodTotals.paidTotal)}</strong></span></div>
      <div class="daily-summary-item"><span>إجمالي سعر الحجز: <strong>${formatCurrency(periodTotals.bookTotal)}</strong></span></div>
      <div class="daily-summary-item"><span>إجمالي المتبقي من سعر الحجز: <strong>${formatCurrency(periodTotals.bookRemainingTotal)}</strong></span></div>
    `;
    summaryGrid.appendChild(periodCard);
  }

  dates.forEach((dateKey) => {
    const daySummary = summary[dateKey];
    const activeFilterKey = activeDailyDetailFilters[dateKey] || 'all';
    const card = document.createElement('div');
    card.className = 'daily-summary-card';
    const summaryItemsConfig = [
      { key: 'all', text: `عدد التسجيلات: <strong>${daySummary.count}</strong>` },
      { key: 'lesson', text: `إجمالي سعر الحصص: <strong>${formatCurrency(daySummary.lessonTotal)}</strong>` },
      { key: 'remaining', text: `إجمالي المبلغ المتبقي: <strong>${formatCurrency(daySummary.remainingTotal)}</strong>` },
      { key: 'paid', text: `إجمالي المبلغ المدفوع: <strong>${formatCurrency(daySummary.paidTotal)}</strong>` },
      { key: 'book', text: `إجمالي سعر الحجز: <strong>${formatCurrency(daySummary.bookTotal)}</strong>` },
      { key: 'bookRemaining', text: `إجمالي المتبقي من سعر الحجز: <strong>${formatCurrency(daySummary.bookRemainingTotal)}</strong>` },
    ];
    card.innerHTML = `
      <h4>تاريخ: ${daySummary.date}</h4>
      ${summaryItemsConfig
        .map(
          (item) => `
        <div class="daily-summary-item${activeFilterKey === item.key ? ' active' : ''}" data-date="${daySummary.date}" data-filter="${item.key}" role="button" tabindex="0" title="اضغط لعرض تفاصيل هذا الإجمالي فقط تحت">
          <span>${item.text}</span>
        </div>
      `
        )
        .join('')}
    `;
    summaryGrid.appendChild(card);

    const dayRecords = document.createElement('div');
    dayRecords.className = 'daily-record-item';
    dayRecords.dataset.date = daySummary.date;
    const sortedDayRecords = [...daySummary.records]
      .filter(DAILY_DETAIL_FILTERS[activeFilterKey].test)
      .sort((a, b) => String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ar'));

    const filterBadgeHtml = activeFilterKey !== 'all'
      ? `
        <span class="daily-filter-active-badge">
          🔎 فلتر: ${DAILY_DETAIL_FILTERS[activeFilterKey].label} — معروض ${sortedDayRecords.length} من ${daySummary.count}
          <button type="button" class="daily-filter-reset-btn" data-action="reset-daily-filter" data-date="${daySummary.date}">✖ إلغاء الفلتر</button>
        </span>
      `
      : '';

    dayRecords.innerHTML = `
      <h4>تفاصيل التسجيلات ليوم ${daySummary.date}${filterBadgeHtml}</h4>
      <div class="daily-record-list">
        ${sortedDayRecords
          .map((record) => {
            const lessonPrice = parseFloat(record.lessonPrice) || 0;
            const remainingPrice = parseFloat(record.remainingPrice) || 0;
            const bookPrice = parseFloat(record.bookPrice) || 0;
            const bookRemainingPrice = parseFloat(record.bookRemainingPrice) || 0;
            return `
              <div class="daily-record-row" data-record-id="${record.id}" role="button" tabindex="0">
                <button class="daily-record-row-whatsapp-btn" data-record-id="${record.id}" title="إرسال بيانات الطالب عبر واتساب" type="button">📱 واتساب</button>
                <button class="whatsapp-status-badge daily-record-row-status-badge ${record.whatsappSent ? 'is-sent' : 'is-not-sent'}" data-action="toggle-whatsapp-status" data-record-id="${record.id}" title="اضغط لتصحيح الحالة يدويًا لو غلط" type="button">
                  ${record.whatsappSent ? '✔ تم الإرسال' : '○ لم يتم الإرسال'}
                </button>
                <span class="daily-record-row-name">👤 <strong>${record.studentName}</strong> - كود: ${record.studentCode}</span>
                <span>الصف: ${record.classGrade || '-'} — المدرس: ${record.teacherName || '-'} — الحضور: ${record.presence || 'غير محدد'}</span>
                <span>📞 رقم الطالب: ${record.phoneNumber || '-'} | 📱 رقم ولي الأمر: ${record.guardianNumber || '-'}</span>
                <span>سعر الحصة: ${formatCurrency(lessonPrice)} | المتبقي: ${formatCurrency(remainingPrice)} | سعر الحجز: ${formatCurrency(bookPrice)} | متبقي الحجز: ${formatCurrency(bookRemainingPrice)}</span>
                <span>💳 طريقة الدفع: ${record.paymentMethod || 'غير محدد'}${record.registrationTime ? ` — ⏰ ${record.registrationTime}` : ''}</span>
                ${record.notes ? `<span class="daily-record-row-notes">📝 ${record.notes}</span>` : ''}
              </div>
            `;
          })
          .join('') || '<p class="daily-filter-empty">لا يوجد تسجيلات مطابقة لهذا الفلتر في هذا اليوم.</p>'}
      </div>
    `;
    recordsContainer.appendChild(dayRecords);
  });

  summaryContainer.appendChild(summaryGrid);
}

// الضغط على أي "سطر إجمالي" (زي "إجمالي سعر الحصص") في كارت يوم معيّن
// بيشتغل كفلتر تلقائي لنفسه: قائمة "تفاصيل التسجيلات" لنفس اليوم بس
// بتتفلتر فورًا لتعرض التسجيلات اللي فعلاً بتساهم في الإجمالي ده (يعني
// قيمتها أكبر من صفر)، وبيفضل الفلتر شغال لحد ما تضغط "✖ إلغاء الفلتر"
// أو تختار سطر تاني.
document.getElementById('daily-summary').addEventListener('click', (event) => {
  const item = event.target.closest('.daily-summary-item[data-filter]');
  if (!item) return;
  activeDailyDetailFilters[item.dataset.date] = item.dataset.filter;
  renderDailyAccounts();
  const target = document.querySelector(`.daily-record-item[data-date="${CSS.escape(item.dataset.date)}"]`);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.getElementById('daily-summary').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const item = event.target.closest('.daily-summary-item[data-filter]');
  if (!item) return;
  event.preventDefault();
  activeDailyDetailFilters[item.dataset.date] = item.dataset.filter;
  renderDailyAccounts();
});

function syncLeftPanelHeight() {
  if (!leftPanel || !rightPanel) return;

  const isStackedLayout = window.matchMedia('(max-width: 980px)').matches;
  if (isStackedLayout) {
    // على الشاشات الضيقة اللوحتين بترص فوق بعض، فمفيش داعي نساوي
    // ارتفاعها بالفورم؛ بنسيب CSS الخاص بالموبايل (max-height) يتحكم بدل كده.
    leftPanel.style.height = '';
    return;
  }

  // بنقيس الارتفاع الفعلي المرسوم لفورم التسجيل، ونطبقه بالظبط على لوحة
  // الكروت، عشان تنتهي القائمة عند نفس مستوى زرار "حفظ التسجيل" تمامًا.
  leftPanel.style.height = rightPanel.offsetHeight + 'px';
}

window.addEventListener('load', syncLeftPanelHeight);
window.addEventListener('resize', syncLeftPanelHeight);
syncLeftPanelHeight();

function getFilteredRepresentativeRecords(filterText = '', gradeFilterValue = 'all') {
  const searchType = getSelectedSearchType();

  // بدل ما نمشي على كل تاريخ كل التسجيلات (اللي بيكبر مع الوقت) في كل مرة
  // نكتب حرف في مربع البحث، بنجيب الأول "آخر سجل معروف لكل طالب" بس (نفس
  // فكرة "استدعاء آخر تسجيل بس" لتخفيف الحمل)، وبعدين كل الفلاتر (البحث،
  // الصف، المدرس، الحضور، المادة، التاريخ) بتشتغل على القائمة الصغيرة دي —
  // مش على قاعدة البيانات بالكامل.
  const familyMap = getRepresentativeRecordsMap();
  let filtered = Array.from(familyMap.values()).filter((record) => matchSearch(record, filterText, searchType));

  if (gradeFilterValue !== 'all') {
    filtered = filtered.filter(record => matchesGradeFilter(record, gradeFilterValue));
  }

  const teacherFilterValue = recordsTeacherFilter.value.trim().toLowerCase();
  if (teacherFilterValue) {
    filtered = filtered.filter(record =>
      String(record.teacherName || '').toLowerCase().includes(teacherFilterValue)
    );
  }

  const attendanceFilterValue = recordsAttendanceFilter.value;
  if (attendanceFilterValue && attendanceFilterValue !== 'all') {
    filtered = filtered.filter(record => (record.presence || '') === attendanceFilterValue);
  }

  const subjectFilterValue = recordsSubjectFilter.value;
  if (subjectFilterValue && subjectFilterValue !== 'all') {
    filtered = filtered.filter(record =>
      Array.isArray(record.subjects) && record.subjects.includes(subjectFilterValue)
    );
  }

  const dateFromValue = recordsDateFrom.value;
  if (dateFromValue) {
    filtered = filtered.filter(record => record.registrationDate && record.registrationDate >= dateFromValue);
  }

  const dateToValue = recordsDateTo.value;
  if (dateToValue) {
    filtered = filtered.filter(record => record.registrationDate && record.registrationDate <= dateToValue);
  }

  // كل عنصر في filtered دلوقتي هو أصلًا "آخر سجل" لطالب مختلف (المصدر
  // نفسه familyMap فيه سجل واحد بس لكل rootId)، فمحتاجينش أي تجميع إضافي.
  const representativeRecords = filtered;
  // ترتيب أبجدي ثابت باسم الطالب (وليس بترتيب آخر تعديل)، عشان مكان كل
  // طالب في القائمة يفضل ثابت حتى بعد تعديل أو حذف كروت تانية.
  representativeRecords.sort((a, b) =>
    String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ar')
  );

  const hasActiveFilters = Boolean(
    filterText || gradeFilterValue !== 'all' || teacherFilterValue ||
    (attendanceFilterValue && attendanceFilterValue !== 'all') ||
    (subjectFilterValue && subjectFilterValue !== 'all') ||
    dateFromValue || dateToValue
  );

  return { representativeRecords, hasActiveFilters };
}

function renderRegistrations(filterText = '', gradeFilterValue = 'all') {
  recordsList.innerHTML = '';
  const { representativeRecords, hasActiveFilters } = getFilteredRepresentativeRecords(filterText, gradeFilterValue);

  if (!representativeRecords.length) {
    recordsEmpty.style.display = 'block';
    recordsEmpty.textContent = hasActiveFilters ? 'لا توجد نتائج تبحث عنها.' : 'لا يوجد بيانات مسجلة حتى الآن.';
    renderDailyAccounts();
    return;
  }

  recordsEmpty.style.display = 'none';

  representativeRecords.forEach((record) => {
    const card = document.createElement('div');
    card.className = 'record-card';

    const image = document.createElement('img');
    image.className = 'card-image';
    if (record.photoDataUrl) {
      image.src = record.photoDataUrl;
      image.alt = record.studentName;
    } else {
      // مفيش صورة مرفوعة: نعرض أيقونة افتراضية بدل ما يظهر اسم الطالب
      // كنص بديل داخل مربع الصورة المكسور (مشكلة كانت بتحصل مع alt + src فاضي).
      image.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="16" fill="#e2e8f0"/><circle cx="36" cy="28" r="12" fill="#94a3b8"/><path d="M14 60c2-14 14-20 22-20s20 6 22 20" fill="#94a3b8"/></svg>'
      );
      image.alt = '';
      image.style.background = '#e2e8f0';
    }

    const info = document.createElement('div');
    info.className = 'card-info';
    const versionCount = getRecordVersions(record).length;
    const versionsBadge = versionCount > 1
      ? `<span class="card-label">🗂️ عدد النسخ</span><span>${versionCount} (اضغط لعرض السجل)</span>`
      : '';
    info.innerHTML = `
      <div class="card-name-row">
        <strong class="card-student-name">${record.studentName}</strong>
        <div class="attendance-buttons">
          <button type="button" class="attendance-btn present-btn" data-id="${record.id}">✅ حاضر</button>
          <button type="button" class="attendance-btn absent-btn" data-id="${record.id}">❌ غائب</button>
          <button type="button" class="attendance-btn renew-btn" data-id="${record.id}">🔄 تجديد الاشتراك</button>
        </div>
      </div>
      <button type="button" class="whatsapp-status-badge ${record.whatsappSent ? 'is-sent' : 'is-not-sent'}" data-action="toggle-whatsapp-status" data-id="${record.id}" title="اضغط لتصحيح الحالة يدويًا لو غلط">
        ${record.whatsappSent ? '✔ تم الإرسال' : '○ لم يتم الإرسال'}
      </button>
      <div class="attendance-price-panel" data-panel-for="${record.id}" style="display: none;">
        <span class="attendance-panel-label">سعر الحصة النهاردة:</span>
        <div class="attendance-price-options">
          <button type="button" class="price-chip" data-amount="25">25</button>
          <button type="button" class="price-chip" data-amount="30">30</button>
          <button type="button" class="price-chip" data-amount="40">40</button>
          <button type="button" class="price-chip" data-amount="50">50</button>
          <button type="button" class="price-chip" data-amount="60">60</button>
          <button type="button" class="price-chip" data-amount="0">0</button>
        </div>
        <input type="number" class="price-custom-input" min="0" placeholder="سعر تاني (اكتبه هنا)" step="0.01"/>
        <button type="button" class="attendance-save-btn" data-id="${record.id}" disabled="">حفظ</button>
      </div>
      <div class="renewal-panel" data-renew-panel-for="${record.id}" style="display: none;">
        <span class="attendance-panel-label">🔄 تجديد الاشتراك — سعر الحجز:</span>
        <input type="number" class="renewal-price-input" min="0" step="0.01" placeholder="اكتب سعر الحجز"/>
        <button type="button" class="renewal-save-btn" data-id="${record.id}">حفظ وإرسال واتساب</button>
      </div>
      <span class="card-subject">📚 ${formatSubjects(record.subjects)}</span>
      <span class="card-label">كود الطالب</span>
      <span>${record.studentCode}</span>
      <span class="card-label">التاريخ</span>
      <span>${record.registrationDate}${record.registrationTime ? ` — ⏰ ${record.registrationTime}` : ''}</span>
      ${versionsBadge}
    `;

    const actions = document.createElement('div');
    actions.className = 'record-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'edit-button';
    editBtn.textContent = 'تعديل';
    editBtn.dataset.id = record.id;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-button';
    deleteBtn.textContent = 'حذف';
    deleteBtn.dataset.id = record.id;

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(image);
    card.appendChild(info);
    card.appendChild(actions);
    card.dataset.recordId = record.id;

    recordsList.appendChild(card);
  });
  renderDailyAccounts();
}

function clearForm() {
  form.reset();
  currentEditedId = null;
  editingIdInput.value = '';
  currentPhotoDataUrl = null;
  photoInput.value = '';
  studentCodeInput.value = generateStudentCode();
  registrationDateInput.value = '';
  updateDayName();
  cancelEditButton.style.display = 'none';
  previewImage.style.display = 'none';
  previewText.style.display = 'block';
  teacherNameSelect.value = '';
  teacherInput.value = '';
  teacherInput.style.display = 'none';
}

function handleEditClick(event) {
  const id = event.currentTarget.dataset.id;
  loadRecordForEdit(id);
}

function loadRecordForEdit(id) {
  const record = registrations.find((item) => item.id === id);
  if (!record) return;

  editingIdInput.value = record.id;
  currentEditedId = record.id;
  currentPhotoDataUrl = record.photoDataUrl || null;
  form.studentName.value = record.studentName;
  form.studentCode.value = record.studentCode;
  form.phoneNumber.value = record.phoneNumber;
  form.guardianNumber.value = record.guardianNumber;
  form.paymentMethod.value = record.paymentMethod || '';
  form.address.value = record.address;
  form.classGrade.value = record.classGrade;
  // عند فتح السجل للتعديل، يتم تعبئة التاريخ افتراضيًا بتاريخ اليوم
  // (لأن أي تعديل يُحفظ كتسجيل إضافي جديد). يمكن للمستخدم تغييره يدويًا
  // لأي تاريخ آخر، وفي هذه الحالة سيتم الحفظ بالتاريخ الذي تم اختياره يدويًا.
  form.registrationDate.value = getTodayDateString();
  updateDayName();
  syncTeacherSelectFromValue(record.teacherName);
  form.roomNumber.value = record.roomNumber || '';
  // خانات الفلوس بتتفتح صفر دايمًا عند الضغط على "تعديل"، لأن كل تعديل
  // بيتحفظ كتسجيل/دفعة جديدة منفصلة (مش تعديل على المبالغ القديمة).
  // النسخة القديمة نفسها بمبالغها الأصلية بتفضل محفوظة زي ما هي في السجل
  // ومتاحة من سجل النسخ جوه الكارت.
  form.lessonPrice.value = 0;
  form.remainingPrice.value = 0;
  form.bookPrice.value = 0;
  form.bookRemainingPrice.value = 0;
  form.presence.value = record.presence || '';
  // لو الطالب عنده مادة اتشالت من القائمة، نرجّع خانتها مؤقتًا عشان متضيعش في الحفظ.
  (record.subjects || []).forEach((name) => ensureSubjectCheckbox(name));
  form.querySelectorAll('input[name="subjects"]').forEach((checkbox) => {
    checkbox.checked = (record.subjects || []).includes(checkbox.value);
  });

  if (record.photoDataUrl) {
    previewImage.src = record.photoDataUrl;
    previewImage.style.display = 'block';
    previewText.style.display = 'none';
  } else {
    previewImage.style.display = 'none';
    previewText.style.display = 'block';
  }

  cancelEditButton.style.display = 'block';
  resultBox.style.display = 'none';
}

async function deleteRecord(id) {
  try {
    await deleteRecordFromFirestore(id);
    // renderRegistrations سيتم استدعاؤها تلقائيًا عبر onSnapshot
    if (currentEditedId === id) {
      clearForm();
    }
  } catch (error) {
    console.error(error);
    alert('حدث خطأ أثناء الحذف. حاول مرة أخرى.');
  }
}

async function deleteRecordVersion(id) {
  const wasCurrent = currentModalRecord?.id === id;
  const familyBeforeDelete = currentModalRecord ? getRecordVersions(currentModalRecord) : [];

  try {
    await deleteRecordFromFirestore(id);
  } catch (error) {
    console.error(error);
    alert('حدث خطأ أثناء حذف هذه النسخة. حاول مرة أخرى.');
    return;
  }

  if (currentEditedId === id) {
    clearForm();
  }

  if (!currentModalRecord) return;

  if (wasCurrent) {
    const remaining = familyBeforeDelete.filter((item) => item.id !== id);
    if (remaining.length) {
      // القائمة مرتبة تصاعديًا بالتاريخ، فآخر عنصر هو الأحدث
      openRecordModal(remaining[remaining.length - 1]);
    } else {
      closeRecordModal();
    }
  } else {
    // النسخة المعروضة حاليًا لسه موجودة، بس لازم نحدث القائمة عشان النسخة
    // المحذوفة تختفي من سجل النسخ.
    openRecordModal(currentModalRecord);
  }
}

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) {
    currentPhotoDataUrl = null;
    previewImage.style.display = 'none';
    previewText.textContent = 'لم يتم اختيار صورة بعد';
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    currentPhotoDataUrl = reader.result;
    previewImage.src = currentPhotoDataUrl;
    previewImage.style.display = 'block';
    previewText.style.display = 'none';
  };
  reader.readAsDataURL(file);
});

// حقول "الهوية" اللي تعديلها لوحدها بيحدّث نفس السجل مباشرة من غير ما يعمل
// تسجيل/نسخة جديدة. من دلوقتي: الحقل الوحيد اللي تغييره بيعمل نسخة/تسجيل
// جديد هو "الحضور" (حاضر/غائب/تسجل جديد/تجديد اشتراك)، عشان نحافظ على
// تاريخ الحضور يوم بيوم. أي حقل تاني (الاسم، الهاتف، الصف، المدرس، الأسعار،
// العنوان، رقم ولي الأمر، طريقة الدفع، رقم القاعة، المواد) اتغييره بيحدّث
// نفس السجل الحالي مباشرة من غير ما يضاعف عدد المستندات في قاعدة البيانات.
const IDENTITY_ONLY_FIELDS = ['studentName', 'phoneNumber', 'classGrade', 'teacherName', 'address', 'guardianNumber', 'paymentMethod', 'roomNumber', 'subjects', 'lessonPrice', 'remainingPrice', 'bookPrice', 'bookRemainingPrice'];

function findDuplicateDateSibling(rootId, dateStr, excludeId) {
  if (!dateStr) return null;
  return registrations.find((item) =>
    item.id !== excludeId &&
    resolveRecordRootId(item) === rootId &&
    (item.registrationDate || '') === dateStr
  );
}

// نافذة اختيار طريقة حفظ التعديل: نفس التسجيل أو تسجيل إضافي جديد.
function askEditMode(existingRecord) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'edit-mode-overlay';
    overlay.innerHTML = `
      <div class="edit-mode-panel" role="dialog" aria-modal="true">
        <h3>✏️ إزاي تحب تحفظ التعديل؟</h3>
        <p>الطالب: <strong></strong> — تسجيل بتاريخ <strong class="em-date"></strong></p>
        <button type="button" class="em-btn em-same" data-mode="same">
          <span class="em-title">📝 تعديل نفس التسجيل</span>
          <span class="em-sub">التعديل يتحفظ على نفس السجل ومن غير سجل جديد</span>
        </button>
        <button type="button" class="em-btn em-new" data-mode="new">
          <span class="em-title">➕ تسجيل إضافي جديد</span>
          <span class="em-sub">التعديل يتحفظ كتسجيل جديد جوه كارت الطالب، والسجل الأصلي يفضل زي ما هو</span>
        </button>
        <button type="button" class="em-btn em-cancel" data-mode="cancel">إلغاء — رجوع للنموذج</button>
      </div>`;
    overlay.querySelector('strong').textContent = existingRecord.studentName || '';
    overlay.querySelector('.em-date').textContent = existingRecord.registrationDate || '';
    const finish = (mode) => {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(mode);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); finish('cancel'); }
    };
    overlay.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-mode]');
      if (btn) finish(btn.dataset.mode);
      else if (event.target === overlay) finish('cancel');
    });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    overlay.querySelector('.em-same').focus();
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

  try {
    const formData = new FormData(form);
    const subjects = formData.getAll('subjects');
    const editingId = currentEditedId || editingIdInput.value;

    const existingRecord = registrations.find((item) => item.id === editingId);
    const photoName = photoInput.files[0]?.name || existingRecord?.photoName || 'لم يتم اختيار صورة';
    const photoDataUrl = currentPhotoDataUrl || existingRecord?.photoDataUrl || null;
    const isEditingExisting = Boolean(editingId && existingRecord);

    const submittedSubjects = subjects;
    const sameArray = (a, b) => JSON.stringify([...(a || [])].sort()) === JSON.stringify([...(b || [])].sort());

    // خانات الفلوس بتتفتح صفر افتراضيًا عند التعديل (مش قيمة السجل القديم)،
    // فبنعتبرها "المستخدم دخل رقم جديد فعلاً" بس لو دخل رقم أكبر من صفر
    // بنفسه؛ لو سابها صفر (يعني متلمسهاش) بنحافظ على القيمة الأصلية.
    const lessonPriceRaw = parseFloat(formData.get('lessonPrice'));
    const remainingPriceRaw = parseFloat(formData.get('remainingPrice'));
    const bookPriceRaw = parseFloat(formData.get('bookPrice'));
    const bookRemainingPriceRaw = parseFloat(formData.get('bookRemainingPrice'));
    const resolvedLessonPrice = lessonPriceRaw ? formData.get('lessonPrice') : existingRecord?.lessonPrice;
    const resolvedRemainingPrice = remainingPriceRaw ? formData.get('remainingPrice') : existingRecord?.remainingPrice;
    const resolvedBookPrice = bookPriceRaw ? formData.get('bookPrice') : existingRecord?.bookPrice;
    const resolvedBookRemainingPrice = bookRemainingPriceRaw ? formData.get('bookRemainingPrice') : existingRecord?.bookRemainingPrice;

    // عند تعديل سجل موجود: المستخدم هو اللي يقرر — يعدّل نفس التسجيل،
    // أو يحفظ التعديل كتسجيل إضافي جديد جوه كارت الطالب.
    let editMode = 'new';
    if (isEditingExisting) {
      editMode = await askEditMode(existingRecord);
      if (editMode === 'cancel') {
        return;
      }
    }

    if (isEditingExisting && editMode === 'same') {
      const newDate = formData.get('registrationDate') || existingRecord.registrationDate;
      const rootForCheck = resolveRecordRootId(existingRecord);
      // قاعدة التسجيل مرة واحدة في اليوم عند نفس المدرس لسه سارية.
      const clash = findDuplicateDateSibling(rootForCheck, newDate, existingRecord.id);
      if (clash) {
        alert(
          `⛔ تم رفض التعديل: الطالب "${formData.get('studentName')}" مسجّل بالفعل بتاريخ ${newDate} مع نفس المدرس بحالة "${clash.renewal ? 'تجديد اشتراك' : (clash.presence || 'غير محدد')}".\n\nلا يمكن تسجيل الطالب أكتر من مرة في نفس اليوم عند نفس المدرس.`
        );
        resultBox.textContent = 'تم رفض التعديل: الطالب مسجّل بالفعل في التاريخ ده.';
        resultBox.style.display = 'block';
        return;
      }
      const updatedRecord = {
        ...existingRecord,
        studentName: formData.get('studentName'),
        phoneNumber: formData.get('phoneNumber'),
        classGrade: formData.get('classGrade'),
        teacherName: formData.get('teacherName'),
        studentCode: formData.get('studentCode') || existingRecord.studentCode,
        address: formData.get('address'),
        guardianNumber: formData.get('guardianNumber'),
        paymentMethod: formData.get('paymentMethod') || '',
        roomNumber: formData.get('roomNumber'),
        registrationDate: newDate,
        presence: formData.get('presence') || existingRecord.presence || 'غير محدد',
        subjects: submittedSubjects,
        lessonPrice: resolvedLessonPrice,
        remainingPrice: resolvedRemainingPrice,
        bookPrice: resolvedBookPrice,
        bookRemainingPrice: resolvedBookRemainingPrice,
        photoName,
        photoDataUrl,
      };
      await saveRecordToFirestore(updatedRecord);
      resultBox.textContent = 'تم تعديل نفس التسجيل (من غير إنشاء تسجيل جديد).';
      resultBox.style.display = 'block';
      clearForm();
      return;
    }

    // من هنا: إما تسجيل جديد بالكامل، أو تعديل بيانات غير الهوية على سجل
    // موجود → في الحالتين ده بيتحفظ كتسجيل/نسخة إضافية جديدة.
    const newRecordId = isEditingExisting ? generateId() : (editingId || generateId());
    const rootId = isEditingExisting
      ? resolveRecordRootId(existingRecord)
      : (existingRecord?.rootId || newRecordId);

    const data = {
      id: newRecordId,
      studentName: formData.get('studentName'),
      studentCode: formData.get('studentCode'),
      phoneNumber: formData.get('phoneNumber'),
      guardianNumber: formData.get('guardianNumber'),
      paymentMethod: formData.get('paymentMethod') || '',
      address: formData.get('address'),
      classGrade: formData.get('classGrade'),
      registrationDate: formData.get('registrationDate'),
      registrationTime: getCurrentTimeString(),
      lessonPrice: formData.get('lessonPrice'),
      remainingPrice: formData.get('remainingPrice'),
      bookPrice: formData.get('bookPrice'),
      bookRemainingPrice: formData.get('bookRemainingPrice') || '0',
      teacherName: formData.get('teacherName'),
      roomNumber: formData.get('roomNumber'),
      presence: formData.get('presence') || 'غير محدد',
      subjects,
      photoName,
      photoDataUrl,
      parentId: isEditingExisting ? editingId : (existingRecord?.parentId || null),
      rootId,
    };

    if (isEditingExisting) {
      // نفس قاعدة منع التكرار: ممنوع يتسجل نفس الطالب (نفس كوده مع نفس
      // المدرس) أكتر من مرة في نفس اليوم — رفض تام من غير تجاوز.
      const duplicate = findDuplicateDateSibling(rootId, data.registrationDate, null);
      if (duplicate) {
        alert(
          `⛔ تم رفض الحفظ: الطالب "${data.studentName}" (كود: ${data.studentCode || '-'}) مسجّل بالفعل بتاريخ ${data.registrationDate} مع المدرس "${data.teacherName || '-'}" بحالة "${duplicate.presence || 'غير محدد'}".\n\nلا يمكن تسجيل نفس الطالب أكتر من مرة في نفس اليوم. عدّل السجل الموجود بدل ما تنشئ تسجيل جديد.`
        );
        resultBox.textContent = 'تم رفض الحفظ: الطالب مسجّل بالفعل في نفس اليوم.';
        resultBox.style.display = 'block';
        return;
      }
    }

    await saveRecordToFirestore(data);

    if (editingId) {
      resultBox.textContent = `تم حفظ التعديل كتسجيل إضافي جديد بتاريخ (${data.registrationDate})، والسجل الأصلي محفوظ كما هو.`;
    } else {
      resultBox.textContent = 'تم حفظ التسجيل بنجاح.';
    }

    resultBox.style.display = 'block';
    clearForm();
  } catch (error) {
    console.error(error);
    resultBox.textContent = 'حدث خطأ أثناء الحفظ. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.';
    resultBox.style.display = 'block';
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});

cancelEditButton.addEventListener('click', () => {
  clearForm();
});

const searchTypePlaceholders = {
  name: 'ابحث بالاسم',
  code: 'ابحث بكود الطالب',
  phone: 'ابحث برقم الهاتف',
};

function updateSearchPlaceholder() {
  const type = getSelectedSearchType();
  searchInput.placeholder = searchTypePlaceholders[type] || 'ابحث';
}

updateSearchPlaceholder();

searchTypeInputs.forEach((input) => {
  input.addEventListener('change', () => {
    updateSearchPlaceholder();
    renderRegistrations(searchInput.value, gradeFilter.value);
  });
});

searchInput.addEventListener('input', () => renderRegistrations(searchInput.value, gradeFilter.value));
modalCloseBtn.addEventListener('click', closeRecordModal);
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    closeRecordModal();
  }
});

versionModalCloseBtn.addEventListener('click', closeVersionPopup);
versionModalOverlay.addEventListener('click', (event) => {
  if (event.target === versionModalOverlay) {
    closeVersionPopup();
  }
});

function handleCardActionClick(event, record) {
  const editBtn = event.target.closest('[data-action="edit"]');
  if (editBtn && record) {
    closeVersionPopup();
    closeRecordModal();
    loadRecordForEdit(record.id);
    return true;
  }

  const whatsappBtn = event.target.closest('[data-action="whatsapp"]');
  if (whatsappBtn && record) {
    sendStudentDataToWhatsapp(record);
    return true;
  }

  const deleteBtn = event.target.closest('[data-action="delete"]');
  if (deleteBtn && record) {
    if (confirm(`هل تريد حذف تسجيل "${record.studentName}" فعلاً؟ لا يمكن التراجع بعد الحذف.`)) {
      const wasInVersionPopup = Boolean(currentVersionPopupRecord) && currentVersionPopupRecord.id === record.id;
      deleteRecordVersion(record.id);
      if (wasInVersionPopup) closeVersionPopup();
    }
    return true;
  }

  return false;
}

modalBody.addEventListener('click', (event) => {
  const versionDeleteBtn = event.target.closest('.version-delete-button');
  if (versionDeleteBtn) {
    const versionId = versionDeleteBtn.dataset.versionId;
    if (confirm('هل تريد مسح هذه النسخة فعلاً؟ لا يمكن التراجع بعد الحذف.')) {
      deleteRecordVersion(versionId);
    }
    return;
  }

  const versionBtn = event.target.closest('.version-view-button');
  if (versionBtn) {
    const versionRecord = registrations.find((item) => item.id === versionBtn.dataset.versionId);
    if (versionRecord) openVersionPopup(versionRecord);
    return;
  }

  handleCardActionClick(event, currentModalRecord);
});

versionModalBody.addEventListener('click', (event) => {
  handleCardActionClick(event, currentVersionPopupRecord);
});
registrationDateInput.addEventListener('change', updateDayName);
openAccountsButton.addEventListener('click', () => {
  drawerOverlay.classList.add('active');
  renderDailyAccounts();
});
drawerCloseButton.addEventListener('click', () => {
  drawerOverlay.classList.remove('active');
});
drawerOverlay.addEventListener('click', (event) => {
  if (event.target === drawerOverlay) {
    drawerOverlay.classList.remove('active');
  }
});
const SCHEDULE_DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const SCHEDULE_PRICE_LABELS = ['أولى', 'ثانية', 'ثالثة', 'رابعة', 'خامسة', 'سادسة'];

function getSchedulePriceColumnCount(table) {
  // عدد أعمدة "سعر الحجز" يختلف حسب القسم (ابتدائي/كورسات = 6 صفوف، اعدادي/ثانوي = 3 صفوف فقط)
  // بيتم تحديده ديناميكيًا من عدد أعمدة الجدول (colspan) بدل الافتراض الثابت 6
  const priceHeaderTh = table.querySelector('thead tr:first-child th:nth-child(3)');
  const colspan = Number(priceHeaderTh?.getAttribute('colspan')) || 6;
  return colspan;
}

function getScheduleSectionTables() {
  return Array.from(document.querySelectorAll('.schedule-section')).map((section) => ({
    title: section.querySelector('h3')?.textContent.trim() || '',
    table: section.querySelector('table'),
  }));
}

function getTeacherNamesForSection(sectionIndex) {
  const table = getScheduleSectionTables()[sectionIndex]?.table;
  if (!table) return [];
  const names = new Set();
  table.querySelectorAll('tbody tr').forEach((row) => {
    const nameInput = row.querySelector('td:nth-child(1) input');
    const value = nameInput?.value.trim();
    if (value) names.add(value);
  });
  return Array.from(names);
}

function getGradeNamesForSection(sectionIndex) {
  const table = getScheduleSectionTables()[sectionIndex]?.table;
  if (!table) return [];
  const firstRow = table.querySelector('tbody tr');
  if (!firstRow) return [];
  const priceColumnCount = getSchedulePriceColumnCount(table);
  const firstDayCell = firstRow.querySelectorAll('td')[2 + priceColumnCount];
  if (!firstDayCell) return [];
  const grades = [];
  firstDayCell.querySelectorAll('.grade-checkboxes label').forEach((label) => {
    const checkbox = label.querySelector('input[type="checkbox"]');
    const gradeText = label.textContent.trim();
    if (checkbox && gradeText && !grades.includes(gradeText)) {
      grades.push(gradeText);
    }
  });
  return grades;
}

function populateScheduleTeacherSelect() {
  const sectionIndex = Number(scheduleSendSection.value);
  const teachers = getTeacherNamesForSection(sectionIndex);
  scheduleSendTeacher.innerHTML = '<option value="">اختر المدرس</option>' +
    teachers.map((name) => `<option value="${name}">${name}</option>`).join('');

  const grades = getGradeNamesForSection(sectionIndex);
  scheduleSendGrade.innerHTML = '<option value="">كل الصفوف</option>' +
    grades.map((name) => `<option value="${name}">${name}</option>`).join('');
}

function collectTeacherScheduleRows(sectionIndex, teacherName, gradeFilter = '') {
  const table = getScheduleSectionTables()[sectionIndex]?.table;
  if (!table) return [];

  const priceColumnCount = getSchedulePriceColumnCount(table);
  const targetName = teacherName.trim().toLowerCase();
  const rows = [];

  table.querySelectorAll('tbody tr').forEach((row) => {
    const cells = row.querySelectorAll('td');
    const rowName = (cells[0]?.querySelector('input')?.value || '').trim();
    if (rowName.toLowerCase() !== targetName) return;

    const subject = cells[1]?.querySelector('input')?.value.trim() || '-';

    const prices = [];
    for (let i = 0; i < priceColumnCount; i += 1) {
      const value = cells[2 + i]?.querySelector('input')?.value.trim();
      if (value) prices.push(`${SCHEDULE_PRICE_LABELS[i]}: ${value}`);
    }

    const days = [];
    for (let d = 0; d < 7; d += 1) {
      const dayCell = cells[2 + priceColumnCount + d];
      if (!dayCell) continue;
      const entries = [];
      dayCell.querySelectorAll('.grade-checkboxes label').forEach((label) => {
        const checkbox = label.querySelector('input[type="checkbox"]');
        const gradeText = label.textContent.trim();
        const timeValue = label.querySelector('.schedule-time-input')?.value.trim();

        if (gradeFilter && gradeText !== gradeFilter) return;
        // نعرض اليوم لو الصف متأشر عليه، أو لو فيه توقيت مكتوب حتى لو نسي حد يحدد المربع
        if (!checkbox?.checked && !timeValue) return;

        entries.push(timeValue ? `${gradeText} (${timeValue})` : gradeText);
      });
      if (entries.length) {
        days.push(`${SCHEDULE_DAY_NAMES[d]}: ${entries.join('، ')}`);
      }
    }

    rows.push({ subject, prices, days });
  });

  return rows;
}


// ==========================================================
// حفظ بيانات جدول الحجز (Firestore) — قبل كده كانت خانات السعر/التوقيت/الصفوف
// في جدول الحجز مالهاش أي حفظ خالص، أي بيانات بتتكتب فيها كانت بتتفقد
// بمجرد عمل refresh للصفحة لأنها كانت عايشة في المتصفح بس. دلوقتي بتتخزن
// في Firestore وترجع تلقائيًا مع أي فتح للصفحة أو من أي جهاز.
// ==========================================================
const SCHEDULE_STATE_DOC_REF = doc(db, 'app_state', 'schedule');
let suppressScheduleAutoSave = false;

function serializeScheduleState() {
  const sections = getScheduleSectionTables().map(({ table }) => {
    if (!table) return { rows: [] };
    const priceColumnCount = getSchedulePriceColumnCount(table);
    const rows = Array.from(table.querySelectorAll('tbody tr')).map((row) => {
      const cells = row.querySelectorAll('td');
      const teacherName = cells[0]?.querySelector('input')?.value ?? '';
      const subject = cells[1]?.querySelector('input')?.value ?? '';

      const prices = [];
      for (let i = 0; i < priceColumnCount; i += 1) {
        prices.push(cells[2 + i]?.querySelector('input')?.value ?? '');
      }

      const days = [];
      for (let d = 0; d < 7; d += 1) {
        const dayCell = cells[2 + priceColumnCount + d];
        const grades = [];
        dayCell?.querySelectorAll('.grade-checkboxes label').forEach((label) => {
          const checkbox = label.querySelector('input[type="checkbox"]');
          const timeInput = label.querySelector('.schedule-time-input');
          grades.push({ checked: !!checkbox?.checked, time: timeInput?.value ?? '' });
        });
        // ملحوظة: Firestore مش بيقبل array جوه array مباشرة، فبنلف الـ grades
        // جوه object ({ grades }) بدل ما نحطها كـ array مباشر داخل days.
        days.push({ grades });
      }

      return { teacherName, subject, prices, days };
    });
    return { rows };
  });
  return { sections, updatedAt: Date.now() };
}

function applyScheduleState(state) {
  if (!state || !Array.isArray(state.sections)) return;
  const tables = getScheduleSectionTables();

  state.sections.forEach((sectionState, sectionIndex) => {
    const table = tables[sectionIndex]?.table;
    if (!table || !sectionState?.rows) return;

    const priceColumnCount = getSchedulePriceColumnCount(table);
    const rows = table.querySelectorAll('tbody tr');

    sectionState.rows.forEach((rowState, rowIndex) => {
      const row = rows[rowIndex];
      if (!row) return;
      const cells = row.querySelectorAll('td');

      if (rowState.teacherName !== undefined) {
        const teacherInput = cells[0]?.querySelector('input');
        if (teacherInput) teacherInput.value = rowState.teacherName;
      }
      if (rowState.subject !== undefined) {
        const subjectInput = cells[1]?.querySelector('input');
        if (subjectInput) subjectInput.value = rowState.subject;
      }

      (rowState.prices || []).forEach((value, i) => {
        const priceInput = cells[2 + i]?.querySelector('input');
        if (priceInput) priceInput.value = value ?? '';
      });

      (rowState.days || []).forEach((dayEntry, d) => {
        const dayCell = cells[2 + priceColumnCount + d];
        if (!dayCell) return;
        const gradeStates = dayEntry?.grades || [];
        const labels = dayCell.querySelectorAll('.grade-checkboxes label');
        gradeStates.forEach((gradeState, gradeIndex) => {
          const label = labels[gradeIndex];
          if (!label) return;
          const checkbox = label.querySelector('input[type="checkbox"]');
          const timeInput = label.querySelector('.schedule-time-input');
          if (checkbox) checkbox.checked = !!gradeState.checked;
          if (timeInput) timeInput.value = gradeState.time ?? '';
        });
      });
    });
  });
}

let scheduleSaveTimeoutId = null;
let scheduleErrorAlertShown = false;
function warnScheduleErrorOnce(messageText) {
  if (scheduleErrorAlertShown) return;
  scheduleErrorAlertShown = true;
  alert(messageText);
}

function queueScheduleAutoSave() {
  if (suppressScheduleAutoSave) return;
  clearTimeout(scheduleSaveTimeoutId);
  scheduleSaveTimeoutId = setTimeout(async () => {
    try {
      await setDoc(SCHEDULE_STATE_DOC_REF, serializeScheduleState());
    } catch (error) {
      console.error('تعذر حفظ بيانات جدول الحجز:', error);
      warnScheduleErrorOnce('⚠️ تعذر حفظ بيانات جدول الحجز! تأكد من صلاحيات Firestore (app_state) أو من الاتصال بالإنترنت، وإلا هتضيع البيانات اللي بتدخلها عند تحديث الصفحة.');
    }
  }, 600);
}

onSnapshot(SCHEDULE_STATE_DOC_REF, (snap) => {
  // نتجاهل الصدى المحلي لتحديثاتنا احنا (لسه بيتكتب على السيرفر) عشان
  // منقاطعش المستخدم وهو بيكتب في خانة السعر/التوقيت.
  if (snap.metadata.hasPendingWrites) return;
  if (snap.exists()) {
    suppressScheduleAutoSave = true;
    applyScheduleState(snap.data());
    suppressScheduleAutoSave = false;
  }
}, (error) => {
  console.error('خطأ في تحميل بيانات جدول الحجز:', error);
  warnScheduleErrorOnce('⚠️ تعذر تحميل بيانات جدول الحجز المحفوظة! تأكد من صلاحيات Firestore (app_state) أو من الاتصال بالإنترنت.');
});

const scheduleSectionsContainer = document.querySelector('.schedule-sections');
if (scheduleSectionsContainer) {
  scheduleSectionsContainer.addEventListener('input', queueScheduleAutoSave);
  scheduleSectionsContainer.addEventListener('change', queueScheduleAutoSave);
}

function sendTeacherScheduleWhatsapp() {
  const sectionIndex = Number(scheduleSendSection.value);
  const sectionLabel = getScheduleSectionTables()[sectionIndex]?.title || '';
  const teacherNames = Array.from(scheduleSendTeacher.selectedOptions)
    .map((option) => option.value)
    .filter(Boolean);
  const gradeFilter = scheduleSendGrade.value;
  const phoneRaw = scheduleSendWhatsappNumber.value.trim();

  if (!teacherNames.length) {
    alert('يرجى اختيار مدرس واحد على الأقل (تقدر تختار أكتر من مدرس بالضغط مع Ctrl أو Cmd).');
    return;
  }
  if (!phoneRaw) {
    alert('يرجى إدخال رقم الواتساب.');
    return;
  }

  const teacherBlocks = [];
  const missingTeachers = [];

  teacherNames.forEach((teacherName) => {
    const rows = collectTeacherScheduleRows(sectionIndex, teacherName, gradeFilter);
    if (!rows.length) {
      missingTeachers.push(teacherName);
      return;
    }

    let block = `👨‍🏫 *${teacherName}*\n`;
    rows.forEach((row, index) => {
      block += `📖 المادة: ${row.subject}\n`;
      if (row.prices.length) {
        block += `💰 أسعار الحجز: ${row.prices.join(' | ')}\n`;
      }
      if (row.days.length) {
        block += `🗓️ المواعيد:\n${row.days.map((d) => `   • ${d}`).join('\n')}\n`;
      }
      if (index < rows.length - 1) block += '\n';
    });
    teacherBlocks.push(block);
  });

  if (!teacherBlocks.length) {
    alert('لا يوجد جدول مسجل لأي من المدرسين المختارين (أو لهذا الصف الدراسي) حاليًا. تأكد من ملء بياناتهم في الجدول أولاً.');
    return;
  }

  let message = `*جدول حجز - ${sectionLabel}*\n`;
  if (gradeFilter) {
    message += `🎓 الصف الدراسي: ${gradeFilter}\n`;
  }
  message += `\n${teacherBlocks.join('\n---\n\n')}`;
  if (missingTeachers.length) {
    message += `\n\n⚠️ لا يوجد جدول لـ: ${missingTeachers.join('، ')}`;
  }
  message += `\n\n---\n${WHATSAPP_REPLY_REMINDER_TEXT}\nتم الإرسال من نظام أكاديمية Full Mark`;

  const phoneDigits = phoneRaw.replace(/\D/g, '');
  let formattedPhone = phoneDigits;
  if (phoneDigits.startsWith('0')) {
    formattedPhone = '20' + phoneDigits.substring(1);
  } else if (!phoneDigits.startsWith('20')) {
    formattedPhone = '20' + phoneDigits;
  }

  const url = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

openScheduleButton.addEventListener('click', () => {
  scheduleOverlay.classList.add('active');
  populateScheduleTeacherSelect();
});
scheduleSendSection.addEventListener('change', populateScheduleTeacherSelect);
scheduleSendButton.addEventListener('click', sendTeacherScheduleWhatsapp);
scheduleCloseButton.addEventListener('click', () => {
  scheduleOverlay.classList.remove('active');
});
scheduleOverlay.addEventListener('click', (event) => {
  if (event.target === scheduleOverlay) {
    scheduleOverlay.classList.remove('active');
  }
});
accountDateFrom.addEventListener('change', renderDailyAccounts);
accountDateTo.addEventListener('change', renderDailyAccounts);
accountStudentFilter.addEventListener('input', renderDailyAccounts);
accountTeacherFilter.addEventListener('input', renderDailyAccounts);
accountAttendanceFilter.addEventListener('change', renderDailyAccounts);
accountWhatsappStatusFilter.addEventListener('change', renderDailyAccounts);

/* =====================================================================
   أداة "تنظيف السجلات القديمة": حذف جماعي لكل التسجيلات (حضور/غياب/
   تسجيل جديد/تجديد اشتراك...) في فترة تاريخ محددة بضغطة زر واحدة، لتقليل
   حجم قاعدة البيانات وتسريع السيستم. العملية نهائية بعد التأكيد.
   ===================================================================== */
const cleanupToolToggle = document.getElementById('cleanup-tool-toggle');
const cleanupToolBody = document.getElementById('cleanup-tool-body');
const cleanupDateFrom = document.getElementById('cleanup-date-from');
const cleanupDateTo = document.getElementById('cleanup-date-to');
const cleanupPreview = document.getElementById('cleanup-preview');
const cleanupDeleteBtn = document.getElementById('cleanup-delete-btn');

cleanupToolToggle.addEventListener('click', () => {
  const isHidden = cleanupToolBody.style.display === 'none';
  cleanupToolBody.style.display = isHidden ? 'block' : 'none';
  cleanupToolToggle.textContent = `🧹 تنظيف السجلات القديمة (حذف جماعي بفترة تاريخ) ${isHidden ? '▴' : '▾'}`;
});

function getRecordsInCleanupRange() {
  const fromValue = cleanupDateFrom.value;
  const toValue = cleanupDateTo.value;
  if (!fromValue && !toValue) return [];
  // خريطة "آخر سجل حالي لكل طالب" — ده اللي بيظهر ككارت في "البيانات
  // المسجلة"، وده اللي بنستثنيه من الحذف نهائيًا مهما كان تاريخه داخل
  // الفترة؛ أي نسخة تانية أقدم منه (لنفس الطالب) قابلة للحذف عاديًا.
  const latestMap = getRepresentativeRecordsMap();
  return registrations.filter((record) => {
    const date = record.registrationDate || '';
    if (!date) return false;
    if (fromValue && date < fromValue) return false;
    if (toValue && date > toValue) return false;
    const rootId = resolveRecordRootId(record);
    const latestRecord = latestMap.get(rootId);
    if (latestRecord && latestRecord.id === record.id) return false;
    return true;
  });
}

function getCleanupRangeLabel() {
  const fromValue = cleanupDateFrom.value;
  const toValue = cleanupDateTo.value;
  if (fromValue && toValue) return `من ${fromValue} إلى ${toValue}`;
  if (fromValue) return `من ${fromValue}`;
  return `حتى ${toValue}`;
}

function updateCleanupPreview() {
  const fromValue = cleanupDateFrom.value;
  const toValue = cleanupDateTo.value;
  if (!fromValue && !toValue) {
    cleanupPreview.textContent = 'حدد الفترة أعلاه لمعاينة عدد نسخ التكرار اللي هتتحذف (آخر سجل حالي لكل طالب مش بيتحذف أبدًا).';
    cleanupDeleteBtn.disabled = true;
    return;
  }
  const matching = getRecordsInCleanupRange();
  const rangeLabel = getCleanupRangeLabel();
  if (!matching.length) {
    cleanupPreview.textContent = `لا يوجد أي نسخ تكرار قابلة للحذف في الفترة (${rangeLabel}).`;
    cleanupDeleteBtn.disabled = true;
  } else {
    cleanupPreview.innerHTML = `⚠️ سيتم حذف <strong>${matching.length}</strong> نسخة تكرار (وآخر سجل حالي لكل طالب هيفضل موجود) في الفترة (${rangeLabel}).`;
    cleanupDeleteBtn.disabled = false;
  }
}
cleanupDateFrom.addEventListener('change', updateCleanupPreview);
cleanupDateTo.addEventListener('change', updateCleanupPreview);

cleanupDeleteBtn.addEventListener('click', async () => {
  const matching = getRecordsInCleanupRange();
  if (!matching.length) return;
  const rangeLabel = getCleanupRangeLabel();

  const firstConfirm = confirm(
    `تحذير: هيتم حذف ${matching.length} نسخة تكرار نهائيًا في الفترة (${rangeLabel}).\n\nآخر سجل حالي لكل طالب (الكارت الظاهر في البيانات المسجلة) مش هيتحذف ومش هيتأثر خالص — الحذف هيشمل بس النسخ الأقدم منه (تسجيلات الحضور/الغياب/تجديد الاشتراك السابقة) داخل الفترة دي.\n\nهل أنت متأكد؟`
  );
  if (!firstConfirm) return;

  const secondConfirm = confirm(
    `تأكيد أخير: هتحذف ${matching.length} نسخة تكرار نهائيًا (آخر سجل حالي لكل طالب هيفضل زي ما هو). اضغط "موافق" فقط لو متأكد 100%.`
  );
  if (!secondConfirm) return;

  cleanupDeleteBtn.disabled = true;
  const originalText = cleanupDeleteBtn.textContent;

  try {
    // فايرستور بيسمح بـ 500 عملية بالحد الأقصى في كل batch، فبنقسم الحذف
    // على دفعات لو العدد أكبر من كده.
    const CHUNK_SIZE = 450;
    for (let i = 0; i < matching.length; i += CHUNK_SIZE) {
      const chunk = matching.slice(i, i + CHUNK_SIZE);
      const batch = writeBatch(db);
      chunk.forEach((record) => {
        batch.delete(doc(db, REGISTRATIONS_COLLECTION, record.id));
      });
      await batch.commit();
      removeIdsFromLocalRegistrations(chunk.map((record) => record.id));
      cleanupDeleteBtn.textContent = `⏳ جاري الحذف... (${Math.min(i + CHUNK_SIZE, matching.length)} من ${matching.length})`;
    }
    cleanupPreview.textContent = `✅ تم حذف ${matching.length} نسخة تكرار بنجاح (آخر سجل حالي لكل طالب موجود زي ما هو).`;
    cleanupDateFrom.value = '';
    cleanupDateTo.value = '';
  } catch (error) {
    console.error('تعذر تنفيذ الحذف الجماعي:', error);
    alert('حدث خطأ أثناء الحذف الجماعي. جرّب تاني، أو قلل الفترة المحددة.');
  } finally {
    cleanupDeleteBtn.textContent = originalText;
    cleanupDeleteBtn.disabled = true;
  }
});

accountTeacherMultiselect.addEventListener('change', renderDailyAccounts);
accountGradeMultiselect.addEventListener('change', renderDailyAccounts);
accountResetButton.addEventListener('click', () => {
  accountDateFrom.value = '';
  accountDateTo.value = '';
  accountStudentFilter.value = '';
  accountTeacherFilter.value = '';
  accountAttendanceFilter.value = 'all';
  accountTeacherMultiselect.querySelectorAll('input[type="checkbox"]').forEach((input) => { input.checked = false; });
  accountGradeMultiselect.querySelectorAll('input[type="checkbox"]').forEach((input) => { input.checked = false; });
  renderDailyAccounts();
});
document.getElementById('send-accounts-whatsapp').addEventListener('click', sendAccountsToWhatsapp);
generateCodeButton.addEventListener('click', () => {
  studentCodeInput.value = generateStudentCode();
});
loginForm.addEventListener('submit', handleLogin);
logoutButton.addEventListener('click', () => {
  sessionStorage.removeItem('fullMarkLoggedIn');
  lockApp();
});

function toggleCalculator() {
  const calc = document.getElementById('calculator-modal');
  if (calc) calc.classList.toggle('active');
}
window.toggleCalculator = toggleCalculator;
document.addEventListener('click', (event) => {
  const closeBtn = event.target.closest('#calc-close-btn');
  if (closeBtn) {
    const calc = document.getElementById('calculator-modal');
    if (calc) calc.classList.remove('active');
  }
});

let calcDisplayValue = '';
let calcJustEvaluated = false;
const CALC_OPERATORS = ['+', '−', '×', '÷'];

function renderCalcDisplay() {
  const display = document.getElementById('calc-display');
  if (display) display.value = calcDisplayValue;
}

function appendToDisplay(value) {
  const last = calcDisplayValue.slice(-1);
  const isOperator = CALC_OPERATORS.includes(value);
  if (calcJustEvaluated) {
    // بعد "=": الرقم الجديد يبدأ عملية جديدة، والعلامة تكمل على النتيجة.
    if (!isOperator && value !== '%') calcDisplayValue = '';
    calcJustEvaluated = false;
  }
  if (calcDisplayValue === 'خطأ') calcDisplayValue = '';
  if (isOperator) {
    if (!calcDisplayValue) {
      if (value === '−') calcDisplayValue = '−'; // رقم سالب
      renderCalcDisplay();
      return;
    }
    if (CALC_OPERATORS.includes(last)) calcDisplayValue = calcDisplayValue.slice(0, -1); // استبدال العلامة
  } else if (value === '.') {
    const currentNumber = calcDisplayValue.split(/[+−×÷]/).pop();
    if (currentNumber.includes('.')) return;
    if (currentNumber === '' ) calcDisplayValue += '0';
  } else if (value === '%') {
    if (!calcDisplayValue || CALC_OPERATORS.includes(last) || last === '%') return;
  }
  calcDisplayValue += value;
  renderCalcDisplay();
}
window.appendToDisplay = appendToDisplay;

function clearDisplay() {
  calcDisplayValue = '';
  calcJustEvaluated = false;
  renderCalcDisplay();
}
window.clearDisplay = clearDisplay;

function backspaceDisplay() {
  if (calcJustEvaluated || calcDisplayValue === 'خطأ') {
    clearDisplay();
    return;
  }
  calcDisplayValue = calcDisplayValue.slice(0, -1);
  renderCalcDisplay();
}
window.backspaceDisplay = backspaceDisplay;

function calculateResult() {
  if (!calcDisplayValue || calcDisplayValue === 'خطأ') return;
  try {
    let expression = calcDisplayValue.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    expression = expression.replace(/[+\-*/]+$/, '');
    expression = expression.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) throw new Error('bad expression');
    const result = Function(`"use strict"; return (${expression})`)();
    if (!Number.isFinite(result)) throw new Error('not finite');
    calcDisplayValue = String(Math.round(result * 1e10) / 1e10).replace('-', '−');
    calcJustEvaluated = true;
  } catch (error) {
    calcDisplayValue = 'خطأ';
    calcJustEvaluated = true;
  }
  renderCalcDisplay();
}
window.calculateResult = calculateResult;

document.addEventListener('keydown', (event) => {
  const calc = document.getElementById('calculator-modal');
  if (!calc || !calc.classList.contains('active')) return;
  const tag = (event.target && event.target.tagName) || '';
  if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
  const k = event.key;
  if (/^[0-9.]$/.test(k)) appendToDisplay(k);
  else if (k === '+') appendToDisplay('+');
  else if (k === '-') appendToDisplay('−');
  else if (k === '*') appendToDisplay('×');
  else if (k === '/') { event.preventDefault(); appendToDisplay('÷'); }
  else if (k === '%') appendToDisplay('%');
  else if (k === 'Enter' || k === '=') calculateResult();
  else if (k === 'Backspace') backspaceDisplay();
  else if (k === 'Escape') calc.classList.remove('active');
});

gradeFilter.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));
// فلتر "المدرس" في قسم البيانات المسجلة بقى قائمة منسدلة بأسماء المدرسين
// الجاهزة (بدل الكتابة اليدوية) — بتتحدث تلقائيًا مع أي إضافة لقائمة
// المدرسين من أي مكان في السيستم.
function populateRecordsTeacherFilterOptions() {
  const previousValue = recordsTeacherFilter.value;
  const sortedNames = [...getAllTeacherNames()].sort((a, b) => a.localeCompare(b, 'ar'));
  recordsTeacherFilter.innerHTML = `
    <option value="">كل المدرسين</option>
    ${sortedNames.map((name) => `<option value="${name}">${name}</option>`).join('')}
  `;
  if (previousValue && sortedNames.includes(previousValue)) {
    recordsTeacherFilter.value = previousValue;
  }
}
populateRecordsTeacherFilterOptions();
recordsTeacherFilter.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));
recordsAttendanceFilter.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));
recordsSubjectFilter.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));
recordsDateFrom.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));
recordsDateTo.addEventListener('change', () => renderRegistrations(searchInput.value, gradeFilter.value));

async function quickAttendanceSave(record, presenceValue, lessonPriceValue) {
  const rootId = resolveRecordRootId(record);
  const todayDate = getTodayDateString();

  // منع التكرار: كل طالب عنده كود مختلف مع كل مدرس (rootId مستقل لكل
  // تسجيل)، فالفحص هنا بيقارن بنفس الطالب (نفس rootId/كود) بالظبط — مش
  // بكل الطلاب. لو الطالب ده (بكوده مع المدرس ده) اتسجله حضور أو غياب
  // خلاص النهاردة، السيستم بيرفض أي تسجيل تاني ليه في نفس اليوم نهائيًا
  // (مفيش تجاوز/تأكيد — رفض تام لمنع تكرار تسجيل نفس الطالب في حسابات
  // نفس المدرس اليومية بالغلط).
  const duplicate = findDuplicateDateSibling(rootId, todayDate, null);
  if (duplicate) {
    alert(
      `⛔ تم رفض التسجيل: الطالب "${record.studentName}" (كود: ${record.studentCode || '-'}) مسجّل بالفعل بتاريخ ${todayDate} مع المدرس "${record.teacherName || '-'}" بحالة "${duplicate.presence || 'غير محدد'}".\n\nلا يمكن تسجيل حضور/غياب أكتر من مرة لنفس الطالب في نفس اليوم. لو عايز تعدّل الحالة، افتح السجل الموجود وعدّله من هناك.`
    );
    return;
  }

  const newRecordId = generateId();

  const data = {
    id: newRecordId,
    studentName: record.studentName || '',
    studentCode: record.studentCode || '',
    phoneNumber: record.phoneNumber || '',
    guardianNumber: record.guardianNumber || '',
    paymentMethod: record.paymentMethod || '',
    address: record.address || '',
    classGrade: record.classGrade || '',
    registrationDate: todayDate,
    registrationTime: getCurrentTimeString(),
    lessonPrice: String(lessonPriceValue ?? 0),
    remainingPrice: '0',
    bookPrice: '0',
    bookRemainingPrice: '0',
    teacherName: record.teacherName || '',
    roomNumber: record.roomNumber || '',
    presence: presenceValue,
    subjects: record.subjects || [],
    photoName: record.photoName || 'لم يتم اختيار صورة',
    photoDataUrl: record.photoDataUrl || null,
    parentId: record.id,
    rootId,
  };

  // مهم: بنفتح واتساب هنا فورًا، قبل أي await، عشان لسه جوه نفس لحظة ضغطة
  // المستخدم (حاضر/غائب) — لو استنينا حفظ فايرستور الأول (اللي بياخد وقت
  // شبكة)، المتصفح ممكن يعتبر إن التفاعل انتهى ويمنع فتح واتساب بصمت.
  // نتيجة الفتح دي بتتسجل تلقائيًا كـ "تم الإرسال" / "لم يتم الإرسال" من
  // غير أي تدخل يدوي.
  const whatsappOpened = openWhatsappForRecord(data);
  data.whatsappSent = whatsappOpened;

  await saveRecordToFirestore(data);
  // renderRegistrations هتتحدث تلقائيًا عبر onSnapshot بعد الحفظ.

  if (!whatsappOpened && data.guardianNumber) {
    alert('تعذر فتح واتساب لهذا الطالب (المتصفح منع فتح نافذة جديدة). العلامة اتحطت "لم يتم الإرسال" — برجاء إرسال الرسالة يدويًا من الكارت.');
  }
}

// تجديد اشتراك الطالب: بيتسجل كسجل إضافي جوه كارت الطالب بتاريخ النهاردة
// (سعر الحجز = المبلغ المكتوب)، وبيفتح واتساب برسالة التجديد لولي الأمر.
// السجل ده مش بيأثر على حضور/غياب الطالب ولا بيمنع تسجيل حضوره في نفس اليوم.
async function quickRenewalSave(record, amountValue) {
  const rootId = resolveRecordRootId(record);
  const todayDate = getTodayDateString();

  // نفس قاعدة الحضور/الغياب: الطالب عند نفس المدرس يتسجل مرة واحدة بس في
  // اليوم الواحد (حاضر / غائب / تجديد اشتراك) — لو مسجّل بالفعل نرفض.
  const duplicate = findDuplicateDateSibling(rootId, todayDate, null);
  if (duplicate) {
    alert(
      `⛔ تم رفض التسجيل: الطالب "${record.studentName}" (كود: ${record.studentCode || '-'}) مسجّل بالفعل بتاريخ ${todayDate} مع المدرس "${record.teacherName || '-'}" بحالة "${duplicate.renewal ? 'تجديد اشتراك' : (duplicate.presence || 'غير محدد')}".\n\nلا يمكن تسجيل الطالب أكتر من مرة في نفس اليوم عند نفس المدرس. لو عايز تعدّل، افتح السجل الموجود وعدّله من هناك.`
    );
    return;
  }
  const data = {
    id: generateId(),
    studentName: record.studentName || '',
    studentCode: record.studentCode || '',
    phoneNumber: record.phoneNumber || '',
    guardianNumber: record.guardianNumber || '',
    paymentMethod: record.paymentMethod || '',
    address: record.address || '',
    classGrade: record.classGrade || '',
    registrationDate: todayDate,
    registrationTime: getCurrentTimeString(),
    lessonPrice: '0',
    remainingPrice: '0',
    bookPrice: String(amountValue),
    bookRemainingPrice: '0',
    teacherName: record.teacherName || '',
    roomNumber: record.roomNumber || '',
    presence: 'تجديد اشتراك',
    subjects: record.subjects || [],
    photoName: record.photoName || 'لم يتم اختيار صورة',
    photoDataUrl: record.photoDataUrl || null,
    parentId: record.id,
    rootId,
    renewal: true,
  };

  // واتساب لازم يتفتح قبل أي await (نفس منطق الحضور/الغياب).
  const whatsappOpened = openWhatsappForRecord(data);
  data.whatsappSent = whatsappOpened;

  try {
    await saveRecordToFirestore(data);
  } catch (error) {
    console.error('تعذر حفظ تجديد الاشتراك:', error);
    alert('تعذر حفظ تجديد الاشتراك، تأكد من الاتصال بالإنترنت وحاول تاني.');
    return;
  }

  if (!whatsappOpened && data.guardianNumber) {
    alert('تم حفظ التجديد، لكن تعذر فتح واتساب (المتصفح منع فتح نافذة جديدة). برجاء السماح بالنوافذ المنبثقة أو الإرسال يدويًا من الحسابات اليومية.');
  }
}

/* =====================================================================
   نظام الطلاب الغائبين: فلترة تلقائية + كارت لكل طالب + تنبيهات فورية
   عند الغياب لحصتين متتاليتين.
   ===================================================================== */

// كل حالة غياب/حضور بتتسجل كسجل مستقل مرتبط بنفس rootId، فبنجمع كل
// السجلات الخاصة بنفس الطالب، نرتبها زمنيًا، ونحلل منها: هل آخر حالة
// معروفة للطالب هي "غائب"؟ وكام حصة متتالية غاب فيها من غير ما يحضر بينهم؟
function getStudentAttendanceTimeline(rootId) {
  return registrations
    .filter((item) => !item.renewal && resolveRecordRootId(item) === rootId)
    .slice()
    .sort((a, b) => {
      const dateA = a.registrationDate || '';
      const dateB = b.registrationDate || '';
      if (dateA !== dateB) return dateA < dateB ? -1 : 1;
      // نفس التاريخ: نرتب بوقت التسجيل لو متاح عشان الترتيب يكون دقيق
      // حتى لو أكتر من حصة اتسجلت في نفس اليوم.
      return String(a.registrationTime || '').localeCompare(String(b.registrationTime || ''));
    });
}

// عدد الحصص المتتالية اللي الطالب غاب فيها، بالعد من آخر سجل للخلف
// لحد ما نلاقي حصة "حاضر" أو تسجل جديد (أي حاجة غير "غائب" بتوقف العداد).
function computeConsecutiveAbsences(timeline) {
  let streak = 0;
  for (let i = timeline.length - 1; i >= 0; i -= 1) {
    if ((timeline[i].presence || '') === 'غائب') {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

// طلاب "مخفيين" من قائمة الغائبين فقط (اختيار المستخدم من مودال الحذف:
// "إخفاء من قائمة الغائبين فقط") — بدون أي مسّ ببياناتهم الأصلية. مخزّنة
// في Firestore (app_state/absent_dismissed) عشان تتزامن على كل الأجهزة،
// ومربوطة بتاريخ آخر غياب وقت الإخفاء: لو الطالب غاب تاني بعد كده (تاريخ
// غياب جديد)، الكارت بيظهر تلقائيًا تاني من غير ما حد يحتاج يعمل حاجة.
const ABSENT_DISMISSED_DOC_REF = doc(db, 'app_state', 'absent_dismissed');
let absentDismissedMap = {};

onSnapshot(ABSENT_DISMISSED_DOC_REF, (snap) => {
  absentDismissedMap = (snap.exists() && snap.data() && snap.data().dismissed) || {};
  if (typeof renderAbsentStudentsPanel === 'function') {
    if (absentOverlay.classList.contains('active')) renderAbsentStudentsPanel();
    updateAbsentCountBadge();
  }
});

// بيبني قائمة كل طالب حالته الحالية "غائب" (أي آخر سجل حضور/غياب مسجل
// ليه هو "غائب")، مع تاريخ كل مرة غاب فيها وعدد مرات الغياب المتتالية.
// "الحصص المتتالية" هنا بتتحسب من عدد التسجيلات المتتالية في السيستم نفسه
// (بغض النظر عن الفرق في التاريخ بينهم)، مش بالضرورة أيام متتالية في
// التقويم — يعني لو الطالب له سجلين غياب فوق بعض في تسلسل تسجيلاته
// (حتى لو كانوا في تاريخين مش متجاورين)، بيتحسبوا "حصتين متتاليتين".
function computeAbsentStudentsData() {
  const familyMap = getRepresentativeRecordsMap();

  const absentStudents = [];
  familyMap.forEach((latestRecord, rootId) => {
    if ((latestRecord.presence || '') !== 'غائب') return;

    const lastAbsenceDate = latestRecord.registrationDate || '';
    if (absentDismissedMap[rootId] && absentDismissedMap[rootId] === lastAbsenceDate) {
      // اتعمله "إخفاء" قبل كده لنفس واقعة الغياب دي بالظبط، فبنسيبه مخفي
      // لحد ما يحصل غياب جديد بتاريخ مختلف.
      return;
    }

    const timeline = getStudentAttendanceTimeline(rootId);
    const absenceEntries = timeline
      .filter((item) => (item.presence || '') === 'غائب')
      .map((item) => ({
        date: item.registrationDate || '',
        time: item.registrationTime || '',
        teacherName: item.teacherName || '',
        subjects: item.subjects || [],
      }));

    absentStudents.push({
      rootId,
      studentName: latestRecord.studentName || '',
      studentCode: latestRecord.studentCode || '',
      classGrade: latestRecord.classGrade || '',
      teacherName: latestRecord.teacherName || '',
      phoneNumber: latestRecord.phoneNumber || '',
      guardianNumber: latestRecord.guardianNumber || '',
      photoDataUrl: latestRecord.photoDataUrl || null,
      subjects: latestRecord.subjects || [],
      lastAbsenceDate,
      lastAbsenceTime: latestRecord.registrationTime || '',
      absenceEntries,
      absenceCount: absenceEntries.length,
      streak: computeConsecutiveAbsences(timeline),
      latestRecordId: latestRecord.id,
    });
  });

  return absentStudents;
}

function getFilteredAbsentStudents() {
  let list = computeAbsentStudentsData();

  const searchValue = normalizeText(absentSearchInput.value);
  if (searchValue) {
    list = list.filter((student) =>
      normalizeText(student.studentName).includes(searchValue) ||
      normalizeText(student.studentCode).includes(searchValue)
    );
  }

  const gradeValue = absentGradeFilter.value;
  if (gradeValue && gradeValue !== 'all') {
    list = list.filter((student) => matchesGradeFilter(student, gradeValue));
  }

  const teacherValue = normalizeText(absentTeacherFilter.value);
  if (teacherValue) {
    list = list.filter((student) => normalizeText(student.teacherName).includes(teacherValue));
  }

  const dateFromValue = absentDateFrom.value;
  if (dateFromValue) {
    list = list.filter((student) => student.lastAbsenceDate && student.lastAbsenceDate >= dateFromValue);
  }

  const dateToValue = absentDateTo.value;
  if (dateToValue) {
    list = list.filter((student) => student.lastAbsenceDate && student.lastAbsenceDate <= dateToValue);
  }

  // فلتر عدد حصص الغياب المتتالية بالظبط: "1" / "2" / "3" / "4" مطابقة
  // دقيقة، و"5plus" بتاخد كل اللي عندهم 5 حصص متتالية فأكثر.
  const streakValue = absentStreakFilter.value;
  if (streakValue && streakValue !== 'all') {
    if (streakValue === '5plus') {
      list = list.filter((student) => student.streak >= 5);
    } else {
      const targetStreak = parseInt(streakValue, 10);
      list = list.filter((student) => student.streak === targetStreak);
    }
  }

  // الأكثر إلحاحًا (تكرار غياب أعلى) في الأول، وبعدين ترتيب أبجدي بالاسم.
  list.sort((a, b) => {
    if (b.streak !== a.streak) return b.streak - a.streak;
    return String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ar');
  });

  return list;
}

function getInitials(name) {
  const trimmed = String(name || '').trim();
  return trimmed ? trimmed.charAt(0) : '؟';
}

function buildAbsentCardHtml(student) {
  const isRepeat = student.streak >= 2;
  const dateChips = student.absenceEntries
    .slice(-8)
    .reverse()
    .map((entry, index) => `<span class="absent-date-chip${index === 0 ? ' latest' : ''}">${entry.date || '-'}${entry.time ? ` (${entry.time})` : ''}</span>`)
    .join('');

  const avatarHtml = student.photoDataUrl
    ? `<img class="absent-card-avatar" src="${student.photoDataUrl}" alt="${student.studentName}" />`
    : `<div class="absent-card-avatar">${getInitials(student.studentName)}</div>`;

  return `
    <div class="absent-card${isRepeat ? ' repeat-alert' : ''}" data-root-id="${student.rootId}">
      <div class="absent-card-top">
        ${avatarHtml}
        <div class="absent-card-name-block">
          <span class="absent-card-name">${student.studentName}</span>
          <span class="absent-card-code">كود: ${student.studentCode || '-'}</span>
        </div>
        <span class="absent-streak-badge${isRepeat ? ' repeat' : ''}">${isRepeat ? '🚨' : '⚠️'} ${student.streak} ${student.streak === 1 ? 'حصة' : 'حصص متتالية'}</span>
      </div>
      <div class="absent-card-meta">
        <span><strong>الصف:</strong> ${student.classGrade || '-'}</span>
        <span><strong>المدرس:</strong> ${student.teacherName || '-'}</span>
        <span><strong>المواد:</strong> ${formatSubjects(student.subjects)}</span>
        <span><strong>آخر غياب:</strong> ${student.lastAbsenceDate || '-'}${student.lastAbsenceTime ? ` (${student.lastAbsenceTime})` : ''}</span>
        <span><strong>إجمالي مرات الغياب:</strong> ${student.absenceCount}</span>
      </div>
      <div class="absent-dates-label">تواريخ الغياب:</div>
      <div class="absent-dates-row">${dateChips || '<span class="absent-date-chip">لا يوجد</span>'}</div>
      <div class="absent-card-actions">
        <button type="button" class="absent-action-whatsapp" data-action="absent-whatsapp" data-root-id="${student.rootId}">📱 واتساب لولي الأمر</button>
        <button type="button" class="absent-action-present" data-action="absent-mark-present" data-root-id="${student.rootId}">✅ تسجيل حضور</button>
        <button type="button" class="absent-action-details" data-action="absent-details" data-root-id="${student.rootId}">👁️ التفاصيل الكاملة</button>
        <button type="button" class="absent-action-delete" data-action="absent-delete" data-root-id="${student.rootId}">🗑️ حذف الكارت</button>
      </div>
    </div>
  `;
}

function renderAbsentStudentsPanel() {
  const list = getFilteredAbsentStudents();

  absentGrid.innerHTML = list.map(buildAbsentCardHtml).join('');
  absentEmpty.style.display = list.length ? 'none' : 'block';

  const repeatCount = list.filter((student) => student.streak >= 2).length;
  const summaryParts = [
    `<span class="absent-summary-chip">إجمالي الغائبين: ${list.length}</span>`,
  ];
  if (repeatCount) {
    summaryParts.push(`<span class="absent-summary-chip danger">غياب متكرر (حصتين فأكثر): ${repeatCount}</span>`);
  }
  absentSummary.innerHTML = summaryParts.join('');

  updateAbsentCountBadge();
}

function updateAbsentCountBadge() {
  const repeatCount = computeAbsentStudentsData().filter((student) => student.streak >= 2).length;
  if (repeatCount > 0) {
    absentCountBadge.textContent = String(repeatCount);
    absentCountBadge.style.display = 'inline-flex';
  } else {
    absentCountBadge.style.display = 'none';
  }
  updateHeaderToolsBadge();
}

absentSearchInput.addEventListener('input', renderAbsentStudentsPanel);
absentGradeFilter.addEventListener('change', renderAbsentStudentsPanel);
absentTeacherFilter.addEventListener('input', renderAbsentStudentsPanel);
absentDateFrom.addEventListener('change', renderAbsentStudentsPanel);
absentDateTo.addEventListener('change', renderAbsentStudentsPanel);
absentStreakFilter.addEventListener('change', renderAbsentStudentsPanel);

absentResetBtn.addEventListener('click', () => {
  absentSearchInput.value = '';
  absentGradeFilter.value = 'all';
  absentTeacherFilter.value = '';
  absentDateFrom.value = '';
  absentDateTo.value = '';
  absentStreakFilter.value = 'all';
  renderAbsentStudentsPanel();
});

openAbsentButton.addEventListener('click', () => {
  renderAbsentStudentsPanel();
  absentOverlay.classList.add('active');
  absentOverlay.setAttribute('aria-hidden', 'false');
});

function closeAbsentPanel() {
  absentOverlay.classList.remove('active');
  absentOverlay.setAttribute('aria-hidden', 'true');
}
absentPanelCloseBtn.addEventListener('click', closeAbsentPanel);
absentOverlay.addEventListener('click', (event) => {
  if (event.target === absentOverlay) closeAbsentPanel();
});

function openAbsentDeleteModal(student) {
  currentAbsentDeleteTarget = student;
  absentDeleteModalSubtitle.textContent = `اختر إيه اللي عايز تعمله بكارت الطالب "${student.studentName}":`;
  absentDeleteModal.classList.add('active');
  absentDeleteModal.setAttribute('aria-hidden', 'false');
}
function closeAbsentDeleteModal() {
  currentAbsentDeleteTarget = null;
  absentDeleteModal.classList.remove('active');
  absentDeleteModal.setAttribute('aria-hidden', 'true');
}
absentDeleteModalClose.addEventListener('click', closeAbsentDeleteModal);
absentDeleteCancelBtn.addEventListener('click', closeAbsentDeleteModal);
absentDeleteModal.addEventListener('click', (event) => {
  if (event.target === absentDeleteModal) closeAbsentDeleteModal();
});

// الخيار الأول: إخفاء الكارت من نظام الطلاب الغائبين بس، من غير أي حذف
// حقيقي لبيانات الطالب أو سجل حضوره/غيابه في باقي النظام.
absentDeleteDismissBtn.addEventListener('click', async () => {
  const student = currentAbsentDeleteTarget;
  if (!student) return;
  absentDeleteDismissBtn.disabled = true;
  try {
    const updated = { ...absentDismissedMap, [student.rootId]: student.lastAbsenceDate };
    await setDoc(ABSENT_DISMISSED_DOC_REF, { dismissed: updated });
    closeAbsentDeleteModal();
  } catch (error) {
    console.error('تعذر إخفاء كارت الطالب:', error);
    alert('تعذر إخفاء الكارت، تأكد من الاتصال بالإنترنت وحاول تاني.');
  } finally {
    absentDeleteDismissBtn.disabled = false;
  }
});

// الخيار الثاني: حذف نهائي للطالب بالكامل من كل السيستم (كل نسخ/تسجيلات
// نفس rootId)، وده اللي بيشيله كمان من البيانات المسجلة والحسابات اليومية.
absentDeleteFullBtn.addEventListener('click', async () => {
  const student = currentAbsentDeleteTarget;
  if (!student) return;

  const confirmed = confirm(
    `تحذير: هيتم حذف الطالب "${student.studentName}" وكل تسجيلاته وتاريخ حضوره وغيابه نهائيًا من النظام بالكامل، ومينفعش يترجع تاني.\n\nهل أنت متأكد؟`
  );
  if (!confirmed) return;

  absentDeleteFullBtn.disabled = true;
  try {
    const allVersions = registrations.filter((item) => resolveRecordRootId(item) === student.rootId);
    const batch = writeBatch(db);
    allVersions.forEach((item) => {
      batch.delete(doc(db, REGISTRATIONS_COLLECTION, item.id));
    });
    await batch.commit();
    removeIdsFromLocalRegistrations(allVersions.map((item) => item.id));

    if (absentDismissedMap[student.rootId]) {
      const updated = { ...absentDismissedMap };
      delete updated[student.rootId];
      await setDoc(ABSENT_DISMISSED_DOC_REF, { dismissed: updated });
    }

    closeAbsentDeleteModal();
  } catch (error) {
    console.error('تعذر حذف الطالب بالكامل:', error);
    alert('تعذر حذف الطالب، تأكد من الاتصال بالإنترنت وحاول تاني.');
  } finally {
    absentDeleteFullBtn.disabled = false;
  }
});

absentGrid.addEventListener('click', (event) => {
  const actionBtn = event.target.closest('button[data-action]');
  if (!actionBtn) return;
  const rootId = actionBtn.dataset.rootId;
  const student = computeAbsentStudentsData().find((item) => item.rootId === rootId);
  if (!student) return;
  const latestRecord = registrations.find((item) => item.id === student.latestRecordId);
  if (!latestRecord) return;

  const action = actionBtn.dataset.action;
  if (action === 'absent-whatsapp') {
    openWhatsappForRecord(latestRecord);
  } else if (action === 'absent-mark-present') {
    if (confirm(`تسجيل "${student.studentName}" حاضر النهاردة؟`)) {
      quickAttendanceSave(latestRecord, 'حاضر', latestRecord.lessonPrice || 0);
    }
  } else if (action === 'absent-details') {
    closeAbsentPanel();
    openRecordModal(latestRecord);
  } else if (action === 'absent-delete') {
    openAbsentDeleteModal(student);
  }
});

// تصدير قائمة الطلاب الغائبين (حسب الفلاتر الحالية) لملف PDF، بنفس آلية
// التصوير المستخدمة في باقي تقارير النظام، مع تبديل عناوين الأعمدة مؤقتًا
// لتناسب بيانات الغياب (عدد الحصص المتتالية، تواريخ الغياب...).
async function exportAbsentStudentsToPDF() {
  const students = getFilteredAbsentStudents();
  if (!students.length) {
    alert('لا يوجد طلاب غائبين مطابقين للفلاتر الحالية لتصديرهم.');
    return;
  }

  const container = document.getElementById('pdf-export-container');
  const sheet = document.getElementById('pdf-report-sheet');
  const tbody = document.getElementById('pdf-export-tbody');
  const theadRow = document.getElementById('pdf-report-thead-row');
  if (!container || !sheet || !tbody || !theadRow || !window.html2canvas || !window.jspdf) {
    alert('تعذر تحميل أداة تصدير PDF. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.');
    return;
  }

  container.querySelectorAll('img').forEach((img) => img.remove());

  const previousText = absentExportPdfBtn.textContent;
  const previousTheadHtml = theadRow.innerHTML;
  absentExportPdfBtn.disabled = true;
  absentExportPdfBtn.textContent = '⏳ جاري تجهيز الملف...';

  const hiddenOverlays = hideOtherFullscreenOverlays(container);
  container.classList.add('active');

  theadRow.innerHTML = `
    <th>#</th>
    <th>اسم الطالب</th>
    <th>الكود</th>
    <th>الصف</th>
    <th>المدرس</th>
    <th>حصص متتالية</th>
    <th>إجمالي الغياب</th>
    <th>آخر غياب</th>
    <th>تواريخ الغياب</th>
    <th>رقم ولي الأمر</th>
  `;

  try {
    const now = new Date();
    const generatedAt = now.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('pdf-export-generated-at').textContent = `تاريخ التصدير: ${generatedAt}`;
    document.querySelector('#pdf-report-sheet .pdf-report-title-block p').textContent = 'تقرير الطلاب الغائبين';
    document.getElementById('pdf-export-count').textContent = `عدد الطلاب الغائبين: ${students.length}`;

    const rowHtml = (student, number) => `
      <tr>
        <td>${number}</td>
        <td>${student.studentName || '-'}</td>
        <td>${student.studentCode || '-'}</td>
        <td>${student.classGrade || '-'}</td>
        <td>${student.teacherName || '-'}</td>
        <td>${student.streak}</td>
        <td>${student.absenceCount}</td>
        <td>${student.lastAbsenceDate || '-'}</td>
        <td style="font-size:9.5px;">${student.absenceEntries.map((entry) => entry.date).filter(Boolean).join('، ') || '-'}</td>
        <td>${student.guardianNumber || '-'}</td>
      </tr>
    `;

    const ROWS_PER_PAGE = 16;
    const chunks = [];
    for (let i = 0; i < students.length; i += ROWS_PER_PAGE) {
      chunks.push(students.slice(i, i + ROWS_PER_PAGE));
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();

    for (let pageIndex = 0; pageIndex < chunks.length; pageIndex++) {
      const chunk = chunks[pageIndex];
      tbody.innerHTML = chunk
        .map((student, idx) => rowHtml(student, pageIndex * ROWS_PER_PAGE + idx + 1))
        .join('');

      await waitForContainerImages(sheet);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

      const canvas = await window.html2canvas(sheet, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('تعذر رسم تقرير الطلاب الغائبين (الحاوية طلعت فاضية). جرّب تاني.');
      }

      const imgData = canvas.toDataURL('image/png');
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    }

    const fileDate = now.toISOString().slice(0, 10);
    pdf.save(`الطلاب-الغائبين-${fileDate}.pdf`);
  } catch (error) {
    console.error('Absent PDF export error:', error);
    alert(`حدث خطأ أثناء تجهيز ملف PDF:\n${error?.message || error}\n\nلو المشكلة استمرت، ابعتلي رسالة الخطأ دي بالظبط.`);
  } finally {
    container.classList.remove('active');
    restoreHiddenOverlays(hiddenOverlays);
    theadRow.innerHTML = previousTheadHtml;
    absentExportPdfBtn.disabled = false;
    absentExportPdfBtn.textContent = previousText;
  }
}
absentExportPdfBtn.addEventListener('click', exportAbsentStudentsToPDF);


/* ---------------------------------------------------------------------
   إشعارات فورية (زي إشعارات الموبايل) عند غياب أي طالب لحصتين متتاليتين
   فأكثر. بتستخدم Notification API الأصلية للمتصفح (لو المستخدم فعّلها)،
   بالإضافة لتنبيه داخلي (Toast) بتصميم زجاجي شبيه بإشعارات iOS بيظهر
   جوه الصفحة نفسها في كل الأحوال.
   --------------------------------------------------------------------- */

const ABSENCE_NOTIFIED_STREAKS_KEY = 'fullMarkAbsenceNotifiedStreaks';

function loadNotifiedStreaksMap() {
  try {
    return JSON.parse(localStorage.getItem(ABSENCE_NOTIFIED_STREAKS_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function saveNotifiedStreaksMap(map) {
  try {
    localStorage.setItem(ABSENCE_NOTIFIED_STREAKS_KEY, JSON.stringify(map));
  } catch (error) {
    // تجاهل أي خطأ تخزين محلي (زي وضع التصفح الخاص)
  }
}

let iosToastStack = document.getElementById('ios-toast-stack');
if (!iosToastStack) {
  iosToastStack = document.createElement('div');
  iosToastStack.className = 'ios-toast-stack';
  iosToastStack.id = 'ios-toast-stack';
  document.body.appendChild(iosToastStack);
}

function showIosToast({ title, message, onClick }) {
  const toast = document.createElement('div');
  toast.className = 'ios-toast';
  toast.innerHTML = `
    <div class="ios-toast-icon">🚨</div>
    <div class="ios-toast-body">
      <div class="ios-toast-top-row">
        <span class="ios-toast-title">${title}</span>
        <span class="ios-toast-time">الآن</span>
      </div>
      <div class="ios-toast-message">${message}</div>
    </div>
  `;
  toast.addEventListener('click', () => {
    if (onClick) onClick();
    dismissToast(toast);
  });
  iosToastStack.appendChild(toast);

  const dismissTimer = setTimeout(() => dismissToast(toast), 7000);
  toast.dataset.timerSet = 'true';

  function dismissToast(el) {
    if (el.classList.contains('leaving')) return;
    clearTimeout(dismissTimer);
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 320);
  }
}

let nativeNotificationsEnabled = false;

function refreshNotifToggleUI() {
  const granted = window.Notification && Notification.permission === 'granted';
  nativeNotificationsEnabled = Boolean(granted);
  absentNotifToggle.classList.toggle('enabled', nativeNotificationsEnabled);
  absentNotifToggle.textContent = nativeNotificationsEnabled
    ? '🔔 التنبيهات مفعّلة'
    : '🔔 تفعيل تنبيهات الغياب';
}

absentNotifToggle.addEventListener('click', async () => {
  if (!window.Notification) {
    alert('المتصفح الحالي لا يدعم إشعارات النظام، لكن التنبيهات الداخلية هتفضل شغالة عادي.');
    return;
  }
  if (Notification.permission === 'granted') {
    alert('تنبيهات الغياب مفعّلة بالفعل على هذا الجهاز.');
    return;
  }
  const permission = await Notification.requestPermission();
  refreshNotifToggleUI();
  if (permission === 'granted') {
    showIosToast({
      title: 'تم تفعيل التنبيهات ✅',
      message: 'هيوصلك إشعار فوري لحظة ما أي طالب يغيب حصتين متتاليتين فأكثر.',
    });
  }
});

function fireConsecutiveAbsenceNotification(student) {
  const title = 'غياب متكرر 🚨';
  const message = `الطالب "${student.studentName}" (${student.classGrade || '-'}) غاب ${student.streak} حصص متتالية. آخر غياب بتاريخ ${student.lastAbsenceDate || '-'}.`;

  showIosToast({
    title,
    message,
    onClick: () => {
      openAbsentButton.click();
      absentSearchInput.value = student.studentName;
      renderAbsentStudentsPanel();
    },
  });

  if (nativeNotificationsEnabled && window.Notification && Notification.permission === 'granted') {
    try {
      const notification = new Notification(title, {
        body: message,
        tag: `absence-${student.rootId}`,
      });
      notification.onclick = () => {
        window.focus();
        openAbsentButton.click();
        absentSearchInput.value = student.studentName;
        renderAbsentStudentsPanel();
      };
    } catch (error) {
      // بعض المتصفحات (خصوصًا الموبايل) ممكن ترفض إنشاء Notification مباشرة؛
      // التنبيه الداخلي (Toast) فوق كافي في الحالة دي.
    }
  }
}

// بتتنفذ تلقائيًا مع كل تحديث لحظي من Firestore: بتقارن عدد مرات الغياب
// المتتالية الحالية لكل طالب بآخر رقم اتبعت عنه إشعار، ولو زاد وعدى حد
// "حصتين متتاليتين" بتبعت إشعار جديد. لو الطالب حضر بعد كده، بيتشال من
// القائمة عشان لو غاب تاني من الأول يتبعتله إشعار جديد بدل ما يفضل هادي.
function checkAndNotifyConsecutiveAbsences(seedOnly = false) {
  const notifiedMap = loadNotifiedStreaksMap();
  const absentStudents = computeAbsentStudentsData();
  const currentlyAbsentIds = new Set(absentStudents.map((student) => student.rootId));

  absentStudents.forEach((student) => {
    if (student.streak < 2) return;
    const lastNotified = notifiedMap[student.rootId] || 0;
    if (student.streak > lastNotified) {
      // "seedOnly" بتتفعّل مرة واحدة بس أول ما الصفحة بتفتح: بنسجل الحالة
      // الحالية من غير ما نبعت إشعار، عشان مبعتش "زحمة" إشعارات لحظة الفتح
      // عن غياب كان موجود من قبل. من هنا وبعدين أي زيادة فعلية بتبعت إشعار.
      if (!seedOnly) {
        fireConsecutiveAbsenceNotification(student);
      }
      notifiedMap[student.rootId] = student.streak;
    }
  });

  // تنظيف: أي طالب مسجل في القائمة القديمة بس دلوقتي حالته الحالية مش
  // "غائب" (يعني حضر) بيتشال، عشان تسلسل غياب جديد مستقبلًا يتبع من الصفر.
  Object.keys(notifiedMap).forEach((rootId) => {
    if (!currentlyAbsentIds.has(rootId)) {
      delete notifiedMap[rootId];
    }
  });

  saveNotifiedStreaksMap(notifiedMap);
}

refreshNotifToggleUI();

recordsList.addEventListener('click', (event) => {
  const whatsappStatusBadge = event.target.closest('.whatsapp-status-badge');
  if (whatsappStatusBadge) {
    toggleWhatsappSentStatus(whatsappStatusBadge.dataset.id);
    return;
  }

  const presentBtn = event.target.closest('.present-btn');
  if (presentBtn) {
    const id = presentBtn.dataset.id;
    // نقفل أي پانل تاني كان متفتح لكارت مختلف، ونفتح/نقفل پانل الكارت ده.
    recordsList.querySelectorAll('.attendance-price-panel').forEach((panel) => {
      if (panel.dataset.panelFor !== id) panel.style.display = 'none';
    });
    const panel = recordsList.querySelector(`.attendance-price-panel[data-panel-for="${id}"]`);
    if (panel) {
      const isOpen = panel.style.display !== 'none';
      panel.style.display = isOpen ? 'none' : 'block';
      panel.querySelectorAll('.price-chip').forEach((chip) => chip.classList.remove('selected'));
      const customInput = panel.querySelector('.price-custom-input');
      if (customInput) customInput.value = '';
      const saveBtn = panel.querySelector('.attendance-save-btn');
      if (saveBtn) { saveBtn.disabled = true; delete saveBtn.dataset.amount; }
    }
    return;
  }

  const renewBtn = event.target.closest('.renew-btn');
  if (renewBtn) {
    const id = renewBtn.dataset.id;
    recordsList.querySelectorAll('.attendance-price-panel').forEach((panel) => { panel.style.display = 'none'; });
    recordsList.querySelectorAll('.renewal-panel').forEach((panel) => {
      if (panel.dataset.renewPanelFor !== id) panel.style.display = 'none';
    });
    const panel = recordsList.querySelector(`.renewal-panel[data-renew-panel-for="${id}"]`);
    if (panel) {
      const isOpen = panel.style.display !== 'none';
      panel.style.display = isOpen ? 'none' : 'block';
      const input = panel.querySelector('.renewal-price-input');
      if (input) { input.value = ''; if (!isOpen) input.focus(); }
    }
    return;
  }

  const renewSaveBtn = event.target.closest('.renewal-save-btn');
  if (renewSaveBtn) {
    const panel = renewSaveBtn.closest('.renewal-panel');
    const input = panel ? panel.querySelector('.renewal-price-input') : null;
    const amount = input ? input.value.trim() : '';
    if (amount === '' || !isFinite(Number(amount)) || Number(amount) < 0) {
      alert('من فضلك اكتب سعر الحجز (رقم صحيح).');
      return;
    }
    const record = registrations.find((item) => item.id === renewSaveBtn.dataset.id);
    if (record) {
      quickRenewalSave(record, amount);
      if (panel) panel.style.display = 'none';
    }
    return;
  }

  const absentBtn = event.target.closest('.absent-btn');
  if (absentBtn) {
    const id = absentBtn.dataset.id;
    const record = registrations.find((item) => item.id === id);
    if (record && confirm(`تسجيل "${record.studentName}" غائب النهاردة وإرسال إشعار على الواتس؟`)) {
      quickAttendanceSave(record, 'غائب', 0);
    }
    return;
  }

  const priceChip = event.target.closest('.price-chip');
  if (priceChip) {
    const panel = priceChip.closest('.attendance-price-panel');
    if (panel) {
      panel.querySelectorAll('.price-chip').forEach((chip) => chip.classList.remove('selected'));
      priceChip.classList.add('selected');
      const customInput = panel.querySelector('.price-custom-input');
      if (customInput) customInput.value = '';
      const saveBtn = panel.querySelector('.attendance-save-btn');
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.dataset.amount = priceChip.dataset.amount;
      }
    }
    return;
  }

  const attendanceSaveBtn = event.target.closest('.attendance-save-btn');
  if (attendanceSaveBtn && !attendanceSaveBtn.disabled) {
    const id = attendanceSaveBtn.dataset.id;
    const amount = attendanceSaveBtn.dataset.amount;
    const record = registrations.find((item) => item.id === id);
    const panel = attendanceSaveBtn.closest('.attendance-price-panel');
    if (record && amount) {
      quickAttendanceSave(record, 'حاضر', amount);
      if (panel) panel.style.display = 'none';
    }
    return;
  }

  const editBtn = event.target.closest('.edit-button');
  if (editBtn) {
    loadRecordForEdit(editBtn.dataset.id);
    return;
  }

  const deleteBtn = event.target.closest('.delete-button');
  if (deleteBtn) {
    if (confirm('هل أنت متأكد من حذف هذا السجل؟')) {
      deleteRecord(deleteBtn.dataset.id);
    }
    return;
  }

  // أي ضغطة تانية جوه پانل سعر الحصة (زي التسمية أو المساحة الفاضية)
  // متفتحش المودال بالغلط.
  if (event.target.closest('.attendance-price-panel')) {
    return;
  }

  const card = event.target.closest('.record-card');
  if (card) {
    const record = registrations.find((item) => item.id === card.dataset.recordId);
    if (record) openRecordModal(record);
  }
});

// كتابة سعر يدوي في خانة "سعر تاني" بتلغي اختيار أي شريحة سعر جاهزة وتفعّل
// زرار الحفظ بالقيمة اللي المستخدم كتبها بنفسه.
recordsList.addEventListener('input', (event) => {
  const customInput = event.target.closest('.price-custom-input');
  if (!customInput) return;
  const panel = customInput.closest('.attendance-price-panel');
  if (!panel) return;
  const saveBtn = panel.querySelector('.attendance-save-btn');
  const value = customInput.value.trim();
  const numericValue = parseFloat(value);

  if (value !== '' && !Number.isNaN(numericValue) && numericValue >= 0) {
    panel.querySelectorAll('.price-chip').forEach((chip) => chip.classList.remove('selected'));
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.dataset.amount = String(numericValue);
    }
  } else if (saveBtn) {
    saveBtn.disabled = true;
    delete saveBtn.dataset.amount;
  }
});

// حالة تسجيل الدخول
if (sessionStorage.getItem('fullMarkLoggedIn') === 'true') {
  unlockApp();
} else {
  lockApp();
}

// تهيئة أولية للنموذج (سيتم إعادة توليد الكود بعد وصول أول snapshot من Firestore)
studentCodeInput.value = generateStudentCode();
