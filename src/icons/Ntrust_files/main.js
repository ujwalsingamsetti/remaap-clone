function showLoader() {
  document.querySelector(".loader-container").style.display = "flex"
}

function hideLoader() {
  document.querySelector(".loader-container").style.display = "none"
}
showLoader()
setTimeout(hideLoader, 500)
document.addEventListener("DOMContentLoaded", () => {
  const expandAllButton = document.querySelector(".expand_all_button")
  const collapseAllButton = document.querySelector(".collapse_all_button")

  // Ensure all collapsible sections and arrows start open
  document.querySelectorAll(".collapsible-body").forEach((body) => {
    body.classList.add("open") // Open all sections initially
  })
  document.querySelectorAll(".up-arrow").forEach((arrow) => {
    arrow.classList.remove("d-none") // Show up-arrow
  })
  document.querySelectorAll(".down-arrow").forEach((arrow) => {
    arrow.classList.add("d-none") // Hide down-arrow
  })

  // Set initial visibility for buttons
  expandAllButton.style.display = "none" // Hide Expand All button
  collapseAllButton.style.display = "flex" // Show Collapse All button

  // Expand All Functionality
  expandAllButton.addEventListener("click", () => {
    document.querySelectorAll(".collapsible-body").forEach((body) => {
      body.classList.add("open") // Open all sections
    })
    document.querySelectorAll(".up-arrow").forEach((arrow) => {
      arrow.classList.remove("d-none") // Show up-arrow
    })
    document.querySelectorAll(".down-arrow").forEach((arrow) => {
      arrow.classList.add("d-none") // Hide down-arrow
    })

    // Toggle button visibility
    expandAllButton.style.display = "none"
    collapseAllButton.style.display = "flex"
  })

  // Collapse All Functionality
  collapseAllButton.addEventListener("click", () => {
    document.querySelectorAll(".collapsible-body").forEach((body) => {
      body.classList.remove("open") // Close all sections
    })
    document.querySelectorAll(".up-arrow").forEach((arrow) => {
      arrow.classList.add("d-none") // Hide up-arrow
    })
    document.querySelectorAll(".down-arrow").forEach((arrow) => {
      arrow.classList.remove("d-none") // Show down-arrow
    })

    // Toggle button visibility
    collapseAllButton.style.display = "none"
    expandAllButton.style.display = "flex"
  })
})

// Toggle accordion open/close
document.querySelectorAll(".toggle-arrow").forEach((arrow) => {
  arrow.addEventListener("click", function () {
    const listItem = this.closest("li") // Assuming arrows are in <li>
    const body = listItem.querySelector(".collapsible-body")

    // Toggle the collapsible content
    body.classList.toggle("open")

    // Toggle arrow visibility
    const upArrow = listItem.querySelector(".up-arrow")
    const downArrow = listItem.querySelector(".down-arrow")

    upArrow.classList.toggle("d-none")
    downArrow.classList.toggle("d-none")
  })
})

// Grid and table show/hide
document
  .querySelectorAll(".grid-menu, .grid-viewIcon, .underline")
  .forEach((arrow) => {
    arrow.addEventListener("click", function () {
      const listItem = this.closest("li")
      const table = listItem.querySelector(".table-view")
      const grid = listItem.querySelector(".grid-view")
      const gridIcon = listItem.querySelector(".grid-menu")
      const gridViewIcon = listItem.querySelector(".grid-viewIcon")
      const underline = listItem.querySelector(".underline")

      const isTableVisible = table.style.display === "none"
      table.style.display = isTableVisible ? "block" : "none"
      grid.style.display = isTableVisible ? "none" : "block"
      underline.style.display = isTableVisible ? "block" : "none"

      gridIcon.style.display = isTableVisible ? "block" : "none"
      gridViewIcon.style.display = isTableVisible ? "none" : "block"
    })
  })


  document.addEventListener("DOMContentLoaded", function () {
    // Get all icon sets
    const iconSets = document.querySelectorAll(".icon-set")

    // Iterate over each icon set
    iconSets.forEach((set) => {
      const actionMenuIcon = set.querySelector(".action-menu_last_grid")
      const cancelIcon = set.querySelector(".cancel-icon_last_grid")
      const hiddenIcons = set.querySelectorAll(".hidden-icon")

      // Click event for Action Menu
      actionMenuIcon.addEventListener("click", () => {
        hiddenIcons.forEach((icon) => {
          icon.style.display = "inline" // Show hidden icons
        })
        actionMenuIcon.style.display = "none" // Hide Action Menu
      })

      // Click event for Cancel Icon
      cancelIcon.addEventListener("click", () => {
        hiddenIcons.forEach((icon) => {
          icon.style.display = "none" // Hide hidden icons
          // icon.style.marginTop = "7px" // Add margin-top
        })
        actionMenuIcon.style.display = "inline" // Show Action Menu

        // Hide tooltips (optional)
        const tooltips = document.querySelectorAll(".custom-tooltip")
        tooltips.forEach((tooltip) => {
          tooltip.style.opacity = "0" // Hide the tooltip
          tooltip.style.left = "" // Reset the left positioning
          tooltip.style.top = "" // Reset the top positioning (optional)
        })
      })
    })
  })

  function setupAreaFunctionality(areaSelector, options = {}) {
    const area = document.querySelector(areaSelector)

    if (!area) return

    const rightIconsContainer = area.querySelector(".accordian_right_icons")
    if (!rightIconsContainer) return

    const toggleIcons = rightIconsContainer.querySelectorAll(".toggle-icon")
    const actionMenu = rightIconsContainer.querySelector(".action-menu")
    const cancelIcon = rightIconsContainer.querySelector(".cancel-icon")
    const gridIcon = options.enableGrid
      ? rightIconsContainer.querySelector(".grid-menu")
      : null
    const gridViewIcon = options.enableGrid
      ? rightIconsContainer.querySelector(".grid-viewIcon")
      : null

    let isGridView = false // Track grid/table view only if grid functionality is enabled.

    // Function to reset Action Menu state
    function resetActionMenu() {
      if (actionMenu) actionMenu.style.display = "inline"
      if (cancelIcon) cancelIcon.style.display = "none"
      // cancelIcon.style.marginTop = "7px"

      toggleIcons.forEach((icon) => {
        icon.style.display = "none"
      })
      const tooltips = document.querySelectorAll(".custom-tooltip")
      tooltips.forEach((tooltip) => {
        tooltip.style.opacity = "0" // Hide the tooltip
        tooltip.style.left = "" // Reset the left positioning
        tooltip.style.top = "" // Reset the top positioning (optional)
      })
    }
    resetActionMenu()
    // Action menu click event
    if (actionMenu) {
      actionMenu.addEventListener("click", () => {
        actionMenu.style.display = "none"
        if (cancelIcon) cancelIcon.style.display = "inline"

        toggleIcons.forEach((icon) => {
          const actionType = icon.dataset.action

          if (options.enableGrid && isGridView) {
            // In Grid View, show only non-grid-specific icons
            if (!["delete", "copy", "edit"].includes(actionType)) {
              icon.style.display = "inline"
            }
          } else {
            // In other cases (Table View or No Grid), show all icons
            icon.style.display = "inline"
          }
        })
      })
    }

    // Cancel icon click event
    if (cancelIcon) {
      cancelIcon.addEventListener("click", resetActionMenu)
    }

    if (options.enableGrid) {
      // Grid and Table toggle functionality with reset
      if (gridIcon) {
        gridIcon.addEventListener("click", () => {
          gridIcon.style.display = "none"
          if (gridViewIcon) gridViewIcon.style.display = "inline"
          isGridView = true

          resetActionMenu()
        })
      }

      if (gridViewIcon) {
        gridViewIcon.addEventListener("click", () => {
          if (gridIcon) gridIcon.style.display = "inline"
          gridViewIcon.style.display = "none"
          isGridView = false

          resetActionMenu()
        })
      }
    }
  }
function setupAreaFunctionalityNexted(areaSelector, options = {}) {
  const area = document.querySelector(areaSelector)

  if (!area) return

  const rightIconsContainer = area.querySelector(".accordian_right_icons")
  if (!rightIconsContainer) return

  const toggleIcons = rightIconsContainer.querySelectorAll(".toggle-icon")
  const actionMenu = rightIconsContainer.querySelector(".action-menu")
  const cancelIcon = rightIconsContainer.querySelector(".cancel-icon")
  const gridIcon = options.enableGrid
    ? rightIconsContainer.querySelector(".grid-menu1")
    : null
  const gridViewIcon = options.enableGrid
    ? rightIconsContainer.querySelector(".grid-viewIcon1")
    : null

  let isGridView = false // Track grid/table view only if grid functionality is enabled.

  // Function to reset Action Menu state
  function resetActionMenu() {
    if (actionMenu) actionMenu.style.display = "inline"
    if (cancelIcon) cancelIcon.style.display = "none"
    // cancelIcon.style.marginTop = "7px"

    toggleIcons.forEach((icon) => {
      icon.style.display = "none"
    })
  }
  resetActionMenu()
  // Action menu click event
  if (actionMenu) {
    actionMenu.addEventListener("click", () => {
      actionMenu.style.display = "none"
      if (cancelIcon) cancelIcon.style.display = "inline"

      toggleIcons.forEach((icon) => {
        const actionType = icon.dataset.action

        if (options.enableGrid && isGridView) {
          // In Grid View, show only non-grid-specific icons
          if (!["delete", "copy", "edit"].includes(actionType)) {
            icon.style.display = "inline"
          }
        } else {
          // In other cases (Table View or No Grid), show all icons
          icon.style.display = "inline"
        }
      })
    })
  }

  // Cancel icon click event
  if (cancelIcon) {
    cancelIcon.addEventListener("click", resetActionMenu)
  }

  if (options.enableGrid) {
    // Grid and Table toggle functionality with reset
    if (gridIcon) {
      gridIcon.addEventListener("click", () => {
        gridIcon.style.display = "none"
        if (gridViewIcon) gridViewIcon.style.display = "inline"
        isGridView = true

        resetActionMenu()
      })
    }

    if (gridViewIcon) {
      gridViewIcon.addEventListener("click", () => {
        if (gridIcon) gridIcon.style.display = "inline"
        gridViewIcon.style.display = "none"
        isGridView = false

        resetActionMenu()
      })
    }
  }
}

setupAreaFunctionality("#leaseAccordion", { enableGrid: false })
setupAreaFunctionality("#billingAccordion", { enableGrid: false })
setupAreaFunctionality("#leaseActivityAccordion", { enableGrid: true }) // With Grid View
setupAreaFunctionality("#contactsAccordion", { enableGrid: true }) // With Grid View
setupAreaFunctionality("#leaselogAccordion", { enableGrid: true }) // With Grid View
setupAreaFunctionalityNexted("#leaselognextedAccordian", { enableGrid: true }) // With Grid View

document.querySelectorAll(".grid-menu1, .grid-viewIcon1").forEach((icon) => {
  icon.addEventListener("click", function () {
    const listItem = this.closest("li")
    const table = listItem.querySelector(".table-view1")
    const grid = listItem.querySelector(".grid-view1")
    const gridIcon = listItem.querySelector(".grid-menu1")
    const gridViewIcon = listItem.querySelector(".grid-viewIcon1")

    // Toggle display between table and grid
    const isTableVisible = table.style.display === "none"
    table.style.display = isTableVisible ? "block" : "none"
    grid.style.display = isTableVisible ? "none" : "block"

    // Toggle icons visibility
    gridIcon.style.display = isTableVisible ? "block" : "none"
    gridViewIcon.style.display = isTableVisible ? "none" : "block"
  })
})

// Open the dropdown menu
document.getElementById("menuBar").addEventListener("click", function (event) {
  event.stopPropagation() // Prevent triggering document click
  document.getElementById("menuBar").classList.add("hidden")
  document.getElementById("closeBar").classList.remove("hidden")
  document.getElementById("dropdownMenu").classList.remove("hidden")
})

// Close the dropdown menu
document.getElementById("closeBar").addEventListener("click", function (event) {
  event.stopPropagation() // Prevent triggering document click
  document.getElementById("closeBar").classList.add("hidden")
  document.getElementById("menuBar").classList.remove("hidden")
  document.getElementById("dropdownMenu").classList.add("hidden")
})

// Close the dropdown when clicking outside
document.addEventListener("click", function (event) {
  const dropdownMenu = document.getElementById("dropdownMenu")
  const menuBar = document.getElementById("menuBar")
  const closeBar = document.getElementById("closeBar")

  // Check if the click is outside the menu and dropdown
  if (!dropdownMenu.contains(event.target) && !menuBar.contains(event.target)) {
    dropdownMenu.classList.add("hidden")
    closeBar.classList.add("hidden")
    menuBar.classList.remove("hidden")
  }
})

document.querySelectorAll(".th-filter-icon0").forEach((header) => {
  const filledIcon = header.querySelector(".filled-icon")
  const unfilledIcon = header.querySelector(".unfilled-icon")
  let show = true
  header.addEventListener("click", () => {
    // Toggle the icon visibility
    filledIcon.style.display =
      filledIcon.style.display === "none" ? "inline" : "none"
    unfilledIcon.style.display =
      unfilledIcon.style.display === "none" ? "inline" : "none"
    const filterRow = document.querySelector(".show-filters0")
    if (show) {
      filterRow.style.display = "table-row"
    } else {
      filterRow.style.display = "none"
    }
    show = !show
  })
})
document.addEventListener("DOMContentLoaded", () => {
  const filterRow = document.querySelector(".show-filters")

  
  if (filterRow) filterRow.style.display = "none"

  document.querySelectorAll(".th-filter-icon").forEach((header) => {
    const filledIcon = header.querySelector(".filled-icon")
    const unfilledIcon = header.querySelector(".unfilled-icon")

    let show = false // Set initial state to hidden

    if (filledIcon) filledIcon.style.display = "none" // Hide filled icon initially
    if (unfilledIcon) unfilledIcon.style.display = "inline" // Show unfilled icon initially
    header.addEventListener("click", () => {
      // Toggle the icon visibility
      if (filledIcon && unfilledIcon) {
        filledIcon.style.display = show ? "none" : "inline"
        unfilledIcon.style.display = show ? "inline" : "none"
      }

      // Toggle the filter row visibility
      if (filterRow) {
        filterRow.style.display = show ? "none" : "table-row"
      }

      show = !show
    })
  })
})

document.querySelectorAll(".th-nextedfilter-icon").forEach((header) => {
  const filledIcon = header.querySelector(".filled-icon1")
  const unfilledIcon = header.querySelector(".unfilled-icon1")
  let show = true
  header.addEventListener("click", () => {
    // Toggle the icon visibility
    filledIcon.style.display =
      filledIcon.style.display === "none" ? "inline" : "none"
    unfilledIcon.style.display =
      unfilledIcon.style.display === "none" ? "inline" : "none"

    // Show the filter input row
    const filterRow = document.querySelector(".show-filters1")
   

    if (show) {
      filterRow.style.display = "table-row"
    } else {
      filterRow.style.display = "none"
    }
    show = !show
  })
})
document.addEventListener("DOMContentLoaded", () => {
  // Ensure the filter input row and icons are in the correct initial state
  const filterRow = document.querySelector(".show-filters-contacts")


  if (filterRow) filterRow.style.display = "none" // Hide filter row initially

  document.querySelectorAll(".th-filters_contacts").forEach((header) => {
    const filledIcon = header.querySelector(".filled-icon1")
    const unfilledIcon = header.querySelector(".unfilled-icon1")
    let show = false // Set initial state to hide

    if (filledIcon) filledIcon.style.display = "none" // Hide filled icon initially
    if (unfilledIcon) unfilledIcon.style.display = "inline" // Show unfilled icon initially

    header.addEventListener("click", () => {
      // Toggle the icon visibility
      if (filledIcon && unfilledIcon) {
        filledIcon.style.display = show ? "none" : "inline" // Show filled icon when active
        unfilledIcon.style.display = show ? "inline" : "none" // Show unfilled icon when inactive
      }

      // Toggle the filter row visibility
      if (filterRow) {
        filterRow.style.display = show ? "none" : "table-row"
      }

      // Update visibility state
      show = !show
    })
  })
})

const toggleIcon = document.getElementById("tabledownIcon")
const tableUpIcon = document.getElementById("tableUpIcon")
const nestedRows = document.querySelectorAll(".nexted_table_header") // Select all the rows

// Initially hide the nested rows
nestedRows.forEach((row) => {
  row.style.display = "none"
})

const toggleRows = () => {
  nestedRows.forEach((row) => {
    if (row.style.display === "none" || row.style.display === "") {
      row.style.display = "table-row" // Show the row
    } else {
      row.style.display = "none" // Hide the row
    }
  })
}

// Add a click event listener to the down icon
toggleIcon.addEventListener("click", function () {
  nestedRows.forEach((row) => {
    if (row.style.display === "none" || row.style.display === "") {
      row.style.display = "table-row" // Show the row
    } else {
      row.style.display = "none" // Hide the row
    }
  })

  toggleIcon.style.display = "none" // Hide the down icon
  tableUpIcon.style.display = "inline" // Show the up icon
})

// Add a click event listener to the up icon
tableUpIcon.addEventListener("click", function () {
  nestedRows.forEach((row) => {
    if (row.style.display === "none" || row.style.display === "") {
      row.style.display = "table-row" // Show the row
    } else {
      row.style.display = "none" // Hide the row
    }
  })

  toggleIcon.style.display = "inline" // Show the down icon
  tableUpIcon.style.display = "none" // Hide the up icon
})

//checkbox dropdown

// Toggle dropdown for a specific dropdown
function toggleDropdown(dropdownId) {
  const allDropdowns = document.querySelectorAll(".multiselect")
  allDropdowns.forEach((dropdown) => {
    if (dropdown.getAttribute("data-dropdown-id") === dropdownId) {
      dropdown.classList.toggle("open") // Open the clicked dropdown
    } else {
      dropdown.classList.remove("open") // Close others
    }
  })
}
function selectSingleOption(dropdownId, value) {
  const dropdown = document.querySelector(`[data-dropdown-id="${dropdownId}"]`)
  const selectedOptions = dropdown.querySelector(".selectBoxContent input")
  if (selectedOptions) {
    selectedOptions.value = value // Update selected value
  }
  dropdown.classList.remove("open") // Close the dropdown
}

// Update selected options for a specific dropdown
document.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    const dropdown = event.target.closest(".multiselect")
    if (dropdown && dropdown.getAttribute("data-type") === "multi") {
      const checkboxes = dropdown.querySelectorAll(
        '.dropdown-options input[type="checkbox"]'
      )
      const selected = Array.from(checkboxes)
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value)
      const selectedOptions = dropdown.querySelector(".selectBoxContent input")
      selectedOptions.value = selected.length
        ? selected.join(", ")
        : "Please Select"
    }
  }
})

function selectTableOption(dropdownId, value) {
  const dropdown = document.querySelector(`[data-dropdown-id="${dropdownId}"]`)
  const selectedOptions = dropdown.querySelector(".selectBoxContent input")
  selectedOptions.value = value // Update selected value
  dropdown.classList.remove("open") // Close dropdown
}

// Close dropdowns when clicking outside
document.addEventListener("click", (event) => {
  const allDropdowns = document.querySelectorAll(".multiselect")
  allDropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("open")
    }
  })
})

// Modal left and right Animation

function toggleModalView(baseId) {
  const leftContent = document.getElementById(`leftContent${baseId}`)
  const rightContent = document.getElementById(`rightContent${baseId}`)
  const inputFields = document.querySelectorAll(`.input-field`)
  const toggleRight = document.getElementById(`toggle-right${baseId}`)
  const toggleView = document.getElementById(`toggleView${baseId}`)
  const modalLeftCloseBar = document.getElementById(
    `modal_left_CloseBar${baseId}`
  )
  const modalRightCloseBar = document.getElementById(
    `modal_right_CloseBar${baseId}`
  )

  // Function for left block actions
  function handleLeftBlock() {
    // Reset left content to full width
    leftContent.classList.remove("col-8")
    leftContent.classList.add("col-12")

    // Show close bar and toggle view button
    modalLeftCloseBar.classList.remove("d-none")
    toggleView.classList.remove("d-none")

    // Hide right content
    rightContent.classList.remove("d-flex")
    rightContent.classList.add("d-none")
    toggleRight.classList.add("d-none")

    // Revert input fields back to col-4
    inputFields.forEach((field) => {
      field.classList.remove("col-6")
      field.classList.add("col-4")
    })
  }

  // Function for right block actions
  function handleRightBlock() {
    // Shrink left content
    leftContent.classList.remove("col-12")
    leftContent.classList.add("col-8")

    // Hide close bar and toggle view button
    modalLeftCloseBar.classList.add("d-none")
    toggleView.classList.add("d-none")

    // Show right content
    rightContent.classList.remove("d-none")
    rightContent.classList.add("d-flex")

    // Show toggle-right button
    toggleRight.classList.remove("d-none")

    // Adjust input fields from col-4 to col-6
    inputFields.forEach((field) => {
      field.classList.remove("col-4")
      field.classList.add("col-6")
    })
  }

  // Check if left content is in full width
  if (leftContent.classList.contains("col-12")) {
    handleRightBlock()
  } else {
    handleLeftBlock()
  }

  // Event listener for left close button
  modalLeftCloseBar.addEventListener("click", handleRightBlock)

  // Event listener for right close button
  modalRightCloseBar.addEventListener("click", handleRightBlock)
}


// Now, you can apply the same logic for multiple modals
document
  .querySelectorAll("#toggleView, #toggle-right")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("") // For the first modal (default)
    })
  })

document
  .querySelectorAll("#toggleView1, #toggle-right1")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("1") // For the second modal
    })
  })

document
  .querySelectorAll("#toggleView2, #toggle-right2")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("2") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView3, #toggle-right3")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("3") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView4, #toggle-right4")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("4") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView5, #toggle-right5")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("5") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView6, #toggle-right6")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("6") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView7, #toggle-right7")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("7") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView8, #toggle-right8")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("8") // For the second modal
    })
  })
document
  .querySelectorAll("#toggleView9, #toggle-right9")
  .forEach((toggleButton) => {
    toggleButton.addEventListener("click", function () {
      toggleModalView("9") // For the second modal
    })
  })
// edit defult values

// profile dropDownmenu

document
  .getElementById("profileItems")
  .addEventListener("click", function (event) {
    event.stopPropagation() // Prevent the event from propagating to the document
    var dropdownMenu = document.getElementById("dropdownProfileMenu")
    var downArrowImg = document.getElementById("downArrowImg")

    // Toggle the visibility of the dropdown menu
    dropdownMenu.classList.toggle("hidden")

    // Toggle the arrow rotation
    if (dropdownMenu.classList.contains("hidden")) {
      downArrowImg.classList.remove("rotate")
      downArrowImg.classList.add("rotate-back")
    } else {
      downArrowImg.classList.remove("rotate-back")
      downArrowImg.classList.add("rotate")
    }
  })

// Close the dropdown when clicking outside
document.addEventListener("click", function (event) {
  var dropdownMenu = document.getElementById("dropdownProfileMenu")
  var downArrowImg = document.getElementById("downArrowImg")

  // Check if the click is outside the profile items and dropdown menu
  if (
    !dropdownMenu.contains(event.target) &&
    !document.getElementById("profileItems").contains(event.target)
  ) {
    // Hide the dropdown and reset the arrow rotation
    dropdownMenu.classList.add("hidden")
    downArrowImg.classList.remove("rotate")
    downArrowImg.classList.add("rotate-back")
  }
})

//selected data refilling of label
let selectedText = ""
let selectedDropdownId = ""

function filterDropdown() {
  const searchBoxes = document.querySelectorAll(".searchBox")

  searchBoxes.forEach((searchBox) => {
    const searchInput = searchBox.value.toLowerCase() // Get the value of the current search box
    const parentMenu = searchBox.closest(".para_dropdown_menu") // Find the closest parent dropdown menu
    const dropdownItems = parentMenu.querySelectorAll(".para_dropdown_item") // Get items in the same dropdown

    dropdownItems.forEach((item) => {
      const text = item.textContent.toLowerCase()
      if (text.includes(searchInput)) {
        item.style.display = "" // Show item
      } else {
        item.style.display = "none" // Hide item
      }
    })
  })
}

// Attach event listeners to all search boxes
document.querySelectorAll(".searchBox").forEach((searchBox) => {
  searchBox.addEventListener("input", filterDropdown)
})

// delete icon confirmation

document.addEventListener("DOMContentLoaded", function () {
  const deleteIcons = document.querySelectorAll(".delete-icon") // Select all delete icons
  const confirmationModal = new bootstrap.Modal(
    document.getElementById("confirmationModal")
  )
  const sectionNameElement = document.getElementById("sectionName")
  const confirmDeleteButton = document.getElementById("confirmDelete")
  const closeButton = document.getElementById("close")
  const cancelButton = document.getElementById("cancel")

  let selectedSection = null // Reference to the section being deleted

  // Add event listener to each delete icon
  deleteIcons.forEach((icon) => {
    icon.addEventListener("click", function () {
      const sectionName = icon.getAttribute("data-section") // Get section name from the clicked icon
      sectionNameElement.textContent = sectionName
      selectedSection = icon // Store the current icon as the selected section
      confirmationModal.show() // Show the modal
    })
  })

  // Handle confirm delete
  confirmDeleteButton.addEventListener("click", function () {
    if (selectedSection) {
      // Example: Remove the icon or its parent container
      // selectedSection.parentElement.remove();
      confirmationModal.hide()
    }
  })
  closeButton.addEventListener("click", function () {
    if (selectedSection) {
      // Example: Remove the icon or its parent container
      // selectedSection.parentElement.remove();
      confirmationModal.hide()
    }
  })
  cancelButton.addEventListener("click", function () {
    if (selectedSection) {
      // Example: Remove the icon or its parent container
      // selectedSection.parentElement.remove();
      confirmationModal.hide()
    }
  })
})

// toast message

function showToast(element) {
  const toast = document.getElementById("toast")
  const message = document.getElementById("toast-message")
  const section = element.getAttribute("data-section")
  message.textContent = `${section}`

  toast.classList.add("show")
  toast.classList.remove("hide")

  const progress = document.getElementById("toast-progress")

  progress.style.animation = "none"
  setTimeout(() => {
    progress.style.animation = ""
  }, 3)

  setTimeout(() => {
    hideToast()
  }, 3000)
}

function hideToast() {
  const toast = document.getElementById("toast")
  toast.classList.remove("show")
  toast.classList.add("hide")
}

// Copied message
document.querySelectorAll(".first_para").forEach((element) => {
  element.addEventListener("dblclick", function (event) {
    const selected = window.getSelection().toString().trim() // Get selected text
    if (selected) {
      selectedText = selected // Store the selected text globally
      highlightSelectedText(event.target) // Highlight the selected text visually
    }
  })
})

// Handle mouse-up event on all elements with class "first_para"
document.querySelectorAll(".first_para").forEach((element) => {
  element.addEventListener("mouseup", function (event) {
    const selected = window.getSelection().toString().trim() // Get selected text
    if (selected) {
      selectedText = selected // Store the selected text globally
      highlightSelectedText(event.target) // Highlight the selected text visually
    }
  })
})

// Function to highlight the selected text
function highlightSelectedText(element) {
  const selectedText = window.getSelection().toString().trim()
  if (selectedText) {
    const range = window.getSelection().getRangeAt(0)
    const span = document.createElement("span")
    span.classList.add("highlighted") // Add a class for styling
    range.surroundContents(span) // Surround the selected text with a <span> to highlight it
  }
}

function openDropdown(
  event,
  modalId,
  dropdownMenuId,
  releventDropdownList,
  getParticularmodalforSpacing
) {
  event.preventDefault() // Prevent default right-click menu
  // Find the clicked element (the 'para' element)
  const clickedElement = event.target
  selectedDropdownId = dropdownMenuId
  // Get the position of the clicked element
  const rect = clickedElement.getBoundingClientRect()
  const modal = document.getElementById(modalId)
  const dropdown = document.getElementById(releventDropdownList)
  const para_dropdown_menu = document.getElementById(dropdownMenuId)
  const modalres = document.getElementById(getParticularmodalforSpacing)
  if (modalres) {
    const wholeModel = modalres.querySelector(".whole_model")
    const getrightContentScroll = wholeModel.querySelector(
      ".rightSideModalContent"
    )
    console.log(selectedDropdownId, "selectedDropdownId")
    const element = getrightContentScroll.querySelector(".modal-body")

    if (wholeModel || element) {
      dropdown.style.display = "block"
      dropdown.style.top = `${rect.bottom}px`
      dropdown.style.left = `${rect.left}px`
      element.addEventListener("scroll", () => {
        const getScrollTop = element.scrollTop

        const width = wholeModel.offsetWidth

        if (width > 900 && width < 1200) {
          para_dropdown_menu.style.top = `${getScrollTop + 200}px`
          para_dropdown_menu.style.left = `10px`
        } else if (width > 1200 && width < 1500) {
          para_dropdown_menu.style.top = `${getScrollTop + 200}px`
          para_dropdown_menu.style.left = `100px`
        } else if (width > 1500 && width < 1700) {
          para_dropdown_menu.style.top = `${getScrollTop + 200}px`
          para_dropdown_menu.style.left = `${rect.left - 1000}px`
        } else {
          para_dropdown_menu.style.top = `${getScrollTop + 200}px`
          para_dropdown_menu.style.left = `${rect.left - 1200}px`
        }
      })
    }
  }

  // You can style the dropdown menu if needed

  // Show the dropdown (ensure it's positioned correctly)

  // Populate the dropdown with form labels from the left content
  const leftFormLabels = modal.querySelectorAll(".input-field label")
  dropdown.innerHTML = "" // Clear any previous dropdown options

  leftFormLabels.forEach((label) => {
    const labelId = label.id
    const labelText = label.innerHTML.trim()
    const option = document.createElement("div")
    option.id = labelId
    option.classList.add("para_dropdown_item")
    option.textContent = label.textContent
    // Add label text as a dropdown option
    option.onclick = () => selectOption(labelId, selectedText, dropdownMenuId) // Pass labelText instead of selectedText
    dropdown.appendChild(option)
  })
  function clearSearchOnClose() {
    const searchInputs = document.querySelectorAll(".searchBox") // Select all search boxes
    searchInputs.forEach((searchInput) => {
      searchInput.value = "" // Clear each search box
      const parentMenu = searchInput.closest(".para_dropdown_menu") // Find the corresponding dropdown menu
      const dropdownItems = parentMenu.querySelectorAll(".para_dropdown_item") // Get the dropdown items

      // Reset dropdown items to be visible

      dropdownItems.forEach((item) => {
        item.style.display = "" // Reset visibility
      })
    })
  }

  const dropdownMenu = document.getElementById(dropdownMenuId)
  dropdownMenu.classList.remove("hidden")
  if (!dropdownMenu.contains(event.target)) {
    clearSearchOnClose() // Clear search on outside click
  }
}

function selectOption(labelId, selectedText, dropdownMenuId) {
  const multiselectElement = document.querySelector(
    `.multiselect[data-dropdown-id="${labelId}"]`
  )
  if (multiselectElement) {
    const selectedOption = multiselectElement.querySelector(
      ".selectBoxContent input"
    )

    if (selectedOption) {
      selectedOption.value = selectedText
    }
  }

  // Update the input field value
  const inputField = document.querySelector(
    `label[for].modal_label#${labelId} + .form_inputBox`
  )
  if (inputField) {
    inputField.value = selectedText // Update the input field value
  }

  const glaInputField = document.querySelector(
    `label[for].modal_label#${labelId} + .d-flex .form_inputBox`
  )
  if (glaInputField) {
    glaInputField.value = selectedText // Update the input field value
  }

  // Hide the dropdown after selection
  const dropdownMenu = document.getElementById(dropdownMenuId)
  dropdownMenu.classList.add("hidden")
}
const handleClickOutside = (event) => {
  const currentDropdownMenu = document.getElementById(selectedDropdownId)
  if (currentDropdownMenu && !currentDropdownMenu.contains(event.target)) {
    currentDropdownMenu.classList.add("hidden")
    clearSearchOnClose()
    document.removeEventListener("click", handleClickOutside) // Remove the listener after hiding
  }
}

document.addEventListener("click", handleClickOutside)

const searchBox = document.querySelector(".search_content") // Select the search box container

// Prevent dropdown from hiding when interacting with the search box
searchBox.addEventListener("click", (event) => {
  event.stopPropagation() // Prevent click event from bubbling up to document
})

// Close the dropdown if clicked outside

document.querySelectorAll(".dropdowns").forEach((element) => {
  element.addEventListener("click", function (event) {
    event.classList.add("hidden")
  })
})
function scrollToHeader() {
  const header = document.getElementById("header")

  if (header) {
    // Scroll to the header with smooth behavior
    header.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}
document.addEventListener("DOMContentLoaded", () => {
  // Find all groups of icons
  const iconGroups = document.querySelectorAll(".icon-group")

  iconGroups.forEach((group) => {
    // Create a tooltip element specific to each group
    const tooltip = document.createElement("div")
    tooltip.className = "custom-tooltip"
    group.appendChild(tooltip)

    // Attach hover events to all icons in the group
    const icons = group.querySelectorAll(".toggle-icon")

    icons.forEach((icon) => {
      icon.addEventListener("mouseenter", (e) => {
        const tooltipText = e.target.getAttribute("data-tooltip")
        tooltip.textContent = tooltipText

        // Get the icon's position
        const rect = e.target.getBoundingClientRect()
        const groupRect = group.getBoundingClientRect()
        const tooltipHeight = tooltip.offsetHeight

        // Position the tooltip relative to the group
        tooltip.style.top = `${rect.top - groupRect.top - tooltipHeight - 10}px`
        tooltip.style.left = `${rect.left - groupRect.left + rect.width / 2}px`
        tooltip.style.transform = "translateX(-50%)"
        tooltip.style.opacity = "1"
      })

      icon.addEventListener("mouseleave", () => {
        tooltip.style.opacity = "0"
      })
    })
  })
})

jQuery(".table-body-wrapper").on("scroll", function () {
  console.log("dd")
  jQuery(".table-header-wrapper").scrollLeft(jQuery(this).scrollLeft())
})
jQuery(".table-header-wrapper").on("scroll", function () {
  jQuery(".table-body-wrapper").scrollLeft(jQuery(this).scrollLeft())
})
jQuery(".table-body-wrapper1").on("scroll", function () {
  jQuery(".table-header-wrapper1").scrollLeft(jQuery(this).scrollLeft())
})
jQuery(".table-header-wrapper1").on("scroll", function () {
  jQuery(".table-body-wrapper1").scrollLeft(jQuery(this).scrollLeft())
})

var $container = document.getElementById("djmodalcontent");

var $right = document.createElement("div");
var $bottom = document.createElement("div");
var $top = document.createElement("div");
var $left = document.createElement("div");

var mainDraggable = new Draggable($container);

var rightLastX = 0;
var rightDraggable = new Draggable($right, {
    trigger: ".right, .topRight, .bottomRight",
    cursor: "e-resize",
    onDrag: updateRight,
    onPress: function() {
        rightLastX = this.x;
        mainDraggable.disable();
    },
    onRelease: function() {
        mainDraggable.enable();
    }
});

function updateRight() {
    var diffX = this.x - rightLastX;
    TweenMax.set($container, {
        width: "+=" + diffX
    });
    rightLastX = this.x;
}

var bottomLastY = 0;
var bottomDraggable = new Draggable($bottom, {
    trigger: ".bottom, .bottomRight, .bottomLeft",
    cursor: "s-resize",
    onDrag: updateBottom,
    onPress: function() {
        bottomLastY = this.y;
        mainDraggable.disable();
    },
    onRelease: function() {
        mainDraggable.enable();
    }
});

function updateBottom() {
    var diffY = this.y - bottomLastY;
    TweenMax.set($container, {
        height: "+=" + diffY
    });
    bottomLastY = this.y;
}

var topLastY = 0;
var topDraggable = new Draggable($top, {
    trigger: ".top, .topRight, .topLeft",
    cursor: "n-resize",
    onDrag: updateTop,
    onPress: function() {
        topLastY = this.y;
        mainDraggable.disable();
    },
    onRelease: function() {
        mainDraggable.enable();
    }
});

function updateTop() {
    var diffY = this.y - topLastY;
    TweenMax.set($container, {
        height: "-=" + diffY,
        y: "+=" + diffY
    });
    topLastY = this.y;
}

var leftLastX = 0;
var leftDraggable = new Draggable($left, {
    trigger: ".left, .topLeft, .bottomLeft",
    cursor: "w-resize",
    onDrag: updateLeft,
    onPress: function() {
        leftLastX = this.x;
        mainDraggable.disable();
    },
    onRelease: function() {
        mainDraggable.enable();
    }
});

function updateLeft() {
    var diffX = this.x - leftLastX;
    TweenMax.set($container, {
        width: "-=" + diffX,
        x: "+=" + diffX
    });
    leftLastX = this.x;
}


function openAi(element) {
  // Retrieve the title from the data-title attribute of the clicked element
  const title = element.getAttribute('data-title');
  
  // Set the title in the modal
  document.getElementById('aiModalLabel').innerText = title;
  
  // Show the modal
  document.getElementById('dj-modal').style.display = 'block';
  document.body.classList.add('no-scroll');
}

function closeAi() {
  // Hide the modal
  document.getElementById('dj-modal').style.display = 'none';
  document.body.classList.remove('no-scroll');
}
