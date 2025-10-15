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

// Contador animado
function animateCounter(element) {
  const target = Number.parseInt(element.getAttribute("data-target"))
  const duration = 2000
  const step = target / (duration / 16)
  let current = 0

  const timer = setInterval(() => {
    current += step
    if (current >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current)
    }
  }, 16)
}

const numberObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll(".number")
        numbers.forEach((num) => animateCounter(num))
        numberObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const numbersSection = document.querySelector(".numbers-section")
if (numbersSection) {
  numberObserver.observe(numbersSection)
}

// Menu mobile
const navMenu = document.querySelector(".nav-menu")
const navBrand = document.querySelector(".nav-brand")

navBrand.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})
