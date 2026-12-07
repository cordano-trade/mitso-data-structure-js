import { ListNode } from "../extensions/list-node.js";

export default class Queue {
  #head = null;
  #tail = null;

  getUnderlyingList() {
    return this.#head;
  }

  enqueue(value) {
    const node = new ListNode(value);
    if (this.#tail === null) {
      this.#head = node;
    } else {
      this.#tail.next = node;
    }
    this.#tail = node;
  }

  dequeue() {
    if (this.#head === null) {
      return null;
    }

    const value = this.#head.value;
    this.#head = this.#head.next;
    if (this.#head === null) {
      this.#tail = null;
    }
    return value;
  }
}
