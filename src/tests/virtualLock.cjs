// Test pages only. Never ask the operating system to capture the pointer.
module.exports = function virtualLock() {
  let held = null;
  function change(target) {
    if (held === target) return;
    held = target;
    queueMicrotask(() => document.dispatchEvent(new Event('pointerlockchange')));
  }
  Object.defineProperty(Document.prototype, 'pointerLockElement', {
    get() { return held; }
  });
  Object.defineProperty(Element.prototype, 'requestPointerLock', {
    writable: true,
    value() { change(this); return Promise.resolve(); }
  });
  Object.defineProperty(Document.prototype, 'exitPointerLock', {
    value() { change(null); }
  });
};
