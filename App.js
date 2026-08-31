// ==========================================================
// ASOSIY DASTUR LOGIKASI (v3)
// ==========================================================

const subjectSelect = document.getElementById("subject");
const workForm = document.getElementById("workForm");
const regenBtn = document.getElementById("regenBtn");
const downloadBtn = document.getElementById("downloadBtn");
const downloadWordBtn = document.getElementById("downloadWordBtn");
const documentEl = document.getElementById("document");
const themeToggleBtn = document.getElementById("themeToggle");

// ---------- FANLAR RO'YXATINI TO'LDIRISH ----------
SUBJECTS.forEach(fan => {
  const option = document.createElement("option");
  option.value = fan;
  option.textContent = fan;
  subjectSelect.appendChild(option);
});

// ---------- DARK / LIGHT TEMA ----------
(function initTheme() {
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);
})();

themeToggleBtn.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeToggleBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

// ---------- FORMA ----------
let lastFormData = null;

workForm.addEventListener("submit", function (e) {
  e.preventDefault();
  lastFormData = readForm();
  renderDocument(lastFormData);
  regenBtn.disabled = false;
  downloadBtn.disabled = false;
  downloadWordBtn.disabled = false;
});

regenBtn.addEventListener("click", function () {
  if (lastFormData) renderDocument(lastFormData);
});

// ---------- PDF YUKLAB OLISH ----------
downloadBtn.addEventListener("click", function () {
  const opt = {
    margin: 0,
    filename: (lastFormData ? lastFormData.topic : "mustaqil-ish") + ".pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["css", "avoid-all"], before: ".doc-page" }
  };
  html2pdf().set(opt).from(documentEl).save();
});

// ---------- WORD (.doc) YUKLAB OLISH ----------
// Bu haqiqiy .docx (OOXML) emas, balki Microsoft Word to'liq
// ochadigan maxsus HTML-asosli .doc fayl. Bunday usul hech qanday
// tashqi kutubxonasiz, to'liq brauzerning o'zida ishlaydi.
downloadWordBtn.addEventListener("click", function () {
  const clone = documentEl.cloneNode(true);
  const pages = clone.querySelectorAll(".doc-page");
  pages.forEach((el, idx) => {
    // Har bir bo'lim (Kirish, har bir BOB, Xulosa) Word'da
    // yangi sahifadan boshlanishi uchun, birinchisidan tashqari.
    if (idx > 0) {
      el.setAttribute("style", "page-break-before: always; mso-page-break-before: always;");
    }
  });

  const wordStyles = `
    body { font-family: 'Times New Roman', serif; font-size: 14pt; line-height: 1.6; color:#111; }
    h2, h3, h4 { font-family: 'Times New Roman', serif; }
    .doc-title { text-align:center; letter-spacing:2px; font-size:20pt; }
    .doc-subject, .doc-topic { text-align:center; }
    .doc-header { text-align:center; }
    .doc-ministry { font-weight:bold; text-transform:uppercase; font-size:11pt; }
    .bob-sarlavha { text-align:center; border-bottom:1px solid #999; padding-bottom:4px; }
    .bolim-sarlavha { font-weight:bold; margin-top:14pt; }
    table.doc-info td { padding:2pt 8pt 2pt 0; }
    table.doc-info td:first-child { width:120pt; color:#444; }
    .doc-logo { max-height:70px; }
  `;

  const preHtml = "<html xmlns:o='urn:schemas-microsoft-com:office:office' " +
    "xmlns:w='urn:schemas-microsoft-com:office:word' " +
    "xmlns='http://www.w3.org/TR/REC-html40'>" +
    "<head><meta charset='utf-8'><title>Mustaqil ish</title>" +
    "<style>" + wordStyles + "</style></head><body>";
  const postHtml = "</body></html>";
  const fullHtml = preHtml + clone.innerHTML + postHtml;

  const blob = new Blob(["\ufeff", fullHtml], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (lastFormData ? lastFormData.topic : "mustaqil-ish") + ".doc";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

function readForm() {
  return {
    studentName: document.getElementById("studentName").value.trim() || "—",
    schoolName: document.getElementById("schoolName").value.trim() || "—",
    studentClass: document.getElementById("studentClass").value.trim() || "—",
    teacherName: document.getElementById("teacherName").value.trim() || "—",
    subject: subjectSelect.value,
    topic: document.getElementById("topic").value.trim()
  };
}

function tolish(matn, fan, mavzu) {
  return matn.replaceAll("{fan}", fan).replaceAll("{mavzu}", mavzu);
}

function paragraf(matn) {
  return `<p>${escapeHtml(matn)}</p>`;
}

// ---------- UZUN HUJJAT GENERATSIYASI ----------
function generateBody(fan, mavzu) {
  const t = (pool, soni) => tasodifiyTanla(POOLS[pool], soni).map(m => tolish(m, fan, mavzu));

  const kirish = t("kirish", 2);

  const bob1 = [
    { sarlavha: "1.1. Asosiy tushuncha va ta'rif", paragraflar: t("nazariy", 2) },
    { sarlavha: "1.2. Tarixiy jihatlari", paragraflar: t("nazariy", 2) },
    { sarlavha: "1.3. Xususiyatlari va tasnifi", paragraflar: t("nazariy", 2) },
    { sarlavha: "1.4. Boshqa mavzular bilan bog'liqligi", paragraflar: t("nazariy", 2) }
  ];

  const bob2 = [
    { sarlavha: "2.1. Mavzuning mohiyati", paragraflar: t("mohiyat", 2) },
    { sarlavha: "2.2. Ilmiy va ijtimoiy ahamiyati", paragraflar: t("mohiyat", 2) },
    { sarlavha: "2.3. Zamonaviy yondashuvlar", paragraflar: t("mohiyat", 2) },
    { sarlavha: "2.4. O'quvchi uchun ahamiyati", paragraflar: t("mohiyat", 2) }
  ];

  const bob3 = [
    { sarlavha: "3.1. Amaliy mashg'ulotlar", paragraflar: t("amaliy", 2) },
    { sarlavha: "3.2. Kundalik hayotda qo'llanilishi", paragraflar: t("amaliy", 2) },
    { sarlavha: "3.3. Tavsiya etilgan mashqlar", paragraflar: t("amaliy", 2) }
  ];

  const bob4 = [
    { sarlavha: "4.1. Misollar tahlili", paragraflar: t("tahlil", 2) },
    { sarlavha: "4.2. Taqqoslash va xulosalar", paragraflar: t("tahlil", 2) },
    { sarlavha: "4.3. Amaliy vaziyatlar", paragraflar: t("tahlil", 2) }
  ];

  const xulosa = t("xulosa", 2);

  const adabiyotlar = tasodifiyTanla(ADABIYOTLAR_RO_YXATI, ADABIYOTLAR_RO_YXATI.length)
    .map(m => tolish(m, fan, mavzu));

  return { kirish, bob1, bob2, bob3, bob4, xulosa, adabiyotlar };
}

function renderBob(raqam, sarlavha, boiimlar) {
  let html = `<h3 class="bob-sarlavha">${raqam}-BOB. ${escapeHtml(sarlavha)}</h3>`;
  boiimlar.forEach(b => {
    html += `<h4 class="bolim-sarlavha">${escapeHtml(b.sarlavha)}</h4>`;
    html += b.paragraflar.map(paragraf).join("");
  });
  return html;
}

// Har bir <section class="doc-page"> — alohida sahifa (titul,
// kirish, har bir BOB, xulosa) bo'lib, PDF va Word eksportida
// har biri o'z sahifasidan boshlanadi.
function renderDocument(data) {
  const body = generateBody(data.subject, data.topic);
  const bugun = new Date().toLocaleDateString("uz-UZ");

  documentEl.innerHTML = `
    <section class="doc-page doc-page-first">
      <div class="doc-header">
        <img src="assets/img/logo.png" alt="" class="doc-logo"
             onerror="this.style.display='none'">
        <p class="doc-ministry">O'ZBEKISTON RESPUBLIKASI XALQ TA'LIMI VAZIRLIGI</p>
        <p class="doc-school">${escapeHtml(data.schoolName)}</p>
      </div>

      <h2 class="doc-title">MUSTAQIL ISH</h2>
      <p class="doc-subject">Fan: <strong>${escapeHtml(data.subject)}</strong></p>
      <p class="doc-topic">Mavzu: <strong>${escapeHtml(data.topic)}</strong></p>

      <table class="doc-info">
        <tr><td>Bajardi:</td><td>${escapeHtml(data.studentName)}</td></tr>
        <tr><td>Sinf:</td><td>${escapeHtml(data.studentClass)}</td></tr>
        <tr><td>Tekshirdi:</td><td>${escapeHtml(data.teacherName)}</td></tr>
        <tr><td>Sana:</td><td>${bugun}</td></tr>
      </table>

      <h3>REJA:</h3>
      <ol class="doc-plan">
        <li>Kirish</li>
        <li>I BOB. Nazariy asoslari</li>
        <li>II BOB. Mohiyati va ahamiyati</li>
        <li>III BOB. Amaliy qo'llanilishi</li>
        <li>IV BOB. Tahlil va misollar</li>
        <li>Xulosa</li>
        <li>Foydalanilgan adabiyotlar</li>
      </ol>
    </section>

    <section class="doc-page">
      <h3 class="bob-sarlavha">KIRISH</h3>
      ${body.kirish.map(paragraf).join("")}
    </section>

    <section class="doc-page">
      ${renderBob(1, "Nazariy asoslari", body.bob1)}
    </section>

    <section class="doc-page">
      ${renderBob(2, "Mohiyati va ahamiyati", body.bob2)}
    </section>

    <section class="doc-page">
      ${renderBob(3, "Amaliy qo'llanilishi", body.bob3)}
    </section>

    <section class="doc-page">
      ${renderBob(4, "Tahlil va misollar", body.bob4)}
    </section>

    <section class="doc-page">
      <h3 class="bob-sarlavha">XULOSA</h3>
      ${body.xulosa.map(paragraf).join("")}

      <h3 class="bob-sarlavha">FOYDALANILGAN ADABIYOTLAR</h3>
      <ol class="doc-references">
        ${body.adabiyotlar.map(a => `<li>${escapeHtml(a)}</li>`).join("")}
      </ol>
    </section>
  `;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}