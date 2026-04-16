/**
 * nonceQueue.js
 * Serializes Tron transactions to prevent nonce conflicts
 */

class NonceQueue {
  constructor() {
    this._queue = Promise.resolve();
  }

  // Send a transaction serially
  send(fn) {
    this._queue = this._queue
      .then(() => fn())
      .catch((err) => {
        console.error("[NonceQueue] ❌ Transaction error:", err.message);
        throw err;
      });
    return this._queue;
  }
}

const nonceQueue = new NonceQueue();
module.exports = { nonceQueue };