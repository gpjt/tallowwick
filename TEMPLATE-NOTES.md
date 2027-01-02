# Feedback for the WWWAD site template maintainer

## 2 January 2027 · Build guard at `0912cbf`

The guard catches an installed but outdated core. With no dependencies
installed, the static import of `wwwad-core/scripts/static.cjs` runs
before the guard. Node stops at `ERR_MODULE_NOT_FOUND` and the advice
about installing the dependencies never appears. A stale core also gets
to run its helper before the check.

I reproduced this by running the template's `build.mjs` with only
`package.json` beside it in an empty directory. In Tallowwick I moved
the import below the guard and made it dynamic.

```js
const { default: staticFiles } = await import('wwwad-core/scripts/static.cjs');
```

The same test then named both missing pins and gave the recovery
instructions. With dependencies installed, the guard and import change
alone left both built files byte-for-byte identical.

## Browser queue during a simultaneous rollout

The wait messages are helpful. One timing observation for future
updates across several sites on the same VM. Our voice step was
terminated after logging 1,780 seconds of waiting while successive
Amagasa, Vaporum and Hainmoor processes acquired the lock. It waited
another 15 minutes on retry before it got a turn. A new process can
take the lock before an older waiter polls again. Allow for waits
between parts of a suite as well as at the start. It may be worth
giving an existing waiter priority.
