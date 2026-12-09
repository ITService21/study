/**
 * (extra) Functional style (idiomatic JS): an adapter is just a function that
 * takes the adaptee and returns an object with the target's shape.
 */
export const toKgMachine = (poundMachine, factor = 0.45) => ({
  getWeightInKg: () => Number((poundMachine.getWeightInPound() * factor).toFixed(2)),
});

/**
 * (extra) Promisify is a built-in adapter in Node: util.promisify() adapts a
 * callback-style function (err, result) into a function that returns a Promise.
 * This hand-written version shows what it does.
 */
export const promisify = (callbackFn) => (...args) =>
  new Promise((resolve, reject) => {
    callbackFn(...args, (err, result) => (err ? reject(err) : resolve(result)));
  });
