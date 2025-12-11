// Import EmailJS library
import emailjs from "emailjs-com"

// Initialize EmailJS with public key
emailjs.init("YOUR_PUBLIC_KEY") // Replace with your actual EmailJS public key

const contactForm = document.getElementById("contactForm")
const statusMessage = document.getElementById("statusMessage")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const projectType = document.getElementById("projectType").value
    const message = document.getElementById("message").value

    // Disable button while sending
    const submitBtn = contactForm.querySelector(".submit-button")
    submitBtn.disabled = true
    submitBtn.textContent = "Sending..."

    // Send email via EmailJS
    emailjs
      .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        to_email: "hallirumadaniyyu@gmail.com",
        from_name: name,
        from_email: email,
        project_type: projectType,
        message: message,
      })
      .then(
        (response) => {
          statusMessage.textContent = "Message sent successfully! I'll get back to you soon."
          statusMessage.classList.add("success")
          contactForm.reset()
          submitBtn.disabled = false
          submitBtn.textContent = "Send Message"

          // Clear status message after 5 seconds
          setTimeout(() => {
            statusMessage.textContent = ""
            statusMessage.classList.remove("success")
          }, 5000)
        },
        (error) => {
          statusMessage.textContent = "Error sending message. Please try again."
          statusMessage.classList.add("error")
          submitBtn.disabled = false
          submitBtn.textContent = "Send Message"

          // Clear status message after 5 seconds
          setTimeout(() => {
            statusMessage.textContent = ""
            statusMessage.classList.remove("error")
          }, 5000)
        },
      )
  })
}
