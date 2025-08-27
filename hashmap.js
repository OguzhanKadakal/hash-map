class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(value) {
    if (!this.head) {
      this.head = new Node(value, this.head);
      this.size++;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = new Node(value);
      this.size++;
    }
  }
}

class HashMap {
  constructor() {
    this.capacity = 16;
    this.loadFactor = 0.75;
    this.buckets = new Array(this.capacity);
    this.storedKeys = 0;
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    if (typeof key !== "string") {
      return console.error(new Error("Key type must be a string"));
    }
    if ((this.storedKeys + 1) / this.capacity > this.loadFactor) {
      this._resize();
    }
    const hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      this.buckets[hashedKey] = new LinkedList();
    }
    let bucket = this.buckets[hashedKey];
    let current = bucket.head;
    while (current) {
      if (current.value[0] === key) {
        current.value[1] = value;
        return;
      }
      current = current.nextNode;
    }
    bucket.append([key, value]);
    this.storedKeys++;
  }

  _resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.storedKeys = 0;
    for (let i = 0; i < oldBuckets.length; i++) {
      let bucket = oldBuckets[i];
      if (bucket) {
        let current = bucket.head;
        while (current) {
          this.set(current.value[0], current.value[1]);
          current = current.nextNode;
        }
      }
    }
  }

  get(key) {
    if (typeof key !== "string") {
      return console.error(new Error("Key type must be a string"));
    }
    const hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      return null;
    } else {
      let current = this.buckets[hashedKey].head;
      while (current) {
        if (current.value[0] === key) {
          return current.value[1];
        }
        current = current.nextNode;
      }
      return null;
    }
  }

  has(key) {
    if (typeof key !== "string") {
      return console.error(new Error("Key type must be a string"));
    }
    const hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      return false;
    }
    let current = this.buckets[hashedKey].head;
    while (current) {
      if (current.value[0] === key) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  remove(key) {
    if (typeof key !== "string") {
      return console.error(new Error("Key type must be a string"));
    }
    const hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      return false;
    }
    let bucket = this.buckets[hashedKey];
    let current = bucket.head;
    let prev = null;
    while (current) {
      if (current.value[0] === key) {
        if (prev === null) {
          bucket.head = current.nextNode;
        } else {
          prev.nextNode = current.nextNode;
        }
        bucket.size--;
        this.storedKeys--;
        return true;
      }
      prev = current;
      current = current.nextNode;
    }
    return false;
  }

  length() {
    return this.storedKeys;
  }

  clear() {
    this.capacity = 16;
    this.loadFactor = 0.8;
    this.buckets = new Array(this.capacity);
    this.storedKeys = 0;
  }

  keys() {
    const keysArr = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let bucket = this.buckets[i];
      if (bucket) {
        let current = bucket.head;
        while (current) {
          keysArr.push(current.value[0]);
          current = current.nextNode;
        }
      }
    }
    return keysArr;
  }

  values() {
    const valuesArr = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let bucket = this.buckets[i];
      if (bucket) {
        let current = bucket.head;
        while (current) {
          valuesArr.push(current.value[1]);
          current = current.nextNode;
        }
      }
    }
    return keysArr;
  }

  entries() {
    const entriesArr = [];
    for (let i = 0; i < this.buckets.length; i++) {
      let bucket = this.buckets[i];
      if (bucket) {
        let current = bucket.head;
        while (current) {
          entriesArr.push(current.value);
          current = current.nextNode;
        }
      }
    }
    return entriesArr;
  }
}

export default HashMap;
