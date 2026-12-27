import Node from './Node.js';

export default class LinkedList {
  #head;
  #tail;
  #length;

  constructor() {
    this.clear();
  }

  append(value) { this.insertAt(this.#length, value); }
  prepend(value) { this.insertAt(0, value); }

  insertAt(index, value) {
    if (!Number.isInteger(index) || index < 0 || index > this.#length) {
      throw new RangeError('Index out of range');
    }
    const node = new Node(value);
    if (index === 0) {
      node.next = this.#head;
      this.#head = node;
    } else {
      const previous = index === this.#length ? this.#tail : this.#nodeAt(index - 1);
      node.next = previous.next;
      previous.next = node;
    }
    if (!node.next) this.#tail = node;
    this.#length++;
  }

  removeAt(index) {
    if (!this.#isValid(index)) return undefined;
    let removed = this.#head;
    let previous = null;
    if (index === 0) {
      this.#head = removed.next;
    } else {
      previous = this.#nodeAt(index - 1);
      removed = previous.next;
      previous.next = removed.next;
    }
    if (removed === this.#tail) this.#tail = previous;
    this.#length--;
    return removed.value;
  }

  // Removes the first match. Returns true if something was removed.
  remove(value) {
    const index = this.toArray().indexOf(value);
    if (index === -1) return false;
    this.removeAt(index);
    return true;
  }

  // Returns the index of the first match, or -1.
  find(value) { return this.toArray().indexOf(value); }
  get(index) { return this.#isValid(index) ? this.#nodeAt(index).value : undefined; }
  size() { return this.#length; }
  isEmpty() { return this.#length === 0; }

  clear() {
    this.#head = this.#tail = null;
    this.#length = 0;
  }

  toArray() {
    const result = [];
    for (let node = this.#head; node; node = node.next) result.push(node.value);
    return result;
  }

  #isValid(index) {
    return Number.isInteger(index) && index >= 0 && index < this.#length;
  }

  #nodeAt(index) {
    let node = this.#head;
    for (let i = 0; i < index; i++) node = node.next;
    return node;
  }
}
