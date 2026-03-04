import { Branch } from "./branch.js";
import { Otter } from "./otter.js"; 
import { checkCollision } from "./collision.js";
import { loadImage } from "./utils.js";
import { PopupManager } from "./popups.js";
import { BabyOtter } from "./babyOtter.js";

export class Game {
    SPEED = 3; // три пикселя за один кадр
    DISTANCE_BETWEEN_BRANCHES = 3.5 * Branch.width;
    BRANCHES_TO_WIN = 10;
    frameCount = 0;
    branchesPassed = 0;
    isRunning = false;
    babyOtter = null;
    babyOtterSpawned = false;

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

        this.popups = new PopupManager(
            this.canvas,
            () => this.start(),
            () => this.restart(),
        );
    }
        init() {
            this.popups.showStart();
        }

        async loadAssets() {
            loadImage(this.BG_IMG, './assets/bg.png')

            await Promise.all([
                loadImage(this.BG_IMG, './assets/bg.png'),
                Branch.preloadImages(),
            ]);
    }

    start() {
        this.isRunning = true;
        this.intervalId = setInterval(() => this.draw(), 10);
    }
    
    stop() {
        this.isRunning = false;
        clearInterval(this.intervalId);
    }

    restart() {
        // Reset everything
        this.branches = [new Branch(this.canvas)];
        this.otter = new Otter(this.canvas);
        this.frameCount = 0;
        this.branchesPassed = 0;
        this.babyOtter = null;
        this.babyOtterSpawned = false;
        this.start();
    }

    draw(){
        this.ctx.drawImage(this.BG_IMG, 0, 0, this.canvas.width, this.canvas.height);

        const branchingDone = this.branchesPassed >= this.BRANCHES_TO_WIN;
        if (!branchingDone && this.frameCount * this.SPEED > this.DISTANCE_BETWEEN_BRANCHES) {
            this.branches.push(new Branch(this.canvas));
            this.frameCount = 0;
        }

        // Count branches the otter has passed
        for (let i = 0; i < this.branches.length; i++) {
            if (this.branches[i].x + this.branches[i].width < this.otter.x
                && !this.branches[i].passed) {
                this.branches[i].passed = true;
                this.branchesPassed++;
            }
        }
        
        this.updateBranches();
        this.otter.update();

        // Once branching is done and all branches have cleared the screen,
        // spawn the baby otter once
        const allBranchesGone = this.branches.every(b => b.isOffscreen());
        if (branchingDone && allBranchesGone && !this.babyOtterSpawned) {
            this.babyOtter = new BabyOtter(this.canvas);
            this.babyOtterSpawned = true;
        }

        // Update and check baby otter
        if (this.babyOtter) {
            this.babyOtter.update(this.SPEED);

            if (this.babyOtter.isReached(this.otter)) {
                this.stop();
                this.popups.showWin();
                return;
            }
        }

        if (checkCollision(this.otter, this.branches)) {
            this.stop();
            this.popups.showGameOver();
            return;
        }

        this.frameCount++;
    }

    updateBranches(){
        for (let i = 0; i<this.branches.length; i++) {
            this.branches[i].update(this.SPEED);
        }
    }
}