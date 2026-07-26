const canvas = document.getElementById('posterCanvas');
const ctx = canvas.getContext('2d');
const imageUpload = document.getElementById('imageUpload');
const userNameInput = document.getElementById('userNameInput');
const downloadBtn = document.getElementById('downloadBtn');

// Modal Elements
const cropModal = document.getElementById('cropModal');
const imageToCrop = document.getElementById('imageToCrop');
const cropBtn = document.getElementById('cropBtn');
const cancelCropBtn = document.getElementById('cancelCropBtn');
const closeModal = document.getElementById('closeModal');

// Load Frame Image
const frameImg = new Image();
frameImg.src = 'photo frame.png'; 

let croppedImageElement = null; 
let cropper = null;

frameImg.onload = () => {
    drawCanvas();
};

// Listen to Name input change to redraw canvas in real-time
userNameInput.addEventListener('input', () => {
    drawCanvas();
});

// Open Modal when Image is Selected
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            imageToCrop.src = event.target.result;
            cropModal.style.display = 'flex';

            if (cropper) {
                cropper.destroy();
            }
            
            cropper = new Cropper(imageToCrop, {
                aspectRatio: 300 / 410, 
                viewMode: 1,
                background: false,
                autoCropArea: 1
            });
        };
        reader.readAsDataURL(file);
    }
});

// Handle Crop Button Click
cropBtn.addEventListener('click', () => {
    if (!cropper) return;

    const croppedCanvas = cropper.getCroppedCanvas({
        width: 235, 
        height: 318
    });

    croppedImageElement = new Image();
    croppedImageElement.onload = () => {
        drawCanvas();
        downloadBtn.disabled = false;
        closeCropModal();
    };
    croppedImageElement.src = croppedCanvas.toDataURL();
});

// Function to draw everything on the main canvas
function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Cropped User Image inside the slot area
    if (croppedImageElement) {
        ctx.drawImage(croppedImageElement, 1031,1287,250,340);
    } else {
        ctx.fillStyle = '#eaeaea';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 2. Draw Frame on top
    ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height);

    // 3. Draw User Name on top of everything
    const nameText = userNameInput.value.trim();
    if (nameText !== "") {
        ctx.save();
        
        // Font Styles (Change 'Arial' to any font you like)
        ctx.font = 'bold 30px Arial'; 
        ctx.fillStyle = '#1e3d59'; // Dark Blue/Slate color for the name
        ctx.textAlign = 'center';
        
        // Exact X and Y positions for the name. 
        // X: 825 (Center of the photo frame), Y: 810 (Just below the green border)
        ctx.fillText(nameText, 1150, 1680); 
        
        ctx.restore();
    }
}

// Close Modal logic
function closeCropModal() {
    cropModal.style.display = 'none';
    imageUpload.value = ''; 
    if (cropper) {
        cropper.destroy();
        cropper = null;
    }
}

cancelCropBtn.addEventListener('click', closeCropModal);
closeModal.addEventListener('click', closeCropModal);

// Download Action
downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'photo frame.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});