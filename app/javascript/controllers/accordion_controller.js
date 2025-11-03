import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="accordion"
export default class extends Controller {
  static targets = ["item", "content", "icon"]
  static values = {
    allowMultiple: { type: Boolean, default: false }
  }

  toggle(event) {
    const item = event.currentTarget.closest('[data-accordion-target="item"]')
    const content = item.querySelector('[data-accordion-target="content"]')
    const icon = item.querySelector('[data-accordion-target="icon"]')
    const isOpen = !content.classList.contains('hidden')

    if (!this.allowMultipleValue) {
      // Close all other items
      this.itemTargets.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherContent = otherItem.querySelector('[data-accordion-target="content"]')
          const otherIcon = otherItem.querySelector('[data-accordion-target="icon"]')
          
          if (otherContent && !otherContent.classList.contains('hidden')) {
            otherContent.classList.add('hidden')
            if (otherIcon) {
              otherIcon.classList.remove('rotate-180')
            }
          }
        }
      })
    }

    // Toggle current item
    if (isOpen) {
      content.classList.add('hidden')
      if (icon) {
        icon.classList.remove('rotate-180')
      }
    } else {
      content.classList.remove('hidden')
      if (icon) {
        icon.classList.add('rotate-180')
      }
    }
  }

  openAll() {
    this.itemTargets.forEach((item) => {
      const content = item.querySelector('[data-accordion-target="content"]')
      const icon = item.querySelector('[data-accordion-target="icon"]')
      
      if (content) {
        content.classList.remove('hidden')
      }
      if (icon) {
        icon.classList.add('rotate-180')
      }
    })
  }

  closeAll() {
    this.itemTargets.forEach((item) => {
      const content = item.querySelector('[data-accordion-target="content"]')
      const icon = item.querySelector('[data-accordion-target="icon"]')
      
      if (content) {
        content.classList.add('hidden')
      }
      if (icon) {
        icon.classList.remove('rotate-180')
      }
    })
  }
}

