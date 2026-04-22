const arrow = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");


arrow.forEach((arrow, i) => {
    const itemNum = movieLists[i].querySelectorAll("img").length;
    let clickCnt = 0;
    arrow.addEventListener("click", () => {
        clickCnt++;
        if (itemNum - (4 + clickCnt) >= 0) {
            movieLists[i].style.transform = `translateX(${movieLists[i].computedStyleMap().get("transform")[0].x.value - 300}px)`
        } else {
            movieLists[i].style.transform = "translateX(0)";
            clickCnt = 0;
        }
    })

});

const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(".container,.movie-lisst-title,.navbar,.sidebar,.nav-container,.left-menue-icon,.toggle,.auth-links,.menu-list,.logo,.profile-pic,.profile-text");

ball.addEventListener("click", () => {
    items.forEach(item => {
        item.classList.toggle("active")
    })
    ball.classList.toggle("active")

})





