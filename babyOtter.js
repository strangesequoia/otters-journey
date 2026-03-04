export class BabyOtter {
    width = 50;
    height = 70;

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = canvas.width;         // starts off the right edge
        this.y = canvas.height / 2 - this.height / 2;
        this.reached = false;
    }

    update(speed) {
        this.x -= speed;               // scrolls in like branches do
        this.draw();
    }

    draw() {
        // Placeholder until you have the asset
        this.ctx.fillStyle = 'orange';
        this.ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    isReached(otter) {
        return (
            otter.x + otter.width > this.x &&
            otter.x < this.x + this.width &&
            otter.y + otter.height > this.y &&
            otter.y < this.y + this.height
        );
    }
}