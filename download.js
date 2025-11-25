
// Script to download protected pdf file from google drive





let trustedURL;
if (window.trustedTypes && trustedTypes.createPolicy) {
    const policy = trustedTypes.createPolicy('myPolicy', {
        createScriptURL: (input) => {
            return input;
        }
    });
    trustedURL = policy.createScriptURL('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
} else {
    trustedURL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
}

// Load the jsPDF library using the trusted URL.
let jspdf = document.createElement("script");
jspdf.onload = function () {
    const { jsPDF } = window.jspdf; // Ensure to access the jsPDF class
    let pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        putOnlyUsedFonts: true,
        floatPrecision: 16
    });

    let elements = document.getElementsByTagName("img");
    for (let i = 0; i < elements.length; i++) {
        let img = elements[i];
        if (!/^blob:/.test(img.src)) {
            continue;
        }

        let canvasElement = document.createElement('canvas');
        let scaleFactor = 8; // Increased scale for maximum quality
        canvasElement.width = img.width * scaleFactor;
        canvasElement.height = img.height * scaleFactor;

        let con = canvasElement.getContext("2d");
        con.imageSmoothingEnabled = true; // Enable anti-aliasing
        con.drawImage(img, 0, 0, img.width * scaleFactor, img.height * scaleFactor);
        
        // Use JPEG with maximum quality for better output
        let imgData = canvasElement.toDataURL("image/jpeg", 1.0); // 100% quality

        // A4 page dimensions in mm
        const pdfWidth = 210;  // A4 width
        const pdfHeight = 297; // A4 height

        // Calculate scaled dimensions maintaining aspect ratio
        let imgWidth = img.width * scaleFactor;
        let imgHeight = img.height * scaleFactor;
        let ratio = imgWidth / imgHeight;

        // Adjust image size to fit within the PDF dimensions
        if (imgWidth > pdfWidth || imgHeight > pdfHeight) {
            if (ratio > 1) {
                imgWidth = pdfWidth;
                imgHeight = pdfWidth / ratio;
            } else {
                imgHeight = pdfHeight;
                imgWidth = pdfHeight * ratio;
            }
        }

        // Add image to PDF
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);

        // Add a new page if there are more images
        if (i !== elements.length - 1) {
            pdf.addPage();
        }
    }

    // Download the generated PDF.
    pdf.save("download.pdf");
};
jspdf.src = trustedURL;
document.body.appendChild(jspdf);
