// 01. DOM ELEMENT REFERENCES
const $ = (id) => document.getElementById(id);

/** Refresh Lucide icons after HTML is generated or translated dynamically. */
function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

// CUSTOMIZE HERE: Add or modify translations in the `translations` object below.
// 02. LANGUAGE TRANSLATIONS

const translations = {
  en: {
    language:"Language", welcome:"Good to see you.", subtitle:"Invoicing, made effortless.",
    create:"Create new invoice", totalInvoices:"Total invoices", totalRevenue:"Total revenue",
    paid:"Paid invoices", unpaid:"Unpaid invoices", history:"Saved invoices", search:"Search invoices",
    all:"All statuses", back:"Back to dashboard", editor:"Create invoice", details:"Invoice editor",
    issuer:"Your business", client:"Client information", settings:"Invoice settings", items:"Items / services",
    adjustments:"Adjustments & totals", preview:"Invoice document", add:"Add item", save:"Save invoice",
    print:"Print / Save PDF", reset:"Reset", duplicate:"Duplicate", saved:"Saved locally",
    unsaved:"Unsaved changes", draft:"Draft", sent:"Sent", paidStatus:"Paid", unpaidStatus:"Unpaid",
    overdue:"Overdue", from:"FROM", billTo:"BILL TO", subtotal:"Subtotal", discount:"Discount",
    tax:"Tax", shipping:"Shipping", total:"Total due", notes:"NOTES & PAYMENT INSTRUCTIONS",
    thankyou:"Thank you for your business.", empty:"No invoices found", emptyText:"Create your first invoice to get started.",
    deleteConfirm:"Delete this invoice? This cannot be undone.", resetConfirm:"Reset the current invoice to a new draft?",
    unsavedConfirm:"You have unsaved changes. Leave this invoice?", logoType:"Please use a PNG, JPG, JPEG, or WebP image.",
    logoSize:"Logo size must be 2 MB or less.", logoRemoved:"Logo removed.", savedToast:"Invoice saved locally.",
    copied:"Invoice number copied.", duplicateToast:"Invoice duplicated as a new draft.", deleted:"Invoice deleted.",
    profileSaved:"Company profile saved.", documentTitle:"INVOICE", documentKicker:"PAYMENT REQUEST",
    storageError:"Browser storage is unavailable or full. Your latest changes may not be saved.",
    statusFilterLabel:"Filter status", sortLabel:"Sort invoices",
    businessPlaceholder:"Your business", clientPlaceholder:"Client name", noItems:"No items",
    unnamedItem:"Untitled item", taxIdPrefix:"Tax ID:", purchaseOrderPrefix:"PO:",
    noClient:"No client", workspaceEyebrow:"INVOICE WORKSPACE", historyEyebrow:"INVOICE HISTORY",
    editorEyebrow:"INVOICE EDITOR", previewEyebrow:"LIVE PREVIEW",
    previewDisclaimer:"Invoice data is stored locally in this browser.", editInvoice:"Edit invoice",
    duplicateInvoice:"Duplicate invoice", deleteInvoice:"Delete invoice", itemDiscount:"DISC. %",
    issueDate:"ISSUE DATE", dueDate:"DUE DATE", invoiceNumber:"INVOICE NUMBER", description:"DESCRIPTION",
    quantity:"QTY", unitPrice:"UNIT PRICE", amount:"AMOUNT"
    ,companyName:"Company name", businessEmail:"Email address", businessPhone:"Phone number",
    businessWebsite:"Website", businessTax:"Tax ID (optional)", businessAddress:"Business address",
    logo:"Company logo", uploadLogo:"Upload logo", remove:"Remove", clientName:"Client / company name",
    clientEmail:"Email address", clientPhone:"Phone number", clientAddress:"Billing address",
    invoiceNumberLabel:"Invoice number", statusLabel:"Invoice status", currencyLabel:"Currency",
    documentLanguageLabel:"Document language", issueDateLabel:"Issue date", dueDateLabel:"Due date",
    purchaseOrder:"Purchase order number (optional)", discountLabel:"Overall discount",
    taxLabel:"Tax / VAT (%)", shippingLabel:"Shipping / other charges", templateLabel:"Invoice template",
    notesLabel:"Notes / payment instructions", paymentDetails:"Bank account / payment details",
    terms:"Terms & conditions", footer:"Invoice footer", allStatuses:"All statuses",
    newest:"Newest", oldest:"Oldest", numberSort:"Invoice number",
    autoSave:"Auto-save on", profileEyebrow:"COMPANY PROFILE", profileTitle:"Default business details",
    profileName:"Company name", profileEmail:"Email", profilePhone:"Phone", profileWebsite:"Website",
    profileAddress:"Address", cancelProfile:"Cancel", saveProfile:"Save profile",
    profileRole:"Company profile", classicTemplate:"Classic Professional",
    minimalTemplate:"Modern Minimal", corporateTemplate:"Corporate Monochrome",
    elegantTemplate:"Elegant Premium"
    ,detailsEyebrow:"DOCUMENT DETAILS", purchaseOrderPlaceholder:"PO-0001",
    taxPlaceholder:"Tax identification number", paymentPlaceholder:"Bank name, account number, payment method",
    termsPlaceholder:"Payment terms and conditions", footerPlaceholder:"Custom footer text",
    itemDescription:"Item description", itemQuantity:"Quantity", itemUnitPrice:"Unit price",
    itemRemove:"Remove item", copyNumber:"Copy invoice number",     fixedDiscount:"Fixed", themeLight:"Switch to light theme", themeDark:"Switch to dark theme",
    notesPlaceholder:""
  },
  id: {
    language:"Bahasa", welcome:"Selamat datang.", subtitle:"Pembuatan faktur menjadi mudah.",
    create:"Buat faktur baru", totalInvoices:"Total faktur", totalRevenue:"Total pendapatan",
    paid:"Faktur lunas", unpaid:"Faktur belum lunas", history:"Riwayat faktur", search:"Cari faktur",
    all:"Semua status", back:"Kembali ke dashboard", editor:"Buat faktur", details:"Editor faktur",
    issuer:"Informasi bisnis", client:"Informasi klien", settings:"Pengaturan faktur", items:"Barang / jasa",
    adjustments:"Penyesuaian & total", preview:"Dokumen faktur", add:"Tambah item", save:"Simpan faktur",
    print:"Cetak / Simpan PDF", reset:"Atur ulang", duplicate:"Duplikat", saved:"Tersimpan lokal",
    unsaved:"Perubahan belum tersimpan", draft:"Draf", sent:"Terkirim", paidStatus:"Lunas",
    unpaidStatus:"Belum lunas", overdue:"Lewat jatuh tempo", from:"DARI", billTo:"TAGIHAN UNTUK",
    subtotal:"Subtotal", discount:"Diskon", tax:"Pajak", shipping:"Pengiriman", total:"Total tagihan",
    notes:"CATATAN & PETUNJUK PEMBAYARAN", thankyou:"Terima kasih atas kerja sama Anda.",
    empty:"Faktur tidak ditemukan", emptyText:"Buat faktur pertama Anda untuk memulai.",
    deleteConfirm:"Hapus faktur ini? Tindakan ini tidak dapat dibatalkan.", resetConfirm:"Atur ulang faktur ini menjadi draf baru?",
    unsavedConfirm:"Ada perubahan yang belum tersimpan. Tinggalkan faktur ini?", logoType:"Gunakan gambar PNG, JPG, JPEG, atau WebP.",
    logoSize:"Ukuran logo maksimal 2 MB.", logoRemoved:"Logo dihapus.", savedToast:"Faktur tersimpan di browser.",
    copied:"Nomor faktur disalin.", duplicateToast:"Faktur diduplikat sebagai draf baru.", deleted:"Faktur dihapus.",
    profileSaved:"Profil perusahaan disimpan.", documentTitle:"FAKTUR", documentKicker:"PERMINTAAN PEMBAYARAN",
    storageError:"Penyimpanan browser tidak tersedia atau penuh. Perubahan terbaru mungkin tidak tersimpan.",
    statusFilterLabel:"Saring status", sortLabel:"Urutkan faktur",
    businessPlaceholder:"Bisnis Anda", clientPlaceholder:"Nama klien", noItems:"Belum ada item",
    unnamedItem:"Item tanpa nama", taxIdPrefix:"NPWP:", purchaseOrderPrefix:"PO:",
    noClient:"Tanpa klien", workspaceEyebrow:"RUANG KERJA FAKTUR", historyEyebrow:"RIWAYAT FAKTUR",
    editorEyebrow:"EDITOR FAKTUR", previewEyebrow:"PRATINJAU LANGSUNG",
    previewDisclaimer:"Data faktur disimpan secara lokal di browser ini.", editInvoice:"Edit faktur",
    duplicateInvoice:"Duplikat faktur", deleteInvoice:"Hapus faktur", itemDiscount:"DISKON %",
    issueDate:"TANGGAL TERBIT", dueDate:"JATUH TEMPO", invoiceNumber:"NOMOR FAKTUR",
    description:"DESKRIPSI", quantity:"JUMLAH", unitPrice:"HARGA SATUAN", amount:"JUMLAH"
    ,companyName:"Nama perusahaan", businessEmail:"Alamat email", businessPhone:"Nomor telepon",
    businessWebsite:"Website", businessTax:"NPWP (opsional)", businessAddress:"Alamat bisnis",
    logo:"Logo perusahaan", uploadLogo:"Unggah logo", remove:"Hapus", clientName:"Nama klien / perusahaan",
    clientEmail:"Alamat email", clientPhone:"Nomor telepon", clientAddress:"Alamat penagihan",
    invoiceNumberLabel:"Nomor faktur", statusLabel:"Status faktur", currencyLabel:"Mata uang",
    documentLanguageLabel:"Bahasa dokumen", issueDateLabel:"Tanggal terbit", dueDateLabel:"Jatuh tempo",
    purchaseOrder:"Nomor pesanan pembelian (opsional)", discountLabel:"Diskon keseluruhan",
    taxLabel:"Pajak / PPN (%)", shippingLabel:"Pengiriman / biaya lain", templateLabel:"Template faktur",
    notesLabel:"Catatan / petunjuk pembayaran", paymentDetails:"Detail rekening / pembayaran",
    terms:"Syarat & ketentuan", footer:"Footer faktur", allStatuses:"Semua status",
    newest:"Terbaru", oldest:"Terlama", numberSort:"Nomor faktur",
    autoSave:"Penyimpanan otomatis aktif", profileEyebrow:"PROFIL PERUSAHAAN", profileTitle:"Detail bisnis default",
    profileName:"Nama perusahaan", profileEmail:"Email", profilePhone:"Telepon", profileWebsite:"Website",
    profileAddress:"Alamat", cancelProfile:"Batal", saveProfile:"Simpan profil",
    profileRole:"Profil perusahaan", classicTemplate:"Klasik Profesional",
    minimalTemplate:"Minimal Modern", corporateTemplate:"Monokrom Perusahaan",
    elegantTemplate:"Elegan Premium"
    ,detailsEyebrow:"DETAIL DOKUMEN", purchaseOrderPlaceholder:"PO-0001",
    taxPlaceholder:"Nomor identifikasi pajak", paymentPlaceholder:"Nama bank, nomor rekening, metode pembayaran",
    termsPlaceholder:"Syarat dan ketentuan pembayaran", footerPlaceholder:"Teks footer khusus",
    itemDescription:"Deskripsi item", itemQuantity:"Jumlah", itemUnitPrice:"Harga satuan",
    itemRemove:"Hapus item", copyNumber:"Salin nomor faktur",     fixedDiscount:"Tetap", themeLight:"Beralih ke tema terang", themeDark:"Beralih ke tema gelap",
    notesPlaceholder:""
  }
};

// 03. APPLICATION STATE AND 04. LOCAL STORAGE MANAGEMENT
// All invoice and preference data stays in browser LocalStorage.
const STORAGE = {
  invoices:"acp_invoices_v1", draft:"acp_draft_v1", theme:"acp_theme",
  language:"acp_language", documentLanguage:"acp_document_language", profile:"acp_profile"
};

const escapeHTML = (value) => String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");
const safeNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
};
let storageWriteFailed = false;
const notifyStorageFailure = () => {
  if (storageWriteFailed) return;
  storageWriteFailed = true;
  toast((translations[interfaceLanguage] || translations.en).storageError);
};
const readText = (key, fallback = "") => {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
};
const writeText = (key, value) => {
  try { localStorage.setItem(key, value); storageWriteFailed = false; return true; }
  catch { notifyStorageFailure(); return false; }
};
const removeStorageItem = (key) => {
  try { localStorage.removeItem(key); storageWriteFailed = false; return true; }
  catch { notifyStorageFailure(); return false; }
};
const readJSON = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const writeJSON = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); storageWriteFailed = false; return true; }
  catch { notifyStorageFailure(); return false; }
};

let invoices = readJSON(STORAGE.invoices, []);
if (!Array.isArray(invoices)) invoices = [];
let currentId = null;
let dirty = false;
let draftTimer = null;
let logoData = "";
let interfaceLanguage = readText(STORAGE.language, "en");
if (!translations[interfaceLanguage]) interfaceLanguage = "en";
let documentLanguage = readText(STORAGE.documentLanguage, "en");
if (!translations[documentLanguage]) documentLanguage = "en";

const today = new Date();
const dateInputValue = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0,10);
};
const defaultDueDate = new Date(today); defaultDueDate.setDate(defaultDueDate.getDate()+14);

let items = [
  { description:"Business consultation service", quantity:1, price:1500000, discount:0 },
  { description:"Administrative support", quantity:2, price:250000, discount:0 }
];

function nextInvoiceNumber() {
  const year = today.getFullYear();
  const used = invoices.map(invoice => String(invoice.number || ""));
  let sequence = invoices.filter(invoice => String(invoice.number).startsWith(`INV-${year}-`)).length + 1;
  while (used.includes(`INV-${year}-${String(sequence).padStart(3,"0")}`)) sequence++;
  return `INV-${year}-${String(sequence).padStart(3,"0")}`;
}

function newDraft() {
  const profile = readJSON(STORAGE.profile, {});
  currentId = null;
  items = [{description:"",quantity:1,price:0,discount:0}];
  logoData = "";
  $("logoInput").value = "";
  $("logoPreview").innerHTML = "";
  $("invoiceForm").reset();
  $("businessName").value = profile.name || "";
  $("businessEmail").value = profile.email || "";
  $("businessPhone").value = profile.phone || "";
  $("businessWebsite").value = profile.website || "";
  $("businessAddress").value = profile.address || "";
  $("clientName").value = "";
  $("invoiceNumber").value = nextInvoiceNumber();
  $("invoiceStatus").value = "Draft";
  $("currency").value = "IDR";
  $("documentLanguage").value = documentLanguage;
  $("issueDate").value = dateInputValue(today);
  $("dueDate").value = dateInputValue(defaultDueDate);
  $("discount").value = "0"; $("discountType").value = "percent";
  $("tax").value = "0"; $("shipping").value = "0";
  $("templateSelect").value = "classic";
  $("notes").value = "";
  $("paymentDetails").value = "";
  $("terms").value = "";
  $("footerText").value = "";
  renderItemEditor(); updatePreview(); markClean();
}

function collectDraft() {
  return {
    id:currentId || `INV-${Date.now()}`, number:$("invoiceNumber").value.trim(),
    businessName:$("businessName").value, businessEmail:$("businessEmail").value,
    businessPhone:$("businessPhone").value, businessWebsite:$("businessWebsite").value,
    businessAddress:$("businessAddress").value, businessTax:$("businessTax").value,
    clientName:$("clientName").value, clientEmail:$("clientEmail").value,
    clientPhone:$("clientPhone").value, clientAddress:$("clientAddress").value,
    status:$("invoiceStatus").value, currency:$("currency").value,
    documentLanguage:$("documentLanguage").value, issueDate:$("issueDate").value,
    dueDate:$("dueDate").value, purchaseOrder:$("purchaseOrder").value,
    items:items.map(item => ({...item})), discount:safeNumber($("discount").value),
    discountType:$("discountType").value, tax:safeNumber($("tax").value),
    shipping:safeNumber($("shipping").value), template:$("templateSelect").value,
    notes:$("notes").value, paymentDetails:$("paymentDetails").value,
    terms:$("terms").value, footerText:$("footerText").value, logo:logoData,
    updatedAt:new Date().toISOString()
  };
}

function applyDraft(invoice) {
  currentId = invoice.id || null;
  logoData = invoice.logo || "";
  $("logoInput").value = "";
  $("logoPreview").innerHTML = logoData
    ? `<img src="${escapeHTML(logoData)}" alt="Company logo preview">`
    : "";
  const set = (id,value) => { if ($(id)) $(id).value = value ?? ""; };
  set("businessName",invoice.businessName); set("businessEmail",invoice.businessEmail);
  set("businessPhone",invoice.businessPhone); set("businessWebsite",invoice.businessWebsite);
  set("businessAddress",invoice.businessAddress); set("businessTax",invoice.businessTax);
  set("clientName",invoice.clientName); set("clientEmail",invoice.clientEmail);
  set("clientPhone",invoice.clientPhone); set("clientAddress",invoice.clientAddress);
  set("invoiceNumber",invoice.number); set("invoiceStatus",invoice.status);
  set("currency",invoice.currency);
  documentLanguage = translations[invoice.documentLanguage] ? invoice.documentLanguage : "en";
  set("documentLanguage",documentLanguage);
  set("issueDate",invoice.issueDate); set("dueDate",invoice.dueDate);
  set("purchaseOrder",invoice.purchaseOrder); set("discount",invoice.discount);
  set("discountType",invoice.discountType); set("tax",invoice.tax);
  set("shipping",invoice.shipping); set("templateSelect",invoice.template);
  set("notes",invoice.notes); set("paymentDetails",invoice.paymentDetails);
  set("terms",invoice.terms); set("footerText",invoice.footerText);
  items = (invoice.items || []).map(item => ({description:String(item.description||""),quantity:safeNumber(item.quantity),price:safeNumber(item.price),discount:safeNumber(item.discount)}));
  renderItemEditor(); updatePreview(); markClean();
}

/**
 * Formats amounts using the requested language and selected currency.
 * @param {number} value Numeric amount; underlying amounts are never converted.
 * @param {string} currency ISO currency code.
 * @returns {string} Locale-aware currency text.
 */
function formatMoney(value,currency,language=interfaceLanguage) {
  try {
    return new Intl.NumberFormat(language === "id" ? "id-ID" : "en-US",{style:"currency",currency,maximumFractionDigits:currency==="IDR" ? 0 : 2}).format(value);
  } catch { return `${currency} ${value.toLocaleString()}`; }
}
function formatDate(value,language=interfaceLanguage) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US",{day:"2-digit",month:"long",year:"numeric"}).format(date);
}

/**
 * Calculates item totals, subtotal, discount, tax, shipping, and grand total.
 * Keep financial calculations centralized here; rendering functions must not duplicate formula logic.
 * @param {Object} data Collected draft fields and line items.
 * @returns {Object} Calculated totals and item-level amounts.
 */
function calculateDraft(data) {
  const itemRows = data.items.map(item => {
    const base = safeNumber(item.quantity) * safeNumber(item.price);
    const itemDiscount = Math.min(safeNumber(item.discount),100);
    const amount = base * (1-itemDiscount/100);
    return { ...item, base, amount };
  });
  const subtotal = itemRows.reduce((sum,item)=>sum+item.amount,0);
  const discountValue = data.discountType === "fixed"
    ? Math.min(safeNumber(data.discount),subtotal)
    : subtotal * (Math.min(safeNumber(data.discount),100)/100);
  const taxable = Math.max(0,subtotal-discountValue);
  const taxAmount = taxable*(Math.min(safeNumber(data.tax),100)/100);
  const shipping = safeNumber(data.shipping);
  return {subtotal,discountValue,taxAmount,shipping,total:taxable+taxAmount+shipping,itemRows};
}

function renderItemEditor() {
  const t = translations[interfaceLanguage];
  $("itemsEditor").innerHTML = `
    <div class="item-head"><span>${t.description}</span><span>${t.quantity}</span><span>${t.unitPrice}</span><span>${t.itemDiscount}</span><span></span></div>
    ${items.map((item,index)=>`
      <div class="item-row" data-index="${index}">
        <input class="item-description" aria-label="${escapeHTML(t.itemDescription)}" data-field="description" value="${escapeHTML(item.description)}" placeholder="${escapeHTML(t.description)}">
        <input aria-label="${escapeHTML(t.itemQuantity)}" data-field="quantity" type="number" min="0" step="1" value="${safeNumber(item.quantity)}">
        <input aria-label="${escapeHTML(t.itemUnitPrice)}" data-field="price" type="number" min="0" step="100" value="${safeNumber(item.price)}">
        <input aria-label="${escapeHTML(t.itemDiscount)}" data-field="discount" type="number" min="0" max="100" step="0.01" value="${safeNumber(item.discount)}">
        <button class="remove-item" type="button" data-remove="${index}" aria-label="${escapeHTML(t.itemRemove)}"><i data-lucide="trash-2" aria-hidden="true"></i></button>
      </div>`).join("")}`;
  refreshIcons();
}

function updatePreview() {
  documentLanguage = $("documentLanguage").value || "en";
  const t = translations[documentLanguage];
  $("previewInvoiceNumber").textContent = $("invoiceNumber").value.trim() || "—";
  $("previewIssueDate").textContent = formatDate($("issueDate").value,documentLanguage);
  $("previewDueDate").textContent = formatDate($("dueDate").value,documentLanguage);
  $("previewDocumentTitle").textContent = t.documentTitle;
  $("previewDocumentKicker").textContent = t.documentKicker;
  $("previewInvoiceNumberLabel").textContent = t.invoiceNumber;
  $("previewIssueDateLabel").textContent = t.issueDate;
  $("previewDueDateLabel").textContent = t.dueDate;
  $("previewFromLabel").textContent = t.from; $("previewBillToLabel").textContent = t.billTo;
  $("descriptionHeader").textContent=t.description; $("quantityHeader").textContent=t.quantity;
  $("unitPriceHeader").textContent=t.unitPrice; $("discountHeader").textContent=t.discount.toUpperCase();
  $("amountHeader").textContent=t.amount;
  $("subtotalLabel").textContent=t.subtotal; $("discountTotalLabel").textContent=t.discount;
  $("taxTotalLabel").textContent=t.tax; $("shippingLabelPreview").textContent=t.shipping;
  $("grandTotalLabel").textContent=t.total; $("notesPreviewLabel").textContent=t.notes;
  $("thankYouText").textContent=t.thankyou;

  $("previewBusinessName").textContent = $("businessName").value.trim() || t.businessPlaceholder;
  $("previewBusinessAddress").textContent = $("businessAddress").value.trim() || "—";
  $("previewBusinessContact").textContent = [$("businessEmail").value,$("businessPhone").value].filter(Boolean).join(" · ") || "—";
  $("previewBusinessWebsite").textContent = $("businessWebsite").value.trim();
  $("previewBusinessTax").textContent = $("businessTax").value.trim() ? `${t.taxIdPrefix} ${$("businessTax").value.trim()}` : "";
  $("previewClientName").textContent = $("clientName").value.trim() || t.clientPlaceholder;
  $("previewClientAddress").textContent = $("clientAddress").value.trim() || "—";
  $("previewClientContact").textContent = [$("clientEmail").value,$("clientPhone").value].filter(Boolean).join(" · ") || "—";
  $("previewNotes").textContent = $("notes").value.trim() || "—";
  $("previewPaymentDetails").textContent = $("paymentDetails").value.trim();
  $("previewTerms").textContent = $("terms").value.trim();
  $("previewPurchaseOrder").textContent = $("purchaseOrder").value.trim() ? `${t.purchaseOrderPrefix} ${$("purchaseOrder").value.trim()}` : "";
  $("previewFooter").textContent = $("footerText").value.trim();

  const status = suggestedStatus(collectDraft());
  const statusBadge = $("previewStatus");
  statusBadge.textContent = translations[documentLanguage][status === "Paid" ? "paidStatus" : status === "Sent" ? "sent" : status === "Unpaid" ? "unpaidStatus" : status === "Overdue" ? "overdue" : "draft"];
  statusBadge.className = `status-badge status-${status.toLowerCase()}`;

  const data = collectDraft();
  const calculation = calculateDraft(data);
  const currency = $("currency").value;
  $("previewItems").innerHTML = calculation.itemRows.length
    ? calculation.itemRows.map(item=>`<tr><td>${escapeHTML(item.description||t.unnamedItem)}</td><td>${safeNumber(item.quantity).toLocaleString(documentLanguage==="id"?"id-ID":"en-US")}</td><td>${formatMoney(safeNumber(item.price),currency,documentLanguage)}</td><td>${safeNumber(item.discount).toLocaleString()}%</td><td class="align-right">${formatMoney(item.amount,currency,documentLanguage)}</td></tr>`).join("")
    : `<tr><td colspan="5" style="text-align:center;color:#94a3b8">${escapeHTML(t.noItems)}</td></tr>`;
  $("previewSubtotal").textContent = formatMoney(calculation.subtotal,currency,documentLanguage);
  $("previewDiscount").textContent = `− ${formatMoney(calculation.discountValue,currency,documentLanguage)}`;
  $("previewTax").textContent = formatMoney(calculation.taxAmount,currency,documentLanguage);
  $("previewShipping").textContent = formatMoney(calculation.shipping,currency,documentLanguage);
  $("previewTotal").textContent = formatMoney(calculation.total,currency,documentLanguage);
  $("previewLogo").src = logoData || "";
  $("previewLogo").classList.toggle("visible",Boolean(logoData));

  const template = $("templateSelect").value;
  $("invoicePaper").className = `invoice-paper template-${template}`;
  document.querySelectorAll(".template-thumb").forEach((thumb,index)=>{
    thumb.classList.toggle("active",["classic","minimal","corporate","elegant"][index] === template);
  });
  scheduleDraftSave();
}

function markDirty() {
  dirty = true;
  $("saveState").textContent = translations[interfaceLanguage].unsaved;
  $("saveState").style.color = "var(--warning)";
}
function markClean() {
  dirty = false;
  $("saveState").textContent = translations[interfaceLanguage].saved;
  $("saveState").style.color = "var(--success)";
}
function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(()=> {
    if (!writeJSON(STORAGE.draft,collectDraft())) markDirty();
  },350);
}

function showWorkspace(invoice) {
  if (invoice) applyDraft(invoice); else newDraft();
  $("dashboardView").hidden = true; $("workspaceView").hidden = false;
  window.scrollTo({top:0,behavior:"smooth"});
}
function showDashboard() {
  $("dashboardView").hidden = false; $("workspaceView").hidden = true;
  renderDashboard(); window.scrollTo({top:0,behavior:"smooth"});
}

function suggestedStatus(invoice) {
  const status = invoice.status || "Draft";
  if (!invoice.dueDate || status === "Paid" || status === "Draft") return status;
  const dueDate = new Date(`${invoice.dueDate}T23:59:59`);
  if (!Number.isNaN(dueDate.getTime()) && dueDate < new Date()) return "Overdue";
  return status;
}

function saveInvoice() {
  const invoice = collectDraft();
  if (!invoice.number) invoice.number = nextInvoiceNumber();
  invoice.status = suggestedStatus(invoice);
  let updatedInvoices;
  if (currentId) {
    const index = invoices.findIndex(row=>row.id===currentId);
    updatedInvoices = [...invoices];
    if (index >= 0) updatedInvoices[index]=invoice; else updatedInvoices.unshift(invoice);
  } else {
    updatedInvoices = [invoice,...invoices];
  }
  if (!writeJSON(STORAGE.invoices,updatedInvoices)) {
    markDirty();
    return;
  }
  invoices = updatedInvoices;
  currentId = invoice.id;
  removeStorageItem(STORAGE.draft);
  $("invoiceStatus").value = invoice.status;
  markClean(); updatePreview(); renderDashboard();
  toast(translations[interfaceLanguage].savedToast);
}

function renderDashboard() {
  const search = $("invoiceSearch").value.trim().toLowerCase();
  const filter = $("statusFilter").value;
  const sort = $("sortInvoices").value;
  const effectiveInvoices = invoices.map(invoice=>({...invoice,status:suggestedStatus(invoice)}));
  let rows = effectiveInvoices.filter(invoice=>{
    const haystack=`${invoice.number||""} ${invoice.clientName||""} ${invoice.businessName||""}`.toLowerCase();
    return (!search||haystack.includes(search)) && (filter==="all"||invoice.status===filter);
  });
  rows.sort((a,b)=>sort==="oldest"?new Date(a.updatedAt||0)-new Date(b.updatedAt||0):sort==="number"?String(a.number).localeCompare(String(b.number)):new Date(b.updatedAt||0)-new Date(a.updatedAt||0));

  $("totalInvoices").textContent = String(invoices.length);
  $("paidInvoices").textContent = String(effectiveInvoices.filter(invoice=>invoice.status==="Paid").length);
  $("unpaidInvoices").textContent = String(effectiveInvoices.filter(invoice=>invoice.status==="Unpaid"||invoice.status==="Overdue").length);
  const revenueByCurrency = new Map();
  effectiveInvoices.filter(invoice=>invoice.status==="Paid").forEach(invoice=>{
    const currency = String(invoice.currency || "IDR").toUpperCase();
    const total = calculateDraft(invoice).total;
    revenueByCurrency.set(currency,(revenueByCurrency.get(currency)||0)+total);
  });
  $("totalRevenue").innerHTML = revenueByCurrency.size
    ? [...revenueByCurrency].map(([currency,total])=>`<span>${escapeHTML(formatMoney(total,currency,interfaceLanguage))}</span>`).join("")
    : "—";

  if (!rows.length) {
    $("invoiceList").innerHTML = `<div class="empty-state"><strong>${escapeHTML(translations[interfaceLanguage].empty)}</strong><span>${escapeHTML(translations[interfaceLanguage].emptyText)}</span></div>`;
    return;
  }
  $("invoiceList").innerHTML=rows.map(invoice=>{
    const statusClass=String(invoice.status||"Draft").toLowerCase();
    const statusText=translations[interfaceLanguage][statusClass==="paid"?"paidStatus":statusClass==="sent"?"sent":statusClass==="unpaid"?"unpaidStatus":statusClass==="overdue"?"overdue":"draft"];
    return `<div class="invoice-row" data-id="${escapeHTML(invoice.id)}">
      <div><strong>${escapeHTML(invoice.number||"—")}</strong><small>${escapeHTML(invoice.clientName||translations[interfaceLanguage].noClient)}</small></div>
      <div>${escapeHTML(formatMoney(calculateDraft(invoice).total,invoice.currency||"IDR",interfaceLanguage))}</div>
      <div>${escapeHTML(formatDate(invoice.issueDate,interfaceLanguage))}</div>
      <div><span class="status-badge status-${statusClass}">${escapeHTML(statusText)}</span></div>
      <div class="row-actions"><button type="button" data-action="edit" aria-label="${translations[interfaceLanguage].editInvoice}"><i data-lucide="pencil" aria-hidden="true"></i></button><button type="button" data-action="duplicate" aria-label="${translations[interfaceLanguage].duplicateInvoice}"><i data-lucide="copy" aria-hidden="true"></i></button><button type="button" data-action="delete" aria-label="${translations[interfaceLanguage].deleteInvoice}"><i data-lucide="trash-2" aria-hidden="true"></i></button></div>
    </div>`;
  }).join("");
  refreshIcons();
}

function applyInterfaceLanguage(language) {
  interfaceLanguage=translations[language] ? language : "en";
  writeText(STORAGE.language,interfaceLanguage);
  document.documentElement.lang=interfaceLanguage;
  const t=translations[interfaceLanguage];
  $("welcomeEyebrow").textContent=t.workspaceEyebrow;
  $("historyEyebrow").textContent=t.historyEyebrow;
  $("editorEyebrow").textContent=t.editorEyebrow;
  $("previewEyebrow").textContent=t.previewEyebrow;
  $("previewDisclaimer").textContent=t.previewDisclaimer;
  $("languageLabel").textContent=t.language; $("welcomeTitle").textContent=t.welcome;
  $("welcomeSubtitle").textContent=t.subtitle; $("createInvoiceLabel").textContent=t.create;
  $("totalInvoicesLabel").textContent=t.totalInvoices; $("totalRevenueLabel").textContent=t.totalRevenue;
  $("paidInvoicesLabel").textContent=t.paid; $("unpaidInvoicesLabel").textContent=t.unpaid;
  $("historyTitle").textContent=t.history; $("invoiceSearch").placeholder=t.search;
  $("statusFilter").options[0].text=t.all;
  $("statusFilter").options[1].text=t.draft;
  $("statusFilter").options[2].text=t.sent;
  $("statusFilter").options[3].text=t.paidStatus;
  $("statusFilter").options[4].text=t.unpaidStatus;
  $("statusFilter").options[5].text=t.overdue;
  $("statusFilter").setAttribute("aria-label",t.statusFilterLabel);
  $("sortInvoices").setAttribute("aria-label",t.sortLabel);
  $("invoiceStatus").options[0].text=t.draft;
  $("invoiceStatus").options[1].text=t.sent;
  $("invoiceStatus").options[2].text=t.paidStatus;
  $("invoiceStatus").options[3].text=t.unpaidStatus;
  $("invoiceStatus").options[4].text=t.overdue;
  $("backLabel").textContent=t.back;
  $("editorTitle").textContent=t.editor; $("detailsTitle").textContent=t.details;
  $("detailsEyebrow").textContent=t.detailsEyebrow;
  $("issuerTitle").textContent=t.issuer; $("clientTitle").textContent=t.client;
  $("invoiceSettingsTitle").textContent=t.settings; $("itemsTitle").textContent=t.items;
  $("adjustmentsTitle").textContent=t.adjustments; $("previewTitle").textContent=t.preview;
  $("addItemLabel").textContent=t.add;
  $("saveInvoiceBtn").querySelector("span").textContent=t.save;
  $("printBtn").querySelector("span").textContent=t.print;
  $("resetBtn").querySelector("span").textContent=t.reset;
  $("duplicateBtn").querySelector("span").textContent=t.duplicate;
  const labelMap = [
    ["companyNameLabel",t.companyName],["businessEmailLabel",t.businessEmail],
    ["businessPhoneLabel",t.businessPhone],["businessWebsiteLabel",t.businessWebsite],
    ["businessTaxLabel",t.businessTax],["businessAddressLabel",t.businessAddress],
    ["logoLabel",t.logo],["uploadLogoLabel",t.uploadLogo],["clientNameLabel",t.clientName],
    ["clientEmailLabel",t.clientEmail],["clientPhoneLabel",t.clientPhone],
    ["clientAddressLabel",t.clientAddress],["invoiceNumberLabel",t.invoiceNumberLabel],
    ["statusLabel",t.statusLabel],["currencyLabel",t.currencyLabel],
    ["documentLanguageLabel",t.documentLanguageLabel],["issueDateLabel",t.issueDateLabel],
    ["dueDateLabel",t.dueDateLabel],["purchaseOrderLabel",t.purchaseOrder],
    ["discountLabel",t.discountLabel],["taxLabel",t.taxLabel],
    ["shippingLabel",t.shippingLabel],["templateLabel",t.templateLabel],
    ["notesLabel",t.notesLabel],["paymentDetailsLabel",t.paymentDetails],
    ["termsLabel",t.terms],["footerLabel",t.footer]
  ];
  labelMap.forEach(([id,text])=>{
    const element=$(id);
    if (!element)return;
    if (id==="logoLabel") element.textContent=text;
    else if (id==="uploadLogoLabel") {
      element.querySelector("span").textContent=text;
    } else {
      const input=element.querySelector("input, textarea, select, div");
      if (!input)return;
      element.firstChild.textContent=text;
    }
  });
  $("removeLogoBtn").querySelector("span").textContent=t.remove;
  $("copyNumberBtn").setAttribute("aria-label",t.copyNumber);
  $("copyNumberBtn").setAttribute("title",t.copyNumber);
  $("discountType").options[1].text=t.fixedDiscount;
  $("businessTax").placeholder=t.taxPlaceholder;
  $("purchaseOrder").placeholder=t.purchaseOrderPlaceholder;
  $("paymentDetails").placeholder=t.paymentPlaceholder;
  $("terms").placeholder=t.termsPlaceholder;
  $("footerText").placeholder=t.footerPlaceholder;
  $("autoSaveBadge").textContent=t.autoSave;
  $("profileRole").textContent=t.profileRole;
  $("profileEyebrow").textContent=t.profileEyebrow;
  $("profileDialogTitle").textContent=t.profileTitle;
  $("profileNameLabel").firstChild.textContent=t.profileName;
  $("profileEmailLabel").firstChild.textContent=t.profileEmail;
  $("profilePhoneLabel").firstChild.textContent=t.profilePhone;
  $("profileWebsiteLabel").firstChild.textContent=t.profileWebsite;
  $("profileAddressLabel").firstChild.textContent=t.profileAddress;
  $("cancelProfileBtn").textContent=t.cancelProfile;
  $("saveProfileBtn").textContent=t.saveProfile;
  $("profileDialog").querySelector(".dialog-close").setAttribute("aria-label",t.cancelProfile);
  $("templateSelect").options[0].text=t.classicTemplate;
  $("templateSelect").options[1].text=t.minimalTemplate;
  $("templateSelect").options[2].text=t.corporateTemplate;
  $("templateSelect").options[3].text=t.elegantTemplate;
  const currentTheme=document.documentElement.getAttribute("data-theme")==="dark" ? "dark" : "light";
  const themeLabel=currentTheme==="dark" ? t.themeLight : t.themeDark;
  $("themeBtn").setAttribute("aria-label",themeLabel);
  $("themeBtn").setAttribute("title",themeLabel);
  $("statusFilter").options[0].text=t.allStatuses;
  $("sortInvoices").options[0].text=t.newest;
  $("sortInvoices").options[1].text=t.oldest;
  $("sortInvoices").options[2].text=t.numberSort;
  renderItemEditor(); renderDashboard();
  if (!$("workspaceView").hidden) updatePreview();
  else markClean();
  refreshIcons();
}

function applyTheme(theme,persist=true) {
  if (theme==="dark") document.documentElement.setAttribute("data-theme","dark");
  else document.documentElement.removeAttribute("data-theme");
  $("themeBtn").innerHTML=`<i data-lucide="${theme==="dark"?"sun":"moon"}" aria-hidden="true"></i>`;
  $("themeBtn").setAttribute("aria-label",theme==="dark" ? "Switch to light theme" : "Switch to dark theme");
  $("themeBtn").setAttribute("title",theme==="dark" ? "Switch to light theme" : "Switch to dark theme");
  const themeColor=document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content",theme==="dark" ? "#090909" : "#ffffff");
  if (persist) writeText(STORAGE.theme,theme);
  if (window.lucide) window.lucide.createIcons();
}

function toast(message) {
  const element=document.createElement("div");
  element.className="toast"; element.textContent=message;
  $("toastRegion").appendChild(element);
  setTimeout(()=>element.remove(),3500);
}

function initTemplateThumbnails() {
  $("templateThumbnails").innerHTML=["classic","minimal","corporate","elegant"].map(template=>`
    <button class="template-thumb" type="button" data-template="${template}" aria-label="${escapeHTML(template)} template"><i></i><i></i><i></i></button>`).join("");
}

$("createInvoiceBtn").addEventListener("click",()=>showWorkspace(null));
$("homeBtn").addEventListener("click",()=>{
  if (!$("workspaceView").hidden && dirty && !confirm(translations[interfaceLanguage].unsavedConfirm)) return;
  showDashboard();
});
$("backBtn").addEventListener("click",()=>{
  if (dirty && !confirm(translations[interfaceLanguage].unsavedConfirm)) return;
  showDashboard();
});
$("resetBtn").addEventListener("click",()=>{if(confirm(translations[interfaceLanguage].resetConfirm)) newDraft();});
$("saveInvoiceBtn").addEventListener("click",saveInvoice);
$("printBtn").addEventListener("click",()=>window.print());
$("duplicateBtn").addEventListener("click",()=>{
  currentId=null; $("invoiceNumber").value=nextInvoiceNumber(); $("invoiceStatus").value="Draft";
  markDirty(); updatePreview(); saveInvoice();
  toast(translations[interfaceLanguage].duplicateToast);
});

$("themeBtn").addEventListener("click",()=>{
  const next=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";
  applyTheme(next);
});
$("languageSelect").addEventListener("change",(event)=>applyInterfaceLanguage(event.target.value));

$("invoiceForm").addEventListener("input",(event)=>{
  markDirty();
  if (event.target.id==="documentLanguage") {
    documentLanguage=event.target.value; writeText(STORAGE.documentLanguage,documentLanguage);
  }
  updatePreview();
});
$("invoiceForm").addEventListener("change",(event)=>{
  markDirty(); updatePreview();
});

$("itemsEditor").addEventListener("input",(event)=>{
  const row=event.target.closest(".item-row");
  if (!row||!event.target.dataset.field) return;
  const index=Number(row.dataset.index); const field=event.target.dataset.field;
  items[index][field]=field==="description"?event.target.value:safeNumber(event.target.value);
  markDirty(); updatePreview();
});
$("itemsEditor").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-remove]");
  if (!button)return;
  items.splice(Number(button.dataset.remove),1); renderItemEditor(); markDirty(); updatePreview();
});
$("addItemBtn").addEventListener("click",()=>{
  items.push({description:"",quantity:1,price:0,discount:0});
  renderItemEditor(); markDirty(); updatePreview();
  $("itemsEditor").querySelectorAll(".item-description").item(items.length-1).focus();
});

$("logoInput").addEventListener("change",(event)=>{
  const file=event.target.files[0]; if(!file)return;
  const allowed=["image/png","image/jpeg","image/webp"];
  if(!allowed.includes(file.type)){toast(translations[interfaceLanguage].logoType);event.target.value="";return;}
  if(file.size>2*1024*1024){toast(translations[interfaceLanguage].logoSize);event.target.value="";return;}
  const reader=new FileReader();
  reader.onload=()=>{logoData=String(reader.result||"");$("logoPreview").innerHTML=`<img src="${escapeHTML(logoData)}" alt="Company logo preview">`;markDirty();updatePreview();};
  reader.readAsDataURL(file);
});
$("removeLogoBtn").addEventListener("click",()=>{
  logoData="";$("logoInput").value="";$("logoPreview").innerHTML="";
  markDirty();updatePreview();toast(translations[interfaceLanguage].logoRemoved);
});

$("templateThumbnails").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-template]");
  if(!button)return;
  $("templateSelect").value=button.dataset.template;markDirty();updatePreview();
});
$("templateSelect").addEventListener("change",updatePreview);

$("copyNumberBtn").addEventListener("click",async()=>{
  const number=$("invoiceNumber").value.trim();if(!number)return;
  try{await navigator.clipboard.writeText(number);toast(translations[interfaceLanguage].copied);}catch{toast(number);}
});

$("invoiceList").addEventListener("click",(event)=>{
  const button=event.target.closest("[data-action]");
  if(!button)return;
  const row=button.closest("[data-id]");
  const invoice=invoices.find(item=>item.id===row.dataset.id);
  if(!invoice)return;
  if(button.dataset.action==="edit"){showWorkspace(invoice);}
  if(button.dataset.action==="duplicate"){
    const copy={...invoice,id:`INV-${Date.now()}`,number:nextInvoiceNumber(),status:"Draft",updatedAt:new Date().toISOString()};
    const updatedInvoices=[copy,...invoices];
    if(!writeJSON(STORAGE.invoices,updatedInvoices))return;
    invoices=updatedInvoices;renderDashboard();
    toast(translations[interfaceLanguage].duplicateToast);
  }
  if(button.dataset.action==="delete"){
    if(!confirm(translations[interfaceLanguage].deleteConfirm))return;
    const updatedInvoices=invoices.filter(item=>item.id!==invoice.id);
    if(!writeJSON(STORAGE.invoices,updatedInvoices))return;
    invoices=updatedInvoices;renderDashboard();
    toast(translations[interfaceLanguage].deleted);
  }
});
$("invoiceSearch").addEventListener("input",renderDashboard);
$("statusFilter").addEventListener("change",renderDashboard);
$("sortInvoices").addEventListener("change",renderDashboard);

$("profileBtn").addEventListener("click",()=>{
  const profile=readJSON(STORAGE.profile,{});
  $("profileName").value=profile.name||$("businessName").value||"";
  $("profileEmail").value=profile.email||$("businessEmail").value||"";
  $("profilePhone").value=profile.phone||$("businessPhone").value||"";
  $("profileWebsite").value=profile.website||$("businessWebsite").value||"";
  $("profileAddress").value=profile.address||$("businessAddress").value||"";
  $("profileDialog").showModal();
});
$("saveProfileBtn").addEventListener("click",(event)=>{
  event.preventDefault();
  const profile={name:$("profileName").value,email:$("profileEmail").value,phone:$("profilePhone").value,website:$("profileWebsite").value,address:$("profileAddress").value};
  if(!writeJSON(STORAGE.profile,profile))return;
  $("profileDialog").close();toast(translations[interfaceLanguage].profileSaved);
});

window.addEventListener("beforeunload",(event)=>{
  if(dirty&&!$("workspaceView").hidden){event.returnValue="";}
});

initTemplateThumbnails();
applyTheme(readText(STORAGE.theme,"light"),false);
$("languageSelect").value=interfaceLanguage;
applyInterfaceLanguage(interfaceLanguage);
renderItemEditor();
renderDashboard();
const restoredDraft=readJSON(STORAGE.draft,null);
if (restoredDraft) applyDraft(restoredDraft);
else newDraft();
// Lucide replaces <i data-lucide="..."> elements after dynamic views and items render.
if (window.lucide) window.lucide.createIcons();
