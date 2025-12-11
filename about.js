// Profile Image Upload Handler
const profileImageInput = document.getElementById("profileImageInput")
const profileImageContainer = document.querySelector(".profile-image-container")

if (profileImageInput) {
  profileImageInput.addEventListener("change", (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const placeholder = profileImageContainer.querySelector(".profile-image-placeholder")
        let profileImage = profileImageContainer.querySelector("#profileImage")

        if (!profileImage) {
          profileImage = document.createElement("img")
          profileImage.id = "profileImage"
          profileImage.alt = "Profile"
          profileImage.className = "profile-image"
          profileImageContainer.appendChild(profileImage)
        }

        profileImage.src = event.target.result
        profileImage.style.display = "block"
        if (placeholder) placeholder.style.display = "none"
      }
      reader.readAsDataURL(file)
    }
  })
}
