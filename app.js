let webcamStream = null;
let faceMesh = null;
let capturedImage = null;

// DOM Elements
const startCameraBtn = document.getElementById('startCamera');
const capturePhotoBtn = document.getElementById('capturePhoto');
const resetBtn = document.getElementById('reset');
const uploadImageInput = document.getElementById('uploadImage');
const webcamElement = document.getElementById('webcam');
const canvasElement = document.getElementById('canvas');
const videoContainer = document.getElementById('videoContainer');
const elfContainer = document.getElementById('elfContainer');
const faceCanvas = document.getElementById('faceCanvas');
const loadingElement = document.getElementById('loading');

// Initialize Face Mesh
function initializeFaceMesh() {
    faceMesh = new FaceMesh({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/${file}`;
        }
    });

    faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });
}

// Start Camera
async function startCamera() {
    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480 }
        });

        webcamElement.srcObject = webcamStream;
        capturePhotoBtn.disabled = false;
        startCameraBtn.textContent = 'Camera Active';
        startCameraBtn.disabled = true;
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Unable to access camera. Please make sure you have granted camera permissions.');
    }
}

// Capture Photo from Camera
function capturePhoto() {
    const canvas = canvasElement;
    const context = canvas.getContext('2d');

    canvas.width = webcamElement.videoWidth;
    canvas.height = webcamElement.videoHeight;

    context.drawImage(webcamElement, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
        capturedImage = blob;
        processImage(canvas);
    });
}

// Handle Image Upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = canvasElement;
            const context = canvas.getContext('2d');

            canvas.width = img.width;
            canvas.height = img.height;
            context.drawImage(img, 0, 0);

            capturedImage = file;
            processImage(canvas);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Process Image and Detect Face
async function processImage(sourceCanvas) {
    loadingElement.style.display = 'block';
    videoContainer.style.display = 'none';

    try {
        // Initialize face mesh if not already done
        if (!faceMesh) {
            initializeFaceMesh();
        }

        // Create an image from canvas
        const imageData = sourceCanvas.toDataURL();
        const img = new Image();

        img.onload = async () => {
            // Detect face using a simple approach
            await detectAndExtractFace(sourceCanvas);
        };

        img.src = imageData;
    } catch (error) {
        console.error('Error processing image:', error);
        alert('Error detecting face. Please try again with a clearer photo.');
        loadingElement.style.display = 'none';
        videoContainer.style.display = 'block';
    }
}

// Detect and Extract Face
async function detectAndExtractFace(sourceCanvas) {
    // For simplicity, we'll extract a face region from the center of the image
    // In a production app, you'd use MediaPipe or similar for accurate face detection

    const ctx = sourceCanvas.getContext('2d');
    const width = sourceCanvas.width;
    const height = sourceCanvas.height;

    // Assume face is in the center, roughly 40% of image width
    const faceSize = Math.min(width, height) * 0.6;
    const faceX = (width - faceSize) / 2;
    const faceY = (height - faceSize) / 2.5; // Slightly higher to capture face better

    // Extract face region
    const faceData = ctx.getImageData(faceX, faceY, faceSize, faceSize);

    // Draw face on the elf's head
    const faceCtx = faceCanvas.getContext('2d');
    faceCanvas.width = faceSize;
    faceCanvas.height = faceSize;
    faceCtx.putImageData(faceData, 0, 0);

    // Make face circular (optional - creates a nice effect)
    makeCircular(faceCanvas);

    // Show the elf
    loadingElement.style.display = 'none';
    elfContainer.style.display = 'block';
    resetBtn.style.display = 'inline-block';

    // Stop camera if it's running
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamStream = null;
    }
}

// Make the face canvas circular
function makeCircular(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Create a temporary canvas
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext('2d');

    // Copy current canvas to temp
    tempCtx.drawImage(canvas, 0, 0);

    // Clear original canvas
    ctx.clearRect(0, 0, width, height);

    // Create circular clipping path
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, Math.min(width, height) / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Draw the image back with circular clip
    ctx.drawImage(tempCanvas, 0, 0);
}

// Reset and try again
function reset() {
    elfContainer.style.display = 'none';
    videoContainer.style.display = 'block';
    resetBtn.style.display = 'none';
    startCameraBtn.disabled = false;
    startCameraBtn.textContent = 'Start Camera';
    capturePhotoBtn.disabled = true;

    // Clear the face canvas
    const faceCtx = faceCanvas.getContext('2d');
    faceCtx.clearRect(0, 0, faceCanvas.width, faceCanvas.height);

    capturedImage = null;
}

// Event Listeners
startCameraBtn.addEventListener('click', startCamera);
capturePhotoBtn.addEventListener('click', capturePhoto);
resetBtn.addEventListener('click', reset);
uploadImageInput.addEventListener('change', handleImageUpload);

// Initialize
initializeFaceMesh();
