/**
 * Creates and manages the dynamic input list within a specific section.
 * This is the component that handles Number inputs and their sum.
 *
 * @param {HTMLElement} sectionElem - The element containing the input list (app-cmp-section).
 */
function createInputListComponent(sectionElem) {
  const inputListContainer = sectionElem.querySelector('.app-cmp-number-list');
  const templateElem = inputListContainer.querySelector(
    '.app-tmp-number-component',
  );
 
  if (templateElem === null) {
    throw new Error('Template .app-tmp-number-component is not found');
  }
 
  const regenerateTitleNumbersAndStatus = () => {
    const numberInputs = [
      ...inputListContainer.querySelectorAll('.app-cmp-number'),
    ];
 
    numberInputs.forEach((inputContainer, index, items) => {
      inputContainer.querySelector('.app-title-number').textContent =
        `${index + 1}`;
 
      const removeButton = inputContainer.querySelector(
        '.app-cmd-remove-number-input',
      );
      if (removeButton) {
        removeButton.disabled = items.length === 1;
      }
    });
  };
 
  const recalculateResult = () => {
    const result = [
      ...inputListContainer.querySelectorAll('.app-inp-number'),
    ].reduce(
      (currentSum, elem) =>
        currentSum +
        (Number.isNaN(elem.valueAsNumber) ? 0 : elem.valueAsNumber),
      0,
    );
 
    sectionElem.querySelector('.app-out-number').textContent = result;
  };
 
  const createInputComponent = () => {
    const inputContainer =
      templateElem.content.cloneNode(true).firstElementChild;
 
    inputContainer.addEventListener('click', (ev) => {
      if (ev.target?.matches('.app-cmd-remove-number-input')) {
        inputContainer.remove();
        regenerateTitleNumbersAndStatus();
        recalculateResult();
      }
    });
 
    inputListContainer.append(inputContainer);
 
    regenerateTitleNumbersAndStatus();
    recalculateResult();
  };
 
  inputListContainer.addEventListener('change', (ev) => {
    if (ev.target?.matches('.app-inp-number')) {
      recalculateResult();
    }
  });
 
  sectionElem.addEventListener('click', (ev) => {
    if (ev.target?.matches('.app-cmd-add-number-input')) {
      createInputComponent();
    }
  });
 
  createInputComponent();
 
  return sectionElem;
}
 
/**
 * Creates and manages the Section components (multiple independent input lists).
 *
 * @param {HTMLElement} componentElem - The main body element.
 */
function createSectionListComponent(componentElem) {
  const sectionListContainer = componentElem.querySelector(
    '.app-cmp-section-list',
  );
  const sectionTemplate = componentElem.querySelector(
    '.app-tmp-section-component',
  );
 
  if (sectionTemplate === null) {
    throw new Error('Template .app-tmp-section-component is not found');
  }
 
  const regenerateSectionTitlesAndStatus = () => {
    const sections = [
      ...sectionListContainer.querySelectorAll('.app-cmp-section'),
    ];
 
    sections.forEach((sectionContainer, index, items) => {
      sectionContainer.querySelector('.app-title-section-number').textContent =
        `${index + 1}`;
 
      const removeButton = sectionContainer.querySelector(
        '.app-cmd-remove-section',
      );
      if (removeButton) {
        removeButton.disabled = items.length === 1;
      }
    });
  };
 
  const createSectionComponent = () => {
    const sectionContainer =
      sectionTemplate.content.cloneNode(true).firstElementChild;
 
    createInputListComponent(sectionContainer);
 
    sectionContainer.addEventListener('click', (ev) => {
      if (ev.target?.matches('.app-cmd-remove-section')) {
        sectionContainer.remove();
        regenerateSectionTitlesAndStatus();
      }
    });
 
    sectionListContainer.append(sectionContainer);
 
    regenerateSectionTitlesAndStatus();
  };
 
  componentElem.addEventListener('click', (ev) => {
    if (ev.target?.matches('.app-cmd-add-section')) {
      createSectionComponent();
    }
  });
 
  createSectionComponent();
 
  return componentElem;
}
 
document.addEventListener('DOMContentLoaded', () => {
  createSectionListComponent(document.querySelector('body'));
});
 
 