import { Node } from "../extensions/list-tree.js";

export default class BinarySearchTree {
  #root = null;

  root() {
    return this.#root;
  }

  add(data) {
    if (this.#root === null) {
      this.#root = new Node(data);
      return;
    }

    let node = this.#root;
    while (data !== node.data) {
      const side = data < node.data ? "left" : "right";
      if (node[side] === null) {
        node[side] = new Node(data);
        return;
      }
      node = node[side];
    }
  }

  has(data) {
    return this.find(data) !== null;
  }

  find(data) {
    let node = this.#root;
    while (node !== null && data !== node.data) {
      node = data < node.data ? node.left : node.right;
    }
    return node;
  }

  remove(data) {
    let parent = null;
    let node = this.#root;
    let side;

    while (node !== null && data !== node.data) {
      parent = node;
      side = data < node.data ? "left" : "right";
      node = node[side];
    }
    if (node === null) {
      return;
    }

    if (node.left !== null && node.right !== null) {
      // Replace the key with the smallest key in the right subtree.
      const target = node;
      parent = node;
      side = "right";
      node = node.right;
      while (node.left !== null) {
        parent = node;
        side = "left";
        node = node.left;
      }
      target.data = node.data;
    }

    // The node being unlinked now has at most one child.
    const child = node.left ?? node.right;
    if (parent === null) {
      this.#root = child;
    } else {
      parent[side] = child;
    }
  }

  min() {
    let node = this.#root;
    while (node?.left) {
      node = node.left;
    }
    return node === null ? null : node.data;
  }

  max() {
    let node = this.#root;
    while (node?.right) {
      node = node.right;
    }
    return node === null ? null : node.data;
  }
}
