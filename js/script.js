const firstYear = 2026;
const currentYear = new Date().getFullYear();
const resultYears = [2026, 2027];
const yearSelect = document.getElementById('yearSelect');
const downloadLink = document.getElementById('downloadLink');
const fallbackDownloadLink = document.getElementById('fallbackDownloadLink');
const pdfViewer = document.getElementById('pdfViewer');
const pdfContainer = document.getElementById('pdfContainer');

const years = new Set(resultYears);
if (currentYear >= firstYear) {
    years.add(currentYear);
}

for (const year of [...years].filter(year => year >= firstYear).sort((a, b) => a - b)) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
}

yearSelect.value = String(Math.max(firstYear, currentYear));

function updatePDFLinks() {
    const pdfPath = `calendar/${yearSelect.value}.pdf`;
    downloadLink.href = pdfPath;
    fallbackDownloadLink.href = pdfPath;
    pdfViewer.data = pdfPath;
}

yearSelect.addEventListener('change', updatePDFLinks);

document.getElementById('viewButton').addEventListener('click', () => {
    updatePDFLinks();
    pdfContainer.style.display = 'block';
});

updatePDFLinks();
