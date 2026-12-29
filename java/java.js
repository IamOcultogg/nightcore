const indicator = document.querySelector("#scroll-indicator");
const percentageText = document.querySelector("#scroll-percentage");

function updateScrollIndicator() {
    const scrollableHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0
    );

    const percentage = scrollableHeight === 0
        ? 0
        : Math.round((window.scrollY / scrollableHeight) * 100);

    const colors = ["#46c7f5", "#38c878", "#ffd83d", "#ff982e", "#ef4444"];
    const colorIndex = Math.min(Math.floor(percentage / 20), colors.length - 1);

    indicator.style.setProperty("--scroll-progress", `${percentage}%`);
    indicator.style.setProperty("--scroll-color", colors[colorIndex]);
    percentageText.textContent = `${percentage}%`;
    indicator.setAttribute("aria-valuenow", percentage);
}

window.addEventListener("scroll", updateScrollIndicator, { passive: true });
window.addEventListener("resize", updateScrollIndicator);
<<<<<<< HEAD
updateScrollIndicator();
=======
updateScrollIndicator();
>>>>>>> b57c666fd5b622834962d49977d5bd48bf5296b2
