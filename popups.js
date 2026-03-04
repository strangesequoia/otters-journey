export class PopupManager {
    constructor(canvas, onStart, onRestart) {
        this.canvas = canvas;
        this.onStart = onStart;
        this.onRestart = onRestart;
        this.overlay = this.createOverlay();
        document.body.appendChild(this.overlay);
    }

    createOverlay() {
        const overlay = document.createElement('div');
        overlay.style.cssText = 
            "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 100;";
        return overlay;
    }

    createPopup({ imageSrc, text, buttonText, onClose }) {
        this.overlay.innerHTML = '';
        this.overlay.style.display = 'flex';

        const box = document.createElement('div');
        box.style.cssText = "background: white; border-radius: 16px; padding: 32px; max-width: 380px; width: 90%; text-align: center; font-family: sans-serif;";

        if (imageSrc) {
            const img = document.createElement('img');
            img.src = imageSrc;
            img.style.cssText = "width: 100%; border-radius: 8px; margin-bottom: 16px;";
            box.appendChild(img);
        }

        const message = document.createElement('p');
        message.textContent = text;
        message.style.cssText = "font-size: 18px; margin-bottom: 24px; color: #333;";
        box.appendChild(message);

        const btn = document.createElement('button');
        btn.textContent = buttonText;
        btn.style.cssText = "background: #4a90d9; color: white; border: none; border-radius: 8px; padding: 12px 32px; font-size: 16px; cursor: pointer;";
        btn.addEventListener('click', () => {
            this.overlay.style.display = 'none';
            onClose();
        });
        box.appendChild(btn);

        this.overlay.appendChild(box);
    }

    showStart() {
        this.createPopup({
            imageSrc: null,          // replace with your image path e.g. './assets/start.png'
            text: 'Help the otter swim through the branches to save her baby! Use arrow keys or swipe to move.',
            buttonText: 'Start!',
            onClose: this.onStart,
        });
    }

    showWin() {
        this.createPopup({
            imageSrc: null,          // replace with your image path e.g. './assets/win.png'
            text: 'The otter saved her baby! 🦦',
            buttonText: 'Yay!',
            onClose: () => {},       // does nothing, game is already over
        });
    }

    showGameOver() {
        this.createPopup({
            imageSrc: null,          // replace with your image path e.g. './assets/gameover.png'
            text: 'Oh no! The otter got stuck! Try again?',
            buttonText: 'Retry',
            onClose: this.onRestart,
        });
    }
}