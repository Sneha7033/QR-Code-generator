const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;
generateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    isEmptyInput();
});

sizes.addEventListener('change',(e)=>{
    size = e.target.value;
    isEmptyInput();
});

downloadBtn.addEventListener('click', () => {
    let img = document.querySelector('.qr-body img');
    if(img !== null) {
        let imgAtrr = img.getAttribute('src');
        downloadBtn.setAttribute("href", img.getAttribute('src'));
    }
    else{
        downloadBtn.setAttribute("href", `${document.querySelector('canvas').toDataURL}`); // canvas gives us a blank rectangle ,... toDataURL is that rectangle of perticular size
    }
})

function isEmptyInput() {
    //if(qrText.value.length > 0){
      //  generateQRCode();
    //}
    //else{
      //  alert("Enter the text or url to generate your QR code")
    //}

    qrText.value.length > 0 ? generateQRCode() : alert("Enter the text or url to generate your QR code");
}

function generateQRCode() {  
    qrContainer.innerHTML= "";
    new QRCode(qrContainer, {
        text: qrText.value,       // Text to encode in the QR code
        height: size,            // Height of QR code
        width: size,             // Width of QR code
        colorLight: "#fff",       // Background color
        colorDark: "#000",        // Foreground color
    }); 
}
