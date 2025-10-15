// Animações de scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

document.querySelectorAll(".fade-in").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})

// Animação dos itens da lista ao passar o mouse
document.querySelectorAll(".services-list li").forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.backgroundColor = "#f0f0f0"
  })

  item.addEventListener("mouseleave", function () {
    this.style.backgroundColor = "white"
  })
})

// Menu mobile
const navMenu = document.querySelector(".nav-menu")
const navBrand = document.querySelector(".nav-brand")

navBrand.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
