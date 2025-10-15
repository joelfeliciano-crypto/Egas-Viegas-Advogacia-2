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

// Menu mobile
const navMenu = document.querySelector(".nav-menu")
const navBrand = document.querySelector(".nav-brand")

navBrand.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Efeito parallax nas imagens dos fundadores
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const founders = document.querySelectorAll(".founder-image img")

  founders.forEach((img) => {
    const speed = 0.5
    const yPos = -(scrolled * speed)
    img.style.transform = `translateY(${yPos}px)`
  })
})
