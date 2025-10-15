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

// Formulário de contato
const contactForm = document.getElementById("contactForm")
const formMessage = document.getElementById("formMessage")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Simulação de envio
  formMessage.className = "form-message"
  formMessage.textContent = "Enviando mensagem..."
  formMessage.style.display = "block"

  setTimeout(() => {
    formMessage.className = "form-message success"
    formMessage.textContent = "Mensagem enviada com sucesso! Entraremos em contato em breve."
    contactForm.reset()

    setTimeout(() => {
      formMessage.style.display = "none"
    }, 5000)
  }, 2000)
})

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item")

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question")

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active")

    // Fecha todos os itens
    faqItems.forEach((faq) => faq.classList.remove("active"))

    // Abre o item clicado se não estava ativo
    if (!isActive) {
      item.classList.add("active")
    }
  })
})

// Menu mobile
const navMenu = document.querySelector(".nav-menu")
const navBrand = document.querySelector(".nav-brand")

navBrand.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Máscara de telefone
const phoneInput = document.getElementById("phone")

phoneInput.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "")

  if (value.length <= 11) {
    value = value.replace(/^(\d{2})(\d)/g, "($1) $2")
    value = value.replace(/(\d)(\d{4})$/, "$1-$2")
  }

  e.target.value = value
})
