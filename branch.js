import { loadImage } from "./utils.js";

export class Branch {
    static width = 100;
    static topBranchImg;
    static bottomBranchImg;
    width = Branch.width;
    spacing = 300;

    static async preloadImages(){
        Branch.topBranchImg = new Image();
        Branch.bottomBranchImg = new Image();
        await Promise.all([
            loadImage(Branch.topBranchImg, "./assets/top-branch.png",
            loadImage(Branch.bottomBranchImg, "./assets/bottom-branch.png"),
            )
        ]);
    }

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.canvasHeight = canvas.height;
        this.top = this.canvasHeight /10 + Math.round(Math.random() * this.canvasHeight / 4);
        this.bottom = this.top + this.spacing;
        this.x = canvas.width;
        this.offsetX = Math.round(Math.random() * 80) + 200; 
        this.showTop = Math.random() > 0.3;
        this.showBottom = Math.random() > 0.3;
    }

    draw() {
        if (this.showTop) this.ctx.drawImage(
            Branch.topBranchImg,
            this.x,
            this.top - Branch.topBranchImg.height
        )
        if (this.showBottom) this.ctx.drawImage(
            Branch.bottomBranchImg,
            this.x + this.offsetX,
            this.bottom
        )
    }

    update(speed = 3){
        this.x -= speed;
        this.draw();
    }

    isOffscreen() {
        return this.x < -this.width;
    }
}