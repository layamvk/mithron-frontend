const LOG_PREFIX = '[mithron-ui]';

function asArray(value) {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}

function canUseElement(element) {
  return element && element.customClassList && typeof element.customClassList.add === 'function';
}

export function safeClass($w, selector, classNames) {
  try {
    const element = $w(selector);
    const classes = asArray(classNames).filter(Boolean);

    if (!canUseElement(element) || classes.length === 0) {
      console.warn(`${LOG_PREFIX} skipped ${selector}: custom classes unavailable`);
      return false;
    }

    element.customClassList.add(...classes);
    return true;
  } catch (error) {
    console.warn(`${LOG_PREFIX} skipped ${selector}: ${error.message}`);
    return false;
  }
}

export function applyClassMap($w, classMap) {
  Object.keys(classMap).forEach((selector) => {
    safeClass($w, selector, classMap[selector]);
  });
}

export function bindRevealMotion($w, selectors, revealedClassName = 'mithron-visible') {
  asArray(selectors).forEach((selector) => {
    try {
      const element = $w(selector);

      if (!canUseElement(element)) {
        console.warn(`${LOG_PREFIX} reveal skipped ${selector}: custom classes unavailable`);
        return;
      }

      element.customClassList.add('mithron-reveal');

      if (typeof element.onViewportEnter === 'function') {
        element.onViewportEnter(() => {
          element.customClassList.add(revealedClassName);
        });
        return;
      }

      element.customClassList.add(revealedClassName);
    } catch (error) {
      console.warn(`${LOG_PREFIX} reveal skipped ${selector}: ${error.message}`);
    }
  });
}
