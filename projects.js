// Project Filter Functionality
const filterButtons = document.querySelectorAll(".filter-btn")
const projectCards = document.querySelectorAll(".project-card")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    button.classList.add("active")

    const filterValue = button.getAttribute("data-filter")

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category")
      if (filterValue === "all" || filterValue === category) {
        card.style.display = "block"
        card.style.animation = "fadeInUp 0.5s ease-out"
      } else {
        card.style.display = "none"
      }
    })
  })
})
