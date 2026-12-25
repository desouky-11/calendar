const firstYear = 2026;
const currentYear = new Date().getFullYear();
const lastYear = Math.max(firstYear, currentYear);
const yearSelect = document.getElementById('yearSelect');
const downloadLink = document.getElementById('downloadLink');
const fallbackDownloadLink = document.getElementById('fallbackDownloadLink');
const pdfViewer = document.getElementById('pdfViewer');
const pdfContainer = document.getElementById('pdfContainer');

for (let year = firstYear; year <= lastYear; year++) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
}

yearSelect.value = String(lastYear);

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
