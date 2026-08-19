const boxes = document.querySelectorAll('.boxes__box');

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        const front = document.querySelector('[data-slot="4"]');
        if (box === front) return;

        front.style.transform = "translate(-50%, -50%)";

        const boxSlot = box.dataset.slot;
        const frontSlot = front.dataset.slot;
        box.dataset.slot = frontSlot;
        front.dataset.slot = boxSlot;

        box.style.transform = "translate(-50%, -50%) scale(1.02)";
    })
})