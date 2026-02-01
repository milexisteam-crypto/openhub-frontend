    if (localStorage.getItem("theme") == null) {
        localStorage.setItem("theme", "dark")
    }

document.querySelector(".switch").addEventListener("click", () => {
    document.querySelector(".switch").classList.toggle("turn")
    const theme = document.querySelector("body").classList.toggle("dark") ? "dark" : "light"
    document.querySelector(".scrskip").classList.toggle("dark")
    localStorage.setItem("theme", theme)
})
document.querySelector(".logo").addEventListener("click", () => {
    window.location.href = "../index.html"
})
document.querySelector(".scrskip").addEventListener("click", () => {
    document.querySelector(".screrr").classList.toggle("hide")
})

    if (localStorage.getItem("theme") == "light") {
            document.querySelector(".switch").classList.toggle("turn")
    document.querySelector("body").classList.toggle("dark")
    document.querySelector(".scrskip").classList.toggle("dark")
    localStorage.setItem("theme", theme)
    }
if(window.matchMedia("(prefers-color-scheme: light)").matches) {
                document.querySelector(".switch").classList.toggle("turn")
    document.querySelector("body").classList.toggle("dark")
    document.querySelector(".scrskip").classList.toggle("dark")
    localStorage.setItem("theme", theme)
}
const params = new URLSearchParams(window.location.search);
if (params.has("search")) {
    document.querySelector(".search-input").value = params.get("search")
}
if (window.matchMedia("(max-width: 630px)").matches) {
  document.querySelector(".screrr").classList.toggle("hide")
}
else {
    document.querySelector(".screrr").classList.add("hide")
}
window.addEventListener("resize", () => {
if (window.matchMedia("(max-width: 630px)").matches) {
  document.querySelector(".screrr").classList.toggle("hide")
}
else {
    document.querySelector(".screrr").classList.add("hide")
}
});
function detectBrokenImage(img, onFail, vals = () => {return true}) {
  // 1. Obraz już załadowany
  if (img.complete) {
    if (img.naturalWidth === 0) {
     if (!vals()) onFail()
    }
    return;
  }

  // 2. Obraz dopiero się ładuje
  img.addEventListener("error", () => {if (!vals()) onFail()});
  img.addEventListener("abort", () => {if (!vals()) onFail()});
}
document.querySelectorAll(".app").forEach((item) => {
    const icon = item.querySelector("img");
    detectBrokenImage(icon, () => {icon.src = "default.png"

    }, () => { return icon.classList.contains("test")})
});