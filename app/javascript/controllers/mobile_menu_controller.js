import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="mobile-menu"
export default class extends Controller {
  static targets = ["menu", "menuIcon", "closeIcon"]

  connect() {
    // Initialize state
    this.isOpen = false
  }

  toggle() {
    this.isOpen = !this.isOpen
    
    if (this.isOpen) {
      this.open()
    } else {
      this.close()
    }
  }

  open() {
    this.menuTarget.classList.remove("hidden")
    this.menuIconTarget.classList.add("hidden")
    this.closeIconTarget.classList.remove("hidden")
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = "hidden"
  }

  close() {
    this.menuTarget.classList.add("hidden")
    this.menuIconTarget.classList.remove("hidden")
    this.closeIconTarget.classList.add("hidden")
    
    // Restore body scroll
    document.body.style.overflow = ""
  }

  // Close menu when clicking outside
  closeOnClickOutside(event) {
    if (this.isOpen && !this.element.contains(event.target)) {
      this.close()
      this.isOpen = false
    }
  }

  // Close menu on escape key
  closeOnEscape(event) {
    if (this.isOpen && event.key === "Escape") {
      this.close()
      this.isOpen = false
    }
  }

  disconnect() {
    // Clean up when controller is disconnected
    document.body.style.overflow = ""
  }
}

