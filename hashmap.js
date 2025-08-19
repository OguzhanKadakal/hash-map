class HashMap {
  constructor(loadFactor = 0.8, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(capacity);
    this.size = 0;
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
      throw new Error("Key type must be a string");
    }
    let hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      this.buckets[hashedKey] = [];
    }
    // Check for duplicate key and update value if found
    let bucket = this.buckets[hashedKey];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.size ++;
  }

  get(key) {
    let hashedKey = this.hash(key);
    if (!this.buckets[hashedKey]) {
      return null;
    }
    for (let bucket of this.buckets[hashedKey]) {
      if (bucket[0] === key) {
        return bucket[1];
      }
    }
  }

  has(key) {
    let hashedKey = this.hash(key);
    let bucket = this.buckets[hashedKey];
    if (!bucket) {
      return false;
    }
    for (let pair of bucket) {
      if (pair[0] === key) {
        return true;
      }
    }
    return false;
  }

  
}
