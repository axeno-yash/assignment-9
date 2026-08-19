const boxes = document.querySelectorAll('.boxes__box');

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        const front = document.querySelector('[data-slot="4"]');
        if (box === front) return;

        const boxSlot = box.dataset.slot;
        const frontSlot = front.dataset.slot;

        box.dataset.slot = frontSlot;
        front.dataset.slot = boxSlot;
    })
})