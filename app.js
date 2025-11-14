const { PDFDocument } = PDFLib;

let currentFile = null;
let pdfDoc = null;

const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const pageCount = document.getElementById('pageCount');
const removeBtn = document.getElementById('removeBtn');
const options = document.getElementById('options');
const copiesInput = document.getElementById('copies');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const maintainOrderCheckbox = document.getElementById('maintainOrder');
const processBtn = document.getElementById('processBtn');
const progress = document.getElementById('progress');
const result = document.getElementById('result');
const resultInfo = document.getElementById('resultInfo');
const downloadBtn = document.getElementById('downloadBtn');
const newFileBtn = document.getElementById('newFileBtn');

dropZone.addEventListener('click', () => {
    fileInput.click();
});

browseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
});

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'application/pdf') {
        handleFile(files[0]);
    } else {
        alert('Please drop a valid PDF file');
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

removeBtn.addEventListener('click', () => {
    resetUpload();
});

increaseBtn.addEventListener('click', () => {
    const current = parseInt(copiesInput.value);
    if (current < 10) {
        copiesInput.value = current + 1;
    }
});

decreaseBtn.addEventListener('click', () => {
    const current = parseInt(copiesInput.value);
    if (current > 1) {
        copiesInput.value = current - 1;
    }
});

processBtn.addEventListener('click', async () => {
    if (!pdfDoc) return;
    
    await processPDF();
});

downloadBtn.addEventListener('click', () => {
    if (window.clonedPdfBlob) {
        const url = URL.createObjectURL(window.clonedPdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cloned_${currentFile.name}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
});

newFileBtn.addEventListener('click', () => {
    resetUpload();
});

async function handleFile(file) {
    currentFile = file;
    
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    try {
        const arrayBuffer = await file.arrayBuffer();
        pdfDoc = await PDFDocument.load(arrayBuffer);
        
        const numPages = pdfDoc.getPageCount();
        pageCount.textContent = `${numPages} page${numPages !== 1 ? 's' : ''}`;
        
        dropZone.style.display = 'none';
        fileInfo.style.display = 'flex';
        options.style.display = 'block';
    } catch (error) {
        alert('Error loading PDF: ' + error.message);
        resetUpload();
    }
}

async function processPDF() {
    const copies = parseInt(copiesInput.value);
    const maintainOrder = maintainOrderCheckbox.checked;
    
    fileInfo.style.display = 'none';
    options.style.display = 'none';
    progress.style.display = 'block';
    
    try {
        const newPdf = await PDFDocument.create();
        const numPages = pdfDoc.getPageCount();
        
        if (maintainOrder) {
            for (let i = 0; i < numPages; i++) {
                for (let c = 0; c < copies; c++) {
                    const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
                    newPdf.addPage(copiedPage);
                }
            }
        } else {
            for (let c = 0; c < copies; c++) {
                for (let i = 0; i < numPages; i++) {
                    const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
                    newPdf.addPage(copiedPage);
                }
            }
        }
        
        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        window.clonedPdfBlob = blob;
        
        const totalPages = numPages * copies;
        resultInfo.textContent = `Your PDF has been cloned successfully! Original: ${numPages} pages → Result: ${totalPages} pages`;
        
        progress.style.display = 'none';
        result.style.display = 'block';
    } catch (error) {
        alert('Error processing PDF: ' + error.message);
        progress.style.display = 'none';
        fileInfo.style.display = 'flex';
        options.style.display = 'block';
    }
}

function resetUpload() {
    currentFile = null;
    pdfDoc = null;
    window.clonedPdfBlob = null;
    fileInput.value = '';
    copiesInput.value = 2;
    maintainOrderCheckbox.checked = true;
    
    dropZone.style.display = 'block';
    fileInfo.style.display = 'none';
    options.style.display = 'none';
    progress.style.display = 'none';
    result.style.display = 'none';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
