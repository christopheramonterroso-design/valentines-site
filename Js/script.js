const yesBtn = document.querySelector(".yes");
const noBtn = document.querySelector(".no");

let size = 16;

noBtn.addEventListener("click", () => {
    size += 5;
    yesBtn.style.fontSize = size + "px";
    yesBtn.style.padding = (10 + size/2) + "px";
    noBtn.textContent = "Are you sure?";
});

// YES button opens new page
yesBtn.addEventListener("click", () => {
    window.location.href = "Subsites/yay.html";
});
