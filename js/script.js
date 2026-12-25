const firstYear = 2024;
// تُقرأ السنة من ساعة الجهاز، لذلك تتغير القيمة تلقائياً مع بداية كل عام جديد.
const currentYear = new Date().getFullYear();
// السنوات التي تتوفر لها ملفات PDF داخل مجلد calendar.
// عند إضافة ملف جديد مثل calendar/2028.pdf، أضف 2028 إلى هذه المصفوفة.
const resultYears = [2024, 2025, 2026, 2027];

// عناصر الصفحة التي ستتغير عند اختيار سنة أو عرض ملفها.
const yearSelect = document.getElementById('yearSelect');
const downloadLink = document.getElementById('downloadLink');
const fallbackDownloadLink = document.getElementById('fallbackDownloadLink');
const pdfViewer = document.getElementById('pdfViewer');
const pdfContainer = document.getElementById('pdfContainer');

// استخدم Set لمنع تكرار السنة إذا كانت موجودة في resultYears والسنة الحالية معاً.
const years = new Set(resultYears);
// أدرج السنة الحالية تلقائياً، حتى لو لم تُضف بعد إلى resultYears.
if (currentYear >= firstYear) {
    years.add(currentYear);
}

// استبعد أي سنة قبل أول سنة مدعومة، ثم رتّب الخيارات تصاعدياً وأنشئ عناصر القائمة.
for (const year of [...years].filter(year => year >= firstYear).sort((a, b) => a - b)) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
}

// اختر السنة الحالية تلقائياً؛ وإذا كان تاريخ الجهاز أقدم من firstYear فابدأ بأول سنة مدعومة.
yearSelect.value = String(Math.max(firstYear, currentYear));

// كوّن المسار اعتماداً على اسم الملف المتبع للنمط calendar/السنة.pdf،
// ثم حدّث رابط التنزيل ورابط المتصفح البديل ومصدر عارض PDF معاً.
function updatePDFLinks() {
    const pdfPath = `calendar/${yearSelect.value}.pdf`;
    downloadLink.href = pdfPath;
    fallbackDownloadLink.href = pdfPath;
    pdfViewer.data = pdfPath;
}

// عند تغيير السنة، جهّز الروابط للملف المختار دون إظهار العارض تلقائياً.
yearSelect.addEventListener('change', updatePDFLinks);

// عند طلب العرض، حدّث المسارات أولاً ثم أظهر إطار PDF داخل الصفحة.
document.getElementById('viewButton').addEventListener('click', () => {
    updatePDFLinks();
    pdfContainer.style.display = 'block';
});

// جهّز روابط السنة الافتراضية فور تحميل السكربت لتعمل وصلة التنزيل قبل العرض أيضاً.
updatePDFLinks();
