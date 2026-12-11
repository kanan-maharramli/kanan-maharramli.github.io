const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const menuLabel = menuToggle.querySelector(".sr-only");

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    if (menuLabel) {
      menuLabel.textContent = "Open navigation menu";
    }
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
    if (menuLabel) {
      menuLabel.textContent = isExpanded ? "Open navigation menu" : "Close navigation menu";
    }
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const quest = document.querySelector("[data-quest]");

if (quest) {
  const milestoneButtons = Array.from(quest.querySelectorAll(".milestone-unlock"));
  const totalXp = milestoneButtons.reduce((total, button) => total + Number(button.dataset.xp), 0);
  const xpValues = quest.querySelectorAll("[data-xp-value]");
  const progressBar = quest.querySelector("[data-quest-progress]");
  const progressFill = quest.querySelector("[data-progress-fill]");
  const progressMessage = quest.querySelector("[data-progress-message]");
  let earnedXp = 0;

  milestoneButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.disabled) {
        return;
      }

      const points = Number(button.dataset.xp);
      earnedXp += points;
      button.disabled = true;
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", `Milestone unlocked: ${points} XP awarded`);
      button.querySelector(".unlock-copy").textContent = "Unlocked";
      xpValues.forEach((value) => {
        value.textContent = String(earnedXp);
      });

      const percentage = Math.round((earnedXp / totalXp) * 100);
      progressBar.setAttribute("aria-valuenow", String(earnedXp));
      progressFill.style.width = `${percentage}%`;
      progressMessage.textContent = earnedXp === totalXp
        ? "All milestones unlocked. Quest complete!"
        : `${percentage}% of the quest complete`;
    });
  });

  const filterButtons = Array.from(quest.querySelectorAll("[data-skill-filter]"));
  const skills = Array.from(quest.querySelectorAll("[data-skill-category]"));
  const skillCount = quest.querySelector("[data-skill-count]");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.skillFilter;
      let visibleCount = 0;

      filterButtons.forEach((filterButton) => {
        filterButton.setAttribute("aria-pressed", String(filterButton === button));
      });

      skills.forEach((skill) => {
        const isVisible = selectedCategory === "all" || skill.dataset.skillCategory === selectedCategory;
        skill.hidden = !isVisible;
        if (isVisible) {
          visibleCount += 1;
        }
      });

      skillCount.textContent = `${visibleCount} ${visibleCount === 1 ? "skill" : "skills"}`;
    });
  });
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const formFields = Array.from(contactForm.querySelectorAll("input, textarea"));
  const formMessage = contactForm.querySelector("[data-form-message]");

  formFields.forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formFields.forEach((field) => field.setCustomValidity(""));
    const emptyField = formFields.find((field) => field.required && !field.value.trim());
    if (emptyField) {
      emptyField.setCustomValidity("Please fill out this field.");
      emptyField.reportValidity();
      return;
    }

    const invalidField = formFields.find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }

    const name = contactForm.elements.name.value.trim();
    formMessage.hidden = false;
    formMessage.textContent = `Thanks for reaching out, ${name}! This form does not send emails yet. Please email me directly at meherremlikenan15@gmail.com.`;
  });
}
