/**
 * Removes all nodes whose value equals k and returns the new list head.
 */
export default function removeKFromList(l, k) {
  while (l !== null && l.value === k) {
    l = l.next;
  }

  let node = l;
  while (node !== null && node.next !== null) {
    if (node.next.value === k) {
      node.next = node.next.next;
    } else {
      node = node.next;
    }
  }
  return l;
}
