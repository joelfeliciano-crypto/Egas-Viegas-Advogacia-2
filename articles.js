// Articles page functionality

document.addEventListener("DOMContentLoaded", () => {
  // Filter functionality
  const filterBtns = document.querySelectorAll(".filter-btn")
  const articleCards = document.querySelectorAll(".article-card")
  const searchInput = document.getElementById("searchInput")

  // Filter by category
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter")

      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      // Filter articles
      articleCards.forEach((card) => {
        const category = card.getAttribute("data-category")

        if (filter === "all" || category === filter) {
          card.style.display = "block"
          setTimeout(() => {
            card.style.opacity = "1"
            card.style.transform = "scale(1)"
          }, 10)
        } else {
          card.style.opacity = "0"
          card.style.transform = "scale(0.9)"
          setTimeout(() => {
            card.style.display = "none"
          }, 300)
        }
      })
    })
  })

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase()

      articleCards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase()
        const excerpt = card.querySelector(".article-excerpt").textContent.toLowerCase()

        if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
          card.style.display = "block"
          setTimeout(() => {
            card.style.opacity = "1"
            card.style.transform = "scale(1)"
          }, 10)
        } else {
          card.style.opacity = "0"
          card.style.transform = "scale(0.9)"
          setTimeout(() => {
            card.style.display = "none"
          }, 300)
        }
      })
    })
  }

  // Pagination
  const pageNums = document.querySelectorAll(".page-num")
  pageNums.forEach((num) => {
    num.addEventListener("click", () => {
      pageNums.forEach((n) => n.classList.remove("active"))
      num.classList.add("active")

      // Scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  })

  // Newsletter form
  const newsletterForms = document.querySelectorAll(".newsletter-form, .newsletter-form-large")
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      const email = form.querySelector('input[type="email"]').value
      alert(`Obrigado por se inscrever! Confirme seu e-mail: ${email}`)
      form.reset()
    })
  })

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle")
  const navLinks = document.getElementById("navLinks")

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active")
      menuToggle.classList.toggle("active")
    })
  }

  // Navbar scroll effect
  const navbar = document.getElementById("navbar")
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      navbar.style.background = "rgba(26, 26, 26, 0.98)"
      navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.1)"
    } else {
      navbar.style.background = "rgba(26, 26, 26, 0.95)"
      navbar.style.boxShadow = "none"
    }

    lastScroll = currentScroll
  })

  // Animate articles on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease forwards"
      }
    })
  }, observerOptions)

  articleCards.forEach((card) => {
    observer.observe(card)
  })
})
