import Cropper from 'cropperjs';
// Полифилл для toBlob
if (!HTMLCanvasElement.prototype.toBlob) {
    Object.defineProperty(HTMLCanvasElement.prototype, 'toBlob', {
        value: function (callback, type, quality) {
            const binStr = atob(this.toDataURL(type, quality).split(',')[1]),
                len = binStr.length,
                arr = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                arr[i] = binStr.charCodeAt(i);
            }
            callback(new Blob([arr], { type: type || 'image/png' }));
        },
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const imageUpload = document.getElementById('image-upload');
    const displayedImage = document.getElementById('displayed-image');
    const uploadButton = document.getElementById('upload-button');
    const cropButton = document.getElementById('crop-button');
    const downloadButton = document.getElementById('download-button');
    const croppedContainer = document.querySelector('.cropped-container');
    const imageCropped = document.getElementById('image-cropped');

    let cropper;
    
    if (!displayedImage) {
        console.error('displayedImage not found');
        return;
    }

    // Загрузка изображения
    uploadButton.addEventListener('click', () => imageUpload.click());

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            displayedImage.src = event.target.result;

            // Если изображение уже загружено, вызовите инициализацию сразу
            if (displayedImage.complete) {
                initCropper();
            } else {
                displayedImage.onload = initCropper;
            }
        };
        reader.readAsDataURL(file);
    });

    function initCropper() {
        if (cropper) cropper.destroy();
        cropper = new Cropper(displayedImage, {
            aspectRatio: NaN,
            viewMode: 1,
            autoCropArea: 0.8,
            dragMode: 'move'
        });
        console.log('Cropper initialized:', cropper);
    }

    // Обрезка изображения
    cropButton.addEventListener('click', () => {
        if (!cropper) {
            alert('Загрузите изображение перед обрезкой');
            return;
        }

        try {
            const canvas = cropper.getCroppedCanvas();
            console.log('Canvas:', canvas);
            if (!canvas) {
                throw new Error('Canvas is null');
            }
            canvas.toBlob((blob) => {
                if (!blob) {
                    alert('Не удалось создать обрезанное изображение');
                    return;
                }
                const url = URL.createObjectURL(blob);
                imageCropped.src = url;
                croppedContainer.style.display = 'block';
                window._croppedBlob = blob;
            });
        } catch (error) {
            console.error('Ошибка при обрезке:', error);
            alert(`Произошла ошибка при обрезке: ${error.message}`);
        }
    });

    // Скачивание результата
    downloadButton.addEventListener('click', () => {
        if (!window._croppedBlob) {
            alert('Сначала обрежьте изображение');
            return;
        }

        const link = document.createElement('a');
        link.download = 'cropped-image.png';
        link.href = URL.createObjectURL(window._croppedBlob);
        link.click();
    });
});

