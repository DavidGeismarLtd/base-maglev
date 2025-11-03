import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="tabs"
export default class extends Controller {
  static targets = ["tab", "panel"]
  static values = {
    activeIndex: { type: Number, default: 0 }
  }

  connect() {
    this.showTab(this.activeIndexValue)
  }

  select(event) {
    const index = this.tabTargets.indexOf(event.currentTarget)
    this.showTab(index)
  }

  showTab(index) {
    this.activeIndexValue = index

    // Update tabs
    this.tabTargets.forEach((tab, i) => {
      if (i === index) {
        tab.classList.remove('bg-white', 'text-gray-700')
        tab.classList.add('bg-primary', 'text-white')
        tab.setAttribute('aria-selected', 'true')
      } else {
        tab.classList.remove('bg-primary', 'text-white')
        tab.classList.add('bg-white', 'text-gray-700', 'hover:bg-gray-100')
        tab.setAttribute('aria-selected', 'false')
      }
    })

    // Update panels
    this.panelTargets.forEach((panel, i) => {
      if (i === index) {
        panel.classList.remove('hidden')
        panel.setAttribute('aria-hidden', 'false')
      } else {
        panel.classList.add('hidden')
        panel.setAttribute('aria-hidden', 'true')
      }
    })
  }

  // Keyboard navigation
  next() {
    const nextIndex = (this.activeIndexValue + 1) % this.tabTargets.length
    this.showTab(nextIndex)
    this.tabTargets[nextIndex].focus()
  }

  previous() {
    const prevIndex = (this.activeIndexValue - 1 + this.tabTargets.length) % this.tabTargets.length
    this.showTab(prevIndex)
    this.tabTargets[prevIndex].focus()
  }
}

