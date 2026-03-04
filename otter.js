export class Otter {
    width = 100;
    height = 50;
    hitboxWidth = 95;
    hitboxHeight = 45;

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = canvas.width / 10 ;
        this.y = canvas.height / 2;
        this.speed = 0;
        this.maxSpeed = 6;

        this.setupControls();
    }

    setupControls() {
        // Keyboard
        window.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') this.speed = -this.maxSpeed;
            if (e.key === 'ArrowDown') this.speed = this.maxSpeed;
        });
        window.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') this.speed = 0;
        });

        // Swipe on mobile
        let touchStartY = 0;
        window.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        });
        window.addEventListener('touchmove', (e) => {
            const diff = e.touches[0].clientY - touchStartY;
            if (diff < -20) this.speed = -this.maxSpeed;   // swipe up
            if (diff > 20) this.speed = this.maxSpeed;      // swipe down
        });
        window.addEventListener('touchend', () => {
            this.speed = 0;
        });
    }

    update() {
        this.y += this.speed;

        // Keep otter within canvas bounds
        if (this.y < 0) this.y = 0;
        if (this.y + this.height > this.canvas.height) {
            this.y = this.canvas.height - this.height;
        }

        this.draw();
    }

    draw() {
        // Placeholder rectangle until you have the asset
        this.ctx.fillStyle = 'brown';
        this.ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}