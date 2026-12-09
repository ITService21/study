/**
 * (extra) JavaScript's built-in `Proxy` object: new Proxy(target, handler).
 * The handler's TRAPS (get, set, has, deleteProperty, apply, ...) intercept
 * operations on the target. `Reflect` forwards the operation to the target
 * with the default behaviour. Run with: npm run es6
 */

// 1. Protection proxy: read-only fields and validation.
const employee = { id: 101, name: 'Aarav', salary: 50000 };
const guardedEmployee = new Proxy(employee, {
  set(target, prop, value, receiver) {
    if (prop === 'id') throw new TypeError('id is read-only');
    if (prop === 'salary' && (typeof value !== 'number' || value < 0)) throw new RangeError('salary must be a positive number');
    return Reflect.set(target, prop, value, receiver);
  },
  get(target, prop, receiver) {
    if (prop === 'salary') return '***hidden***';
    return Reflect.get(target, prop, receiver);
  },
});

guardedEmployee.name = 'Aarav K';
console.log(`name: ${guardedEmployee.name}, salary: ${guardedEmployee.salary}`);
for (const attempt of [() => { guardedEmployee.id = 7; }, () => { guardedEmployee.salary = -5; }]) {
  try {
    attempt();
  } catch (e) {
    console.log(`${e.name}: ${e.message}`);
  }
}

// 2. Logging proxy around every method of an object (the "apply" idea via get).
const api = {
  fetchUser: (id) => ({ id, name: 'Zoya' }),
  fetchOrders: (id) => [{ id: 1, userId: id }],
};
const loggedApi = new Proxy(api, {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value !== 'function') return value;
    return (...args) => {
      console.log(`LOG: ${String(prop)}(${args.join(', ')})`);
      return value.apply(target, args);
    };
  },
});
console.log(loggedApi.fetchUser(9));
console.log(loggedApi.fetchOrders(9).length, 'order(s)');

// 3. Reactivity (how Vue 3 / MobX work, in miniature): the set trap notifies watchers.
function reactive(obj, onChange) {
  return new Proxy(obj, {
    set(target, prop, value, receiver) {
      const old = target[prop];
      const ok = Reflect.set(target, prop, value, receiver);
      if (old !== value) onChange(prop, old, value);
      return ok;
    },
  });
}
const cart = reactive({ items: 0 }, (prop, oldV, newV) => console.log(`re-render: ${prop} ${oldV} -> ${newV}`));
cart.items = 2;
cart.items = 2; // no change, no re-render
