import { Branch } from "./branch.js";
import { Otter } from "./otter.js"; 
import { checkCollision } from "./collision.js";
import { loadImage } from "./utils.js";

export class Game {
    SPEED = 3; // три пикселя за один кадр
    DISTANCE_BETWEEN_BRANCHES = 3.5 * Branch.width;
    frameCount = 0;

    constructor(canvas){
        this.canvas = canvas; // сохраняем канвас как свойство класса
        this.ctx = this.canvas.getContext('2d');
        const height = window.visualViewport ?
            window.visualViewport.height : window.innerHeight;
        const width = window.visualViewport ?
            Math.min(window.visualViewport.width, height * 0.6) :
            Math.min(window.innerWidth, height * 0.6);
        this.canvas.height = 900;
        this.canvas.width = 900 * width / height;

        this.BG_IMG = new Image();
        this.branches = [new Branch(this.canvas)];
        this.otter = new Otter(this.canvas); 
    }

        async loadAssets() {
            loadImage(this.BG_IMG, './assets/bg.png')

            await Promise.all([
                loadImage(this.BG_IMG, './assets/bg.png'),
                Branch.preloadImages(),
            ]);
    }

    start() {
        this.intervalId = setInterval(() => this.draw(), 10);
    }
    
    stop() {
        clearInterval(this.intervalId);
    }
    draw(){
        this.ctx.drawImage(this.BG_IMG, 0, 0, this.canvas.width, this.canvas.height);
        if (this.frameCount * this.SPEED > this.DISTANCE_BETWEEN_BRANCHES){
            this.branches.push(new Branch(this.canvas));
            this.frameCount = 0;
        }
        this.updateBranches();
        this.otter.update();

        if (checkCollision(this.otter, this.branches)) this.stop();
        this.frameCount++;
    }

    updateBranches(){
        for (let i = 0; i<this.branches.length; i++) {
            this.branches[i].update(this.SPEED);
        }
    }
}