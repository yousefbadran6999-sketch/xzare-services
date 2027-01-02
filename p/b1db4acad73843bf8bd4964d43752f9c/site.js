"use strict";

const form = document.querySelector("form[data-request]");
const result = form.querySelector("[data-result]");
const message = form.querySelector("[data-message]");
const status = form.querySelector("[data-status]");

if (form.elements.date) {
  const now = new Date();
  const twoDigits = value => String(value).padStart(2, "0");
  form.elements.date.min = [now.getFullYear(), twoDigits(now.getMonth() + 1), twoDigits(now.getDate())].join("-");
}

document.querySelectorAll("[data-example]").forEach(link => {
  link.addEventListener("click", () => {
    form.elements.example.value = link.dataset.example;
    clearPreview();
  });
});

form.addEventListener("input", clearPreview);
form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(form);
  const reservation = form.dataset.request === "reservation";
  const rows = reservation
    ? [
      ["عدد الضيوف", fields.get("guests")],
      ["التاريخ", fields.get("date")],
      ["الوقت", fields.get("time")],
      ["الاختيار من المنيو", fields.get("example")]
    ]
    : [
      ["نوع القطعة", fields.get("example")],
      ["الكمية", fields.get("quantity")],
      ["المقاسات بالسنتيمتر", fields.get("dimensions")],
      ["الخامة أو التشطيب", fields.get("finish")]
    ];
  rows.push(["ملاحظات", fields.get("notes")]);

  message.value = [
    reservation ? "مسودة طلب حجز لمطعم سي فيو" : "مسودة طلب تسعير لمصنع الخشاب",
    ...rows.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`)
  ].join("\n");
  result.hidden = false;
  status.textContent = "الطلب جاهز للنسخ داخل المعاينة.";
});

form.querySelector("[data-copy]").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "تم نسخ نص الطلب.";
  } catch {
    message.focus();
    message.select();
    status.textContent = "النص محدد. انسخه باستخدام أمر النسخ.";
  }
});

function clearPreview() {
  result.hidden = true;
  message.value = "";
  status.textContent = "";
}
