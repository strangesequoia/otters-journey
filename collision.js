export function checkCollision(otter, branches){
    return branches.some(branch =>
        checkTopBranchCollision(otter, branch) ||
        checkBottomBranchCollision(otter, branch)
    );
}

function checkTopBranchCollision(otter, branch) {
    if (!branch.showTop) return false;

    const otterLeft = otter.x;
    const otterRight = otter.x + otter.width;
    const otterTop = otter.y;

    const branchLeft = branch.x;
    const branchRight = branch.x + branch.width;

    const xOverlap = otterRight > branchLeft && otterLeft < branchRight;
    const yOverlap = otterTop < branch.top;  // top branch goes from 0 to branch.top

    return xOverlap && yOverlap;
}

function checkBottomBranchCollision(otter, branch) {
    if (!branch.showBottom) return false;

    const otterLeft = otter.x;
    const otterRight = otter.x + otter.width;
    const otterBottom = otter.y + otter.height;

    const branchLeft = branch.x + branch.offsetX;  // bottom branch is offset!
    const branchRight = branchLeft + branch.width;

    const xOverlap = otterRight > branchLeft && otterLeft < branchRight;
    const yOverlap = otterBottom > branch.bottom;  // bottom branch goes from branch.bottom down

    return xOverlap && yOverlap;
}