import Node from '../linked-list/Node.js';

// Linked nodes make dequeue O(1); Array.shift() would move every element.
export default class Queue {
  #head;
  #tail;
  #length;

  constructor() {
    this.clear();
  }

  enqueue(value) {
    const node = new Node(value);
    if (this.isEmpty()) this.#head = node;
    else this.#tail.next = node;
    this.#tail = node;
    this.#length++;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const { value } = this.#head;
    this.#head = this.#head.next;
    if (!this.#head) this.#tail = null;
    this.#length--;
    return value;
  }

  front() { return this.#head?.value; }
  rear() { return this.#tail?.value; }
  isEmpty() { return this.#length === 0; }
  size() { return this.#length; }

  clear() {
    this.#head = this.#tail = null;
    this.#length = 0;
  }
}
