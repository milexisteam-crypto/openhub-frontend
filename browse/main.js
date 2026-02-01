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
    const theme = document.querySelector("body").classList.toggle("dark") ? "dark" : "light"
    document.querySelector(".scrskip").classList.toggle("dark")
    localStorage.setItem("theme", theme)
    }
if(window.matchMedia("(prefers-color-scheme: light)").matches) {
                document.querySelector(".switch").classList.toggle("turn")
    const theme = document.querySelector("body").classList.toggle("dark") ? "dark" : "light"
    document.querySelector(".scrskip").classList.toggle("dark")
    localStorage.setItem("theme", theme)
}
const params = new URLSearchParams(window.location.search);
if (params.has("search")) {
    document.querySelector(".search-input").value = params.get("search")
}
if (window.matchMedia("(max-width: 630px)").matches) {
  document.querySelector(".screrr").classList.toggle("add")
}
else {
    document.querySelector(".screrr").classList.add("hide")
}
window.addEventListener("resize", () => {
if (window.matchMedia("(max-width: 630px)").matches) {
  document.querySelector(".screrr").classList.toggle("add")
}
else {
    document.querySelector(".screrr").classList.remove("hide")
}
});



// render
const appslist = [
    {
        name: "Example",
        description: "Example app for testing",
        icon: null
    }
]
const createDefaultIcon = () => {
const base = document.createElement("div")
const div = document.createElement("div")
base.classList.add("icon")
base.classList.add("default")
const header = document.createElement("h1")
header.innerText = "No icon"
base.appendChild(div)
base.appendChild(div)
base.appendChild(div)
base.appendChild(div)
base.appendChild(header)
return base
}
const createTitle = (title) => {

    const titleElement = document.createElement("h1")
    titleElement.innerText = title
    titleElement.classList.add("title")
    const base = document.createElement("div")
    base.appendChild(titleElement)
    base.classList.add("titlebox")
    return base
}
const createDescription = (description) => {

    const descriptionElement = document.createElement("p")
    descriptionElement.innerText = description
    descriptionElement.classList.add("description")
    const base = document.createElement("div")
    base.appendChild(descriptionElement)
    base.classList.add("descriptionbox")
    return base
}

appslist.forEach(app => {
    const base = document.createElement("div")
    base.appendChild(createDefaultIcon())
    base.appendChild(createDescription(app.description))
    base.appendChild(createTitle(app.name))
    base.classList.add("app")
    document.querySelector(".apps").appendChild(base)
})