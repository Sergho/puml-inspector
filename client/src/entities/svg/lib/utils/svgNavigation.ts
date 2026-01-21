export function findComponentName(target: Element): string | null {
  let currentElement: Element | null = target;

  while (currentElement && currentElement.tagName.toLowerCase() !== 'svg') {
    if (
      currentElement.tagName.toLowerCase() === 'g' &&
      (currentElement.classList.contains('entity') || currentElement.classList.contains('cluster'))
    ) {
      const textElement = currentElement.querySelector('text');
      if (textElement) {
        const textContent = textElement.textContent?.trim();
        if (textContent) {
          return textContent;
        }
      }
    }
    currentElement = currentElement.parentElement;
  }

  return null;
}
