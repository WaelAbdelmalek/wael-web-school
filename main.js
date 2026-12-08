let section = document.querySelector(".our-skills");
let spans = document.querySelectorAll(".progress span");
// ++++++++++++++++++++++++++++++++++++

let stats = document.querySelector(".stats");
let spanBox = document.querySelectorAll(".number");
// ++++++++++++++++++++++++++++++++++++
let toTop = document.querySelector(".upToTop");
let start = false;
// ++++++++++++++++++++++++++++++++++++
//=====================================
window.addEventListener("scroll", function () {
  // ++++++++++++++++++++++++++++++++++++
  if (window.scrollY >= section.offsetTop - 600) {
    spans.forEach((ele) => {
      ele.style.width = ele.dataset.width;
    });
  }
  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  if (window.scrollY >= stats.offsetTop - 600) {
    if (!start) {
      spanBox.forEach((ele) => {
        let target = +ele.dataset.stat;
        let count = 0;
        let duration = 1000;
        let increment = target / (duration / 10);
        let interval = setInterval(() => {
          count += increment;
          if (count >= target) {
            ele.innerHTML = target;
            clearInterval(interval);
          } else {
            ele.innerHTML = Math.floor(count);
          }
        }, 10);
      });
      start = true;
    }
  }
  // ++++++++++++++++++++++++++++++++++++
  if (this.scrollY >= 1000) {
    toTop.classList.add("top");
  } else {
    toTop.classList.remove("top");
  }
  // ++++++++++++++++++++++++++++++++++++
});
// ====================================
// ====================================
let linkNav = document.querySelector(".aLinkJS");
let mega = document.querySelector(".mega-menu");
linkNav.addEventListener("click", function (e) {
  e.stopPropagation();
  mega.classList.toggle("show");
});
document.addEventListener("click", function (e) {
  if (!mega.contains(e.target) && !linkNav.contains(e.target)) {
    mega.classList.remove("show");
  }
});
// ====================================
// ++++++++++++++++++++++++++++++++++++
toTop.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
// ++++++++++++++++++++++++++++++++++++
// ====================================
let dayTimer = document.querySelector(".days");
let hourTimer = document.querySelector(".hours");
let minuteTimer = document.querySelector(".Minutes");
let secondTimer = document.querySelector(".seconds");
let targetDate = new Date("2026-06-04T00:00:00").getTime();
let counter = setInterval(() => {
  let now = new Date().getTime();
  let diff = targetDate - now;
  let day = Math.floor(diff / (1000 * 60 * 60 * 24));
  let hour = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let Minute = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let second = Math.floor((diff % (1000 * 60)) / 1000);
  secondTimer.innerHTML = format(second);
  minuteTimer.innerHTML = format(Minute);
  hourTimer.innerHTML = format(hour);
  dayTimer.innerHTML = format(day);
  if (diff <= 0) {
    clearInterval(counter);
    secondTimer.innerHTML = "0";
    minuteTimer.innerHTML = "0";
    hourTimer.innerHTML = "0";
    dayTimer.innerHTML = "0";
  }
}, 1000);
function format(num) {
  return num < 10 ? "0" + num : num;
}
// ====================================

let vidchose = document.querySelectorAll(".vidChose");
let vidname = document.querySelectorAll(".vidname li");
vidname.forEach((ele) => {
  let num = ele.dataset.chose;
  ele.onclick = function () {
    vidchose.forEach((e) => {
      e.classList.remove("block");
      e.classList.add("none");
    });
    vidname.forEach((e) => {
      e.style.color = "black";
    });

    vidchose[num].classList.add("block");
    vidchose[num].classList.remove("none");
    ele.style.color = "var(--main-color)";
  };
});

// ====================================

// console.log(
//   vidname.forEach((e) => {
//     console.log(e);
//   }),
// );
