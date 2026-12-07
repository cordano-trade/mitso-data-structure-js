export default class BloomFilter {
  #size;
  #store;

  constructor(size = 100) {
    this.#store = this.createStore(size);
    this.#size = size;
  }

  insert(item) {
    for (const index of this.getHashValues(item)) {
      this.#store.setValue(index);
    }
  }

  mayContain(item) {
    return this.getHashValues(item).every((index) => this.#store.getValue(index));
  }

  createStore(size) {
    if (!Number.isSafeInteger(size) || size < 1) {
      throw new RangeError("Bloom filter size must be a positive integer");
    }

    // Each byte stores eight flags. Dividing the index locates the byte;
    // the remainder locates the bit within it.
    const bytes = new Uint8Array(Math.ceil(size / 8));
    return {
      getValue(index) {
        const byte = Math.floor(index / 8);
        const mask = 1 << (index % 8);
        return (bytes[byte] & mask) !== 0;
      },
      setValue(index) {
        const byte = Math.floor(index / 8);
        const mask = 1 << (index % 8);
        bytes[byte] |= mask;
      },
    };
  }

  hash1(item) {
    let hash = 0;
    for (let index = 0; index < item.length; index++) {
      const code = item.charCodeAt(index);
      hash = Math.abs((Math.imul(hash, 33) + code) | 0);
    }
    return hash % this.#size;
  }

  hash2(item) {
    let hash = 5381;
    for (let index = 0; index < item.length; index++) {
      const code = item.charCodeAt(index);
      hash += (hash << 5) + code;
    }
    return Math.abs(hash % this.#size);
  }

  hash3(item) {
    let hash = 0;
    for (let index = 0; index < item.length; index++) {
      const code = item.charCodeAt(index);
      hash = (Math.imul(hash, 31) + code) | 0;
    }
    return Math.abs(hash % this.#size);
  }

  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }
}
