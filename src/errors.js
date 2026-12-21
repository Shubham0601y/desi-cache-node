export class DesiCacheError extends Error {
  constructor(message, { status = null, cause, ...error } = {}) {
    super(message, cause ? { cause } : undefined);

    this.name = "DesiCacheError";
    this.status = status;
    this.message = message;
    Object.assign(this, error);

    if (cause) {
      this.cause = cause;
    }
  }

  toJSON() {
    return {
      message: this.message,
      ...this,
    };
  }
}

export class DesiCacheNetworkError extends DesiCacheError {
  constructor(message, options = {}) {
    super(message, options);
    this.name = "DesiCacheNetworkError";
  }
}
