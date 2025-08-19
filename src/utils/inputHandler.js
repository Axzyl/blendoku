// Input handler for touch and mouse compatibility
export const createPointerHandler = (onStart, onMove, onEnd) => {
  return {
    onPointerDown: (event) => {
      event.preventDefault();
      if (onStart) onStart(event);
    },
    onPointerMove: (event) => {
      event.preventDefault();
      if (onMove) onMove(event);
    },
    onPointerUp: (event) => {
      event.preventDefault();
      if (onEnd) onEnd(event);
    },
    onPointerLeave: (event) => {
      event.preventDefault();
      if (onEnd) onEnd(event);
    }
  };
};

// Get position from pointer event (works for both touch and mouse)
export const getPointerPosition = (event) => {
  return {
    x: event.clientX,
    y: event.clientY
  };
};

// Check if device supports touch
export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};