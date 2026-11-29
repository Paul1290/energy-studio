var Fm = Object.defineProperty;
var Pm = (o, h, x) => h in o ? Fm(o, h, { enumerable: !0, configurable: !0, writable: !0, value: x }) : o[h] = x;
var La = (o, h, x) => Pm(o, typeof h != "symbol" ? h + "" : h, x);
function t0(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var er = { exports: {} }, ki = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lg;
function e0() {
  if (Lg) return ki;
  Lg = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function x(r, f, p) {
    var w = null;
    if (p !== void 0 && (w = "" + p), f.key !== void 0 && (w = "" + f.key), "key" in f) {
      p = {};
      for (var v in f)
        v !== "key" && (p[v] = f[v]);
    } else p = f;
    return f = p.ref, {
      $$typeof: o,
      type: r,
      key: w,
      ref: f !== void 0 ? f : null,
      props: p
    };
  }
  return ki.Fragment = h, ki.jsx = x, ki.jsxs = x, ki;
}
var lr = { exports: {} }, rt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rg;
function l0() {
  if (Rg) return rt;
  Rg = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), w = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), B = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), j = Symbol.for("react.activity"), U = Symbol.for("react.view_transition"), K = Symbol.iterator;
  function xt(b) {
    return b === null || typeof b != "object" ? null : (b = K && b[K] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var vt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, ft = {};
  function jt(b, k, F) {
    this.props = b, this.context = k, this.refs = ft, this.updater = F || vt;
  }
  jt.prototype.isReactComponent = {}, jt.prototype.setState = function(b, k) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, k, "setState");
  }, jt.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function Dt() {
  }
  Dt.prototype = jt.prototype;
  function Kt(b, k, F) {
    this.props = b, this.context = k, this.refs = ft, this.updater = F || vt;
  }
  var Ht = Kt.prototype = new Dt();
  Ht.constructor = Kt, $(Ht, jt.prototype), Ht.isPureReactComponent = !0;
  var yt = Array.isArray;
  function ut() {
  }
  var gt = { H: null, A: null, T: null, S: null }, Wt = Object.prototype.hasOwnProperty;
  function at(b, k, F) {
    var H = F.ref;
    return {
      $$typeof: o,
      type: b,
      key: k,
      ref: H !== void 0 ? H : null,
      props: F
    };
  }
  function Mt(b, k) {
    return at(b.type, k, b.props);
  }
  function Gt(b) {
    return typeof b == "object" && b !== null && b.$$typeof === o;
  }
  function Yt(b) {
    var k = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(F) {
      return k[F];
    });
  }
  var te = /\/+/g;
  function Zt(b, k) {
    return typeof b == "object" && b !== null && b.key != null ? Yt("" + b.key) : k.toString(36);
  }
  function G(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(ut, ut) : (b.status = "pending", b.then(
          function(k) {
            b.status === "pending" && (b.status = "fulfilled", b.value = k);
          },
          function(k) {
            b.status === "pending" && (b.status = "rejected", b.reason = k);
          }
        )), b.status) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function lt(b, k, F, H, nt) {
    var ot = typeof b;
    (ot === "undefined" || ot === "boolean") && (b = null);
    var it = !1;
    if (b === null) it = !0;
    else
      switch (ot) {
        case "bigint":
        case "string":
        case "number":
          it = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case o:
            case h:
              it = !0;
              break;
            case D:
              return it = b._init, lt(
                it(b._payload),
                k,
                F,
                H,
                nt
              );
          }
      }
    if (it)
      return nt = nt(b), it = H === "" ? "." + Zt(b, 0) : H, yt(nt) ? (F = "", it != null && (F = it.replace(te, "$&/") + "/"), lt(nt, k, F, "", function(M) {
        return M;
      })) : nt != null && (Gt(nt) && (nt = Mt(
        nt,
        F + (nt.key == null || b && b.key === nt.key ? "" : ("" + nt.key).replace(
          te,
          "$&/"
        ) + "/") + it
      )), k.push(nt)), 1;
    it = 0;
    var Y = H === "" ? "." : H + ":";
    if (yt(b))
      for (var z = 0; z < b.length; z++)
        H = b[z], ot = Y + Zt(H, z), it += lt(
          H,
          k,
          F,
          ot,
          nt
        );
    else if (z = xt(b), typeof z == "function")
      for (b = z.call(b), z = 0; !(H = b.next()).done; )
        H = H.value, ot = Y + Zt(H, z++), it += lt(
          H,
          k,
          F,
          ot,
          nt
        );
    else if (ot === "object") {
      if (typeof b.then == "function")
        return lt(
          G(b),
          k,
          F,
          H,
          nt
        );
      throw k = String(b), Error(
        "Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return it;
  }
  function et(b, k, F) {
    if (b == null) return b;
    var H = [], nt = 0;
    return lt(b, H, "", "", function(ot) {
      return k.call(F, ot, nt++);
    }), H;
  }
  function At(b) {
    if (b._status === -1) {
      var k = b._result, F = k();
      F.then(
        function(H) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = H, F.status === void 0 && (F.status = "fulfilled", F.value = H));
        },
        function(H) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = H, F.status === void 0 && (F.status = "rejected", F.reason = H));
        }
      ), b._status === -1 && (b._status = 0, b._result = F);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var ht = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var k = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(k)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  };
  function Jt(b) {
    var k = gt.T, F = {};
    F.types = k !== null ? k.types : null, gt.T = F;
    try {
      var H = b(), nt = gt.S;
      nt !== null && nt(F, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(ut, ht);
    } catch (ot) {
      ht(ot);
    } finally {
      k !== null && F.types !== null && (k.types = F.types), gt.T = k;
    }
  }
  function Be(b) {
    var k = gt.T;
    if (k !== null) {
      var F = k.types;
      F === null ? k.types = [b] : F.indexOf(b) === -1 && F.push(b);
    } else Jt(Be.bind(null, b));
  }
  var Oe = {
    map: et,
    forEach: function(b, k, F) {
      et(
        b,
        function() {
          k.apply(this, arguments);
        },
        F
      );
    },
    count: function(b) {
      var k = 0;
      return et(b, function() {
        k++;
      }), k;
    },
    toArray: function(b) {
      return et(b, function(k) {
        return k;
      }) || [];
    },
    only: function(b) {
      if (!Gt(b))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return b;
    }
  };
  return rt.Activity = j, rt.Children = Oe, rt.Component = jt, rt.Fragment = x, rt.Profiler = f, rt.PureComponent = Kt, rt.StrictMode = r, rt.Suspense = N, rt.ViewTransition = U, rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = gt, rt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return gt.H.useMemoCache(b);
    }
  }, rt.addTransitionType = Be, rt.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, rt.cacheSignal = function() {
    return null;
  }, rt.cloneElement = function(b, k, F) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var H = $({}, b.props), nt = b.key;
    if (k != null)
      for (ot in k.key !== void 0 && (nt = "" + k.key), k)
        !Wt.call(k, ot) || ot === "key" || ot === "__self" || ot === "__source" || ot === "ref" && k.ref === void 0 || (H[ot] = k[ot]);
    var ot = arguments.length - 2;
    if (ot === 1) H.children = F;
    else if (1 < ot) {
      for (var it = Array(ot), Y = 0; Y < ot; Y++)
        it[Y] = arguments[Y + 2];
      H.children = it;
    }
    return at(b.type, nt, H);
  }, rt.createContext = function(b) {
    return b = {
      $$typeof: w,
      _currentValue: b,
      _currentValue2: b,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, b.Provider = b, b.Consumer = {
      $$typeof: p,
      _context: b
    }, b;
  }, rt.createElement = function(b, k, F) {
    var H, nt = {}, ot = null;
    if (k != null)
      for (H in k.key !== void 0 && (ot = "" + k.key), k)
        Wt.call(k, H) && H !== "key" && H !== "__self" && H !== "__source" && (nt[H] = k[H]);
    var it = arguments.length - 2;
    if (it === 1) nt.children = F;
    else if (1 < it) {
      for (var Y = Array(it), z = 0; z < it; z++)
        Y[z] = arguments[z + 2];
      nt.children = Y;
    }
    if (b && b.defaultProps)
      for (H in it = b.defaultProps, it)
        nt[H] === void 0 && (nt[H] = it[H]);
    return at(b, ot, nt);
  }, rt.createRef = function() {
    return { current: null };
  }, rt.forwardRef = function(b) {
    return { $$typeof: v, render: b };
  }, rt.isValidElement = Gt, rt.lazy = function(b) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: b },
      _init: At
    };
  }, rt.memo = function(b, k) {
    return {
      $$typeof: B,
      type: b,
      compare: k === void 0 ? null : k
    };
  }, rt.startTransition = Jt, rt.unstable_useCacheRefresh = function() {
    return gt.H.useCacheRefresh();
  }, rt.use = function(b) {
    return gt.H.use(b);
  }, rt.useActionState = function(b, k, F) {
    return gt.H.useActionState(b, k, F);
  }, rt.useCallback = function(b, k) {
    return gt.H.useCallback(b, k);
  }, rt.useContext = function(b) {
    return gt.H.useContext(b);
  }, rt.useDebugValue = function() {
  }, rt.useDeferredValue = function(b, k) {
    return gt.H.useDeferredValue(b, k);
  }, rt.useEffect = function(b, k) {
    return gt.H.useEffect(b, k);
  }, rt.useEffectEvent = function(b) {
    return gt.H.useEffectEvent(b);
  }, rt.useId = function() {
    return gt.H.useId();
  }, rt.useImperativeHandle = function(b, k, F) {
    return gt.H.useImperativeHandle(b, k, F);
  }, rt.useInsertionEffect = function(b, k) {
    return gt.H.useInsertionEffect(b, k);
  }, rt.useLayoutEffect = function(b, k) {
    return gt.H.useLayoutEffect(b, k);
  }, rt.useMemo = function(b, k) {
    return gt.H.useMemo(b, k);
  }, rt.useOptimistic = function(b, k) {
    return gt.H.useOptimistic(b, k);
  }, rt.useReducer = function(b, k, F) {
    return gt.H.useReducer(b, k, F);
  }, rt.useRef = function(b) {
    return gt.H.useRef(b);
  }, rt.useState = function(b) {
    return gt.H.useState(b);
  }, rt.useSyncExternalStore = function(b, k, F) {
    return gt.H.useSyncExternalStore(
      b,
      k,
      F
    );
  }, rt.useTransition = function() {
    return gt.H.useTransition();
  }, rt.version = "19.3.1", rt;
}
var kg;
function hr() {
  return kg || (kg = 1, lr.exports = l0()), lr.exports;
}
var Bg;
function n0() {
  return Bg || (Bg = 1, er.exports = e0()), er.exports;
}
var u = n0(), Ct = hr();
const Bt = /* @__PURE__ */ t0(Ct);
var nr = { exports: {} }, Bi = {}, ar = { exports: {} }, ir = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gg;
function a0() {
  return Gg || (Gg = 1, (function(o) {
    function h(G, lt) {
      var et = G.length;
      G.push(lt);
      t: for (; 0 < et; ) {
        var At = et - 1 >>> 1, ht = G[At];
        if (0 < f(ht, lt))
          G[At] = lt, G[et] = ht, et = At;
        else break t;
      }
    }
    function x(G) {
      return G.length === 0 ? null : G[0];
    }
    function r(G) {
      if (G.length === 0) return null;
      var lt = G[0], et = G.pop();
      if (et !== lt) {
        G[0] = et;
        t: for (var At = 0, ht = G.length, Jt = ht >>> 1; At < Jt; ) {
          var Be = 2 * (At + 1) - 1, Oe = G[Be], b = Be + 1, k = G[b];
          if (0 > f(Oe, et))
            b < ht && 0 > f(k, Oe) ? (G[At] = k, G[b] = et, At = b) : (G[At] = Oe, G[Be] = et, At = Be);
          else if (b < ht && 0 > f(k, et))
            G[At] = k, G[b] = et, At = b;
          else break t;
        }
      }
      return lt;
    }
    function f(G, lt) {
      var et = G.sortIndex - lt.sortIndex;
      return et !== 0 ? et : G.id - lt.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      o.unstable_now = function() {
        return p.now();
      };
    } else {
      var w = Date, v = w.now();
      o.unstable_now = function() {
        return w.now() - v;
      };
    }
    var N = [], B = [], D = 1, j = null, U = 3, K = !1, xt = !1, vt = !1, $ = !1, ft = typeof setTimeout == "function" ? setTimeout : null, jt = typeof clearTimeout == "function" ? clearTimeout : null, Dt = typeof setImmediate < "u" ? setImmediate : null;
    function Kt(G) {
      for (var lt = x(B); lt !== null; ) {
        if (lt.callback === null) r(B);
        else if (lt.startTime <= G)
          r(B), lt.sortIndex = lt.expirationTime, h(N, lt);
        else break;
        lt = x(B);
      }
    }
    function Ht(G) {
      if (vt = !1, Kt(G), !xt)
        if (x(N) !== null)
          xt = !0, yt || (yt = !0, Gt());
        else {
          var lt = x(B);
          lt !== null && Zt(Ht, lt.startTime - G);
        }
    }
    var yt = !1, ut = -1, gt = 5, Wt = -1;
    function at() {
      return $ ? !0 : !(o.unstable_now() - Wt < gt);
    }
    function Mt() {
      if ($ = !1, yt) {
        var G = o.unstable_now();
        Wt = G;
        var lt = !0;
        try {
          t: {
            xt = !1, vt && (vt = !1, jt(ut), ut = -1), K = !0;
            var et = U;
            try {
              e: {
                for (Kt(G), j = x(N); j !== null && !(j.expirationTime > G && at()); ) {
                  var At = j.callback;
                  if (typeof At == "function") {
                    j.callback = null, U = j.priorityLevel;
                    var ht = At(
                      j.expirationTime <= G
                    );
                    if (G = o.unstable_now(), typeof ht == "function") {
                      j.callback = ht, Kt(G), lt = !0;
                      break e;
                    }
                    j === x(N) && r(N), Kt(G);
                  } else r(N);
                  j = x(N);
                }
                if (j !== null) lt = !0;
                else {
                  var Jt = x(B);
                  Jt !== null && Zt(
                    Ht,
                    Jt.startTime - G
                  ), lt = !1;
                }
              }
              break t;
            } finally {
              j = null, U = et, K = !1;
            }
            lt = void 0;
          }
        } finally {
          lt ? Gt() : yt = !1;
        }
      }
    }
    var Gt;
    if (typeof Dt == "function")
      Gt = function() {
        Dt(Mt);
      };
    else if (typeof MessageChannel < "u") {
      var Yt = new MessageChannel(), te = Yt.port2;
      Yt.port1.onmessage = Mt, Gt = function() {
        te.postMessage(null);
      };
    } else
      Gt = function() {
        ft(Mt, 0);
      };
    function Zt(G, lt) {
      ut = ft(function() {
        G(o.unstable_now());
      }, lt);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, o.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : gt = 0 < G ? Math.floor(1e3 / G) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return U;
    }, o.unstable_next = function(G) {
      switch (U) {
        case 1:
        case 2:
        case 3:
          var lt = 3;
          break;
        default:
          lt = U;
      }
      var et = U;
      U = lt;
      try {
        return G();
      } finally {
        U = et;
      }
    }, o.unstable_requestPaint = function() {
      $ = !0;
    }, o.unstable_runWithPriority = function(G, lt) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var et = U;
      U = G;
      try {
        return lt();
      } finally {
        U = et;
      }
    }, o.unstable_scheduleCallback = function(G, lt, et) {
      var At = o.unstable_now();
      switch (typeof et == "object" && et !== null ? (et = et.delay, et = typeof et == "number" && 0 < et ? At + et : At) : et = At, G) {
        case 1:
          var ht = -1;
          break;
        case 2:
          ht = 250;
          break;
        case 5:
          ht = 1073741823;
          break;
        case 4:
          ht = 1e4;
          break;
        default:
          ht = 5e3;
      }
      return ht = et + ht, G = {
        id: D++,
        callback: lt,
        priorityLevel: G,
        startTime: et,
        expirationTime: ht,
        sortIndex: -1
      }, et > At ? (G.sortIndex = et, h(B, G), x(N) === null && G === x(B) && (vt ? (jt(ut), ut = -1) : vt = !0, Zt(Ht, et - At))) : (G.sortIndex = ht, h(N, G), xt || K || (xt = !0, yt || (yt = !0, Gt()))), G;
    }, o.unstable_shouldYield = at, o.unstable_wrapCallback = function(G) {
      var lt = U;
      return function() {
        var et = U;
        U = lt;
        try {
          return G.apply(this, arguments);
        } finally {
          U = et;
        }
      };
    };
  })(ir)), ir;
}
var Yg;
function i0() {
  return Yg || (Yg = 1, ar.exports = a0()), ar.exports;
}
var ur = { exports: {} }, ve = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qg;
function u0() {
  if (qg) return ve;
  qg = 1;
  var o = hr();
  function h(D) {
    var j = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      j += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var U = 2; U < arguments.length; U++)
        j += "&args[]=" + encodeURIComponent(arguments[U]);
    }
    return "Minified React error #" + D + "; visit " + j + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x() {
  }
  var r = {
    d: {
      f: x,
      r: function() {
        throw Error(h(522));
      },
      D: x,
      C: x,
      L: x,
      m: x,
      X: x,
      S: x,
      M: x
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), p = Symbol.for("react.recoverable"), w = Symbol.for("react.optimistic_key");
  function v(D, j, U) {
    var K = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: K == null ? null : K === w ? w : "" + K,
      children: D,
      containerInfo: j,
      implementation: U
    };
  }
  var N = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(D, j) {
    if (D === "font") return "";
    if (typeof j == "string")
      return j === "use-credentials" ? j : "";
  }
  return ve.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ve.browser = function(D) {
    return { $$typeof: p, _reason: D };
  }, ve.createPortal = function(D, j) {
    var U = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!j || j.nodeType !== 1 && j.nodeType !== 9 && j.nodeType !== 11)
      throw Error(h(299));
    return v(D, j, null, U);
  }, ve.flushSync = function(D) {
    var j = N.T, U = r.p;
    try {
      if (N.T = null, r.p = 2, D) return D();
    } finally {
      N.T = j, r.p = U, r.d.f();
    }
  }, ve.preconnect = function(D, j) {
    typeof D == "string" && (j ? (j = j.crossOrigin, j = typeof j == "string" ? j === "use-credentials" ? j : "" : void 0) : j = null, r.d.C(D, j));
  }, ve.prefetchDNS = function(D) {
    typeof D == "string" && r.d.D(D);
  }, ve.preinit = function(D, j) {
    if (typeof D == "string" && j && typeof j.as == "string") {
      var U = j.as, K = B(U, j.crossOrigin), xt = typeof j.integrity == "string" ? j.integrity : void 0, vt = typeof j.fetchPriority == "string" ? j.fetchPriority : void 0;
      U === "style" ? r.d.S(
        D,
        typeof j.precedence == "string" ? j.precedence : void 0,
        {
          crossOrigin: K,
          integrity: xt,
          fetchPriority: vt
        }
      ) : U === "script" && r.d.X(D, {
        crossOrigin: K,
        integrity: xt,
        fetchPriority: vt,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0
      });
    }
  }, ve.preinitModule = function(D, j) {
    if (typeof D == "string")
      if (typeof j == "object" && j !== null) {
        if (j.as == null || j.as === "script") {
          var U = B(
            j.as,
            j.crossOrigin
          );
          r.d.M(D, {
            crossOrigin: U,
            integrity: typeof j.integrity == "string" ? j.integrity : void 0,
            nonce: typeof j.nonce == "string" ? j.nonce : void 0,
            fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
          });
        }
      } else j == null && r.d.M(D);
  }, ve.preload = function(D, j) {
    if (typeof D == "string" && typeof j == "object" && j !== null && typeof j.as == "string") {
      var U = j.as, K = B(U, j.crossOrigin);
      r.d.L(D, U, {
        crossOrigin: K,
        integrity: typeof j.integrity == "string" ? j.integrity : void 0,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0,
        type: typeof j.type == "string" ? j.type : void 0,
        fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0,
        referrerPolicy: typeof j.referrerPolicy == "string" ? j.referrerPolicy : void 0,
        imageSrcSet: typeof j.imageSrcSet == "string" ? j.imageSrcSet : void 0,
        imageSizes: typeof j.imageSizes == "string" ? j.imageSizes : void 0,
        media: typeof j.media == "string" ? j.media : void 0
      });
    }
  }, ve.preloadModule = function(D, j) {
    if (typeof D == "string")
      if (j) {
        var U = B(j.as, j.crossOrigin);
        r.d.m(D, {
          as: typeof j.as == "string" && j.as !== "script" ? j.as : void 0,
          crossOrigin: U,
          integrity: typeof j.integrity == "string" ? j.integrity : void 0,
          nonce: typeof j.nonce == "string" ? j.nonce : void 0,
          fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
        });
      } else r.d.m(D);
  }, ve.requestFormReset = function(D) {
    r.d.r(D);
  }, ve.unstable_batchedUpdates = function(D, j) {
    return D(j);
  }, ve.useFormState = function(D, j, U) {
    return N.H.useFormState(D, j, U);
  }, ve.useFormStatus = function() {
    return N.H.useHostTransitionStatus();
  }, ve.version = "19.3.1", ve;
}
var Vg;
function s0() {
  if (Vg) return ur.exports;
  Vg = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), ur.exports = u0(), ur.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zg;
function o0() {
  if (Zg) return Bi;
  Zg = 1;
  var o = i0(), h = hr(), x = s0();
  function r(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function p(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function w(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function N(t) {
    if (p(t) !== t)
      throw Error(r(188));
  }
  function B(t) {
    var e = t.alternate;
    if (!e) {
      if (e = p(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var a = l.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (n = a.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === l) return N(a), t;
          if (i === n) return N(a), e;
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== n.return) l = a, n = i;
      else {
        for (var s = !1, c = a.child; c; ) {
          if (c === l) {
            s = !0, l = a, n = i;
            break;
          }
          if (c === n) {
            s = !0, n = a, l = i;
            break;
          }
          c = c.sibling;
        }
        if (!s) {
          for (c = i.child; c; ) {
            if (c === l) {
              s = !0, l = i, n = a;
              break;
            }
            if (c === n) {
              s = !0, n = i, l = a;
              break;
            }
            c = c.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== n) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? t : e;
  }
  function D(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = D(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function j(t, e, l, n, a, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && j(
        t.child,
        e,
        l,
        n,
        a,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function U(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function K(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function xt(t) {
    var e = [null, null], l = U(t);
    return l === null || vt(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function vt(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && vt(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function $(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var ft = null, jt = null;
  function Dt(t, e, l) {
    return t === l ? !0 : t === e ? (ft = t, !0) : !1;
  }
  function Kt(t, e, l) {
    return t === l ? (jt = t, !1) : t === e ? (jt !== null && (ft = t), !0) : !1;
  }
  function Ht(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function yt(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var i = e; i; i = l(i)) a++;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var ut = Object.assign, gt = Symbol.for("react.element"), Wt = Symbol.for("react.transitional.element"), at = Symbol.for("react.portal"), Mt = Symbol.for("react.fragment"), Gt = Symbol.for("react.strict_mode"), Yt = Symbol.for("react.profiler"), te = Symbol.for("react.consumer"), Zt = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), lt = Symbol.for("react.suspense"), et = Symbol.for("react.suspense_list"), At = Symbol.for("react.memo"), ht = Symbol.for("react.lazy"), Jt = Symbol.for("react.activity"), Be = Symbol.for("react.legacy_hidden"), Oe = Symbol.for("react.memo_cache_sentinel"), b = Symbol.for("react.view_transition"), k = Symbol.for("react.recoverable"), F = Symbol.iterator;
  function H(t) {
    return t === null || typeof t != "object" ? null : (t = F && t[F] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var nt = Symbol.for("react.client.reference");
  function ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === nt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Mt:
        return "Fragment";
      case Yt:
        return "Profiler";
      case Gt:
        return "StrictMode";
      case lt:
        return "Suspense";
      case et:
        return "SuspenseList";
      case Jt:
        return "Activity";
      case b:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case at:
          return "Portal";
        case Zt:
          return t.displayName || "Context";
        case te:
          return (t._context.displayName || "Context") + ".Consumer";
        case G:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case At:
          return e = t.displayName || null, e !== null ? e : ot(t.type) || "Memo";
        case ht:
          e = t._payload, t = t._init;
          try {
            return ot(t(e));
          } catch {
          }
      }
    return null;
  }
  var it = Array.isArray, Y = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, q = [], J = -1;
  function Q(t) {
    return { current: t };
  }
  function Z(t) {
    0 > J || (t.current = q[J], q[J] = null, J--);
  }
  function P(t, e) {
    J++, q[J] = t.current, t.current = e;
  }
  var Tt = Q(null), ze = Q(null), he = Q(null), ee = Q(null);
  function Je(t, e) {
    switch (P(he, e), P(ze, t), P(Tt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Xh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Xh(e), t = Qh(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Z(Tt), P(Tt, t);
  }
  function Gl() {
    Z(Tt), Z(ze), Z(he);
  }
  function Yl(t) {
    var e = t.memoizedState;
    e !== null && (Da._currentValue = e.memoizedState, P(ee, t)), e = Tt.current;
    var l = Qh(e, t.type);
    e !== l && (P(ze, t), P(Tt, l));
  }
  function Vn(t) {
    ze.current === t && (Z(Tt), Z(ze)), ee.current === t && (Z(ee), Da._currentValue = M);
  }
  var Ga, qi;
  function dl(t) {
    if (Ga === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Ga = e && e[1] || "", qi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ga + t + qi;
  }
  var Ya = !1;
  function Zn(t, e) {
    if (!t || Ya) return "";
    Ya = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var R = function() {
                throw Error();
              };
              if (Object.defineProperty(R.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(R, []);
                } catch (X) {
                  var S = X;
                }
                Reflect.construct(t, [], R);
              } else {
                try {
                  R.call();
                } catch (X) {
                  S = X;
                }
                R = !1;
                try {
                  var O = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), R = !0, new t();
                } finally {
                  R && (O !== void 0 ? Object.defineProperty(t.prototype, "props", O) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                S = X;
              }
              (R = t()) && typeof R.catch == "function" && R.catch(function() {
              });
            }
          } catch (X) {
            if (X && S && typeof X.stack == "string")
              return [X.stack, S.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = n.DetermineComponentFrameRoot(), s = i[0], c = i[1];
      if (s && c) {
        var g = s.split(`
`), T = c.split(`
`);
        for (a = n = 0; n < g.length && !g[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < T.length && !T[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === g.length || a === T.length)
          for (n = g.length - 1, a = T.length - 1; 1 <= n && 0 <= a && g[n] !== T[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (g[n] !== T[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || g[n] !== T[a]) {
                  var C = `
` + g[n].replace(" at new ", " at ");
                  return t.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", t.displayName)), C;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      Ya = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? dl(l) : "";
  }
  function Ts(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return dl(t.type);
      case 16:
        return dl("Lazy");
      case 13:
        return t.child !== e && e !== null ? dl("Suspense Fallback") : dl("Suspense");
      case 19:
        return dl("SuspenseList");
      case 0:
      case 15:
        return Zn(t.type, !1);
      case 11:
        return Zn(t.type.render, !1);
      case 1:
        return Zn(t.type, !0);
      case 31:
        return dl("Activity");
      case 30:
        return dl("ViewTransition");
      default:
        return "";
    }
  }
  function Vi(t) {
    try {
      var e = "", l = null;
      do
        e += Ts(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var qa = Object.prototype.hasOwnProperty, Xn = o.unstable_scheduleCallback, Qn = o.unstable_cancelCallback, Zi = o.unstable_shouldYield, Xi = o.unstable_requestPaint, Ee = o.unstable_now, Qi = o.unstable_getCurrentPriorityLevel, Va = o.unstable_ImmediatePriority, Za = o.unstable_UserBlockingPriority, xn = o.unstable_NormalPriority, Ki = o.unstable_LowPriority, Xa = o.unstable_IdlePriority, d = o.log, y = o.unstable_setDisableYieldValue, A = null, V = null;
  function ct(t) {
    if (typeof d == "function" && y(t), V && typeof V.setStrictMode == "function")
      try {
        V.setStrictMode(A, t);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : dp, oe = Math.log, Ce = Math.LN2;
  function dp(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (oe(t) / Ce | 0) | 0;
  }
  var Ji = 256, Wi = 262144, Ii = 4194304;
  function yn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function $i(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, i = t.suspendedLanes, s = t.pingedLanes;
    t = t.warmLanes;
    var c = n & 134217727;
    return c !== 0 ? (n = c & ~i, n !== 0 ? a = yn(n) : (s &= c, s !== 0 ? a = yn(s) : l || (l = c & ~t, l !== 0 && (a = yn(l))))) : (c = n & ~i, c !== 0 ? a = yn(c) : s !== 0 ? a = yn(s) : l || (l = n & ~t, l !== 0 && (a = yn(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & i) === 0 && (i = a & -a, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : a;
  }
  function Qa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function mr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - dt(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function fp(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function xr() {
    var t = Ii;
    return Ii <<= 1, (Ii & 62914560) === 0 && (Ii = 4194304), t;
  }
  function Ns(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ka(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function hp(t, e, l, n, a, i) {
    var s = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, g = t.expirationTimes, T = t.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var C = 31 - dt(l), R = 1 << C;
      c[C] = 0, g[C] = -1;
      var S = T[C];
      if (S !== null)
        for (T[C] = null, C = 0; C < S.length; C++) {
          var O = S[C];
          O !== null && (O.lane &= -536870913);
        }
      l &= ~R;
    }
    n !== 0 && yr(t, n, 0), i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(s & ~e));
  }
  function yr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - dt(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function br(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - dt(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function vr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : As(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function As(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Ms(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jr() {
    var t = z.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Mg(t.type));
  }
  function Sr(t, e) {
    var l = z.p;
    try {
      return z.p = t, e();
    } finally {
      z.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), ge = "__reactFiber$" + wl, De = "__reactProps$" + wl, Kn = "__reactContainer$" + wl, zr = "__reactEvents$" + wl, gp = "__reactListeners$" + wl, pp = "__reactHandles$" + wl, Er = "__reactResources$" + wl, Ja = "__reactMarker$" + wl, Fi = "__reactLoad$" + wl;
  function Pi(t) {
    delete t[ge], delete t[De], delete t[gp], delete t[pp];
  }
  function bn(t) {
    var e;
    if (e = t[ge]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Kn] || l[ge]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = cg(t); t !== null; ) {
            if (l = t[ge]) return l;
            t = cg(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Jn(t) {
    if (t = t[ge] || t[Kn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Wa(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Wn(t) {
    var e = t[Er];
    return e || (e = t[Er] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ce(t) {
    t[Ja] = !0;
  }
  function wr(t) {
    t[Fi] = void 0;
  }
  var Tr = /* @__PURE__ */ new Set(), Nr = {};
  function vn(t, e) {
    In(t, e), In(t + "Capture", e);
  }
  function In(t, e) {
    for (Nr[t] = e, t = 0; t < e.length; t++)
      Tr.add(e[t]);
  }
  var mp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ar = {}, Mr = {};
  function xp(t) {
    return qa.call(Mr, t) ? !0 : qa.call(Ar, t) ? !1 : mp.test(t) ? Mr[t] = !0 : (Ar[t] = !0, !1);
  }
  var _t = !1;
  function _r() {
    var t = _t;
    return _t = !1, t;
  }
  function tu(t, e, l) {
    if (xp(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function eu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Tl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function Ge(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Or(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function yp(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, i = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function _s(t) {
    if (!t._valueTracker) {
      var e = Or(t) ? "checked" : "value";
      t._valueTracker = yp(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Cr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = Or(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var bp = /[\n"\\]/g;
  function We(t) {
    return t.replace(
      bp,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Os(t, e, l, n, a, i, s, c) {
    t.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.type = s : t.removeAttribute("type"), e != null ? s === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ge(e)) : t.value !== "" + Ge(e) && (t.value = "" + Ge(e)) : s !== "submit" && s !== "reset" || t.removeAttribute("value"), e != null ? s === "number" && t.value == e ? Cs(t, Ge(t.value)) : Cs(t, Ge(e)) : l != null ? Cs(t, Ge(l)) : n != null && t.removeAttribute("value"), a == null && i != null && (t.defaultChecked = !!i), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Ge(c) : t.removeAttribute("name");
  }
  function Dr(t, e, l, n, a, i, s, c) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        _s(t);
        return;
      }
      l = l != null ? "" + Ge(l) : "", e = e != null ? "" + Ge(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = c ? t.checked : !!n, t.defaultChecked = !!n, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.name = s), _s(t);
  }
  function Cs(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function $n(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < l.length; a++)
        e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ge(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Ur(t, e, l) {
    if (e != null && (e = "" + Ge(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ge(l) : "";
  }
  function Hr(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(r(92));
        if (it(n)) {
          if (1 < n.length) throw Error(r(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Ge(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), _s(t);
  }
  function Fn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var vp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Lr(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || vp.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Rr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", _t = !0);
      for (var a in e)
        n = e[a], e.hasOwnProperty(a) && l[a] !== n && (Lr(t, a, n), _t = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Lr(t, i, e[i]);
  }
  function Ds(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var jp = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Sp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function lu(t) {
    return Sp.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function fl() {
  }
  var Us = null;
  function Hs(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Pn = null, ta = null;
  function kr(t) {
    var e = Jn(t);
    if (e && (t = e.stateNode)) {
      var l = t[De] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Os(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + We(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[De] || null;
                if (!a) throw Error(r(90));
                Os(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && Cr(n);
          }
          break t;
        case "textarea":
          Ur(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && $n(t, !!l.multiple, e, !1);
      }
    }
  }
  var Ls = !1;
  function Br(t, e, l) {
    if (Ls) return t(e, l);
    Ls = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Ls = !1, (Pn !== null || ta !== null) && (ls(), Pn && (e = Pn, t = ta, ta = Pn = null, kr(e), t)))
        for (e = 0; e < t.length; e++) kr(t[e]);
    }
  }
  function Ia(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[De] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        r(231, e, typeof l)
      );
    return l;
  }
  var Nl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Rs = !1;
  if (Nl)
    try {
      var $a = {};
      Object.defineProperty($a, "passive", {
        get: function() {
          Rs = !0;
        }
      }), window.addEventListener("test", $a, $a), window.removeEventListener("test", $a, $a);
    } catch {
      Rs = !1;
    }
  var ql = null, ks = null, nu = null;
  function Gr() {
    if (nu) return nu;
    var t, e = ks, l = e.length, n, a = "value" in ql ? ql.value : ql.textContent, i = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var s = l - t;
    for (n = 1; n <= s && e[l - n] === a[i - n]; n++) ;
    return nu = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function au(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function iu() {
    return !0;
  }
  function Yr() {
    return !1;
  }
  function Te(t) {
    function e(l, n, a, i, s) {
      this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(i) : i[c]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? iu : Yr, this.isPropagationStopped = Yr, this;
    }
    return ut(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = iu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = iu);
      },
      persist: function() {
      },
      isPersistent: iu
    }), e;
  }
  var Vl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, uu = Te(Vl), Fa = ut({}, Vl, { view: 0, detail: 0 }), zp = Te(Fa), Bs, Gs, Pa, su = ut({}, Fa, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: qs,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Pa && (Pa && t.type === "mousemove" ? (Bs = t.screenX - Pa.screenX, Gs = t.screenY - Pa.screenY) : Gs = Bs = 0, Pa = t), Bs);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Gs;
    }
  }), qr = Te(su), Ep = ut({}, su, { dataTransfer: 0 }), wp = Te(Ep), Tp = ut({}, Fa, { relatedTarget: 0 }), Ys = Te(Tp), Np = ut({}, Vl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ap = Te(Np), Mp = ut({}, Vl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), _p = Te(Mp), Op = ut({}, Vl, { data: 0 }), Vr = Te(Op), Cp = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Dp = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Up = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Hp(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Up[t]) ? !!e[t] : !1;
  }
  function qs() {
    return Hp;
  }
  var Lp = ut({}, Fa, {
    key: function(t) {
      if (t.key) {
        var e = Cp[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = au(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Dp[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: qs,
    charCode: function(t) {
      return t.type === "keypress" ? au(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? au(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Rp = Te(Lp), kp = ut({}, su, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Zr = Te(kp), Bp = ut({}, Vl, { submitter: 0 }), Gp = Te(Bp), Yp = ut({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: qs
  }), qp = Te(Yp), Vp = ut({}, Vl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zp = Te(Vp), Xp = ut({}, su, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qp = Te(Xp), Kp = ut({}, Vl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Jp = Te(Kp), Wp = [9, 13, 27, 32], Vs = Nl && "CompositionEvent" in window, ti = null;
  Nl && "documentMode" in document && (ti = document.documentMode);
  var Ip = Nl && "TextEvent" in window && !ti, Xr = Nl && (!Vs || ti && 8 < ti && 11 >= ti), Qr = " ", Kr = !1;
  function Jr(t, e) {
    switch (t) {
      case "keyup":
        return Wp.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ea = !1;
  function $p(t, e) {
    switch (t) {
      case "compositionend":
        return Wr(e);
      case "keypress":
        return e.which !== 32 ? null : (Kr = !0, Qr);
      case "textInput":
        return t = e.data, t === Qr && Kr ? null : t;
      default:
        return null;
    }
  }
  function Fp(t, e) {
    if (ea)
      return t === "compositionend" || !Vs && Jr(t, e) ? (t = Gr(), nu = ks = ql = null, ea = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Xr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Pp = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Ir(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Pp[t.type] : e === "textarea";
  }
  function $r(t, e, l, n) {
    Pn ? ta ? ta.push(n) : ta = [n] : Pn = n, e = os(e, "onChange"), 0 < e.length && (l = new uu(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var ei = null, li = null;
  function t1(t) {
    Bh(t, 0);
  }
  function ou(t) {
    var e = Wa(t);
    if (Cr(e)) return t;
  }
  function Fr(t, e) {
    if (t === "change") return e;
  }
  var Pr = !1;
  if (Nl) {
    var Zs;
    if (Nl) {
      var Xs = "oninput" in document;
      if (!Xs) {
        var td = document.createElement("div");
        td.setAttribute("oninput", "return;"), Xs = typeof td.oninput == "function";
      }
      Zs = Xs;
    } else Zs = !1;
    Pr = Zs && (!document.documentMode || 9 < document.documentMode);
  }
  function ed() {
    ei && (ei.detachEvent("onpropertychange", ld), li = ei = null);
  }
  function ld(t) {
    if (t.propertyName === "value" && ou(li)) {
      var e = [];
      $r(
        e,
        li,
        t,
        Hs(t)
      ), Br(t1, e);
    }
  }
  function e1(t, e, l) {
    t === "focusin" ? (ed(), ei = e, li = l, ei.attachEvent("onpropertychange", ld)) : t === "focusout" && ed();
  }
  function l1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ou(li);
  }
  function n1(t, e) {
    if (t === "click") return ou(e);
  }
  function a1(t, e) {
    if (t === "input" || t === "change")
      return ou(e);
  }
  function i1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ye = typeof Object.is == "function" ? Object.is : i1;
  function ni(t, e) {
    if (Ye(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!qa.call(e, a) || !Ye(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function Qs(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function nd(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ad(t, e) {
    var l = nd(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = nd(l);
    }
  }
  function id(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? id(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ud(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Qs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Qs(t.document);
    }
    return e;
  }
  function Ks(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var u1 = Nl && "documentMode" in document && 11 >= document.documentMode, la = null, Js = null, ai = null, Ws = !1;
  function sd(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ws || la == null || la !== Qs(n) || (n = la, "selectionStart" in n && Ks(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), ai && ni(ai, n) || (ai = n, n = os(Js, "onSelect"), 0 < n.length && (e = new uu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = la)));
  }
  function jn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var na = {
    animationend: jn("Animation", "AnimationEnd"),
    animationiteration: jn("Animation", "AnimationIteration"),
    animationstart: jn("Animation", "AnimationStart"),
    transitionrun: jn("Transition", "TransitionRun"),
    transitionstart: jn("Transition", "TransitionStart"),
    transitioncancel: jn("Transition", "TransitionCancel"),
    transitionend: jn("Transition", "TransitionEnd")
  }, Is = {}, od = {};
  Nl && (od = document.createElement("div").style, "AnimationEvent" in window || (delete na.animationend.animation, delete na.animationiteration.animation, delete na.animationstart.animation), "TransitionEvent" in window || delete na.transitionend.transition);
  function Sn(t) {
    if (Is[t]) return Is[t];
    if (!na[t]) return t;
    var e = na[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in od)
        return Is[t] = e[l];
    return t;
  }
  var cd = Sn("animationend"), rd = Sn("animationiteration"), dd = Sn("animationstart"), s1 = Sn("transitionrun"), o1 = Sn("transitionstart"), c1 = Sn("transitioncancel"), fd = Sn("transitionend"), hd = /* @__PURE__ */ new Map(), $s = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  $s.push("scrollEnd");
  function al(t, e) {
    hd.set(t, e), vn(e, [t]);
  }
  var r1 = 0;
  function Al(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ol.identifierPrefix;
    var l = r1++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function gd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = za;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function Ml(t, e) {
    return t = gd(t), e = gd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var cu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ie = [], aa = 0, Fs = 0;
  function ru() {
    for (var t = aa, e = Fs = aa = 0; e < t; ) {
      var l = Ie[e];
      Ie[e++] = null;
      var n = Ie[e];
      Ie[e++] = null;
      var a = Ie[e];
      Ie[e++] = null;
      var i = Ie[e];
      if (Ie[e++] = null, n !== null && a !== null) {
        var s = n.pending;
        s === null ? a.next = a : (a.next = s.next, s.next = a), n.pending = a;
      }
      i !== 0 && pd(l, a, i);
    }
  }
  function du(t, e, l, n) {
    Ie[aa++] = t, Ie[aa++] = e, Ie[aa++] = l, Ie[aa++] = n, Fs |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function Ps(t, e, l, n) {
    return du(t, e, l, n), fu(t);
  }
  function zn(t, e) {
    return du(t, null, null, e), fu(t);
  }
  function pd(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (a = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, a && e !== null && (a = 31 - dt(l), t = i.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function fu(t) {
    if (50 < Ti)
      throw Ti = 0, es = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ia = {};
  function d1(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ue(t, e, l, n) {
    return new d1(t, e, l, n);
  }
  function to(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function _l(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ue(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function md(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function hu(t, e, l, n, a, i) {
    var s = 0;
    if (n = t, typeof n == "function") to(n) && (s = 1);
    else if (typeof n == "string")
      s = Bm(
        t,
        l,
        Tt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case Jt:
          return t = Ue(31, l, e, a), t.elementType = Jt, t.lanes = i, t;
        case Mt:
          return En(l.children, a, i, e);
        case Gt:
          s = 8, a |= 24;
          break;
        case Yt:
          return t = Ue(12, l, e, a | 2), t.elementType = Yt, t.lanes = i, t;
        case lt:
          return t = Ue(13, l, e, a), t.elementType = lt, t.lanes = i, t;
        case et:
          return t = Ue(19, l, e, a), t.elementType = et, t.lanes = i, t;
        case Be:
        case b:
          return t = a | 32, t = Ue(30, l, e, t), t.elementType = b, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case Zt:
                s = 10;
                break t;
              case te:
                s = 9;
                break t;
              case G:
                s = 11;
                break t;
              case At:
                s = 14;
                break t;
              case ht:
                s = 16, n = null;
                break t;
            }
          s = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Ue(s, l, e, a), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function En(t, e, l, n) {
    return t = Ue(7, t, n, e), t.lanes = l, t;
  }
  function eo(t, e, l) {
    return t = Ue(6, t, null, e), t.lanes = l, t;
  }
  function xd(t) {
    var e = Ue(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function lo(t, e, l) {
    return e = Ue(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var yd = /* @__PURE__ */ new WeakMap();
  function $e(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = yd.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Vi(e)
      }, yd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Vi(e)
    };
  }
  var ua = [], sa = 0, gu = null, ii = 0, Fe = [], Pe = 0, Zl = null, hl = 1, gl = "";
  function Ol(t, e) {
    ua[sa++] = ii, ua[sa++] = gu, gu = t, ii = e;
  }
  function bd(t, e, l) {
    Fe[Pe++] = hl, Fe[Pe++] = gl, Fe[Pe++] = Zl, Zl = t;
    var n = hl;
    t = gl;
    var a = 32 - dt(n) - 1;
    n &= ~(1 << a), l += 1;
    var i = 32 - dt(e) + a;
    if (30 < i) {
      var s = a - a % 5;
      i = (n & (1 << s) - 1).toString(32), n >>= s, a -= s, hl = 1 << 32 - dt(e) + a | l << a | n, gl = i + t;
    } else
      hl = 1 << i | l << a | n, gl = t;
  }
  function pu(t) {
    t.return !== null && (Ol(t, 1), bd(t, 1, 0));
  }
  function no(t) {
    for (; t === gu; )
      gu = ua[--sa], ua[sa] = null, ii = ua[--sa], ua[sa] = null;
    for (; t === Zl; )
      Zl = Fe[--Pe], Fe[Pe] = null, gl = Fe[--Pe], Fe[Pe] = null, hl = Fe[--Pe], Fe[Pe] = null;
  }
  function vd(t, e) {
    Fe[Pe++] = hl, Fe[Pe++] = gl, Fe[Pe++] = Zl, hl = e.id, gl = e.overflow, Zl = t;
  }
  var re = null, Xt = null, bt = !1, Xl = null, tl = !1, ao = Error(r(519));
  function Ql(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ui($e(e, t)), ao;
  }
  function jd(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[ge] = t, e[De] = n, l) {
      case "dialog":
        zt("cancel", e), zt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        zt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ai.length; l++)
          zt(Ai[l], e);
        break;
      case "source":
        zt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        zt("error", e), zt("load", e);
        break;
      case "details":
        zt("toggle", e);
        break;
      case "input":
        zt("invalid", e), Dr(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        zt("invalid", e);
        break;
      case "textarea":
        zt("invalid", e), Hr(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || Vh(e.textContent, l) ? (n.popover != null && (zt("beforetoggle", e), zt("toggle", e)), n.onScroll != null && zt("scroll", e), n.onScrollEnd != null && zt("scrollend", e), n.onClick != null && (e.onclick = fl), e = !0) : e = !1, e || Ql(t, !0);
  }
  function mu(t) {
    for (re = t.return; re; )
      switch (re.tag) {
        case 5:
        case 31:
        case 13:
          tl = !1;
          return;
        case 27:
        case 3:
          tl = !0;
          return;
        default:
          re = re.return;
      }
  }
  function oa(t) {
    if (t !== re) return !1;
    if (!bt) return mu(t), bt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Hc(t.type, t.memoizedProps)), l = !l), l && Xt && Ql(t), mu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Xt = og(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Xt = og(t);
    } else
      e === 27 ? (e = Xt, cn(t.type) ? (t = Zc, Zc = null, Xt = t) : Xt = e) : Xt = re ? ll(t.stateNode.nextSibling) : null;
    return !0;
  }
  function wn() {
    Xt = re = null, bt = !1;
  }
  function io() {
    var t = Xl;
    return t !== null && (Re === null ? Re = t : Re.push.apply(
      Re,
      t
    ), Xl = null), t;
  }
  function ui(t) {
    Xl === null ? Xl = [t] : Xl.push(t);
  }
  var uo = Q(null), Tn = null, Cl = null;
  function Kl(t, e, l) {
    P(uo, e._currentValue), e._currentValue = l;
  }
  function Dl(t) {
    t._currentValue = uo.current, Z(uo);
  }
  function xu(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function so(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var s = a.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var c = i;
          i = a;
          for (var g = 0; g < e.length; g++)
            if (c.context === e[g]) {
              i.lanes |= l, c = i.alternate, c !== null && (c.lanes |= l), xu(
                i.return,
                l,
                t
              ), n || (s = null);
              break t;
            }
          i = c.next;
        }
      } else if (a.tag === 18) {
        if (s = a.return, s === null) throw Error(r(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), xu(s, l, t), s = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, s = a.alternate, s !== null && (s.lanes |= l), xu(
          a.return,
          l,
          t
        ), s = a.child, s = s !== null ? s.sibling : null) : s = a.child;
      if (s !== null) s.return = a;
      else
        for (s = a; s !== null; ) {
          if (s === t) {
            s = null;
            break;
          }
          if (a = s.sibling, a !== null) {
            a.return = s.return, s = a;
            break;
          }
          s = s.return;
        }
      a = s;
    }
  }
  function Nn(t, e, l, n) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var s = a.alternate;
        if (s === null) throw Error(r(387));
        if (s = s.memoizedProps, s !== null) {
          var c = a.type;
          Ye(a.pendingProps.value, s.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (a === ee.current) {
        if (s = a.alternate, s === null) throw Error(r(387));
        s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(Da) : t = [Da]);
      }
      a = a.return;
    }
    return t !== null && so(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function yu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ye(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function An(t) {
    Tn = t, Cl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function pe(t) {
    return Sd(Tn, t);
  }
  function bu(t, e) {
    return Tn === null && An(t), Sd(t, e);
  }
  function Sd(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Cl === null) {
      if (t === null) throw Error(r(308));
      Cl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Cl = Cl.next = e;
    return l;
  }
  var f1 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, h1 = o.unstable_scheduleCallback, g1 = o.unstable_NormalPriority, ne = {
    $$typeof: Zt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function oo() {
    return {
      controller: new f1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function si(t) {
    t.refCount--, t.refCount === 0 && h1(g1, function() {
      t.controller.abort();
    });
  }
  function zd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var oi = null;
  function p1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ci = null, co = 0, Mn = 0, ca = null;
  function m1(t, e) {
    if (ci === null) {
      var l = ci = [];
      co = 0, Mn = Tc(), ca = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return co++, e.then(Ed, Ed), e;
  }
  function Ed() {
    if (--co === 0 && (oi = null, ci !== null)) {
      ca !== null && (ca.status = "fulfilled");
      var t = ci;
      ci = null, Mn = 0, ca = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function x1(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++) (0, l[a])(e);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), n;
  }
  var wd = Y.S;
  Y.S = function(t, e) {
    if (yh = Ee(), typeof e == "object" && e !== null && typeof e.then == "function" && m1(t, e), oi !== null)
      for (var l = Na; l !== null; )
        zd(l, oi), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = Na; n !== null; )
        zd(n, l), n = n.next;
      if (Mn !== 0) {
        n = oi, n === null && (n = oi = []);
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    wd !== null && wd(t, e);
  };
  var _n = Q(null);
  function ro() {
    var t = _n.current;
    return t !== null ? t : Vt.pooledCache;
  }
  function vu(t, e) {
    e === null ? P(_n, _n.current) : P(_n, e.pool);
  }
  function Td() {
    var t = ro();
    return t === null ? null : { parent: ne._currentValue, pool: t };
  }
  var ra = Error(r(460)), fo = Error(r(474)), ju = Error(r(542)), Su = { then: function() {
  } };
  function Nd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Ad(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(fl, fl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, _d(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(fl, fl);
        else {
          if (t = Vt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, _d(t), t;
        }
        throw Cn = e, ra;
    }
  }
  function On(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Cn = l, ra) : l;
    }
  }
  var Cn = null;
  function Md() {
    if (Cn === null) throw Error(r(459));
    var t = Cn;
    return Cn = null, t;
  }
  function _d(t) {
    if (t === ra || t === ju)
      throw Error(r(483));
  }
  var da = null, ri = 0;
  function zu(t) {
    var e = ri;
    return ri += 1, da === null && (da = []), Ad(da, t, e);
  }
  function Jl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Eu(t, e) {
    throw e.$$typeof === gt ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Od(t) {
    function e(E, m) {
      if (t) {
        var _ = E.deletions;
        _ === null ? (E.deletions = [m], E.flags |= 16) : _.push(m);
      }
    }
    function l(E, m) {
      if (!t) return null;
      for (; m !== null; )
        e(E, m), m = m.sibling;
      return null;
    }
    function n(E) {
      for (var m = /* @__PURE__ */ new Map(); E !== null; )
        E.key === null ? m.set(E.index, E) : m.set(E.key, E), E = E.sibling;
      return m;
    }
    function a(E, m) {
      return E = _l(E, m), E.index = 0, E.sibling = null, E;
    }
    function i(E, m, _) {
      return E.index = _, t ? (_ = E.alternate, _ !== null ? (_ = _.index, _ < m ? (E.flags |= 2, m) : _) : (E.flags |= 134217730, m)) : (E.flags |= 1048576, m);
    }
    function s(E) {
      return t && E.alternate === null && (E.flags |= 134217730), E;
    }
    function c(E, m, _, L) {
      return m === null || m.tag !== 6 ? (m = eo(_, E.mode, L), m.return = E, m) : (m = a(m, _), m.return = E, m);
    }
    function g(E, m, _, L) {
      var W = _.type;
      return W === Mt ? (E = C(
        E,
        m,
        _.props.children,
        L,
        _.key
      ), Jl(E, _), E) : m !== null && (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ht && On(W) === m.type) ? (m = a(m, _.props), Jl(m, _), m.return = E, m) : (m = hu(
        _.type,
        _.key,
        _.props,
        null,
        E.mode,
        L
      ), Jl(m, _), m.return = E, m);
    }
    function T(E, m, _, L) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== _.containerInfo || m.stateNode.implementation !== _.implementation ? (m = lo(_, E.mode, L), m.return = E, m) : (m = a(m, _.children || []), m.return = E, m);
    }
    function C(E, m, _, L, W) {
      return m === null || m.tag !== 7 ? (m = En(
        _,
        E.mode,
        L,
        W
      ), m.return = E, m) : (m = a(m, _), m.return = E, m);
    }
    function R(E, m, _) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = eo(
          "" + m,
          E.mode,
          _
        ), m.return = E, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Wt:
            return _ = hu(
              m.type,
              m.key,
              m.props,
              null,
              E.mode,
              _
            ), Jl(_, m), _.return = E, _;
          case at:
            return m = lo(
              m,
              E.mode,
              _
            ), m.return = E, m;
          case ht:
            return m = On(m), R(E, m, _);
        }
        if (it(m) || H(m))
          return m = En(
            m,
            E.mode,
            _,
            null
          ), m.return = E, m;
        if (typeof m.then == "function")
          return R(E, zu(m), _);
        if (m.$$typeof === Zt)
          return R(
            E,
            bu(E, m),
            _
          );
        Eu(E, m);
      }
      return null;
    }
    function S(E, m, _, L) {
      var W = m !== null ? m.key : null;
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return W !== null ? null : c(E, m, "" + _, L);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Wt:
            return _.key === W ? g(E, m, _, L) : null;
          case at:
            return _.key === W ? T(E, m, _, L) : null;
          case ht:
            return _ = On(_), S(E, m, _, L);
        }
        if (it(_) || H(_))
          return W !== null ? null : C(E, m, _, L, null);
        if (typeof _.then == "function")
          return S(
            E,
            m,
            zu(_),
            L
          );
        if (_.$$typeof === Zt)
          return S(
            E,
            m,
            bu(E, _),
            L
          );
        Eu(E, _);
      }
      return null;
    }
    function O(E, m, _, L, W) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return E = E.get(_) || null, c(m, E, "" + L, W);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case Wt:
            return E = E.get(
              L.key === null ? _ : L.key
            ) || null, g(m, E, L, W);
          case at:
            return E = E.get(
              L.key === null ? _ : L.key
            ) || null, T(m, E, L, W);
          case ht:
            return L = On(L), O(
              E,
              m,
              _,
              L,
              W
            );
        }
        if (it(L) || H(L))
          return E = E.get(_) || null, C(m, E, L, W, null);
        if (typeof L.then == "function")
          return O(
            E,
            m,
            _,
            zu(L),
            W
          );
        if (L.$$typeof === Zt)
          return O(
            E,
            m,
            _,
            bu(m, L),
            W
          );
        Eu(m, L);
      }
      return null;
    }
    function X(E, m, _, L) {
      for (var W = null, wt = null, tt = m, st = m = 0, ue = null; tt !== null && st < _.length; st++) {
        tt.index > st ? (ue = tt, tt = null) : ue = tt.sibling;
        var Nt = S(
          E,
          tt,
          _[st],
          L
        );
        if (Nt === null) {
          tt === null && (tt = ue);
          break;
        }
        t && tt && Nt.alternate === null && e(E, tt), m = i(Nt, m, st), wt === null ? W = Nt : wt.sibling = Nt, wt = Nt, tt = ue;
      }
      if (st === _.length)
        return l(E, tt), bt && Ol(E, st), W;
      if (tt === null) {
        for (; st < _.length; st++)
          tt = R(E, _[st], L), tt !== null && (m = i(
            tt,
            m,
            st
          ), wt === null ? W = tt : wt.sibling = tt, wt = tt);
        return bt && Ol(E, st), W;
      }
      for (tt = n(tt); st < _.length; st++)
        ue = O(
          tt,
          E,
          st,
          _[st],
          L
        ), ue !== null && (t && (Nt = ue.alternate, Nt !== null && tt.delete(Nt.key === null ? st : Nt.key)), m = i(
          ue,
          m,
          st
        ), wt === null ? W = ue : wt.sibling = ue, wt = ue);
      return t && tt.forEach(function(gn) {
        return e(E, gn);
      }), bt && Ol(E, st), W;
    }
    function I(E, m, _, L) {
      if (_ == null) throw Error(r(151));
      for (var W = null, wt = null, tt = m, st = m = 0, ue = null, Nt = _.next(); tt !== null && !Nt.done; st++, Nt = _.next()) {
        tt.index > st ? (ue = tt, tt = null) : ue = tt.sibling;
        var gn = S(E, tt, Nt.value, L);
        if (gn === null) {
          tt === null && (tt = ue);
          break;
        }
        t && tt && gn.alternate === null && e(E, tt), m = i(gn, m, st), wt === null ? W = gn : wt.sibling = gn, wt = gn, tt = ue;
      }
      if (Nt.done)
        return l(E, tt), bt && Ol(E, st), W;
      if (tt === null) {
        for (; !Nt.done; st++, Nt = _.next())
          Nt = R(E, Nt.value, L), Nt !== null && (m = i(Nt, m, st), wt === null ? W = Nt : wt.sibling = Nt, wt = Nt);
        return bt && Ol(E, st), W;
      }
      for (tt = n(tt); !Nt.done; st++, Nt = _.next())
        Nt = O(tt, E, st, Nt.value, L), Nt !== null && (t && (ue = Nt.alternate, ue !== null && tt.delete(
          ue.key === null ? st : ue.key
        )), m = i(Nt, m, st), wt === null ? W = Nt : wt.sibling = Nt, wt = Nt);
      return t && tt.forEach(function($m) {
        return e(E, $m);
      }), bt && Ol(E, st), W;
    }
    function mt(E, m, _, L) {
      if (typeof _ == "object" && _ !== null && _.type === Mt && _.key === null && _.props.ref === void 0 && (_ = _.props.children), typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Wt:
            t: {
              for (var W = _.key; m !== null; ) {
                if (m.key === W) {
                  if (W = _.type, W === Mt) {
                    if (m.tag === 7) {
                      l(
                        E,
                        m.sibling
                      ), L = a(
                        m,
                        _.props.children
                      ), Jl(L, _), L.return = E, E = L;
                      break t;
                    }
                  } else if (m.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ht && On(W) === m.type) {
                    l(
                      E,
                      m.sibling
                    ), L = a(m, _.props), Jl(L, _), L.return = E, E = L;
                    break t;
                  }
                  l(E, m);
                  break;
                } else e(E, m);
                m = m.sibling;
              }
              _.type === Mt ? (L = En(
                _.props.children,
                E.mode,
                L,
                _.key
              ), Jl(L, _), L.return = E, E = L) : (L = hu(
                _.type,
                _.key,
                _.props,
                null,
                E.mode,
                L
              ), Jl(L, _), L.return = E, E = L);
            }
            return s(E);
          case at:
            t: {
              for (W = _.key; m !== null; ) {
                if (m.key === W)
                  if (m.tag === 4 && m.stateNode.containerInfo === _.containerInfo && m.stateNode.implementation === _.implementation) {
                    l(
                      E,
                      m.sibling
                    ), L = a(m, _.children || []), L.return = E, E = L;
                    break t;
                  } else {
                    l(E, m);
                    break;
                  }
                else e(E, m);
                m = m.sibling;
              }
              L = lo(_, E.mode, L), L.return = E, E = L;
            }
            return s(E);
          case ht:
            return _ = On(_), mt(
              E,
              m,
              _,
              L
            );
        }
        if (it(_))
          return X(
            E,
            m,
            _,
            L
          );
        if (H(_)) {
          if (W = H(_), typeof W != "function") throw Error(r(150));
          return _ = W.call(_), I(
            E,
            m,
            _,
            L
          );
        }
        if (typeof _.then == "function")
          return mt(
            E,
            m,
            zu(_),
            L
          );
        if (_.$$typeof === Zt)
          return mt(
            E,
            m,
            bu(E, _),
            L
          );
        Eu(E, _);
      }
      return typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint" ? (_ = "" + _, m !== null && m.tag === 6 ? (l(E, m.sibling), L = a(m, _), L.return = E, E = L) : (l(E, m), L = eo(_, E.mode, L), L.return = E, E = L), s(E)) : l(E, m);
    }
    return function(E, m, _, L) {
      try {
        ri = 0;
        var W = mt(
          E,
          m,
          _,
          L
        );
        return da = null, W;
      } catch (tt) {
        if (tt === ra || tt === ju) throw tt;
        var wt = Ue(29, tt, null, E.mode);
        return wt.lanes = L, wt.return = E, wt;
      } finally {
      }
    };
  }
  var Dn = Od(!0), Cd = Od(!1), Wl = !1;
  function ho(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function go(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Il(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function $l(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ot & 2) !== 0) {
      var a = n.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = fu(t), pd(t, null, l), e;
    }
    return du(t, n, e, l), fu(t);
  }
  function di(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, br(t, l);
    }
  }
  function po(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var a = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? a = i = s : i = i.next = s, l = l.next;
        } while (l !== null);
        i === null ? a = i = e : i = i.next = e;
      } else a = i = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var mo = !1;
  function fi() {
    if (mo) {
      var t = ca;
      if (t !== null) throw t;
    }
  }
  function hi(t, e, l, n) {
    mo = !1;
    var a = t.updateQueue;
    Wl = !1;
    var i = a.firstBaseUpdate, s = a.lastBaseUpdate, c = a.shared.pending;
    if (c !== null) {
      a.shared.pending = null;
      var g = c, T = g.next;
      g.next = null, s === null ? i = T : s.next = T, s = g;
      var C = t.alternate;
      C !== null && (C = C.updateQueue, c = C.lastBaseUpdate, c !== s && (c === null ? C.firstBaseUpdate = T : c.next = T, C.lastBaseUpdate = g));
    }
    if (i !== null) {
      var R = a.baseState;
      s = 0, C = T = g = null, c = i;
      do {
        var S = c.lane & -536870913, O = S !== c.lane;
        if (O ? (Et & S) === S : (n & S) === S) {
          S !== 0 && S === Mn && (mo = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var X = t, I = c;
            S = e;
            var mt = l;
            switch (I.tag) {
              case 1:
                if (X = I.payload, typeof X == "function") {
                  R = X.call(mt, R, S);
                  break t;
                }
                R = X;
                break t;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = I.payload, S = typeof X == "function" ? X.call(mt, R, S) : X, S == null) break t;
                R = ut({}, R, S);
                break t;
              case 2:
                Wl = !0;
            }
          }
          S = c.callback, S !== null && (t.flags |= 64, O && (t.flags |= 8192), O = a.callbacks, O === null ? a.callbacks = [S] : O.push(S));
        } else
          O = {
            lane: S,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, C === null ? (T = C = O, g = R) : C = C.next = O, s |= S;
        if (c = c.next, c === null) {
          if (c = a.shared.pending, c === null)
            break;
          O = c, c = O.next, O.next = null, a.lastBaseUpdate = O, a.shared.pending = null;
        }
      } while (!0);
      C === null && (g = R), a.baseState = g, a.firstBaseUpdate = T, a.lastBaseUpdate = C, i === null && (a.shared.lanes = 0), an |= s, t.lanes = s, t.memoizedState = R;
    }
  }
  function Dd(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Ud(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Dd(l[t], e);
  }
  var Fl = Q(null), wu = Q(0);
  function Hd(t, e) {
    t = kl, P(wu, t), P(Fl, e), kl = t | e.baseLanes;
  }
  function xo() {
    P(wu, kl), P(Fl, Fl.current);
  }
  function yo() {
    kl = wu.current, Z(Fl), Z(wu);
  }
  var me = Q(null), we = null;
  function Pl(t) {
    var e = t.alternate;
    P(xe, xe.current & 1), P(me, t), we === null && (e === null || Fl.current !== null || e.memoizedState !== null) && (we = t);
  }
  function bo(t) {
    P(xe, xe.current), P(me, t), we === null && (we = t);
  }
  function Ld(t) {
    t.tag === 22 ? (P(xe, xe.current), P(me, t), we === null && (we = t)) : tn();
  }
  function tn() {
    P(xe, xe.current), P(me, me.current);
  }
  function qe(t) {
    Z(me), we === t && (we = null), Z(xe);
  }
  var xe = Q(0);
  function gi(t, e) {
    P(me, me.current), P(xe, e);
  }
  function vo(t) {
    Z(xe), Z(me), we === t && (we = null);
  }
  function Tu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || qc(l) || Vc(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Ul = 0, pt = null, qt = null, ae = null, Nu = !1, fa = !1, Un = !1, Au = 0, pi = 0, ha = null, y1 = 0;
  function Ft() {
    throw Error(r(321));
  }
  function jo(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ye(t[l], e[l])) return !1;
    return !0;
  }
  function So(t, e, l, n, a, i) {
    return Ul = i, pt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Y.H = t === null || t.memoizedState === null ? vf : jf, Un = !1, i = l(n, a), Un = !1, fa && (i = kd(
      e,
      l,
      n,
      a
    )), Rd(t), i;
  }
  function Rd(t) {
    Y.H = Hu;
    var e = qt !== null && qt.next !== null;
    if (Ul = 0, ae = qt = pt = null, Nu = !1, pi = 0, ha = null, e) throw Error(r(300));
    t === null || ie || (t = t.dependencies, t !== null && yu(t) && (ie = !0));
  }
  function kd(t, e, l, n) {
    pt = t;
    var a = 0;
    do {
      if (fa && (ha = null), pi = 0, fa = !1, 25 <= a) throw Error(r(301));
      if (a += 1, ae = qt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Y.H = T1, i = e(l, n);
    } while (fa);
    return i;
  }
  function b1() {
    var t = Y.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? mi(e) : e, t = t.useState()[0], (qt !== null ? qt.memoizedState : null) !== t && (pt.flags |= 1024), e;
  }
  function zo() {
    var t = Au !== 0;
    return Au = 0, t;
  }
  function Eo(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function wo(t) {
    if (Nu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Nu = !1;
    }
    Ul = 0, ae = qt = pt = null, fa = !1, pi = Au = 0, ha = null;
  }
  function Ne() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ae === null ? pt.memoizedState = ae = t : ae = ae.next = t, ae;
  }
  function le() {
    if (qt === null) {
      var t = pt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = qt.next;
    var e = ae === null ? pt.memoizedState : ae.next;
    if (e !== null)
      ae = e, qt = t;
    else {
      if (t === null)
        throw pt.alternate === null ? Error(r(467)) : Error(r(310));
      qt = t, t = {
        memoizedState: qt.memoizedState,
        baseState: qt.baseState,
        baseQueue: qt.baseQueue,
        queue: qt.queue,
        next: null
      }, ae === null ? pt.memoizedState = ae = t : ae = ae.next = t;
    }
    return ae;
  }
  function Mu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function mi(t) {
    var e = pi;
    return pi += 1, ha === null && (ha = []), t = Ad(ha, t, e), e = pt, (ae === null ? e.memoizedState : ae.next) === null && (e = e.alternate, Y.H = e === null || e.memoizedState === null ? vf : jf), t;
  }
  function _u(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return mi(t);
      if (t.$$typeof === k) return;
      if (t.$$typeof === Zt) return pe(t);
    }
    throw Error(r(438, String(t)));
  }
  function To(t) {
    var e = null, l = pt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = pt.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Mu(), pt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Oe;
    return e.index++, l;
  }
  function Hl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ou(t) {
    var e = le();
    return No(e, qt, t);
  }
  function No(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var s = a.next;
        a.next = i.next, i.next = s;
      }
      e.baseQueue = a = i, n.pending = null;
    }
    if (i = t.baseState, a === null) t.memoizedState = i;
    else {
      e = a.next;
      var c = s = null, g = null, T = e, C = !1;
      do {
        var R = T.lane & -536870913;
        if (R !== T.lane ? (Et & R) === R : (Ul & R) === R) {
          var S = T.revertLane;
          if (S === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), R === Mn && (C = !0);
          else if ((Ul & S) === S) {
            T = T.next, S === Mn && (C = !0);
            continue;
          } else
            R = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, g === null ? (c = g = R, s = i) : g = g.next = R, pt.lanes |= S, an |= S;
          R = T.action, Un && l(i, R), i = T.hasEagerState ? T.eagerState : l(i, R);
        } else
          S = {
            lane: R,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, g === null ? (c = g = S, s = i) : g = g.next = S, pt.lanes |= R, an |= R;
        T = T.next;
      } while (T !== null && T !== e);
      if (g === null ? s = i : g.next = c, !Ye(i, t.memoizedState) && (ie = !0, C && (l = ca, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = s, t.baseQueue = g, n.lastRenderedState = i;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Ao(t) {
    var e = le(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, i = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var s = a = a.next;
      do
        i = t(i, s.action), s = s.next;
      while (s !== a);
      Ye(i, e.memoizedState) || (ie = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function Bd(t, e, l) {
    var n = pt, a = le(), i = bt;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var s = !Ye(
      (qt || a).memoizedState,
      l
    );
    if (s && (a.memoizedState = l, ie = !0), a = a.queue, Oo(qd.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || s || ae !== null && (ae.memoizedState.tag & 1) !== 0, ga(
      t ? 9 : 8,
      { destroy: void 0 },
      Yd.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Vt === null) throw Error(r(349));
      i || (Ul & 127) !== 0 || Gd(n, e, l);
    }
    return l;
  }
  function Gd(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = pt.updateQueue, e === null ? (e = Mu(), pt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Yd(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Vd(e) && Zd(t);
  }
  function qd(t, e, l) {
    return l(function() {
      Vd(e) && Zd(t);
    });
  }
  function Vd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ye(t, l);
    } catch {
      return !0;
    }
  }
  function Zd(t) {
    var e = zn(t, 2);
    e !== null && ke(e, t, 2);
  }
  function Mo(t) {
    var e = Ne();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Un) {
        ct(!0);
        try {
          l();
        } finally {
          ct(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hl,
      lastRenderedState: t
    }, e;
  }
  function Xd(t, e, l, n) {
    return t.baseState = l, No(
      t,
      qt,
      typeof n == "function" ? n : Hl
    );
  }
  function v1(t, e, l, n, a) {
    if (Uu(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      Y.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Qd(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Qd(t, e) {
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var i = Y.T, s = {};
      s.types = i !== null ? i.types : null, Y.T = s;
      try {
        var c = l(a, n), g = Y.S;
        g !== null && g(s, c), Kd(t, e, c);
      } catch (T) {
        _o(t, e, T);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), Y.T = i;
      }
    } else
      try {
        i = l(a, n), Kd(t, e, i);
      } catch (T) {
        _o(t, e, T);
      }
  }
  function Kd(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        Jd(t, e, n);
      },
      function(n) {
        return _o(t, e, n);
      }
    ) : Jd(t, e, l);
  }
  function Jd(t, e, l) {
    e.status = "fulfilled", e.value = l, Wd(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Qd(t, l)));
  }
  function _o(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, Wd(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function Wd(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Id(t, e) {
    return e;
  }
  function $d(t, e) {
    if (bt) {
      var l = Vt.formState;
      if (l !== null) {
        t: {
          var n = pt;
          if (bt) {
            if (Xt) {
              e: {
                for (var a = Xt, i = tl; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break e;
                  }
                  if (a = ll(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                i = a.data, a = i === "F!" || i === "F" ? a : null;
              }
              if (a) {
                Xt = ll(
                  a.nextSibling
                ), n = a.data === "F!";
                break t;
              }
            }
            Ql(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = Ne(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Id,
      lastRenderedState: e
    }, l.queue = n, l = xf.bind(
      null,
      pt,
      n
    ), n.dispatch = l, n = Mo(!1), i = Lo.bind(
      null,
      pt,
      !1,
      n.queue
    ), n = Ne(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, l = v1.bind(
      null,
      pt,
      a,
      i,
      l
    ), a.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Fd(t) {
    var e = le();
    return Pd(e, qt, t);
  }
  function Pd(t, e, l) {
    if (e = No(
      t,
      e,
      Id
    )[0], t = Ou(Hl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = mi(e);
      } catch (s) {
        throw s === ra ? ju : s;
      }
    else n = e;
    e = le();
    var a = e.queue, i = a.dispatch;
    return l !== e.memoizedState && (pt.flags |= 2048, ga(
      9,
      { destroy: void 0 },
      j1.bind(null, a, l),
      null
    )), [n, i, t];
  }
  function j1(t, e) {
    t.action = e;
  }
  function tf(t) {
    var e = le(), l = qt;
    if (l !== null)
      return Pd(e, l, t);
    le(), e = e.memoizedState, l = le();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function ga(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = pt.updateQueue, e === null && (e = Mu(), pt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function ef() {
    return le().memoizedState;
  }
  function Cu(t, e, l, n) {
    var a = Ne();
    pt.flags |= t, a.memoizedState = ga(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Du(t, e, l, n) {
    var a = le();
    n = n === void 0 ? null : n;
    var i = a.memoizedState.inst;
    qt !== null && n !== null && jo(n, qt.memoizedState.deps) ? a.memoizedState = ga(e, i, l, n) : (pt.flags |= t, a.memoizedState = ga(
      1 | e,
      i,
      l,
      n
    ));
  }
  function lf(t, e) {
    Cu(8390656, 8, t, e);
  }
  function Oo(t, e) {
    Du(2048, 8, t, e);
  }
  function S1(t) {
    pt.flags |= 4;
    var e = pt.updateQueue;
    if (e === null)
      e = Mu(), pt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function nf(t) {
    var e = le().memoizedState;
    return S1({ ref: e, nextImpl: t }), function() {
      if ((Ot & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function af(t, e) {
    return Du(4, 2, t, e);
  }
  function uf(t, e) {
    return Du(4, 4, t, e);
  }
  function sf(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function of(t, e, l) {
    l = l != null ? l.concat([t]) : null, Du(4, 4, sf.bind(null, e, t), l);
  }
  function Co() {
  }
  function cf(t, e) {
    var l = le();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && jo(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function rf(t, e) {
    var l = le();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && jo(e, n[1]))
      return n[0];
    if (n = t(), Un) {
      ct(!0);
      try {
        t();
      } finally {
        ct(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Do(t, e, l) {
    return l === void 0 || (Ul & 1073741824) !== 0 && (Et & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = vh(), pt.lanes |= t, an |= t, l);
  }
  function df(t, e, l, n) {
    return Ye(l, e) ? l : Fl.current !== null ? (t = Do(t, l, n), Ye(t, e) || (ie = !0), t) : (Ul & 106) === 0 || (Ul & 1073741824) !== 0 && (Et & 261930) === 0 ? (ie = !0, t.memoizedState = l) : (t = vh(), pt.lanes |= t, an |= t, e);
  }
  function ff(t, e, l, n, a) {
    var i = z.p;
    z.p = i !== 0 && 8 > i ? i : 8;
    var s = Y.T, c = {};
    c.types = s !== null ? s.types : null, Y.T = c, Lo(t, !1, e, l);
    try {
      var g = a(), T = Y.S;
      if (T !== null && T(c, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var C = x1(
          g,
          n
        );
        xi(
          t,
          e,
          C,
          Qe(t)
        );
      } else
        xi(
          t,
          e,
          n,
          Qe(t)
        );
    } catch (R) {
      xi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: R },
        Qe()
      );
    } finally {
      z.p = i, s !== null && c.types !== null && (s.types = c.types), Y.T = s;
    }
  }
  function z1() {
  }
  function Uo(t, e, l, n) {
    if (t.tag !== 5) throw Error(r(476));
    var a = hf(t).queue;
    ff(
      t,
      a,
      e,
      M,
      l === null ? z1 : function() {
        return gf(t), l(n);
      }
    );
  }
  function hf(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: M,
      baseState: M,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Hl,
        lastRenderedState: M
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Hl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function gf(t) {
    var e = hf(t);
    e.next === null && (e = t.alternate.memoizedState), xi(
      t,
      e.next.queue,
      {},
      Qe()
    );
  }
  function Ho() {
    return pe(Da);
  }
  function pf() {
    return le().memoizedState;
  }
  function mf() {
    return le().memoizedState;
  }
  function E1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Qe();
          t = Il(l);
          var n = $l(e, t, l);
          n !== null && (ke(n, e, l), di(n, e, l)), e = { cache: oo() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function w1(t, e, l) {
    var n = Qe();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Uu(t) ? yf(e, l) : (l = Ps(t, e, l, n), l !== null && (ke(l, t, n), bf(l, e, n)));
  }
  function xf(t, e, l) {
    var n = Qe();
    xi(t, e, l, n);
  }
  function xi(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Uu(t)) yf(e, a);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var s = e.lastRenderedState, c = i(s, l);
          if (a.hasEagerState = !0, a.eagerState = c, Ye(c, s))
            return du(t, e, a, 0), Vt === null && ru(), !1;
        } catch {
        } finally {
        }
      if (l = Ps(t, e, a, n), l !== null)
        return ke(l, t, n), bf(l, e, n), !0;
    }
    return !1;
  }
  function Lo(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Tc(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Uu(t)) {
      if (e) throw Error(r(479));
    } else
      e = Ps(
        t,
        l,
        n,
        2
      ), e !== null && ke(e, t, 2);
  }
  function Uu(t) {
    var e = t.alternate;
    return t === pt || e !== null && e === pt;
  }
  function yf(t, e) {
    fa = Nu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function bf(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, br(t, l);
    }
  }
  var Hu = {
    readContext: pe,
    use: _u,
    useCallback: Ft,
    useContext: Ft,
    useEffect: Ft,
    useImperativeHandle: Ft,
    useLayoutEffect: Ft,
    useInsertionEffect: Ft,
    useMemo: Ft,
    useReducer: Ft,
    useRef: Ft,
    useState: Ft,
    useDebugValue: Ft,
    useDeferredValue: Ft,
    useTransition: Ft,
    useSyncExternalStore: Ft,
    useId: Ft,
    useHostTransitionStatus: Ft,
    useFormState: Ft,
    useActionState: Ft,
    useOptimistic: Ft,
    useMemoCache: Ft,
    useCacheRefresh: Ft,
    useEffectEvent: Ft
  }, vf = {
    readContext: pe,
    use: _u,
    useCallback: function(t, e) {
      return Ne().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: pe,
    useEffect: lf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Cu(
        4194308,
        4,
        sf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Cu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Cu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Ne();
      e = e === void 0 ? null : e;
      var n = t();
      if (Un) {
        ct(!0);
        try {
          t();
        } finally {
          ct(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = Ne();
      if (l !== void 0) {
        var a = l(e);
        if (Un) {
          ct(!0);
          try {
            l(e);
          } finally {
            ct(!1);
          }
        }
      } else a = e;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = w1.bind(
        null,
        pt,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Ne();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Mo(t);
      var e = t.queue, l = xf.bind(null, pt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Co,
    useDeferredValue: function(t, e) {
      var l = Ne();
      return Do(l, t, e);
    },
    useTransition: function() {
      var t = Mo(!1);
      return t = ff.bind(
        null,
        pt,
        t.queue,
        !0,
        !1
      ), Ne().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = pt, a = Ne();
      if (bt) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Vt === null)
          throw Error(r(349));
        (Et & 127) !== 0 || Gd(n, e, l);
      }
      a.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return a.queue = i, lf(qd.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, ga(
        9,
        { destroy: void 0 },
        Yd.bind(
          null,
          n,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Ne(), e = Vt.identifierPrefix;
      if (bt) {
        var l = gl, n = hl;
        l = (n & ~(1 << 32 - dt(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Au++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = y1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Ho,
    useFormState: $d,
    useActionState: $d,
    useOptimistic: function(t) {
      var e = Ne();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Lo.bind(
        null,
        pt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: To,
    useCacheRefresh: function() {
      return Ne().memoizedState = E1.bind(
        null,
        pt
      );
    },
    useEffectEvent: function(t) {
      var e = Ne(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Ot & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, jf = {
    readContext: pe,
    use: _u,
    useCallback: cf,
    useContext: pe,
    useEffect: Oo,
    useImperativeHandle: of,
    useInsertionEffect: af,
    useLayoutEffect: uf,
    useMemo: rf,
    useReducer: Ou,
    useRef: ef,
    useState: function() {
      return Ou(Hl);
    },
    useDebugValue: Co,
    useDeferredValue: function(t, e) {
      var l = le();
      return df(
        l,
        qt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ou(Hl)[0], e = le().memoizedState;
      return [
        typeof t == "boolean" ? t : mi(t),
        e
      ];
    },
    useSyncExternalStore: Bd,
    useId: pf,
    useHostTransitionStatus: Ho,
    useFormState: Fd,
    useActionState: Fd,
    useOptimistic: function(t, e) {
      var l = le();
      return Xd(l, qt, t, e);
    },
    useMemoCache: To,
    useCacheRefresh: mf,
    useEffectEvent: nf
  }, T1 = {
    readContext: pe,
    use: _u,
    useCallback: cf,
    useContext: pe,
    useEffect: Oo,
    useImperativeHandle: of,
    useInsertionEffect: af,
    useLayoutEffect: uf,
    useMemo: rf,
    useReducer: Ao,
    useRef: ef,
    useState: function() {
      return Ao(Hl);
    },
    useDebugValue: Co,
    useDeferredValue: function(t, e) {
      var l = le();
      return qt === null ? Do(l, t, e) : df(
        l,
        qt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ao(Hl)[0], e = le().memoizedState;
      return [
        typeof t == "boolean" ? t : mi(t),
        e
      ];
    },
    useSyncExternalStore: Bd,
    useId: pf,
    useHostTransitionStatus: Ho,
    useFormState: tf,
    useActionState: tf,
    useOptimistic: function(t, e) {
      var l = le();
      return qt !== null ? Xd(l, qt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: To,
    useCacheRefresh: mf,
    useEffectEvent: nf
  };
  function Ro(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : ut({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var ko = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Qe(), a = Il(n);
      a.payload = e, l != null && (a.callback = l), e = $l(t, a, n), e !== null && (ke(e, t, n), di(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Qe(), a = Il(n);
      a.tag = 1, a.payload = e, l != null && (a.callback = l), e = $l(t, a, n), e !== null && (ke(e, t, n), di(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Qe(), n = Il(l);
      n.tag = 2, e != null && (n.callback = e), e = $l(t, n, l), e !== null && (ke(e, t, l), di(e, t, l));
    }
  };
  function Sf(t, e, l, n, a, i, s) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, s) : e.prototype && e.prototype.isPureReactComponent ? !ni(l, n) || !ni(a, i) : !0;
  }
  function zf(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && ko.enqueueReplaceState(e, e.state, null);
  }
  function Hn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = ut({}, l));
      for (var a in t)
        l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function Ef(t) {
    cu(t);
  }
  function wf(t) {
    console.error(t);
  }
  function Tf(t) {
    cu(t);
  }
  function Lu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Nf(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Bo(t, e, l) {
    return l = Il(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Lu(t, e);
    }, l;
  }
  function Af(t) {
    return t = Il(t), t.tag = 3, t;
  }
  function Mf(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = n.value;
      t.payload = function() {
        return a(i);
      }, t.callback = function() {
        Nf(e, l, n);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (t.callback = function() {
      Nf(e, l, n), typeof a != "function" && (un === null ? un = /* @__PURE__ */ new Set([this]) : un.add(this));
      var c = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function N1(t, e, l, n, a) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && Nn(
        e,
        l,
        a,
        !0
      ), l = me.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return we === null ? ns() : l.alternate === null && Pt === 0 && (Pt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === Su ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), zc(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === Su ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), zc(t, n, a)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return zc(t, n, a), ns(), !1;
    }
    if (bt)
      return e = me.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== ao && (t = Error(r(422), { cause: n }), ui($e(t, l)))) : (n !== ao && (e = Error(r(423), {
        cause: n
      }), ui(
        $e(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = $e(n, l), a = Bo(
        t.stateNode,
        n,
        a
      ), po(t, a), Pt !== 4 && (Pt = 2)), !1;
    var i = Error(r(520), { cause: n });
    if (i = $e(i, l), wi === null ? wi = [i] : wi.push(i), Pt !== 4 && (Pt = 2), e === null) return !0;
    n = $e(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = Bo(l.stateNode, n, t), po(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (un === null || !un.has(i))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = Af(a), Mf(
              a,
              t,
              l,
              n
            ), po(l, a), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Go = Error(r(461)), ie = !1;
  function se(t, e, l, n) {
    e.child = t === null ? Cd(e, null, l, n) : Dn(
      e,
      t.child,
      l,
      n
    );
  }
  function _f(t, e, l, n, a) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var s = {};
      for (var c in n)
        c !== "ref" && (s[c] = n[c]);
    } else s = n;
    return An(e), n = So(
      t,
      e,
      l,
      s,
      i,
      a
    ), c = zo(), t !== null && !ie ? (Eo(t, e, a), Ll(t, e, a)) : (bt && c && pu(e), e.flags |= 1, se(t, e, n, a), e.child);
  }
  function Of(t, e, l, n, a) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !to(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Cf(
        t,
        e,
        i,
        n,
        a
      )) : (t = hu(
        l.type,
        null,
        n,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Jo(t, a)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ni, l(s, n) && t.ref === e.ref)
        return Ll(t, e, a);
    }
    return e.flags |= 1, t = _l(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Cf(t, e, l, n, a) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (ni(i, n) && t.ref === e.ref)
        if (ie = !1, e.pendingProps = n = i, Jo(t, a))
          (t.flags & 131072) !== 0 && (ie = !0);
        else
          return e.lanes = t.lanes, Ll(t, e, a);
    }
    return Yo(
      t,
      e,
      l,
      n,
      a
    );
  }
  function Df(t, e, l, n) {
    var a = n.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~i;
        } else n = 0, e.child = null;
        return Uf(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && vu(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Hd(e, i) : xo(), Ld(e);
      else
        return n = e.lanes = 536870912, Uf(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (vu(e, i.cachePool), Hd(e, i), tn(), e.memoizedState = null) : (t !== null && vu(e, null), xo(), tn());
    return se(t, e, a, l), e.child;
  }
  function yi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Uf(t, e, l, n, a) {
    var i = ro();
    return i = i === null ? null : { parent: ne._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && vu(e, null), xo(), Ld(e), t !== null && Nn(t, e, n, !0), e.childLanes = a, null;
  }
  function Ru(t, e) {
    return e = ku(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Hf(t, e, l) {
    return Dn(e, t.child, null, l), t = Ru(e, e.pendingProps), t.flags |= 2, qe(e), e.memoizedState = null, t;
  }
  function A1(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (bt) {
        if (n.mode === "hidden")
          return t = Ru(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, yi(null, t);
        if (bo(e), (t = Xt) ? (t = sg(
          t,
          tl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Zl !== null ? { id: hl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = xd(t), l.return = e, e.child = l, re = e, Xt = null)) : t = null, t === null) throw Ql(e);
        return e.lanes = 536870912, null;
      }
      return Ru(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (bo(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = Hf(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (ie || Nn(t, e, l, !1), a = (l & t.childLanes) !== 0, ie || a) {
        if (Fl.current === null) {
          if (n = Vt, n !== null && (s = vr(n, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, zn(t, s), ke(n, t, s), Go;
          ns();
        }
        e = Hf(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Xt = ll(s.nextSibling), re = e, bt = !0, Xl = null, tl = !1, t !== null && vd(e, t), e = Ru(e, n), e.flags |= 134221824;
      return e;
    }
    return t = _l(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function pa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Yo(t, e, l, n, a) {
    return An(e), l = So(
      t,
      e,
      l,
      n,
      void 0,
      a
    ), n = zo(), t !== null && !ie ? (Eo(t, e, a), Ll(t, e, a)) : (bt && n && pu(e), e.flags |= 1, se(t, e, l, a), e.child);
  }
  function Lf(t, e, l, n, a, i) {
    return An(e), e.updateQueue = null, l = kd(
      e,
      n,
      l,
      a
    ), Rd(t), n = zo(), t !== null && !ie ? (Eo(t, e, i), Ll(t, e, i)) : (bt && n && pu(e), e.flags |= 1, se(t, e, l, i), e.child);
  }
  function Rf(t, e, l, n, a) {
    if (An(e), e.stateNode === null) {
      var i = ia, s = l.contextType;
      typeof s == "object" && s !== null && (i = pe(s)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = ko, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, ho(e), s = l.contextType, i.context = typeof s == "object" && s !== null ? pe(s) : ia, i.state = e.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ro(
        e,
        l,
        s,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && ko.enqueueReplaceState(i, i.state, null), hi(e, n, i, a), fi(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var c = e.memoizedProps, g = Hn(l, c);
      i.props = g;
      var T = i.context, C = l.contextType;
      s = ia, typeof C == "object" && C !== null && (s = pe(C));
      var R = l.getDerivedStateFromProps;
      C = typeof R == "function" || typeof i.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, C || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c || T !== s) && zf(
        e,
        i,
        n,
        s
      ), Wl = !1;
      var S = e.memoizedState;
      i.state = S, hi(e, n, i, a), fi(), T = e.memoizedState, c || S !== T || Wl ? (typeof R == "function" && (Ro(
        e,
        l,
        R,
        n
      ), T = e.memoizedState), (g = Wl || Sf(
        e,
        l,
        g,
        n,
        S,
        T,
        s
      )) ? (C || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = T), i.props = n, i.state = T, i.context = s, n = g) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, go(t, e), s = e.memoizedProps, C = Hn(l, s), i.props = C, R = e.pendingProps, S = i.context, T = l.contextType, g = ia, typeof T == "object" && T !== null && (g = pe(T)), c = l.getDerivedStateFromProps, (T = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== R || S !== g) && zf(
        e,
        i,
        n,
        g
      ), Wl = !1, S = e.memoizedState, i.state = S, hi(e, n, i, a), fi();
      var O = e.memoizedState;
      s !== R || S !== O || Wl || t !== null && t.dependencies !== null && yu(t.dependencies) ? (typeof c == "function" && (Ro(
        e,
        l,
        c,
        n
      ), O = e.memoizedState), (C = Wl || Sf(
        e,
        l,
        C,
        n,
        S,
        O,
        g
      ) || t !== null && t.dependencies !== null && yu(t.dependencies)) ? (T || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, O, g), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        O,
        g
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = O), i.props = n, i.state = O, i.context = g, n = C) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, pa(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = Dn(
      e,
      t.child,
      null,
      a
    ), e.child = Dn(
      e,
      null,
      l,
      a
    )) : se(t, e, l, a), e.memoizedState = i.state, t = e.child) : t = Ll(
      t,
      e,
      a
    ), t;
  }
  function kf(t, e, l, n) {
    return wn(), e.flags |= 256, se(t, e, l, n), e.child;
  }
  var qo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Vo(t) {
    return { baseLanes: t, cachePool: Td() };
  }
  function Zo(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Xe), t;
  }
  function Bf(t, e, l) {
    var n = e.pendingProps, a = !1, i = (e.flags & 128) !== 0, s;
    if ((s = i) || (s = t !== null && t.memoizedState === null ? !1 : (xe.current & 2) !== 0), s && (a = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (bt) {
        if (a ? Pl(e) : tn(), (t = Xt) ? (t = sg(
          t,
          tl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Zl !== null ? { id: hl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = xd(t), l.return = e, e.child = l, re = e, Xt = null)) : t = null, t === null) throw Ql(e);
        return Vc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, a ? (tn(), a = e.mode, i = ku(
        { mode: "hidden", children: i },
        a
      ), n = En(
        n,
        a,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = Vo(l), n.childLanes = Zo(
        t,
        s,
        l
      ), e.memoizedState = qo, yi(null, n)) : (Pl(e), Xo(e, i));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var g = c.dehydrated;
      if (g !== null)
        return M1(
          t,
          e,
          i,
          s,
          n,
          g,
          c,
          l
        );
    }
    return a ? (tn(), a = n.fallback, i = e.mode, c = t.child, g = c.sibling, n = _l(c, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = c.subtreeFlags & 1206910976, g !== null ? a = _l(g, a) : (a = En(
      a,
      i,
      l,
      null
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, yi(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = Vo(l) : (i = a.cachePool, i !== null ? (c = ne._currentValue, i = i.parent !== c ? { parent: c, pool: c } : i) : i = Td(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: i
    }), n.memoizedState = a, n.childLanes = Zo(
      t,
      s,
      l
    ), e.memoizedState = qo, yi(t.child, n)) : (Pl(e), l = t.child, t = l.sibling, l = _l(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Xo(t, e) {
    return e = ku(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ku(t, e) {
    return t = Ue(22, t, null, e), t.lanes = 0, t;
  }
  function Bu(t, e, l) {
    return Dn(e, t.child, null, l), t = Xo(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function M1(t, e, l, n, a, i, s, c) {
    if (l)
      return e.flags & 256 ? (Pl(e), e.flags &= -257, Bu(
        t,
        e,
        c
      )) : e.memoizedState !== null ? (tn(), e.child = t.child, e.flags |= 128, null) : (tn(), i = a.fallback, s = e.mode, a = ku(
        { mode: "visible", children: a.children },
        s
      ), i = En(
        i,
        s,
        c,
        null
      ), i.flags |= 2, a.return = e, i.return = e, a.sibling = i, e.child = a, Dn(e, t.child, null, c), a = e.child, a.memoizedState = Vo(c), a.childLanes = Zo(
        t,
        n,
        c
      ), e.memoizedState = qo, yi(null, a));
    if (Pl(e), Vc(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var g = n.dgst;
      return n = g, n !== "" && (a = Error(r(419)), a.stack = "", a.digest = n, ui({ value: a, source: null, stack: null })), Bu(
        t,
        e,
        c
      );
    }
    if (ie || Nn(t, e, c, !1), n = (c & t.childLanes) !== 0, ie || n) {
      if (Fl.current !== null)
        return Bu(
          t,
          e,
          c
        );
      if (n = Vt, n !== null && (a = vr(
        n,
        c
      ), a !== 0 && a !== s.retryLane))
        throw s.retryLane = a, zn(t, a), ke(n, t, a), Go;
      return qc(i) || ns(), Bu(
        t,
        e,
        c
      );
    }
    return qc(i) ? (e.flags |= 192, e.child = t.child, null) : (t = s.treeContext, Xt = ll(i.nextSibling), re = e, bt = !0, Xl = null, tl = !1, t !== null && vd(e, t), e = Xo(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function Gf(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), xu(t.return, e, l);
  }
  function Yf(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Tu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Gu(t, e, l, n, a, i) {
    var s = t.memoizedState;
    s === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: a,
      treeForkCount: i
    } : (s.isBackwards = e, s.rendering = null, s.renderingStartTime = 0, s.last = n, s.tail = l, s.tailMode = a, s.treeForkCount = i);
  }
  function Qo(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ko(t, e, l) {
    var n = e.pendingProps, a = n.revealOrder, i = n.tail;
    n = n.children;
    var s = xe.current;
    if (e.flags & 128)
      return gi(e, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, gi(e, s), a === "backwards" && t !== null ? (Qo(t), se(t, e, n, l), Qo(t)) : se(t, e, n, l), n = bt ? ii : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Gf(t, l, e);
        else if (t.tag === 19)
          Gf(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        l = Yf(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, Qo(e)), Gu(
          e,
          !0,
          a,
          null,
          i,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && Tu(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = l, l = a, a = t;
        }
        Gu(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Gu(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Yf(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), Gu(
          e,
          !1,
          a,
          l,
          i,
          n
        );
    }
    return e.child;
  }
  function qf(t, e, l) {
    var n = e.pendingProps;
    return Kl(e, e.type, n.value), se(t, e, n.children, l), e.child;
  }
  function Ll(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), an |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Nn(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, l = _l(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = _l(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Jo(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && yu(t)));
  }
  function _1(t, e, l) {
    switch (e.tag) {
      case 3:
        Je(e, e.stateNode.containerInfo), Kl(e, ne, t.memoizedState.cache), wn();
        break;
      case 27:
      case 5:
        Yl(e);
        break;
      case 4:
        Je(e, e.stateNode.containerInfo);
        break;
      case 10:
        Kl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, bo(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Pl(e), e.flags |= 128, null;
          n = Nn(
            t,
            e,
            l,
            !1
          );
          var a = e.child.childLanes;
          return n || (l & a) !== 0 ? Bf(t, e, l) : (Pl(e), t = Ll(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Pl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ko(
            t,
            e,
            l
          );
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (Nn(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), a) {
          if (n)
            return Ko(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), gi(e, xe.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Df(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Kl(e, ne, t.memoizedState.cache);
    }
    return Ll(t, e, l);
  }
  function Vf(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ie = !0;
      else {
        if (!Jo(t, l) && (e.flags & 128) === 0)
          return ie = !1, _1(
            t,
            e,
            l
          );
        ie = (t.flags & 131072) !== 0;
      }
    else
      ie = !1, bt && (e.flags & 1048576) !== 0 && bd(e, ii, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = On(e.elementType), e.type = t, typeof t == "function")
            to(t) ? (n = Hn(t, n), e.tag = 1, e = Rf(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Yo(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === G) {
                e.tag = 11, e = _f(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === At) {
                e.tag = 14, e = Of(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === Zt) {
                e.tag = 10, e.type = t, e = qf(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = ot(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Yo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, a = Hn(
          n,
          e.pendingProps
        ), Rf(
          t,
          e,
          n,
          a,
          l
        );
      case 3:
        t: {
          if (Je(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          a = i.element, go(t, e), hi(e, n, null, l);
          var s = e.memoizedState;
          if (n = s.cache, Kl(e, ne, n), n !== i.cache && so(
            e,
            [ne],
            l,
            !0
          ), fi(), n = s.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: s.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = kf(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== a) {
              a = $e(
                Error(r(424)),
                e
              ), ui(a), e = kf(
                t,
                e,
                n,
                l
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Xt = ll(t.firstChild), re = e, bt = !0, Xl = null, tl = !0, l = Cd(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (wn(), n === a) {
              e = Ll(
                t,
                e,
                l
              );
              break t;
            }
            se(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return pa(t, e), t === null ? (l = gg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : bt || (e.stateNode = Kh(
          e.type,
          e.pendingProps,
          he.current,
          e
        )) : e.memoizedState = gg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Yl(e), t === null && bt && (n = e.stateNode = rg(
          e.type,
          e.pendingProps,
          he.current
        ), re = e, tl = !0, a = Xt, cn(e.type) ? (Zc = a, Xt = ll(n.firstChild)) : Xt = a), se(
          t,
          e,
          e.pendingProps.children,
          l
        ), pa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && bt && ((a = n = Xt) && (n = Em(
          n,
          e.type,
          e.pendingProps,
          tl
        ), n !== null ? (e.stateNode = n, re = e, Xt = ll(n.firstChild), tl = !1, a = !0) : a = !1), a || Ql(e)), Yl(e), a = e.type, i = e.pendingProps, s = t !== null ? t.memoizedProps : null, n = i.children, Hc(a, i) ? n = null : s !== null && Hc(a, s) && (e.flags |= 32), e.memoizedState !== null && (a = So(
          t,
          e,
          b1,
          null,
          null,
          l
        ), Da._currentValue = a), pa(t, e), se(t, e, n, l), e.child;
      case 6:
        return t === null && bt && ((t = l = Xt) && (l = wm(
          l,
          e.pendingProps,
          tl
        ), l !== null ? (e.stateNode = l, re = e, Xt = null, t = !0) : t = !1), t || Ql(e)), null;
      case 13:
        return Bf(t, e, l);
      case 4:
        return Je(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = Dn(
          e,
          null,
          n,
          l
        ) : se(t, e, n, l), e.child;
      case 11:
        return _f(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, pa(t, e), se(t, e, n, l), e.child;
      case 8:
        return se(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return se(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return qf(t, e, l);
      case 9:
        return a = e.type._context, n = e.pendingProps.children, An(e), a = pe(a), n = n(a), e.flags |= 1, se(t, e, n, l), e.child;
      case 14:
        return Of(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Cf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ko(t, e, l);
      case 31:
        return A1(t, e, l);
      case 22:
        return Df(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return An(e), n = pe(ne), t === null ? (a = ro(), a === null && (a = Vt, i = oo(), a.pooledCache = i, i.refCount++, i !== null && (a.pooledCacheLanes |= l), a = i), e.memoizedState = { parent: n, cache: a }, ho(e), Kl(e, ne, a)) : ((t.lanes & l) !== 0 && (go(t, e), hi(e, null, null, l), fi()), a = t.memoizedState, i = e.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), Kl(e, ne, n)) : (n = i.cache, Kl(e, ne, n), n !== a.cache && so(
          e,
          [ne],
          l,
          !0
        ))), se(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : bt && pu(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : pa(t, e), se(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Rl(t) {
    t.flags |= 4;
  }
  function Wo(t, e, l, n, a) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? yg(e, n) : yg(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Eh()) t.flags |= 8192;
        else
          throw Cn = Su, fo;
    } else t.flags &= -16777217;
  }
  function Zf(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !bg(e))
      if (Eh()) t.flags |= 8192;
      else
        throw Cn = Su, fo;
  }
  function Yu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? xr() : 536870912, t.lanes |= e, va |= e);
  }
  function bi(t, e) {
    if (!bt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function O1(t, e, l) {
    var n = e.pendingProps;
    switch (no(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qt(e), null;
      case 1:
        return Qt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Dl(ne), Gl(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (oa(e) ? Rl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, io())), Qt(e), null;
      case 26:
        var a = e.type, i = e.memoizedState;
        return t === null ? (Rl(e), i !== null ? (Qt(e), Zf(e, i)) : (Qt(e), Wo(
          e,
          a,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Rl(e), Qt(e), Zf(e, i)) : (Qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Rl(e), Qt(e), Wo(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (Vn(e), l = he.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Rl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Tt.current, oa(e) ? jd(e) : (t = rg(a, n, l), e.stateNode = t, Rl(e));
        }
        return Qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Vn(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Rl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Tt.current, oa(e))
            jd(e);
          else {
            var s = _i(
              he.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof n.is == "string" ? s.createElement("select", {
                      is: n.is
                    }) : s.createElement("select"), n.multiple ? i.multiple = !0 : n.size && (i.size = n.size);
                    break;
                  default:
                    i = typeof n.is == "string" ? s.createElement(a, { is: n.is }) : s.createElement(a);
                }
            }
            i[ge] = e, i[De] = n;
            t: for (s = e.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === e) break t;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === e)
                  break t;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            e.stateNode = i;
            t: switch (be(i, a, n), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && Rl(e);
          }
        }
        return Qt(e), e.subtreeFlags &= -33554433, Wo(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Rl(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = he.current, oa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, a = re, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[ge] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || Vh(t.nodeValue, l)), t || Ql(e, !0);
          } else
            t = _i(t).createTextNode(
              n
            ), t[ge] = e, e.stateNode = t;
        }
        return Qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = oa(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ge] = e;
            } else
              wn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Qt(e), t = !1;
          } else
            l = io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (qe(e), e) : (qe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Qt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = oa(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[ge] = e;
            } else
              wn(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Qt(e), a = !1;
          } else
            a = io(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (qe(e), e) : (qe(e), null);
        }
        return qe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Yu(e, e.updateQueue), Qt(e), null);
      case 4:
        return Gl(), t === null && _c(e.stateNode.containerInfo), e.flags |= 67108864, Qt(e), null;
      case 10:
        return Dl(e.type), Qt(e), null;
      case 19:
        if (vo(e), n = e.memoizedState, n === null) return Qt(e), null;
        if (a = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (a) bi(n, !1);
          else {
            if (Pt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Tu(t), i !== null) {
                  for (e.flags |= 128, bi(n, !1), t = i.updateQueue, e.updateQueue = t, Yu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    md(l, t), l = l.sibling;
                  return gi(
                    e,
                    xe.current & 1 | 2
                  ), bt && Ol(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ee() > Pu && (e.flags |= 128, a = !0, bi(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = Tu(i), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Yu(e, t), bi(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !bt)
                return Qt(e), null;
            } else
              2 * Ee() - n.renderingStartTime > Pu && l !== 536870912 && (e.flags |= 128, a = !0, bi(n, !1), e.lanes = 4194304);
          n.isBackwards ? (i.sibling = e.child, e.child = i) : (t = n.last, t !== null ? t.sibling = i : e.child = i, n.last = i);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ee(), t.sibling = null, i = xe.current, i = a ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || bt ? gi(e, i) : (l = i, P(me, e), P(xe, l), we === null && (we = e)), bt && Ol(e, n.treeForkCount), t;
        }
        return Qt(e), null;
      case 22:
      case 23:
        return qe(e), yo(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Qt(e), l = e.updateQueue, l !== null && Yu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Z(_n), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Dl(ne), Qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Qt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function C1(t, e) {
    switch (no(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Dl(ne), Gl(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Vn(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (qe(e), e.alternate === null)
            throw Error(r(340));
          wn();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (qe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          wn();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return vo(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Gl(), null;
      case 10:
        return Dl(e.type), null;
      case 22:
      case 23:
        return qe(e), yo(), t !== null && Z(_n), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Dl(ne), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xf(t, e) {
    switch (no(e), e.tag) {
      case 3:
        Dl(ne), Gl();
        break;
      case 26:
      case 27:
      case 5:
        Vn(e);
        break;
      case 4:
        Gl();
        break;
      case 31:
        e.memoizedState !== null && qe(e);
        break;
      case 13:
        qe(e);
        break;
      case 19:
        vo(e);
        break;
      case 10:
        Dl(e.type);
        break;
      case 22:
      case 23:
        qe(e), yo(), t !== null && Z(_n);
        break;
      case 24:
        Dl(ne);
    }
  }
  function vi(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var i = l.create, s = l.inst;
            n = i(), s.destroy = n;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (c) {
      Rt(e, e.return, c);
    }
  }
  function en(t, e, l) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var s = n.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, a = e;
              var g = l, T = c;
              try {
                T();
              } catch (C) {
                Rt(
                  a,
                  g,
                  C
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (C) {
      Rt(e, e.return, C);
    }
  }
  function Qf(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Ud(e, l);
      } catch (n) {
        Rt(t, t.return, n);
      }
    }
  }
  function Kf(t, e, l) {
    l.props = Hn(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Rt(t, e, n);
    }
  }
  function pl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, i = Al(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== i) && (a.ref = tg(i)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var s = new Ke(t);
              j(
                t.child,
                !1,
                Sm,
                s,
                void 0,
                void 0
              ), t.stateNode = s;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (c) {
      Rt(t, e, c);
    }
  }
  function ye(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Rt(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Rt(t, e, a);
        }
      else l.current = null;
  }
  function qu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        ug(
          t.stateNode,
          e[l]
        );
  }
  function Jf(t) {
    for (var e = t.return; e !== null && ($o(e) && ug(t.stateNode, e.stateNode), !Io(e)); )
      e = e.return;
  }
  function ji(t) {
    for (var e = t.return; e !== null && ($o(e) && zm(t.stateNode, e.stateNode), !Io(e)); )
      e = e.return;
  }
  function Io(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function $o(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Fo(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Rt(t, t.return, a);
    }
  }
  function Po(t, e, l) {
    try {
      var n = t.stateNode;
      am(n, t.type, l, e), n[De] = e;
    } catch (a) {
      Rt(t, t.return, a);
    }
  }
  function Wf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && cn(t.type) || t.tag === 4;
  }
  function tc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Wf(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && cn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ec(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = fl)), qu(t, n), _t = !0;
    else if (a !== 4 && (a === 27 && (qu(t, n), n = null, cn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (ec(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        ec(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Vu(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), qu(t, n), _t = !0;
    else if (a !== 4 && (a === 27 && (qu(t, n), n = null, cn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Vu(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Vu(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function If(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      be(e, n, l), e[ge] = t, e[De] = l;
    } catch (i) {
      Rt(t, t.return, i);
    }
  }
  var Zu = !1, Ve = null;
  function $f(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Zu = !0);
  }
  var ml = null;
  function Ff() {
    var t = ml;
    return ml = null, t;
  }
  var He = 0;
  function ma(t, e, l, n, a) {
    return He = 0, Pf(
      t.child,
      e,
      l,
      n,
      a
    );
  }
  function Pf(t, e, l, n, a) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null) {
          var c = kc(s);
          n.push(c), c.view && (i = !0);
        } else
          i || kc(s).view && (i = !0);
        Zu = !0, Fh(
          s,
          He === 0 ? e : e + "_" + He,
          l
        ), He++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Pf(
        t.child,
        e,
        l,
        n,
        a
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function xl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Ph(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || xl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Xu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Xu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = Ml(e.default, e.share), e !== "none" && (ma(
            t,
            l,
            e,
            null,
            !1
          ) || xl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function lc(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, a = Al(n, l), i = Ml(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? ma(t, a, i, null, !1) ? (Xu(t), l.paired || e || Ea(t, n.onEnter)) : xl(t.child, !1) : Xu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        lc(t, e), t = t.sibling;
    else Xu(t);
  }
  function nc(t) {
    if (Ve !== null && Ve.size !== 0) {
      var e = Ve;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var i = Ml(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (ma(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, a.paired = i, i.paired = a, Ea(t, l.onShare)) : xl(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            nc(t);
          }
          t = t.sibling;
        }
    }
  }
  function ac(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Al(e, t.stateNode), n = Ve !== null ? Ve.get(l) : void 0, a = Ml(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      a !== "none" && (ma(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Ve.delete(l), Ea(t, e.onShare)) : Ea(t, e.onExit) : xl(t.child, !1)), Ve !== null && nc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ac(t), t = t.sibling;
    else
      Ve !== null && nc(t);
  }
  function th(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Al(e, t.stateNode);
        e = Ml(e.default, e.update), t.flags &= -5, e !== "none" && ma(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && th(t);
      t = t.sibling;
    }
  }
  function ic(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, xl(t.child, !1));
          }
          ic(t);
        }
        t = t.sibling;
      }
  }
  function Qu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, xl(t.child, !1), ic(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Qu(t), t = t.sibling;
    else ic(t);
  }
  function eh(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? xl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && eh(t), t = t.sibling;
  }
  function uc(t, e, l, n, a, i, s) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (i !== null && He < i.length) {
          var T = i[He], C = kc(g);
          (T.view || C.view) && (c = !0);
          var R;
          if (R = (t.flags & 4) === 0)
            if (C.clip) R = !0;
            else {
              R = T.rect;
              var S = C.rect;
              R = R.y !== S.y || R.x !== S.x || R.height !== S.height || R.width !== S.width;
            }
          R && (t.flags |= 4), C.abs ? C = !T.abs : (T = T.rect, C = C.rect, C = T.height !== C.height || T.width !== C.width), C && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Fh(
          g,
          He === 0 ? l : l + "_" + He,
          a
        ), c && (t.flags & 4) !== 0 || (ml === null && (ml = []), ml.push(
          g,
          He === 0 ? n : n + "_" + He,
          e.memoizedProps
        )), He++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s ? t.flags |= e.flags & 32 : uc(
        t,
        e.child,
        l,
        n,
        a,
        i,
        s
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function lh(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, a = Al(l, n), i = Ml(l.default, l.update), s;
        s = t.memoizedState, t.memoizedState = null, n = t;
        var c = t.child;
        He = 0, a = uc(
          n,
          c,
          a,
          a,
          i,
          s,
          !1
        ), (t.flags & 4) !== 0 && a && Ea(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && lh(t);
      t = t.sibling;
    }
  }
  var de = !1, Ut = !1, yl = !1, sc = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, fe = null, bl = !1, Si = !1, Ku = !1, oc = !1;
  function D1(t, e, l) {
    if (t = t.containerInfo, Dc = Ua, t = ud(t), Ks(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var i = a.anchorOffset, s = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, s.nodeType;
            } catch {
              n = null;
              break t;
            }
            var c = 0, g = -1, T = -1, C = 0, R = 0, S = t, O = null;
            e: for (; ; ) {
              for (var X; S !== n || i !== 0 && S.nodeType !== 3 || (g = c + i), S !== s || a !== 0 && S.nodeType !== 3 || (T = c + a), S.nodeType === 3 && (c += S.nodeValue.length), (X = S.firstChild) !== null; )
                O = S, S = X;
              for (; ; ) {
                if (S === t) break e;
                if (O === n && ++C === i && (g = c), O === s && ++R === a && (T = c), (X = S.nextSibling) !== null) break;
                S = O, O = S.parentNode;
              }
              S = X;
            }
            n = g === -1 || T === -1 ? null : { start: g, end: T };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Uc = { focusedElem: t, selectionRange: n }, Ua = !1, l = (l & 335544064) === l, fe = e, e = l ? 9270 : 1024; fe !== null; ) {
      if (t = fe, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ac(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && $f(t), Ju(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ac(n), Ju(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && $f(t), Ju(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, fe = n) : (l && th(t), Ju(l));
      }
    }
    Ve = null;
  }
  function Ju(t) {
    for (; fe !== null; ) {
      var e = fe, l = t, n = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            l = void 0, a = n.memoizedProps, n = n.memoizedState;
            var i = e.stateNode;
            try {
              var s = Hn(
                e.type,
                a
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              Rt(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Yc(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Yc(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && n !== null && (l = Al(
            n.memoizedProps,
            n.stateNode
          ), a = e.memoizedProps, a = Ml(a.default, a.update), a !== "none" && ma(
            n,
            l,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(r(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, fe = n;
        break;
      }
      fe = e.return;
    }
  }
  function ah(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        vl(t, l), n & 4 && vi(5, l);
        break;
      case 1:
        if (vl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (s) {
              Rt(l, l.return, s);
            }
          else {
            var a = Hn(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Rt(
                l,
                l.return,
                s
              );
            }
          }
        n & 64 && Qf(l), n & 512 && pl(l, l.return);
        break;
      case 3:
        if (vl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            Ud(t, e);
          } catch (s) {
            Rt(l, l.return, s);
          }
        }
        break;
      case 27:
        e === null && n & 4 && If(l);
      case 26:
      case 5:
        vl(t, l), e === null && n & 4 && Fo(l), n & 512 && pl(l, l.return);
        break;
      case 12:
        vl(t, l);
        break;
      case 31:
        vl(t, l), n & 4 && oh(t, l);
        break;
      case 13:
        vl(t, l), n & 4 && ch(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = X1.bind(
          null,
          l
        ), Tm(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || de, !n) {
          var i = e !== null && e.memoizedState !== null || Ut;
          e = de, a = Ut, de = n, (Ut = i) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), sl(
            t,
            l,
            n
          )) : vl(t, l), de = e, Ut = a;
        }
        break;
      case 30:
        vl(t, l), n & 512 && pl(l, l.return);
        break;
      case 7:
        n & 512 && pl(l, l.return);
      default:
        vl(t, l);
    }
  }
  function cc(t, e) {
    for (t = t.child; t !== null; )
      ih(t, e), t = t.sibling;
  }
  function ih(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, i = t.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            a.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (g) {
          Rt(t, t.return, g);
        }
        rc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, _t = !0;
        } catch (g) {
          Rt(t, t.return, g);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? $h(c, !0) : $h(t.stateNode, !1);
        } catch (g) {
          Rt(t, t.return, g);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && cc(t, e);
        break;
      default:
        cc(t, e);
    }
  }
  function rc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              ih(l, n);
              break t;
            case 22:
              l.memoizedState === null && rc(l, n);
              break t;
            default:
              rc(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function uh(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, uh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Pi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var It = null, Le = !1;
  function il(t, e, l) {
    for (l = l.child; l !== null; )
      sh(t, e, l), l = l.sibling;
  }
  function sh(t, e, l) {
    if (V && typeof V.onCommitFiberUnmount == "function")
      try {
        V.onCommitFiberUnmount(A, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ut || ye(l, e), il(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ut && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ut || ye(l, e), ji(l);
        var n = It, a = Le;
        cn(l.type) && (It = l.stateNode, Le = !1), il(
          t,
          e,
          l
        ), dg(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), It = n, Le = a;
        break;
      case 5:
        Ut || ye(l, e), ji(l);
      case 6:
        if (l.tag === 6 && ji(l), n = It, a = Le, It = null, il(
          t,
          e,
          l
        ), It = n, Le = a, It !== null)
          if (Le)
            try {
              (It.nodeType === 9 ? It.body : It.nodeName === "HTML" ? It.ownerDocument.body : It).removeChild(l.stateNode), _t = !0;
            } catch (i) {
              Rt(
                l,
                e,
                i
              );
            }
          else
            try {
              It.removeChild(l.stateNode), _t = !0;
            } catch (i) {
              Rt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        It !== null && (Le ? (t = It, Ih(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Ha(t)) : Ih(It, l.stateNode));
        break;
      case 4:
        n = It, a = Le, It = l.stateNode.containerInfo, Le = !0, il(
          t,
          e,
          l
        ), It = n, Le = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        en(2, l, e), Ut || en(4, l, e), il(
          t,
          e,
          l
        );
        break;
      case 1:
        Ut || (ye(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Kf(
          l,
          e,
          n
        )), il(
          t,
          e,
          l
        );
        break;
      case 21:
        il(
          t,
          e,
          l
        );
        break;
      case 22:
        Ut = (n = Ut) || l.memoizedState !== null, il(
          t,
          e,
          l
        ), Ut = n;
        break;
      case 30:
        ye(l, e), il(
          t,
          e,
          l
        );
        break;
      case 7:
        Ut || ye(l, e), il(
          t,
          e,
          l
        );
        break;
      default:
        il(
          t,
          e,
          l
        );
    }
  }
  function oh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ha(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
    }
  }
  function ch(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ha(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
  }
  function U1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new nh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new nh()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Wu(t, e) {
    var l = U1(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var a = Q1.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function Ae(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a], s = t, c = e, g = c;
        t: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (cn(g.type)) {
                It = g.stateNode, Le = !1;
                break t;
              }
              break;
            case 5:
              It = g.stateNode, Le = !1;
              break t;
            case 3:
            case 4:
              It = g.stateNode.containerInfo, Le = !0;
              break t;
          }
          g = g.return;
        }
        if (It === null) throw Error(r(160));
        sh(s, c, i), It = null, Le = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        rh(e, t, l), e = e.sibling;
  }
  var ul = null;
  function rh(t, e, l) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var i = 0; i < n.length; i++) {
            var s = n[i];
            s.ref.impl = s.nextImpl;
          }
        Ae(e, t, l), Me(t), a & 4 && (en(3, t, t.return), vi(3, t), en(5, t, t.return));
        break;
      case 1:
        Ae(e, t, l), Me(t), a & 512 && (Ut || n === null || ye(n, n.return)), a & 64 && de && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = ul, Ae(e, t, l), Me(t), a & 512 && (Ut || n === null || ye(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (de)
                  t.stateNode = Kh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, a = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[Ja] || n[ge] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), be(n, e, l), n[ge] = t, ce(n), e = n;
                        break t;
                      case "link":
                        if (i = xg(
                          "link",
                          "href",
                          a
                        ).get(e + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (n = i[s], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), be(n, e, l), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = xg(
                          "meta",
                          "content",
                          a
                        ).get(e + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (n = i[s], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), be(n, e, l), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    n[ge] = t, ce(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                de || Jc(i, t.type, t.stateNode);
            else
              t.stateNode = mg(
                i,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || Ut || e.parentNode.removeChild(e)) : a.count--, l === null ? de || Jc(i, t.type, t.stateNode) : mg(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Po(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Ae(e, t, l), Me(t), a & 512 && (Ut || n === null || ye(n, n.return)), n !== null && a & 4 && Po(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = yl, yl = !1, Ae(e, t, l), yl = i, Me(t), a & 512 && (Ut || n === null || ye(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Fn(e, ""), _t = !0;
          } catch (C) {
            Rt(t, t.return, C);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, Po(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), a & 1024 && (sc = !0);
        break;
      case 6:
        if (Ae(e, t, l), Me(t), a & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, _t = !0;
          } catch (C) {
            Rt(t, t.return, C);
          }
        }
        break;
      case 3:
        if (_t = !1, rs = null, i = ul, ul = Oi(e.containerInfo), Ae(e, t, l), ul = i, Me(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Ha(e.containerInfo);
          } catch (C) {
            Rt(t, t.return, C);
          }
        sc && (sc = !1, dh(t)), _t = !1;
        break;
      case 4:
        a = yl, yl = de, n = _r(), i = ul, ul = Oi(
          t.stateNode.containerInfo
        ), Ae(e, t, l), Me(t), ul = i, _t && Si && (Ku = !0), _t = n, yl = a;
        break;
      case 12:
        Ae(e, t, l), Me(t);
        break;
      case 31:
        Ae(e, t, l), Me(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Wu(t, e)));
        break;
      case 13:
        Ae(e, t, l), Me(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Fu = Ee()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Wu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, s = n !== null && n.memoizedState !== null;
        var c = de, g = Ut, T = yl;
        de = c || i, yl = T || i, Ut = g || s, Ae(e, t, l), Ut = g, yl = T, de = c, Me(t), a & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || s || de || Ut || (e = s || Ut, l = de, n = Ut, de = i || de, Ut = e, ln(t, 2), de = l, Ut = n), !i && yl || cc(t, i)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Wu(t, l))));
        break;
      case 19:
        Ae(e, t, l), Me(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Wu(t, e)));
        break;
      case 30:
        a & 512 && (Ut || n === null || ye(n, n.return)), a = _r(), i = Si, s = (l & 335544064) === l, c = t.memoizedProps, Si = s && Ml(
          c.default,
          c.update
        ) !== "none", Ae(e, t, l), Me(t), s && n !== null && _t && (t.flags |= 4), Si = i, _t = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Ut || n === null || ye(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        Ae(e, t, l), Me(t);
    }
  }
  function Me(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Wf(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null; ) {
          if ($o(a)) {
            var i = a.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (Io(a)) break;
          a = a.return;
        }
        var s = n;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, g = tc(t);
            Vu(
              t,
              g,
              c,
              s
            );
            break;
          case 5:
            var T = l.stateNode;
            l.flags & 32 && (Fn(T, ""), l.flags &= -33);
            var C = tc(t);
            Vu(
              t,
              C,
              T,
              s
            );
            break;
          case 3:
          case 4:
            var R = l.stateNode.containerInfo, S = tc(t);
            ec(
              t,
              S,
              R,
              s
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (O) {
        Rt(t, t.return, O);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function dh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        dh(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Ua = !0, e.reset(), Ua = !1), t = t.sibling;
      }
  }
  function xa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        fh(e, t), e = e.sibling;
    else lh(e);
  }
  function fh(t, e) {
    var l = t.alternate;
    if (l === null) lc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (oc = bl = !1, Ff(), xa(e, t), !bl && !Ku) {
            if (t = ml, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                Ph(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), oc = !0;
          }
          ml = null;
          break;
        case 5:
          xa(e, t);
          break;
        case 4:
          n = bl, bl = !1, xa(e, t), bl && (Ku = !0), bl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? lc(t, !1) : xa(e, t));
          break;
        case 30:
          n = bl, a = Ff(), bl = !1, xa(e, t), bl && (t.flags |= 4);
          var i = t.memoizedProps, s = t.stateNode;
          e = Al(i, s), s = Al(l.memoizedProps, s);
          var c = Ml(i.default, i.update);
          c === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, He = 0, e = uc(
            t,
            l,
            e,
            s,
            c,
            i,
            !0
          ), He !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Ea(
            t,
            t.memoizedProps.onUpdate
          ), ml = a) : a !== null && (a.push.apply(a, ml), ml = a), bl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          xa(e, t);
      }
  }
  function vl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        ah(t, e.alternate, e), e = e.sibling;
  }
  function ln(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          en(4, l, l.return), ln(
            l,
            n
          );
          break;
        case 1:
          ye(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && Kf(
            l,
            l.return,
            a
          ), ln(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && dg(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ye(l, l.return), l.tag !== 5 && l.tag !== 27 || ji(l), ln(
            l,
            n
          );
          break;
        case 6:
          ji(l);
          break;
        case 26:
          ye(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || Ut || a.parentNode.removeChild(a), ln(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && ln(
            l,
            n
          );
          break;
        case 30:
          ye(l, l.return), ln(
            l,
            n
          );
          break;
        case 7:
          ye(l, l.return);
        default:
          ln(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function sl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, a = t, i = e, s = i.flags, c = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            a,
            i,
            l
          ), vi(4, i);
          break;
        case 1:
          if (sl(
            a,
            i,
            l
          ), n = i, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (C) {
              Rt(n, n.return, C);
            }
          if (n = i, a = n.updateQueue, a !== null) {
            var g = n.stateNode;
            try {
              var T = a.shared.hiddenCallbacks;
              if (T !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < T.length; a++)
                  Dd(T[a], g);
            } catch (C) {
              Rt(n, n.return, C);
            }
          }
          c && s & 64 && Qf(i), pl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && If(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Jf(i), sl(
            a,
            i,
            l
          ), c && n === null && s & 4 && Fo(i), pl(i, i.return);
          break;
        case 6:
          Jf(i);
          break;
        case 26:
          g = i.stateNode, i.memoizedState !== null || g === null || de || Jc(
            Oi(g.ownerDocument),
            i.type,
            g
          ), sl(
            a,
            i,
            l
          ), c && n === null && s & 4 && Fo(i), pl(i, i.return);
          break;
        case 12:
          sl(
            a,
            i,
            l
          );
          break;
        case 31:
          sl(
            a,
            i,
            l
          ), c && s & 4 && oh(a, i);
          break;
        case 13:
          sl(
            a,
            i,
            l
          ), c && s & 4 && ch(a, i);
          break;
        case 22:
          i.memoizedState === null && sl(
            a,
            i,
            l
          ), pl(i, i.return);
          break;
        case 30:
          sl(
            a,
            i,
            l
          ), pl(i, i.return);
          break;
        case 7:
          pl(i, i.return);
        default:
          sl(
            a,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function dc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && si(l));
  }
  function fc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && si(t));
  }
  function el(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        hh(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else a && eh(e);
  }
  function hh(t, e, l, n) {
    var a = (l & 335544064) === l;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Qu(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        el(
          t,
          e,
          l,
          n
        ), i & 2048 && vi(9, e);
        break;
      case 1:
        el(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        el(
          t,
          e,
          l,
          n
        ), a && oc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && si(i)));
        break;
      case 12:
        if (i & 2048) {
          el(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var s = e.memoizedProps, c = s.id, g = s.onPostCommit;
            typeof g == "function" && g(
              c,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (T) {
            Rt(e, e.return, T);
          }
        } else
          el(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        el(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        el(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        s = e.stateNode, c = e.alternate, e.memoizedState !== null ? (a && c !== null && c.memoizedState === null && Qu(c), s._visibility & 2 ? el(
          t,
          e,
          l,
          n
        ) : zi(
          t,
          e
        )) : (a && c !== null && c.memoizedState !== null && Qu(e), s._visibility & 2 ? el(
          t,
          e,
          l,
          n
        ) : (s._visibility |= 2, ya(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && dc(c, e);
        break;
      case 24:
        el(
          t,
          e,
          l,
          n
        ), i & 2048 && fc(e.alternate, e);
        break;
      case 30:
        a && (i = e.alternate, i !== null && (xl(i.child, !0), xl(e.child, !0))), el(
          t,
          e,
          l,
          n
        );
        break;
      default:
        el(
          t,
          e,
          l,
          n
        );
    }
  }
  function ya(t, e, l, n, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, s = e, c = l, g = n, T = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          ya(
            i,
            s,
            c,
            g,
            a
          ), vi(8, s);
          break;
        case 23:
          break;
        case 22:
          var C = s.stateNode;
          s.memoizedState !== null ? C._visibility & 2 ? ya(
            i,
            s,
            c,
            g,
            a
          ) : zi(
            i,
            s
          ) : (C._visibility |= 2, ya(
            i,
            s,
            c,
            g,
            a
          )), a && T & 2048 && dc(
            s.alternate,
            s
          );
          break;
        case 24:
          ya(
            i,
            s,
            c,
            g,
            a
          ), a && T & 2048 && fc(s.alternate, s);
          break;
        default:
          ya(
            i,
            s,
            c,
            g,
            a
          );
      }
      e = e.sibling;
    }
  }
  function zi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, a = n.flags;
        switch (n.tag) {
          case 22:
            zi(l, n), a & 2048 && dc(
              n.alternate,
              n
            );
            break;
          case 24:
            zi(l, n), a & 2048 && fc(n.alternate, n);
            break;
          default:
            zi(l, n);
        }
        e = e.sibling;
      }
  }
  var Ln = 8192;
  function Rn(t, e, l) {
    if (t.subtreeFlags & Ln)
      for (t = t.child; t !== null; )
        gh(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function gh(t, e, l) {
    switch (t.tag) {
      case 26:
        Rn(
          t,
          e,
          l
        ), t.flags & Ln && (t.memoizedState !== null ? Gm(
          l,
          ul,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && jg(l, t)));
        break;
      case 5:
        Rn(
          t,
          e,
          l
        ), t.flags & Ln && (t = t.stateNode, (e & 335544128) === e && jg(l, t));
        break;
      case 3:
      case 4:
        var n = ul;
        ul = Oi(t.stateNode.containerInfo), Rn(
          t,
          e,
          l
        ), ul = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Ln, Ln = 16777216, Rn(
          t,
          e,
          l
        ), Ln = n) : Rn(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ln) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Ve === null && (Ve = /* @__PURE__ */ new Map()), Ve.set(n, a);
        }
        Rn(
          t,
          e,
          l
        );
        break;
      default:
        Rn(
          t,
          e,
          l
        );
    }
  }
  function ph(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Ei(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          fe = n, xh(
            n,
            t
          );
        }
      ph(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        mh(t), t = t.sibling;
  }
  function mh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ei(t), t.flags & 2048 && en(9, t, t.return);
        break;
      case 3:
        Ei(t);
        break;
      case 12:
        Ei(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Iu(t)) : Ei(t);
        break;
      default:
        Ei(t);
    }
  }
  function Iu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          fe = n, xh(
            n,
            t
          );
        }
      ph(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          en(8, e, e.return), Iu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Iu(e));
          break;
        default:
          Iu(e);
      }
      t = t.sibling;
    }
  }
  function xh(t, e) {
    for (; fe !== null; ) {
      var l = fe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          en(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          si(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, fe = n;
      else
        t: for (l = t; fe !== null; ) {
          n = fe;
          var a = n.sibling, i = n.return;
          if (uh(n), n === l) {
            fe = null;
            break t;
          }
          if (a !== null) {
            a.return = i, fe = a;
            break t;
          }
          fe = i;
        }
    }
  }
  var H1 = {
    getCacheForType: function(t) {
      var e = pe(ne), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return pe(ne).controller.signal;
    }
  }, L1 = typeof WeakMap == "function" ? WeakMap : Map, Ot = 0, Vt = null, St = null, Et = 0, Lt = 0, Ze = null, nn = !1, ba = !1, hc = !1, kl = 0, Pt = 0, an = 0, kn = 0, $u = 0, Xe = 0, va = 0, wi = null, Re = null, gc = !1, Fu = 0, yh = 0, Pu = 1 / 0, ts = null, un = null, $t = 0, ol = null, Bn = null, jl = 0, pc = 0, mc = null, bh = null, ja = null, Sa = null, za = null, Ti = 0, es = null;
  function Qe() {
    return (Ot & 2) !== 0 && Et !== 0 ? Et & -Et : Y.T !== null ? Tc() : jr();
  }
  function vh() {
    if (Xe === 0)
      if ((Et & 536870912) === 0 || bt) {
        var t = Wi;
        Wi <<= 1, (Wi & 3932160) === 0 && (Wi = 262144), Xe = t;
      } else Xe = 536870912;
    return t = me.current, t !== null && (t.flags |= 32), Xe;
  }
  function Ea(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = tg(
        Al(t.memoizedProps, l)
      )), Sa === null && (Sa = []), Sa.push(e.bind(null, n));
    }
  }
  function ke(t, e, l) {
    (t === Vt && (Lt === 2 || Lt === 9) || t.cancelPendingCommit !== null) && (wa(t, 0), sn(
      t,
      Et,
      Xe,
      !1
    )), Ka(t, l), ((Ot & 2) === 0 || t !== Vt) && (t === Vt && ((Ot & 2) === 0 && (kn |= l), Pt === 4 && sn(
      t,
      Et,
      Xe,
      !1
    )), Sl(t));
  }
  function jh(t, e, l) {
    if ((Ot & 6) !== 0) throw Error(r(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Qa(t, e), a = n ? B1(t, e) : yc(t, e, !0), i = n;
    do {
      if (a === 0) {
        ba && !n && sn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !R1(l)) {
          a = yc(t, e, !1), i = !1;
          continue;
        }
        if (a === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            e = s;
            t: {
              var c = t;
              a = wi;
              var g = c.current.memoizedState.isDehydrated;
              if (g && (wa(c, s).flags |= 256), s = yc(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (hc && !g) {
                  c.errorRecoveryDisabledLanes |= i, kn |= i, a = 4;
                  break t;
                }
                i = Re, Re = a, i !== null && (Re === null ? Re = i : Re.push.apply(
                  Re,
                  i
                ));
              }
              a = s;
            }
            if (i = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          wa(t, 0), sn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, i = a, i) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              sn(
                n,
                e,
                Xe,
                !nn
              );
              break t;
            case 2:
              Re = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (a = Fu + 300 - Ee(), 10 < a)) {
            if (sn(
              n,
              e,
              Xe,
              !nn
            ), $i(n, 0, !0) !== 0) break t;
            jl = e, n.timeoutHandle = Rc(
              Sh.bind(
                null,
                n,
                l,
                Re,
                ts,
                gc,
                e,
                Xe,
                kn,
                va,
                nn,
                i,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          Sh(
            n,
            l,
            Re,
            ts,
            gc,
            e,
            Xe,
            kn,
            va,
            nn,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sl(t);
  }
  function Sh(t, e, l, n, a, i, s, c, g, T, C, R, S, O) {
    t.timeoutHandle = -1;
    var X = e.subtreeFlags, I = (i & 335544064) === i;
    if (R = null, (I || X & 8192 || (X & 16785408) === 16785408) && (R = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: fl
    }, Ve = null, gh(
      e,
      i,
      R
    ), I && (X = R, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (X.count++, X.waitingForViewTransition = !0, X = Ui.bind(X), I.finished.then(X, X))), X = (i & 62914560) === i ? Fu - Ee() : (i & 4194048) === i ? yh - Ee() : 0, X = Ym(
      R,
      X
    ), X !== null)) {
      jl = i, t.cancelPendingCommit = X(
        _h.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          a,
          s,
          c,
          g,
          T,
          C,
          R,
          null,
          S,
          O
        )
      ), sn(t, i, s, !T);
      return;
    }
    _h(
      t,
      e,
      i,
      l,
      n,
      a,
      s,
      c,
      g,
      T,
      C,
      R
    );
  }
  function R1(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], i = a.getSnapshot;
          a = a.value;
          try {
            if (!Ye(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function sn(t, e, l, n) {
    e = mr(t, e), e &= ~$u, e &= ~kn, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var i = 31 - dt(a), s = 1 << i;
      n[i] = -1, a &= ~s;
    }
    l !== 0 && yr(t, l, e);
  }
  function ls() {
    return (Ot & 6) === 0 ? (Ni(0), !1) : !0;
  }
  function xc() {
    if (St !== null) {
      if (Lt === 0)
        var t = St.return;
      else
        t = St, Cl = Tn = null, wo(t), da = null, ri = 0, t = St;
      for (; t !== null; )
        Xf(t.alternate, t), t = t.return;
      St = null;
    }
  }
  function wa(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, sm(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), jl = 0, xc(), Vt = t, St = l = _l(t.current, null), Et = e, Lt = 0, Ze = null, nn = !1, ba = Qa(t, e), hc = !1, va = Xe = $u = kn = an = Pt = 0, Re = wi = null, gc = !1, kl = mr(t, e), ru(), l;
  }
  function zh(t, e) {
    pt = null, Y.H = Hu, e === ra || e === ju ? (e = Md(), Lt = 3) : e === fo ? (e = Md(), Lt = 4) : Lt = e === Go ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ze = e, St === null && (Pt = 1, Lu(
      t,
      $e(e, t.current)
    ));
  }
  function Eh() {
    var t = me.current;
    return t === null ? !0 : (Et & 4194048) === Et ? we === null : (Et & 62914560) === Et || (Et & 536870912) !== 0 ? t === we : !1;
  }
  function wh() {
    var t = Y.H;
    return Y.H = Hu, t === null ? Hu : t;
  }
  function Th() {
    var t = Y.A;
    return Y.A = H1, t;
  }
  function ns() {
    Pt = 4, nn || (Et & 4194048) !== Et && me.current !== null || (ba = !0), (an & 134217727) === 0 && (kn & 134217727) === 0 || Vt === null || sn(
      Vt,
      Et,
      Xe,
      !1
    );
  }
  function yc(t, e, l) {
    var n = Ot;
    Ot |= 2;
    var a = wh(), i = Th();
    (Vt !== t || Et !== e) && (ts = null, wa(t, e)), e = !1;
    var s = Pt;
    t: do
      try {
        if (Lt !== 0 && St !== null) {
          var c = St, g = Ze;
          switch (Lt) {
            case 8:
              xc(), s = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              me.current === null && (e = !0);
              var T = Lt;
              if (Lt = 0, Ze = null, Ta(t, c, g, T), l && ba) {
                s = 0;
                break t;
              }
              break;
            default:
              T = Lt, Lt = 0, Ze = null, Ta(t, c, g, T);
          }
        }
        k1(), s = Pt;
        break;
      } catch (C) {
        zh(t, C);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Cl = Tn = null, Ot = n, Y.H = a, Y.A = i, St === null && (Vt = null, Et = 0, ru()), s;
  }
  function k1() {
    for (; St !== null; ) Nh(St);
  }
  function B1(t, e) {
    var l = Ot;
    Ot |= 2;
    var n = wh(), a = Th();
    Vt !== t || Et !== e ? (ts = null, Pu = Ee() + 500, wa(t, e)) : ba = Qa(
      t,
      e
    );
    t: do
      try {
        if (Lt !== 0 && St !== null) {
          e = St;
          var i = Ze;
          e: switch (Lt) {
            case 1:
              Lt = 0, Ze = null, Ta(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Nd(i)) {
                Lt = 0, Ze = null, Ah(e);
                break;
              }
              e = function() {
                Lt !== 2 && Lt !== 9 || Vt !== t || (Lt = 7), Sl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Lt = 7;
              break t;
            case 4:
              Lt = 5;
              break t;
            case 7:
              Nd(i) ? (Lt = 0, Ze = null, Ah(e)) : (Lt = 0, Ze = null, Ta(t, e, i, 7));
              break;
            case 5:
              var s = null;
              switch (St.tag) {
                case 26:
                  s = St.memoizedState;
                case 5:
                case 27:
                  var c = St;
                  if (s ? bg(s) : c.stateNode.complete) {
                    Lt = 0, Ze = null;
                    var g = c.sibling;
                    if (g !== null) St = g;
                    else {
                      var T = c.return;
                      T !== null ? (St = T, as(T)) : St = null;
                    }
                    break e;
                  }
              }
              Lt = 0, Ze = null, Ta(t, e, i, 5);
              break;
            case 6:
              Lt = 0, Ze = null, Ta(t, e, i, 6);
              break;
            case 8:
              xc(), Pt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        G1();
        break;
      } catch (C) {
        zh(t, C);
      }
    while (!0);
    return Cl = Tn = null, Y.H = n, Y.A = a, Ot = l, St !== null ? 0 : (Vt = null, Et = 0, ru(), Pt);
  }
  function G1() {
    for (; St !== null && !Zi(); )
      Nh(St);
  }
  function Nh(t) {
    var e = Vf(t.alternate, t, kl);
    t.memoizedProps = t.pendingProps, e === null ? as(t) : St = e;
  }
  function Ah(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Lf(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Et
        );
        break;
      case 11:
        e = Lf(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Et
        );
        break;
      case 5:
        wo(e);
        var n = e;
        n === re && (bt ? (mu(n), n.tag === 5 && n.stateNode != null && (Xt = n.stateNode)) : (mu(n), bt = !0));
      default:
        Xf(l, e), e = St = md(e, kl), e = Vf(l, e, kl);
    }
    t.memoizedProps = t.pendingProps, e === null ? as(t) : St = e;
  }
  function Ta(t, e, l, n) {
    Cl = Tn = null, wo(e), da = null, ri = 0;
    var a = e.return;
    try {
      if (N1(
        t,
        a,
        e,
        l,
        Et
      )) {
        Pt = 1, Lu(
          t,
          $e(l, t.current)
        ), St = null;
        return;
      }
    } catch (i) {
      if (a !== null) throw St = a, i;
      Pt = 1, Lu(
        t,
        $e(l, t.current)
      ), St = null;
      return;
    }
    e.flags & 32768 ? (bt || n === 1 ? t = !0 : ba || (Et & 536870912) !== 0 ? t = !1 : (nn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = me.current, n !== null && n.tag === 13 && (n.flags |= 16384))), Mh(e, t)) : as(e);
  }
  function as(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Mh(
          e,
          nn
        );
        return;
      }
      t = e.return;
      var l = O1(
        e.alternate,
        e,
        kl
      );
      if (l !== null) {
        St = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        St = e;
        return;
      }
      St = e = t;
    } while (e !== null);
    Pt === 0 && (Pt = 5);
  }
  function Mh(t, e) {
    do {
      var l = C1(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, St = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        St = t;
        return;
      }
      St = t = l;
    } while (t !== null);
    Pt = 6, St = null;
  }
  function _h(t, e, l, n, a, i, s, c, g, T, C, R) {
    t.cancelPendingCommit = null;
    do
      is();
    while ($t !== 0);
    if ((Ot & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Vt && (St = Vt = null, Et = 0), Bn = e, ol = t, jl = l, mc = a, bh = n, Y1(
        t,
        e,
        l,
        s,
        c,
        g,
        R
      );
    }
  }
  function Y1(t, e, l, n, a, i, s) {
    var c = e.lanes | e.childLanes;
    if (pc = c, c |= Fs, hp(
      t,
      l,
      c,
      n,
      a,
      i
    ), Sa = null, (l & 335544064) === l ? (za = p1(t), n = 10262) : (za = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, K1(xn, function() {
      return Sc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Zu = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = Y.T, Y.T = null, a = z.p, z.p = 2, i = Ot, Ot |= 4;
      try {
        D1(t, e, l);
      } finally {
        Ot = i, z.p = a, Y.T = n;
      }
    }
    $t = 1, Zu ? ja = hm(
      s,
      t.containerInfo,
      za,
      bc,
      vc,
      V1,
      jc,
      Sc,
      q1
    ) : (bc(), vc(), jc());
  }
  function q1(t) {
    if ($t !== 0) {
      var e = ol.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function V1() {
    $t === 3 && ($t = 0, fh(Bn, ol), $t = 4);
  }
  function bc() {
    if ($t === 1) {
      $t = 0;
      var t = ol, e = Bn, l = jl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = Y.T, Y.T = null;
        var a = z.p;
        z.p = 2;
        var i = Ot;
        Ot |= 4;
        try {
          Si = Ku = !1, rh(e, t, l), l = Uc;
          var s = ud(t.containerInfo), c = l.focusedElem, g = l.selectionRange;
          if (s !== c && c && c.ownerDocument && id(
            c.ownerDocument.documentElement,
            c
          )) {
            if (g !== null && Ks(c)) {
              var T = g.start, C = g.end;
              if (C === void 0 && (C = T), "selectionStart" in c)
                c.selectionStart = T, c.selectionEnd = Math.min(
                  C,
                  c.value.length
                );
              else {
                var R = c.ownerDocument || document, S = R && R.defaultView || window;
                if (S.getSelection) {
                  var O = S.getSelection(), X = c.textContent.length, I = Math.min(g.start, X), mt = g.end === void 0 ? I : Math.min(g.end, X);
                  !O.extend && I > mt && (s = mt, mt = I, I = s);
                  var E = ad(
                    c,
                    I
                  ), m = ad(
                    c,
                    mt
                  );
                  if (E && m && (O.rangeCount !== 1 || O.anchorNode !== E.node || O.anchorOffset !== E.offset || O.focusNode !== m.node || O.focusOffset !== m.offset)) {
                    var _ = R.createRange();
                    _.setStart(E.node, E.offset), O.removeAllRanges(), I > mt ? (O.addRange(_), O.extend(m.node, m.offset)) : (_.setEnd(m.node, m.offset), O.addRange(_));
                  }
                }
              }
            }
            for (R = [], O = c; O = O.parentNode; )
              O.nodeType === 1 && R.push({
                element: O,
                left: O.scrollLeft,
                top: O.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < R.length; c++) {
              var L = R[c];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          Ua = !!Dc, Uc = Dc = null;
        } finally {
          Ot = i, z.p = a, Y.T = n;
        }
      }
      t.current = e, $t = 2;
    }
  }
  function vc() {
    if ($t === 2) {
      $t = 0;
      var t = ol, e = Bn, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = Y.T, Y.T = null;
        var n = z.p;
        z.p = 2;
        var a = Ot;
        Ot |= 4;
        try {
          ah(t, e.alternate, e);
        } finally {
          Ot = a, z.p = n, Y.T = l;
        }
      }
      $t = 3;
    }
  }
  function jc() {
    if ($t === 4 || $t === 3) {
      $t = 0;
      var t = ja;
      ja = null, Xi();
      var e = ol, l = Bn, n = jl, a = bh, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? $t = 5 : ($t = 0, Bn = ol = null, Oh(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (un = null), Ms(n), l = l.stateNode, V && typeof V.onCommitFiberRoot == "function")
        try {
          V.onCommitFiberRoot(
            A,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = Y.T, i = z.p, z.p = 2, Y.T = null;
        try {
          for (var s = e.onRecoverableError, c = 0; c < a.length; c++) {
            var g = a[c];
            s(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          Y.T = l, z.p = i;
        }
      }
      if (a = Sa, s = za, za = null, a !== null && (Sa = null, s === null && (s = []), t !== null))
        for (g = 0; g < a.length; g++)
          l = (0, a[g])(
            s
          ), l !== void 0 && t.finished.finally(l);
      (jl & 3) !== 0 && is(), Sl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === es ? Ti++ : (Ti = 0, es = e) : (Ti = 0, es = null), Ni(0);
    }
  }
  function Oh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, si(e)));
  }
  function is() {
    return ja !== null && (ja.skipTransition(), ja = null), bc(), vc(), jc(), Sc();
  }
  function Sc() {
    if ($t !== 5) return !1;
    var t = ol, e = pc;
    pc = 0;
    var l = Ms(jl), n = Y.T, a = z.p;
    try {
      z.p = 32 > l ? 32 : l, Y.T = null, l = mc, mc = null;
      var i = ol, s = jl;
      if ($t = 0, Bn = ol = null, jl = 0, (Ot & 6) !== 0) throw Error(r(331));
      var c = Ot;
      if (Ot |= 4, mh(i.current), hh(
        i,
        i.current,
        s,
        l
      ), Ot = c, Ni(0, !1), V && typeof V.onPostCommitFiberRoot == "function")
        try {
          V.onPostCommitFiberRoot(A, i);
        } catch {
        }
      return !0;
    } finally {
      z.p = a, Y.T = n, Oh(t, e);
    }
  }
  function Ch(t, e, l) {
    e = $e(l, e), e = Bo(t.stateNode, e, 2), t = $l(t, e, 2), t !== null && (Ka(t, 2), Sl(t));
  }
  function Rt(t, e, l) {
    if (t.tag === 3)
      Ch(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Ch(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (un === null || !un.has(n))) {
            t = $e(l, t), l = Af(2), n = $l(e, l, 2), n !== null && (Mf(
              l,
              n,
              e,
              t
            ), Ka(n, 2), Sl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function zc(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new L1();
      var a = /* @__PURE__ */ new Set();
      n.set(e, a);
    } else
      a = n.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(e, a));
    a.has(l) || (hc = !0, a.add(l), t = Z1.bind(null, t, e, l), e.then(t, t));
  }
  function Z1(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Vt === t && (Et & l) === l && ((Pt === 4 || Pt === 3 && (Et & 62914560) === Et && 300 > Ee() - Fu) && (Ot & 2) === 0 ? wa(t, 0) : $u |= l, va === Et && (va = 0)), Sl(t);
  }
  function Dh(t, e) {
    e === 0 && (e = xr()), t = zn(t, e), t !== null && (Ka(t, e), Sl(t));
  }
  function X1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Dh(t, l);
  }
  function Q1(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    n !== null && n.delete(e), Dh(t, l);
  }
  function K1(t, e) {
    return Xn(t, e);
  }
  var Na = null, Aa = null, Ec = !1, us = !1, wc = !1, on = 0;
  function Sl(t) {
    t !== Aa && t.next === null && (Aa === null ? Na = Aa = t : Aa = Aa.next = t), us = !0, Ec || (Ec = !0, W1());
  }
  function Ni(t, e) {
    if (!wc && us) {
      wc = !0;
      do
        for (var l = !1, n = Na; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var s = n.suspendedLanes, c = n.pingedLanes;
              i = (1 << 31 - dt(42 | t) + 1) - 1, i &= a & ~(s & ~c), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Rh(n, i));
          } else
            i = Et, i = $i(
              n,
              n === Vt ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Qa(n, i) || (l = !0, Rh(n, i));
          n = n.next;
        }
      while (l);
      wc = !1;
    }
  }
  function J1() {
    Uh();
  }
  function Uh() {
    us = Ec = !1;
    var t = 0;
    on !== 0 && um() && (t = on);
    for (var e = Ee(), l = null, n = Na; n !== null; ) {
      var a = n.next, i = Hh(n, e);
      i === 0 ? (n.next = null, l === null ? Na = a : l.next = a, a === null && (Aa = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (us = !0)), n = a;
    }
    $t !== 0 && $t !== 5 || Ni(t), on !== 0 && (on = 0);
  }
  function Hh(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - dt(i), c = 1 << s, g = a[s];
      g === -1 ? ((c & l) === 0 || (c & n) !== 0) && (a[s] = fp(c, e)) : g <= e && (t.expiredLanes |= c), i &= ~c;
    }
    if (e = Vt, l = Et, l = $i(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Lt === 2 || Lt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Qn(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Qa(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Qn(n), Ms(l)) {
        case 2:
        case 8:
          l = Za;
          break;
        case 32:
          l = xn;
          break;
        case 268435456:
          l = Xa;
          break;
        default:
          l = xn;
      }
      return n = Lh.bind(null, t), l = Xn(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Qn(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Lh(t, e) {
    if ($t !== 0 && $t !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (is() && t.callbackNode !== l)
      return null;
    var n = Et;
    return n = $i(
      t,
      t === Vt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (jh(t, n, e), Hh(t, Ee()), t.callbackNode != null && t.callbackNode === l ? Lh.bind(null, t) : null);
  }
  function Rh(t, e) {
    if (is()) return null;
    jh(t, e, !0);
  }
  function W1() {
    om(function() {
      (Ot & 6) !== 0 ? Xn(
        Va,
        J1
      ) : Uh();
    });
  }
  function Tc() {
    if (on === 0) {
      var t = Mn;
      t === 0 && (t = Ji, Ji <<= 1, (Ji & 261888) === 0 && (Ji = 256)), on = t;
    }
    return on;
  }
  function kh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : lu(t);
  }
  function I1(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var i = kh(
        (a[De] || null).action
      ), s = n.submitter;
      s && (e = (e = s[De] || null) ? kh(e.formAction) : s.getAttribute("formAction"), e !== null && (i = e, s = null));
      var c = new uu(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (on !== 0) {
                  var g = new FormData(a, s);
                  Uo(
                    l,
                    {
                      pending: !0,
                      data: g,
                      method: a.method,
                      action: i
                    },
                    null,
                    g
                  );
                }
              } else
                typeof i == "function" && (c.preventDefault(), g = new FormData(a, s), Uo(
                  l,
                  {
                    pending: !0,
                    data: g,
                    method: a.method,
                    action: i
                  },
                  i,
                  g
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Nc = 0; Nc < $s.length; Nc++) {
    var Ac = $s[Nc], $1 = Ac.toLowerCase(), F1 = Ac[0].toUpperCase() + Ac.slice(1);
    al(
      $1,
      "on" + F1
    );
  }
  al(cd, "onAnimationEnd"), al(rd, "onAnimationIteration"), al(dd, "onAnimationStart"), al("dblclick", "onDoubleClick"), al("focusin", "onFocus"), al("focusout", "onBlur"), al(s1, "onTransitionRun"), al(o1, "onTransitionStart"), al(c1, "onTransitionCancel"), al(fd, "onTransitionEnd"), In("onMouseEnter", ["mouseout", "mouseover"]), In("onMouseLeave", ["mouseout", "mouseover"]), In("onPointerEnter", ["pointerout", "pointerover"]), In("onPointerLeave", ["pointerout", "pointerover"]), vn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), vn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), vn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), vn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), vn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), vn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ai = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), P1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ai)
  );
  function Bh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], a = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var s = n.length - 1; 0 <= s; s--) {
            var c = n[s], g = c.instance, T = c.currentTarget;
            if (c = c.listener, g !== i && a.isPropagationStopped())
              break t;
            i = c, a.currentTarget = T;
            try {
              i(a);
            } catch (C) {
              cu(C);
            }
            a.currentTarget = null, i = g;
          }
        else
          for (s = 0; s < n.length; s++) {
            if (c = n[s], g = c.instance, T = c.currentTarget, c = c.listener, g !== i && a.isPropagationStopped())
              break t;
            i = c, a.currentTarget = T;
            try {
              i(a);
            } catch (C) {
              cu(C);
            }
            a.currentTarget = null, i = g;
          }
      }
    }
  }
  function zt(t, e) {
    var l = e[zr];
    l === void 0 && (l = e[zr] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (Gh(e, t, 2, !1), l.add(n));
  }
  function Mc(t, e, l) {
    var n = 0;
    e && (n |= 4), Gh(
      l,
      t,
      n,
      e
    );
  }
  var ss = "_reactListening" + Math.random().toString(36).slice(2);
  function _c(t) {
    if (!t[ss]) {
      t[ss] = !0, Tr.forEach(function(l) {
        l !== "selectionchange" && (P1.has(l) || Mc(l, !1, t), Mc(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ss] || (e[ss] = !0, Mc("selectionchange", !1, e));
    }
  }
  function Gh(t, e, l, n) {
    switch (Mg(e)) {
      case 2:
        var a = Xm;
        break;
      case 8:
        a = Qm;
        break;
      default:
        a = Ic;
    }
    l = a.bind(
      null,
      e,
      l,
      t
    ), a = void 0, !Rs || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
      passive: a
    }) : t.addEventListener(e, l, !1);
  }
  function Oc(t, e, l, n, a) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var s = n.tag;
        if (s === 3 || s === 4) {
          var c = n.stateNode.containerInfo;
          if (c === a) break;
          if (s === 4)
            for (s = n.return; s !== null; ) {
              var g = s.tag;
              if ((g === 3 || g === 4) && s.stateNode.containerInfo === a)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = bn(c), s === null) return;
            if (g = s.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              n = i = s;
              continue t;
            }
            c = c.parentNode;
          }
        }
        n = n.return;
      }
    Br(function() {
      var T = i, C = Hs(l), R = [];
      t: {
        var S = hd.get(t);
        if (S !== void 0) {
          var O = uu, X = t;
          switch (t) {
            case "keypress":
              if (au(l) === 0) break t;
            case "keydown":
            case "keyup":
              O = Rp;
              break;
            case "focusin":
              X = "focus", O = Ys;
              break;
            case "focusout":
              X = "blur", O = Ys;
              break;
            case "beforeblur":
            case "afterblur":
              O = Ys;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = qr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = wp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = qp;
              break;
            case cd:
            case rd:
            case dd:
              O = Ap;
              break;
            case fd:
              O = Zp;
              break;
            case "scroll":
            case "scrollend":
              O = zp;
              break;
            case "wheel":
              O = Qp;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = _p;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Zr;
              break;
            case "submit":
              O = Gp;
              break;
            case "toggle":
            case "beforetoggle":
              O = Jp;
          }
          var I = (e & 4) !== 0, mt = !I && (t === "scroll" || t === "scrollend"), E = I ? S !== null ? S + "Capture" : null : S;
          I = [];
          for (var m = T, _; m !== null; ) {
            var L = m;
            if (_ = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || _ === null || E === null || (L = Ia(m, E), L != null && I.push(
              Mi(m, L, _)
            )), mt) break;
            m = m.return;
          }
          0 < I.length && (S = new O(
            S,
            X,
            null,
            l,
            C
          ), R.push({ event: S, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (O = t === "mouseover" || t === "pointerover", S = t === "mouseout" || t === "pointerout", O && l !== Us && (X = l.relatedTarget || l.fromElement) && (bn(X) || X[Kn]))
            break t;
          (S || O) && (X = C.window === C ? C : (O = C.ownerDocument) ? O.defaultView || O.parentWindow : window, S ? (O = l.relatedTarget || l.toElement, S = T, O = O ? bn(O) : null, O !== null && (mt = p(O), I = O.tag, O !== mt || I !== 5 && I !== 27 && I !== 6) && (O = null)) : (S = null, O = T), S !== O && (I = qr, L = "onMouseLeave", E = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (I = Zr, L = "onPointerLeave", E = "onPointerEnter", m = "pointer"), mt = S == null ? X : Wa(S), _ = O == null ? X : Wa(O), X = new I(
            L,
            m + "leave",
            S,
            l,
            C
          ), X.target = mt, X.relatedTarget = _, L = null, bn(C) === T && (I = new I(
            E,
            m + "enter",
            O,
            l,
            C
          ), I.target = _, I.relatedTarget = mt, L = I), mt = L, I = S && O ? yt(
            S,
            O,
            tm
          ) : null, S !== null && Yh(
            R,
            X,
            S,
            I,
            !1
          ), O !== null && mt !== null && Yh(
            R,
            mt,
            O,
            I,
            !0
          )));
        }
        t: {
          if (S = T ? Wa(T) : window, O = S.nodeName && S.nodeName.toLowerCase(), O === "select" || O === "input" && S.type === "file")
            var W = Fr;
          else if (Ir(S))
            if (Pr)
              W = a1;
            else {
              W = l1;
              var wt = e1;
            }
          else
            O = S.nodeName, !O || O.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? T && Ds(T.elementType) && (W = Fr) : W = n1;
          if (W && (W = W(t, T))) {
            $r(
              R,
              W,
              l,
              C
            );
            break t;
          }
          wt && wt(t, S, T);
        }
        switch (wt = T ? Wa(T) : window, t) {
          case "focusin":
            (Ir(wt) || wt.contentEditable === "true") && (la = wt, Js = T, ai = null);
            break;
          case "focusout":
            ai = Js = la = null;
            break;
          case "mousedown":
            Ws = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ws = !1, sd(R, l, C);
            break;
          case "selectionchange":
            if (u1) break;
          case "keydown":
          case "keyup":
            sd(R, l, C);
        }
        var tt;
        if (Vs)
          t: {
            switch (t) {
              case "compositionstart":
                var st = "onCompositionStart";
                break t;
              case "compositionend":
                st = "onCompositionEnd";
                break t;
              case "compositionupdate":
                st = "onCompositionUpdate";
                break t;
            }
            st = void 0;
          }
        else
          ea ? Jr(t, l) && (st = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (st = "onCompositionStart");
        st && (Xr && l.locale !== "ko" && (ea || st !== "onCompositionStart" ? st === "onCompositionEnd" && ea && (tt = Gr()) : (ql = C, ks = "value" in ql ? ql.value : ql.textContent, ea = !0)), wt = os(T, st), 0 < wt.length && (st = new Vr(
          st,
          t,
          null,
          l,
          C
        ), R.push({ event: st, listeners: wt }), tt ? st.data = tt : (tt = Wr(l), tt !== null && (st.data = tt)))), (tt = Ip ? $p(t, l) : Fp(t, l)) && (st = os(T, "onBeforeInput"), 0 < st.length && (wt = new Vr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          C
        ), R.push({
          event: wt,
          listeners: st
        }), wt.data = tt)), I1(
          R,
          t,
          T,
          l,
          C
        );
      }
      Bh(R, e);
    });
  }
  function Mi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function os(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var a = t, i = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || i === null || (a = Ia(t, l), a != null && n.unshift(
        Mi(t, a, i)
      ), a = Ia(t, e), a != null && n.push(
        Mi(t, a, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function tm(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Yh(t, e, l, n, a) {
    for (var i = e._reactName, s = []; l !== null && l !== n; ) {
      var c = l, g = c.alternate, T = c.stateNode;
      if (c = c.tag, g !== null && g === n) break;
      c !== 5 && c !== 26 && c !== 27 || T === null || (g = T, a ? (T = Ia(l, i), T != null && s.unshift(
        Mi(l, T, g)
      )) : a || (T = Ia(l, i), T != null && s.push(
        Mi(l, T, g)
      ))), l = l.return;
    }
    s.length !== 0 && t.push({ event: e, listeners: s });
  }
  var em = /\r\n?/g, lm = /\u0000|\uFFFD/g;
  function qh(t) {
    return (typeof t == "string" ? t : "" + t).replace(em, `
`).replace(lm, "");
  }
  function Vh(t, e) {
    return e = qh(e), qh(t) === e;
  }
  function kt(t, e, l, n, a, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Fn(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Fn(t, "" + n);
        else return;
        break;
      case "className":
        eu(t, "class", n);
        break;
      case "tabIndex":
        eu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        eu(t, l, n);
        break;
      case "style":
        Rr(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          eu(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = lu(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && kt(t, e, "name", a.name, a, null), kt(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), kt(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), kt(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (kt(t, e, "encType", a.encType, a, null), kt(t, e, "method", a.method, a, null), kt(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = lu(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = fl);
        return;
      case "onScroll":
        n != null && zt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && zt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(r(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = lu(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        zt("beforetoggle", t), zt("toggle", t), tu(t, "popover", n);
        break;
      case "xlinkActuate":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Tl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Tl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Tl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Tl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        tu(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = jp.get(l) || l, tu(t, l, n);
        else return;
    }
    _t = !0;
  }
  function Cc(t, e, l, n, a, i) {
    switch (l) {
      case "style":
        Rr(t, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(r(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Fn(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Fn(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && zt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && zt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = fl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Nr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), i = l.slice(2, a ? l.length - 7 : void 0), e = t[De] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, a);
              break t;
            }
            _t = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : tu(t, l, n);
          }
        return;
    }
    _t = !0;
  }
  function be(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        zt("error", t), zt("load", t);
        var n = !1, a = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  kt(t, e, i, s, l, null);
              }
          }
        a && kt(t, e, "srcSet", l.srcSet, l, null), n && kt(t, e, "src", l.src, l, null);
        return;
      case "input":
        zt("invalid", t);
        var c = i = s = a = null, g = null, T = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var C = l[n];
            if (C != null)
              switch (n) {
                case "name":
                  a = C;
                  break;
                case "type":
                  s = C;
                  break;
                case "checked":
                  g = C;
                  break;
                case "defaultChecked":
                  T = C;
                  break;
                case "value":
                  i = C;
                  break;
                case "defaultValue":
                  c = C;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (C != null)
                    throw Error(r(137, e));
                  break;
                default:
                  kt(t, e, n, C, l, null);
              }
          }
        Dr(
          t,
          i,
          c,
          g,
          T,
          s,
          a,
          !1
        );
        return;
      case "select":
        zt("invalid", t), n = s = i = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (c = l[a], c != null))
            switch (a) {
              case "value":
                i = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                n = c;
              default:
                kt(t, e, a, c, l, null);
            }
        e = i, l = s, t.multiple = !!n, e != null ? $n(t, !!n, e, !1) : l != null && $n(t, !!n, l, !0);
        return;
      case "textarea":
        zt("invalid", t), i = a = n = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (c = l[s], c != null))
            switch (s) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                a = c;
                break;
              case "children":
                i = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(r(91));
                break;
              default:
                kt(t, e, s, c, l, null);
            }
        Hr(t, n, a, i);
        return;
      case "option":
        for (g in l)
          if (l.hasOwnProperty(g) && (n = l[g], n != null))
            switch (g) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                kt(t, e, g, n, l, null);
            }
        return;
      case "dialog":
        zt("beforetoggle", t), zt("toggle", t), zt("cancel", t), zt("close", t);
        break;
      case "iframe":
      case "object":
        zt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ai.length; n++)
          zt(Ai[n], t);
        break;
      case "image":
        zt("error", t), zt("load", t);
        break;
      case "details":
        zt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        zt("error", t), zt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (T in l)
          if (l.hasOwnProperty(T) && (n = l[T], n != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                kt(t, e, T, n, l, null);
            }
        return;
      default:
        if (Ds(e)) {
          for (C in l)
            l.hasOwnProperty(C) && (n = l[C], n !== void 0 && Cc(
              t,
              e,
              C,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (n = l[c], n != null && kt(t, e, c, n, l, null));
  }
  var nm = {};
  function am(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null, i = null, s = null, c = null, g = null, T = null, C = null;
        for (O in l) {
          var R = l[O];
          if (l.hasOwnProperty(O) && R != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = R;
              default:
                n.hasOwnProperty(O) || kt(t, e, O, null, n, R);
            }
        }
        for (var S in n) {
          var O = n[S];
          if (R = l[S], n.hasOwnProperty(S) && (O != null || R != null))
            switch (S) {
              case "type":
                O !== R && (_t = !0), i = O;
                break;
              case "name":
                O !== R && (_t = !0), a = O;
                break;
              case "checked":
                O !== R && (_t = !0), T = O;
                break;
              case "defaultChecked":
                O !== R && (_t = !0), C = O;
                break;
              case "value":
                O !== R && (_t = !0), s = O;
                break;
              case "defaultValue":
                O !== R && (_t = !0), c = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null)
                  throw Error(r(137, e));
                break;
              default:
                O !== R && kt(
                  t,
                  e,
                  S,
                  O,
                  n,
                  R
                );
            }
        }
        Os(
          t,
          s,
          c,
          g,
          T,
          C,
          i,
          a
        );
        return;
      case "select":
        O = s = c = S = null;
        for (i in l)
          if (g = l[i], l.hasOwnProperty(i) && g != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                O = g;
              default:
                n.hasOwnProperty(i) || kt(
                  t,
                  e,
                  i,
                  null,
                  n,
                  g
                );
            }
        for (a in n)
          if (i = n[a], g = l[a], n.hasOwnProperty(a) && (i != null || g != null))
            switch (a) {
              case "value":
                i !== g && (_t = !0), S = i;
                break;
              case "defaultValue":
                i !== g && (_t = !0), c = i;
                break;
              case "multiple":
                i !== g && (_t = !0), s = i;
              default:
                i !== g && kt(
                  t,
                  e,
                  a,
                  i,
                  n,
                  g
                );
            }
        e = c, l = s, n = O, S != null ? $n(t, !!l, S, !1) : !!n != !!l && (e != null ? $n(t, !!l, e, !0) : $n(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        O = S = null;
        for (c in l)
          if (a = l[c], l.hasOwnProperty(c) && a != null && !n.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                kt(t, e, c, null, n, a);
            }
        for (s in n)
          if (a = n[s], i = l[s], n.hasOwnProperty(s) && (a != null || i != null))
            switch (s) {
              case "value":
                a !== i && (_t = !0), S = a;
                break;
              case "defaultValue":
                a !== i && (_t = !0), O = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== i && kt(t, e, s, a, n, i);
            }
        Ur(t, S, O);
        return;
      case "option":
        for (var X in l)
          if (S = l[X], l.hasOwnProperty(X) && S != null && !n.hasOwnProperty(X))
            switch (X) {
              case "selected":
                t.selected = !1;
                break;
              default:
                kt(
                  t,
                  e,
                  X,
                  null,
                  n,
                  S
                );
            }
        for (g in n)
          if (S = n[g], O = l[g], n.hasOwnProperty(g) && S !== O && (S != null || O != null))
            switch (g) {
              case "selected":
                S !== O && (_t = !0), t.selected = S && typeof S != "function" && typeof S != "symbol";
                break;
              default:
                kt(
                  t,
                  e,
                  g,
                  S,
                  n,
                  O
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var I in l)
          S = l[I], l.hasOwnProperty(I) && S != null && !n.hasOwnProperty(I) && kt(t, e, I, null, n, S);
        for (T in n)
          if (S = n[T], O = l[T], n.hasOwnProperty(T) && S !== O && (S != null || O != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(r(137, e));
                break;
              default:
                kt(
                  t,
                  e,
                  T,
                  S,
                  n,
                  O
                );
            }
        return;
      default:
        if (Ds(e)) {
          for (var mt in l)
            S = l[mt], l.hasOwnProperty(mt) && S !== void 0 && !n.hasOwnProperty(mt) && Cc(
              t,
              e,
              mt,
              void 0,
              n,
              S
            );
          for (C in n)
            S = n[C], O = l[C], !n.hasOwnProperty(C) || S === O || S === void 0 && O === void 0 || Cc(
              t,
              e,
              C,
              S,
              n,
              O
            );
          return;
        }
    }
    for (var E in l)
      S = l[E], l.hasOwnProperty(E) && S != null && !n.hasOwnProperty(E) && kt(t, e, E, null, n, S);
    for (R in n)
      S = n[R], O = l[R], !n.hasOwnProperty(R) || S === O || S == null && O == null || kt(t, e, R, S, n, O);
  }
  function Zh(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function im() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var a = l[n], i = a.transferSize, s = a.initiatorType, c = a.duration;
        if (i && c && Zh(s)) {
          for (s = 0, c = a.responseEnd, n += 1; n < l.length; n++) {
            var g = l[n], T = g.startTime;
            if (T > c) break;
            var C = g.transferSize, R = g.initiatorType;
            C && Zh(R) && (g = g.responseEnd, s += C * (g < c ? 1 : (c - T) / (g - T)));
          }
          if (--n, e += 8 * (i + s) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Dc = null, Uc = null;
  function _i(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Xh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Qh(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Kh(t, e, l, n) {
    return l = _i(
      l
    ).createElement(t), l[ge] = n, l[De] = e, be(l, t, e), ce(l), l;
  }
  function Hc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Lc = null;
  function um() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Lc ? !1 : (Lc = t, !0) : (Lc = null, !1);
  }
  var Rc = typeof setTimeout == "function" ? setTimeout : void 0, sm = typeof clearTimeout == "function" ? clearTimeout : void 0, Jh = typeof Promise == "function" ? Promise : void 0, Wh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Rc, om = typeof queueMicrotask == "function" ? queueMicrotask : typeof Jh < "u" ? function(t) {
    return Jh.resolve(null).then(t).catch(cm);
  } : Rc;
  function cm(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function cn(t) {
    return t === "head";
  }
  function Ih(t, e) {
    var l = e, n = 0;
    do {
      var a = l.nextSibling;
      if (t.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(a), Ha(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          Xc(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Xc(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, c = i.nodeName;
            i[Ja] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Xc(t.ownerDocument.body);
      l = a;
    } while (l);
    Ha(e);
  }
  function $h(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function Fh(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var a = n = 0; a < e.length; a++) {
          var i = e[a];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Ph(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function rm(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function kc(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return rm(e, l, t);
  }
  function dm(t) {
    return t.documentElement.clientHeight;
  }
  function fm(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function hm(t, e, l, n, a, i, s, c, g) {
    var T = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var C = T.startViewTransition({
        update: function() {
          var S = T.defaultView, O = S.navigation && S.navigation.transition, X = T.fonts.status;
          n();
          var I = [];
          if (X === "loaded" && (dm(T), T.fonts.status === "loading" && I.push(T.fonts.ready)), X = I.length, t !== null)
            for (var mt = t.suspenseyImages, E = 0, m = 0; m < mt.length; m++) {
              var _ = mt[m];
              if (!_.complete) {
                var L = _.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < S.innerHeight && L.left < S.innerWidth) {
                  if (E += vg(_), E > ds) {
                    I.length = X;
                    break;
                  }
                  _ = new Promise(
                    fm.bind(_)
                  ), I.push(_);
                }
              }
            }
          if (0 < I.length)
            return S = Promise.race([
              Promise.all(I),
              new Promise(function(W) {
                return setTimeout(W, 500);
              })
            ]).then(a, a), (O ? Promise.allSettled([O.finished, S]) : S).then(i, i);
          if (a(), O)
            return O.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      T.__reactViewTransition = C;
      var R = [];
      return C.ready.then(
        function() {
          for (var S = T.documentElement.getAnimations({
            subtree: !0
          }), O = 0; O < S.length; O++) {
            var X = S[O], I = X.effect, mt = I.pseudoElement;
            if (mt != null && mt.startsWith("::view-transition")) {
              R.push(X), X = I.getKeyframes();
              for (var E = mt = void 0, m = !0, _ = 0; _ < X.length; _++) {
                var L = X[_], W = L.width;
                if (mt === void 0) mt = W;
                else if (mt !== W) {
                  m = !1;
                  break;
                }
                if (W = L.height, E === void 0) E = W;
                else if (E !== W) {
                  m = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              m && mt !== void 0 && E !== void 0 && (I.setKeyframes(X), m = getComputedStyle(
                I.target,
                I.pseudoElement
              ), m.width !== mt || m.height !== E) && (m = X[0], m.width = mt, m.height = E, m = X[X.length - 1], m.width = mt, m.height = E, I.setKeyframes(X));
            }
          }
          s();
        },
        function(S) {
          T.__reactViewTransition === C && (T.__reactViewTransition = null);
          try {
            if (typeof S == "object" && S !== null)
              switch (S.name) {
                case "InvalidStateError":
                  (S.message === "View transition was skipped because document visibility state is hidden." || S.message === "Skipping view transition because document visibility state has become hidden." || S.message === "Skipping view transition because viewport size changed." || S.message === "Transition was aborted because of invalid state") && (S = null);
              }
            S !== null && g(S);
          } finally {
            n(), a(), s();
          }
        }
      ), C.finished.finally(function() {
        for (var S = 0; S < R.length; S++)
          R[S].cancel();
        T.__reactViewTransition === C && (T.__reactViewTransition = null), c();
      }), C;
    } catch {
      return n(), a(), s(), null;
    }
  }
  function Gn(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Gn.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : ut({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Gn.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < l.length; a++) {
      var i = l[a].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[a]);
    }
    return n;
  }, Gn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function tg(t) {
    return {
      name: t,
      group: new Gn("group", t),
      imagePair: new Gn("image-pair", t),
      old: new Gn("old", t),
      new: new Gn("new", t)
    };
  }
  function Ke(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ke.prototype.addEventListener = function(t, e, l) {
    var n = null, a = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (lg(i, t, e, l) === -1) {
        var s = this, c = e;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(g) {
          s.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, g) : e.handleEvent(g);
        }), n !== null && (a = s.removeEventListener.bind(
          s,
          t,
          e,
          l
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = Ma(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: a
        }), j(
          this._fragmentFiber.child,
          !1,
          gm,
          t,
          c,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function gm(t, e, l, n) {
    return $(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  Ke.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = lg(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var i = a.cleanup;
      a = Ma(a.optionsOrUseCapture), j(
        this._fragmentFiber.child,
        !1,
        pm,
        t,
        l,
        a
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function pm(t, e, l, n) {
    return $(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function Ma(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function eg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function lg(t, e, l, n) {
    if (t.length === 0) return -1;
    n = eg(n);
    for (var a = 0; a < t.length; a++) {
      var i = t[a];
      if (i.type === e && i.listener === l && eg(i.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  Ke.prototype.dispatchEvent = function(t) {
    var e = U(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = $(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.addEventListener(
            i.type,
            i.attachedListener,
            Ma(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (a = 0; a < l.length; a++)
          i = l[a], n.removeEventListener(
            i.type,
            i.attachedListener,
            Ma(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, Ke.prototype.focus = function(t) {
    j(
      this._fragmentFiber.child,
      !0,
      ng,
      t,
      void 0,
      void 0
    );
  };
  function ng(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), Nm(t, e));
  }
  Ke.prototype.focusLast = function(t) {
    var e = [];
    j(
      this._fragmentFiber.child,
      !0,
      Bc,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !ng(e[l], t); l--) ;
  };
  function Bc(t, e) {
    return e.push(t), !1;
  }
  Ke.prototype.blur = function() {
    var t = U(
      this._fragmentFiber
    );
    t !== null && (t = $(t), t = _i(t).activeElement, t !== null && j(
      this._fragmentFiber.child,
      !1,
      mm,
      t,
      void 0,
      void 0
    ));
  };
  function mm(t, e) {
    return t.tag === 6 ? !1 : (t = $(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ke.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), j(
      this._fragmentFiber.child,
      !1,
      xm,
      t,
      void 0,
      void 0
    );
  };
  function xm(t, e) {
    return t.tag === 6 || (t = $(t), e.observe(t)), !1;
  }
  Ke.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), j(
        this._fragmentFiber.child,
        !1,
        ym,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < cl.length; l++) {
        var n = cl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : cl[e++] = n;
      }
      cl.length = e;
    }
  };
  function ym(t, e) {
    return t.tag === 6 || (t = $(t), e.unobserve(t)), !1;
  }
  var cl = [], Gc = !1;
  function bm(t, e, l) {
    cl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Gc || (Gc = !0, Am(function() {
      Gc = !1;
      var n = cl;
      cl = [];
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Ke.prototype.getClientRects = function() {
    var t = [];
    return j(
      this._fragmentFiber.child,
      !1,
      vm,
      t,
      void 0,
      void 0
    ), t;
  };
  function vm(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = $(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ke.prototype.getRootNode = function(t) {
    var e = U(
      this._fragmentFiber
    );
    return e === null ? this : $(e).getRootNode(t);
  }, Ke.prototype.compareDocumentPosition = function(t) {
    var e = U(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    j(
      this._fragmentFiber.child,
      !1,
      Bc,
      l,
      void 0,
      void 0
    );
    var n = $(e);
    if (l.length === 0) {
      if (l = n, K(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var a = n = l.compareDocumentPosition(t);
      return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = xt(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = $(l).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = $(l[0]), a = $(l[l.length - 1]);
    var i = K(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = e.compareDocumentPosition(t), c = a.compareDocumentPosition(t), g = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = n && i && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && a === t || g || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || jm(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function jm(t, e, l, n, a) {
    var i = bn(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = a.ownerDocument, a === i || a === i.documentElement || a === i.body;
      t: {
        for (i = e, e = U(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = yt(
      l,
      i,
      Ht
    ), e === null ? e = !1 : (j(
      e,
      !0,
      Dt,
      i,
      l
    ), i = ft, ft = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = yt(
      n,
      i,
      Ht
    ), e === null ? e = !1 : (j(
      e,
      !0,
      Kt,
      i,
      n
    ), i = ft, jt = ft = null, e = i !== null)), e) : !1;
  }
  function ag(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ke.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    j(
      this._fragmentFiber.child,
      !1,
      Bc,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = xt(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || U(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = $(n), ag(t, l);
        return;
      }
      if (n = $(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var a = e[n];
      a.tag === 6 ? (a = $(a), ag(a, l)) : $(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Sm(t, e) {
    return t = $(t), ig(t, e), !1;
  }
  function ig(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function ug(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          Ma(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, c = 0; c < cl.length; c++) {
        var g = cl[c];
        (g.fragmentInstance !== e || g.observer !== i || g.instance !== t) && (cl[s++] = g);
      }
      cl.length = s, i.observe(t);
    }), ig(t, e));
  }
  function zm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          Ma(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? bm(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Yc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Yc(l), Pi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Em(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Ja])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = ll(t.nextSibling), t === null) break;
    }
    return null;
  }
  function wm(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = ll(t.nextSibling), t === null)) return null;
    return t;
  }
  function sg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ll(t.nextSibling), t === null)) return null;
    return t;
  }
  function qc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Vc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Tm(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function ll(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Zc = null;
  function og(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return ll(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function cg(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Nm(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function Am(t) {
    Wh(function() {
      Wh(function(e) {
        return t(e);
      });
    });
  }
  function rg(t, e, l) {
    switch (e = _i(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function dg(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && kt(t, e, n, null, nm, a);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === fl && (t.onclick = null), Pi(t);
  }
  function Xc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Pi(t);
  }
  var nl = /* @__PURE__ */ new Map(), fg = /* @__PURE__ */ new Set();
  function Oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Bl = z.d;
  z.d = {
    f: Mm,
    r: _m,
    D: Om,
    C: Cm,
    L: Dm,
    m: Um,
    X: Lm,
    S: Hm,
    M: Rm
  };
  function Mm() {
    var t = Bl.f(), e = ls();
    return t || e;
  }
  function _m(t) {
    var e = Jn(t);
    e !== null && e.tag === 5 && e.type === "form" ? gf(e) : Bl.r(t);
  }
  var _a = typeof document > "u" ? null : document;
  function hg(t, e, l) {
    var n = _a;
    if (n && typeof e == "string" && e) {
      var a = We(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), fg.has(a) || (fg.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), be(e, "link", t), ce(e), n.head.appendChild(e)));
    }
  }
  function Om(t) {
    Bl.D(t), hg("dns-prefetch", t, null);
  }
  function Cm(t, e) {
    Bl.C(t, e), hg("preconnect", t, e);
  }
  function Dm(t, e, l) {
    Bl.L(t, e, l);
    var n = _a;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + We(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + We(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + We(
        l.imageSizes
      ) + '"]')) : a += '[href="' + We(t) + '"]';
      var i = a;
      switch (e) {
        case "style":
          i = Oa(t);
          break;
        case "script":
          i = Ca(t);
      }
      if (!(nl.has(i) || (t = ut(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), nl.set(i, t), n.querySelector(a) !== null || e === "style" && n.querySelector(Ci(i)) || e === "script" && n.querySelector(Di(i))))) {
        var s = n.createElement("link");
        be(s, "link", t), e === "style" && (s[Fi] = !0, s.onload = s.onerror = function() {
          wr(s);
        }), ce(s), n.head.appendChild(s);
      }
    }
  }
  function Um(t, e) {
    Bl.m(t, e);
    var l = _a;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + We(n) + '"][href="' + We(t) + '"]', i = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Ca(t);
      }
      if (!nl.has(i) && (t = ut({ rel: "modulepreload", href: t }, e), nl.set(i, t), l.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Di(i)))
              return;
        }
        n = l.createElement("link"), be(n, "link", t), ce(n), l.head.appendChild(n);
      }
    }
  }
  function Hm(t, e, l) {
    Bl.S(t, e, l);
    var n = _a;
    if (n && t) {
      var a = Wn(n).hoistableStyles, i = Oa(t);
      e = e || "default";
      var s = a.get(i);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = n.querySelector(
          Ci(i)
        ))
          c.loading = 5;
        else {
          t = ut(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = nl.get(i)) && Qc(t, l);
          var g = s = n.createElement("link");
          ce(g), be(g, "link", t), g._p = new Promise(function(T, C) {
            g.onload = T, g.onerror = C;
          }), g.addEventListener("load", function() {
            c.loading |= 1;
          }), g.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, cs(s, e, n);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, a.set(i, s);
      }
    }
  }
  function Lm(t, e) {
    Bl.X(t, e);
    var l = _a;
    if (l && t) {
      var n = Wn(l).hoistableScripts, a = Ca(t), i = n.get(a);
      i || (i = l.querySelector(Di(a)), i || (t = ut({ src: t, async: !0 }, e), (e = nl.get(a)) && Kc(t, e), i = l.createElement("script"), ce(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function Rm(t, e) {
    Bl.M(t, e);
    var l = _a;
    if (l && t) {
      var n = Wn(l).hoistableScripts, a = Ca(t), i = n.get(a);
      i || (i = l.querySelector(Di(a)), i || (t = ut({ src: t, async: !0, type: "module" }, e), (e = nl.get(a)) && Kc(t, e), i = l.createElement("script"), ce(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function gg(t, e, l, n) {
    var a = (a = he.current) ? Oi(a) : null;
    if (!a) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Oa(l.href), e = Wn(
          a
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Oa(l.href);
          var i = Wn(
            a
          ).hoistableStyles, s = i.get(t);
          if (s || (a = a.ownerDocument || a, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, s), (i = a.querySelector(
            Ci(t)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = nl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, nl.set(t, i)), km(
            a,
            t,
            i,
            s.state
          ))), e && n === null)
            throw Error(r(528, ""));
          return s;
        }
        if (e && n !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = Ca(l), e = Wn(
          a
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function Oa(t) {
    return 'href="' + We(t) + '"';
  }
  function Ci(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function pg(t) {
    return ut({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function km(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Fi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Fi] = !0, e.onload = e.onerror = wr.bind(null, e), be(e, "link", l), ce(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function Ca(t) {
    return '[src="' + We(t) + '"]';
  }
  function Di(t) {
    return "script[async]" + t;
  }
  function mg(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + We(l.href) + '"]'
          );
          if (n)
            return e.instance = n, ce(n), n;
          var a = ut({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), ce(n), be(n, "style", a), cs(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = Oa(l.href);
          var i = t.querySelector(
            Ci(a)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ce(i), i;
          n = pg(l), (a = nl.get(a)) && Qc(n, a), i = (t.ownerDocument || t).createElement("link"), ce(i);
          var s = i;
          return s._p = new Promise(function(c, g) {
            s.onload = c, s.onerror = g;
          }), be(i, "link", n), e.state.loading |= 4, cs(i, l.precedence, t), e.instance = i;
        case "script":
          return i = Ca(l.src), (a = t.querySelector(
            Di(i)
          )) ? (e.instance = a, ce(a), a) : (n = l, (a = nl.get(i)) && (n = ut({}, l), Kc(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), ce(a), be(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, cs(n, l.precedence, t));
    return e.instance;
  }
  function cs(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, i = a, s = 0; s < n.length; s++) {
      var c = n[s];
      if (c.dataset.precedence === e) i = c;
      else if (i !== a) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Qc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Kc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var rs = null;
  function xg(t, e, l) {
    if (rs === null) {
      var n = /* @__PURE__ */ new Map(), a = rs = /* @__PURE__ */ new Map();
      a.set(l, n);
    } else
      a = rs, n = a.get(l), n || (n = /* @__PURE__ */ new Map(), a.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
      var i = l[a];
      if (!(i[Ja] || i[ge] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(e) || "";
        s = t + s;
        var c = n.get(s);
        c ? c.push(i) : n.set(s, [i]);
      }
    }
    return n;
  }
  function Jc(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Bm(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function yg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function bg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function vg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function jg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += vg(e), t.suspenseyImages.push(e)), t = qm.bind(t), e.decode().then(t, t));
  }
  function Gm(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var a = Oa(n.href), i = e.querySelector(
          Ci(a)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Ui.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ce(i);
          return;
        }
        i = e.ownerDocument || e, n = pg(n), (a = nl.get(a)) && Qc(n, a), i = i.createElement("link"), ce(i);
        var s = i;
        s._p = new Promise(function(c, g) {
          s.onload = c, s.onerror = g;
        }), be(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Ui.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var ds = 0;
  function Ym(t, e) {
    return t.stylesheets && t.count === 0 && hs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && hs(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ds === 0 && (ds = 62500 * im());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && hs(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > ds ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function Sg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) hs(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Ui() {
    this.count--, Sg(this);
  }
  function qm() {
    this.imgCount--, Sg(this);
  }
  var fs = null;
  function hs(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, fs = /* @__PURE__ */ new Map(), e.forEach(Vm, t), fs = null, Ui.call(t));
  }
  function Vm(t, e) {
    if (!(e.state.loading & 4)) {
      var l = fs.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), fs.set(t, l);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < a.length; i++) {
          var s = a[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), n = s);
        }
        n && l.set(null, n);
      }
      a = e.instance, s = a.getAttribute("data-precedence"), i = l.get(s) || n, i === n && l.set(null, a), l.set(s, a), this.count++, n = Ui.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), i ? i.parentNode.insertBefore(a, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Da = {
    $$typeof: Zt,
    Provider: null,
    Consumer: null,
    _currentValue: M,
    _currentValue2: M,
    _threadCount: 0
  };
  function Zm(t, e, l, n, a, i, s, c, g) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ns(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.hiddenUpdates = Ns(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function zg(t, e, l, n, a, i, s, c, g, T, C, R) {
    return t = new Zm(
      t,
      e,
      l,
      s,
      g,
      T,
      C,
      R,
      c
    ), e = 1, i === !0 && (e |= 24), i = Ue(3, null, null, e), t.current = i, i.stateNode = t, e = oo(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, ho(i), t;
  }
  function Eg(t) {
    return t ? (t = ia, t) : ia;
  }
  function wg(t, e, l, n, a, i) {
    a = Eg(a), n.context === null ? n.context = a : n.pendingContext = a, n = Il(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = $l(t, n, e), l !== null && (ke(l, t, e), di(l, t, e));
  }
  function Tg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Wc(t, e) {
    Tg(t, e), (t = t.alternate) && Tg(t, e);
  }
  function Ng(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = zn(t, 67108864);
      e !== null && ke(e, t, 67108864), Wc(t, 67108864);
    }
  }
  function Ag(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Qe();
      e = As(e);
      var l = zn(t, e);
      l !== null && ke(l, t, e), Wc(t, e);
    }
  }
  var Ua = !0;
  function Xm(t, e, l, n) {
    var a = Y.T;
    Y.T = null;
    var i = z.p;
    try {
      z.p = 2, Ic(t, e, l, n);
    } finally {
      z.p = i, Y.T = a;
    }
  }
  function Qm(t, e, l, n) {
    var a = Y.T;
    Y.T = null;
    var i = z.p;
    try {
      z.p = 8, Ic(t, e, l, n);
    } finally {
      z.p = i, Y.T = a;
    }
  }
  function Ic(t, e, l, n) {
    if (Ua) {
      var a = $c(n);
      if (a === null)
        Oc(
          t,
          e,
          n,
          gs,
          l
        ), _g(t, n);
      else if (Jm(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (_g(t, n), e & 4 && -1 < Km.indexOf(t)) {
        for (; a !== null; ) {
          var i = Jn(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = yn(i.pendingLanes);
                  if (s !== 0) {
                    var c = i;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var g = 1 << 31 - dt(s);
                      c.entanglements[1] |= g, s &= ~g;
                    }
                    Sl(i), (Ot & 6) === 0 && (Pu = Ee() + 500, Ni(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = zn(i, 2), c !== null && ke(c, i, 2), ls(), Wc(i, 2);
            }
          if (i = $c(n), i === null && Oc(
            t,
            e,
            n,
            gs,
            l
          ), i === a) break;
          a = i;
        }
        a !== null && n.stopPropagation();
      } else
        Oc(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function $c(t) {
    return t = Hs(t), Fc(t);
  }
  var gs = null;
  function Fc(t) {
    if (gs = null, t = bn(t), t !== null) {
      var e = p(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = w(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = v(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return gs = t, null;
  }
  function Mg(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Qi()) {
          case Va:
            return 2;
          case Za:
            return 8;
          case xn:
          case Ki:
            return 32;
          case Xa:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Pc = !1, rn = null, dn = null, fn = null, Hi = /* @__PURE__ */ new Map(), Li = /* @__PURE__ */ new Map(), hn = [], Km = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _g(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        rn = null;
        break;
      case "dragenter":
      case "dragleave":
        dn = null;
        break;
      case "mouseover":
      case "mouseout":
        fn = null;
        break;
      case "pointerover":
      case "pointerout":
        Hi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Li.delete(e.pointerId);
    }
  }
  function Ri(t, e, l, n, a, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [a]
    }, e !== null && (e = Jn(e), e !== null && Ng(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function Jm(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return rn = Ri(
          rn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "dragenter":
        return dn = Ri(
          dn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "mouseover":
        return fn = Ri(
          fn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "pointerover":
        var i = a.pointerId;
        return Hi.set(
          i,
          Ri(
            Hi.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return i = a.pointerId, Li.set(
          i,
          Ri(
            Li.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Og(t) {
    var e = bn(t.target);
    if (e !== null) {
      var l = p(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = w(l), e !== null) {
            t.blockedOn = e, Sr(t.priority, function() {
              Ag(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = v(l), e !== null) {
            t.blockedOn = e, Sr(t.priority, function() {
              Ag(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ps(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = $c(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Us = n, l.target.dispatchEvent(n), Us = null;
      } else
        return e = Jn(l), e !== null && Ng(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Cg(t, e, l) {
    ps(t) && l.delete(e);
  }
  function Wm() {
    Pc = !1, rn !== null && ps(rn) && (rn = null), dn !== null && ps(dn) && (dn = null), fn !== null && ps(fn) && (fn = null), Hi.forEach(Cg), Li.forEach(Cg);
  }
  function ms(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Pc || (Pc = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      Wm
    )));
  }
  var xs = null;
  function Dg(t) {
    xs !== t && (xs = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        xs === t && (xs = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], a = t[e + 2];
          if (typeof n != "function") {
            if (Fc(n || l) === null)
              continue;
            break;
          }
          var i = Jn(l);
          i !== null && (t.splice(e, 3), e -= 3, Uo(
            i,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function Ha(t) {
    function e(g) {
      return ms(g, t);
    }
    rn !== null && ms(rn, t), dn !== null && ms(dn, t), fn !== null && ms(fn, t), Hi.forEach(e), Li.forEach(e);
    for (var l = 0; l < hn.length; l++) {
      var n = hn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < hn.length && (l = hn[0], l.blockedOn === null); )
      Og(l), l.blockedOn === null && hn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], i = l[n + 1], s = a[De] || null;
        if (typeof i == "function")
          s || Dg(l);
        else if (s) {
          var c = null;
          if (i && i.hasAttribute("formAction")) {
            if (a = i, s = i[De] || null)
              c = s.formAction;
            else if (Fc(a) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[n + 1] = c : (l.splice(n, 3), n -= 3), Dg(l);
        }
      }
  }
  function Ug() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return a = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function tr(t) {
    this._internalRoot = t;
  }
  ys.prototype.render = tr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, n = Qe();
    wg(l, n, t, e, null, null);
  }, ys.prototype.unmount = tr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      wg(t.current, 2, null, t, null, null), ls(), e[Kn] = null;
    }
  };
  function ys(t) {
    this._internalRoot = t;
  }
  ys.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = jr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < hn.length && e !== 0 && e < hn[l].priority; l++) ;
      hn.splice(l, 0, t), l === 0 && Og(t);
    }
  };
  var Hg = h.version;
  if (Hg !== "19.3.1")
    throw Error(
      r(
        527,
        Hg,
        "19.3.1"
      )
    );
  z.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = B(e), t = t !== null ? D(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Im = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bs.isDisabled && bs.supportsFiber)
      try {
        A = bs.inject(
          Im
        ), V = bs;
      } catch {
      }
  }
  return Bi.createRoot = function(t, e) {
    if (!f(t)) throw Error(r(299));
    var l = !1, n = "", a = Ef, i = wf, s = Tf;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = zg(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      a,
      i,
      s,
      Ug
    ), t[Kn] = e.current, _c(t), new tr(e);
  }, Bi.hydrateRoot = function(t, e, l) {
    if (!f(t)) throw Error(r(299));
    var n = !1, a = "", i = Ef, s = wf, c = Tf, g = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (g = l.formState)), e = zg(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      a,
      g,
      i,
      s,
      c,
      Ug
    ), e.context = Eg(null), l = e.current, n = Qe(), n = As(n), a = Il(n), a.callback = null, $l(l, a, n), l = n, e.current.lanes = l, Ka(e, l), Sl(e), t[Kn] = e.current, _c(t), new ys(e);
  }, Bi.version = "19.3.1", Bi;
}
var Xg;
function c0() {
  if (Xg) return nr.exports;
  Xg = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), nr.exports = o0(), nr.exports;
}
var r0 = c0();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d0 = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ep = (...o) => o.filter((h, x, r) => !!h && h.trim() !== "" && r.indexOf(h) === x).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var f0 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h0 = Ct.forwardRef(
  ({
    color: o = "currentColor",
    size: h = 24,
    strokeWidth: x = 2,
    absoluteStrokeWidth: r,
    className: f = "",
    children: p,
    iconNode: w,
    ...v
  }, N) => Ct.createElement(
    "svg",
    {
      ref: N,
      ...f0,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: r ? Number(x) * 24 / Number(h) : x,
      className: ep("lucide", f),
      ...v
    },
    [
      ...w.map(([B, D]) => Ct.createElement(B, D)),
      ...Array.isArray(p) ? p : [p]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _e = (o, h) => {
  const x = Ct.forwardRef(
    ({ className: r, ...f }, p) => Ct.createElement(h0, {
      ref: p,
      iconNode: h,
      className: ep(`lucide-${d0(o)}`, r),
      ...f
    })
  );
  return x.displayName = `${o}`, x;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g0 = _e("Activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p0 = _e("BatteryCharging", [
  ["path", { d: "M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2", key: "1sdynx" }],
  ["path", { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1", key: "1gkd3k" }],
  ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
  ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m0 = _e("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lp = _e("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x0 = _e("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qg = _e("GitBranch", [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y0 = _e("House", [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b0 = _e("LayoutGrid", [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v0 = _e("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j0 = _e("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S0 = _e("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const np = _e("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z0 = _e("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ap = _e("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gr = _e("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), Ss = (o, h) => {
  var r, f;
  const x = (r = o == null ? void 0 : o.states) == null ? void 0 : r[h];
  return !x || ["unavailable", "unknown"].includes(x.state) ? "–" : x.state + ((f = x.attributes) != null && f.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
};
function E0({ data: o, unit: h }) {
  const x = o.map((D) => ({ t: Date.parse(D.last_changed || D.last_updated || ""), v: Number(D.state) })).filter((D) => Number.isFinite(D.t) && Number.isFinite(D.v));
  if (x.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let r = Math.min(...x.map((D) => D.v)), f = Math.max(...x.map((D) => D.v));
  r === f && (r -= 1, f += 1);
  const p = x[0].t, w = x[x.length - 1].t, v = (D) => 34 + (D - p) / Math.max(1, w - p) * 462, N = (D) => 162 - (D - r) / (f - r) * 139, B = x.map((D) => `${v(D.t)},${N(D.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((D) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + D * 46.3, x2: "496", y2: 23 + D * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + D * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - r) * D / 3).toFixed(1) })
    ] }, D)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${B} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: B, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(p).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(w).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function w0({ sensor: o, hass: h, onClose: x }) {
  var K, xt, vt, $;
  const [r, f] = Bt.useState(24), [p, w] = Bt.useState([]), [v, N] = Bt.useState(!1), [B, D] = Bt.useState(""), j = (K = h == null ? void 0 : h.states) == null ? void 0 : K[o.entityId], U = ((xt = j == null ? void 0 : j.attributes) == null ? void 0 : xt.unit_of_measurement) || "";
  return Bt.useEffect(() => {
    let ft = !1;
    return (async () => {
      if (w([]), D(""), !o.entityId) {
        D("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        D("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      N(!0);
      try {
        const Dt = /* @__PURE__ */ new Date(), Kt = new Date(Dt.getTime() - r * 36e5), Ht = "history/period/" + encodeURIComponent(Kt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Dt.toISOString()) + "&minimal_response&no_attributes", yt = await h.callApi("GET", Ht);
        ft || w(Array.isArray(yt == null ? void 0 : yt[0]) ? yt[0] : []);
      } catch (Dt) {
        ft || D("Historie konnte nicht geladen werden: " + (Dt instanceof Error ? Dt.message : "HA Recorder prüfen"));
      } finally {
        ft || N(!1);
      }
    })(), () => {
      ft = !0;
    };
  }, [o.entityId, r, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ft) => {
    ft.target === ft.currentTarget && x();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((vt = j == null ? void 0 : j.attributes) == null ? void 0 : vt.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: x, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(ap, { size: 19 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ u.jsx("strong", { children: Ss(h, o.entityId) })
      ] }),
      /* @__PURE__ */ u.jsx(x0, { size: 33 })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(g0, { size: 14 }),
        " ",
        (($ = j == null ? void 0 : j.attributes) == null ? void 0 : $.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(lp, { size: 14 }),
        " ",
        j != null && j.last_changed ? new Date(j.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(z0, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((ft) => /* @__PURE__ */ u.jsx("button", { type: "button", className: r === ft ? "active" : "", onClick: () => f(ft), children: ft === 168 ? "7 Tage" : ft + " h" }, ft)) })
    ] }),
    v ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : B ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: B }) : /* @__PURE__ */ u.jsx(E0, { data: p, unit: U }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const pn = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Ra = (o, h, x) => o + (h - o) * x, vs = (o, h) => {
  const x = { x: Ra(pn.tl.x, pn.tr.x, o), y: Ra(pn.tl.y, pn.tr.y, o) }, r = { x: Ra(pn.bl.x, pn.br.x, o), y: Ra(pn.bl.y, pn.br.y, o) };
  return { x: Ra(x.x, r.x, h), y: Ra(x.y, r.y, h) };
}, Kg = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), Jg = (o) => Math.max(0, Math.min(1, o));
function rl({ x: o, y: h, w: x = 20, h: r = 28, side: f = !1, lit: p = !0 }) {
  const w = f ? [[o, h], [o + x, h - 8], [o + x, h + r - 8], [o, h + r]] : [[o, h], [o + x, h + 5], [o + x, h + r + 5], [o, h + r]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: w.map((v) => v.join(",")).join(" "), fill: p ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: w.map((v) => v.join(",")).join(" "), fill: "#f3bd75", opacity: p ? ".15" : "0" }),
    f ? /* @__PURE__ */ u.jsx("path", { d: `M${o + x / 2} ${h - 4}v${r}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + x / 2} ${h + 2}v${r}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: f ? `M${o + 2} ${h + r - 2}l${x - 4} -7` : `M${o + 2} ${h + r - 2}l${x - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function T0({ a: o }) {
  const h = o.cols || 4, x = o.rows || 2, r = Jg(o.x / 100) * 0.7 + 0.08, f = Jg(o.y / 100) * 0.55 + 0.09, p = Math.min(h * 0.044, 0.96 - r), w = Math.min(x * 0.1, 0.97 - f), v = (B, D, j, U) => [vs(B, D), vs(B + j, D), vs(B + j, D + U), vs(B, D + U)], N = v(r, f, p, w);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: Kg(N), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * x }, (B, D) => {
      const j = D % h, U = Math.floor(D / h), K = v(r + j * p / h, f + U * w / x, p / h, w / x);
      return /* @__PURE__ */ u.jsx("polygon", { points: Kg(K), fill: (U + j) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, D);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${N[0].x} ${N[0].y}L${N[1].x} ${N[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function N0({ device: o }) {
  const x = (o.houseAddons || []).filter((U) => U.enabled !== !1).filter((U) => U.kind === "pv"), r = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, p] = Bt.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Bt.useEffect(() => {
    const U = window.setInterval(() => p((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(U);
  }, []);
  const w = o.houseImages, v = (w == null ? void 0 : w.mode) || "auto", N = (w == null ? void 0 : w.nightFrom) ?? 19, B = (w == null ? void 0 : w.dayFrom) ?? 7, D = N > B ? f >= N || f < B : f >= N && f < B, j = v === "day" ? (w == null ? void 0 : w.day) || (w == null ? void 0 : w.night) : v === "night" || D ? (w == null ? void 0 : w.night) || (w == null ? void 0 : w.day) : (w == null ? void 0 : w.day) || (w == null ? void 0 : w.night);
  return j ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: r + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: r + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + r + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: j, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + r + "-mask)" })
  ] }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsxs("linearGradient", { id: r + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: r + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: r + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + r + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ u.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + r + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ u.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (U, K) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + K * 5.7}L245 ${194 + K * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, K)),
    Array.from({ length: 8 }, (U, K) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + K * 7.1}L348 ${147 + K * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, K)),
    /* @__PURE__ */ u.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + r + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: "96,46 145,31 348,142 299,97", fill: "#344c59", stroke: "#6e8694", strokeWidth: "1.3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M29 137L244 190", fill: "none", stroke: "#aec0c5", strokeOpacity: ".75", strokeWidth: "2.3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M96 46L299 97", fill: "none", stroke: "#acc0c6", strokeOpacity: ".7", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M82 61L287 110M63 87L267 141M46 111L252 167", fill: "none", stroke: "#9eb0ba", strokeOpacity: ".17", strokeWidth: ".8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M244 188L299 97L348 143L348 215L245 250Z", fill: "#a76858", fillOpacity: ".08", stroke: "#b78473", strokeWidth: ".8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M245 188L299 97L348 143", stroke: "#aab9bc", strokeWidth: "2.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M251 187L299 107L344 146", stroke: "#283d4d", strokeWidth: "3.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M92 124L92 96L110 80L128 100L128 133Z", fill: "#324956", stroke: "#849ba2", strokeWidth: "1.1" }),
      /* @__PURE__ */ u.jsx("path", { d: "M86 99L109 76L132 96L127 101L109 84L92 105Z", fill: "#506c78", stroke: "#a8bbc0", strokeWidth: "1.1" }),
      /* @__PURE__ */ u.jsx(rl, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ u.jsx(rl, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx(rl, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ u.jsx(rl, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ u.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx(rl, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ u.jsx(rl, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ u.jsx(rl, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx(rl, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ u.jsx(rl, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(rl, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(rl, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ u.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    x.map((U) => /* @__PURE__ */ u.jsx(T0, { a: U }, U.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function zs({ device: o }) {
  const { width: h, height: x, type: r } = o, f = h / 2, p = Math.min(x * 0.45, 85);
  if (r === "schichtspeicher" || r === "warmwasserspeicher") return null;
  if (r === "wohnhaus") return /* @__PURE__ */ u.jsx(N0, { device: o });
  if (r === "gebaude")
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: x - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ u.jsxs("g", { transform: `scale(${h / 360} ${x / 290})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ u.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ u.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: o.name }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (r === "pv_anlage" || r === "solarthermie")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f - 47},${p - 38})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ u.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (r === "windkraftanlage")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f},${p - 7})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-6 2L-10 48H10L6 2Z", fill: "#899ba9" }),
      /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: "22", height: "9", rx: "4", fill: "#a5b4be" }),
      /* @__PURE__ */ u.jsxs("g", { fill: "#c6d6df", stroke: "#718fa5", children: [
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L-5 -43Q3 -57 7 -39L4 0Z" }),
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L-37 18Q-53 16 -38 7L0 -4Z" }),
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L33 27Q44 41 30 33L-3 4Z" })
      ] }),
      /* @__PURE__ */ u.jsx("circle", { r: "7", fill: "#e1e9ed" })
    ] });
  if (r === "wasserkraftanlage")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f},${p})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (v, N) => /* @__PURE__ */ u.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${N * 45} 18 21)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (r === "batteriespeicher" || r === "wechselrichter" || r === "stromzaehler" || r === "wallbox")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f - 35},${p - 35})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ u.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ u.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ u.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (r === "waermepumpe")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f - 47},${p - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ u.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ u.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (v, N) => /* @__PURE__ */ u.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${N * 72} 35 42)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(r)) {
    const v = r === "holzvergaser" ? "#e58b52" : r === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f - 43},${p - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ u.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ u.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ u.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: v }),
      /* @__PURE__ */ u.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(r) ? /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f},${p - 5}) scale(${r === "pumpe" ? 0.7 : 0.78})`, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-51 -8H-27V12H-51M51 -8H27V12H51", fill: "#7e98a9" }),
    /* @__PURE__ */ u.jsx("circle", { r: "31", fill: "#17283c", fillOpacity: ".75", stroke: "#b8d5ea", strokeOpacity: ".44", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "#40596c", fillOpacity: ".7", stroke: "#c6e2f1", strokeOpacity: ".25", strokeWidth: "1.5" }),
    r === "pumpe" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-13 -13L17 0L-13 13Z", fill: "#e1eff8", fillOpacity: ".9" }),
      /* @__PURE__ */ u.jsx("circle", { r: "6", fill: "#39556c" })
    ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-20 -17L20 17M20 -17L-20 17", stroke: "#d0dce5", strokeWidth: "5" }),
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#405769" })
    ] }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "-8", cy: "-9", rx: "12", ry: "6", fill: "#ffffff", fillOpacity: ".12" })
  ] }) : /* @__PURE__ */ u.jsxs("g", { transform: `translate(${f},${p - 3})`, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ u.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
function A0({ addon: o }) {
  const h = "#8fa9b3", x = "#253b4c", r = "#637d89", f = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: x, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: r }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: f }),
    /* @__PURE__ */ u.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: r, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (p, w) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${w * 72} -4 0)` }, w)),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "3", fill: "#c6d8d8" })
  ] }) : o.kind === "batterie" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "19", rx: "17", ry: "5", fill: "#080d18", opacity: ".37" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-14 -24L-7 -29H15L9 -24Z", fill: "#6c8c96" }),
    /* @__PURE__ */ u.jsx("path", { d: "M9 -24L15 -29V17L9 20Z", fill: "#3c5968" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-14", y: "-24", width: "23", height: "44", rx: "3", fill: "#405e6a", stroke: "#9db2b6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-8", y: "-16", width: "11", height: "23", rx: "2", fill: "#182c3a", stroke: "#648f93" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-12", width: "5", height: "13", rx: "1", fill: "#77c5a6" })
  ] }) : o.kind === "speicher" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "18", rx: "15", ry: "5", fill: "#080d18", opacity: ".36" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-14", y: "-24", width: "28", height: "42", rx: "9", fill: "#667d87", stroke: "#a9c1c5", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-10", y: "-21", width: "20", height: "37", rx: "7", fill: "#966954", opacity: ".8" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "-23", rx: "13", ry: "4", fill: "#8ba5ae", stroke: "#b4c6c7", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-10 -2H10", stroke: "#e0b398", strokeOpacity: ".5", strokeWidth: "1.5" })
  ] }) : /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-14 -19L14 -19L21 8L-7 8Z", fill: "#284c66", stroke: "#83a6bb", strokeWidth: "1.4" }),
    Array.from({ length: 3 }, (p, w) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + w * 8} -18L${1 + w * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, w))
  ] });
}
const M0 = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], _0 = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], O0 = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], C0 = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], D0 = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Yn = [
  ["heat", M0],
  ["hydraulic", _0],
  ["electric", O0],
  ["general", C0]
].flatMap(([o, h]) => h.map((x) => ({
  id: x === "Gruppe" ? "gebaude" : D0(x),
  label: x,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
}))), ip = { version: 1, name: "Meine Energieanlage", devices: [
  { id: "pellet", type: "pelletheizung", name: "Pelletheizung", x: 40, y: 70 },
  { id: "holz", type: "holzvergaser", name: "Holzvergaser", x: 40, y: 260 },
  { id: "central", type: "schichtspeicher", name: "Zentrale · 1.500 L", x: 340, y: 140 },
  { id: "house", type: "schichtspeicher", name: "Haus · 1.000 L", x: 640, y: 50 },
  { id: "eduard", type: "schichtspeicher", name: "Eduard · 1.000 L", x: 640, y: 270 },
  { id: "pv", type: "pv_anlage", name: "PV-Anlage", x: 320, y: 430 },
  { id: "inverter", type: "wechselrichter", name: "Wechselrichter", x: 640, y: 430 }
], pipes: [
  { id: "p1", source: "pellet", target: "central", kind: "thermal" },
  { id: "p2", source: "holz", target: "central", kind: "thermal" },
  { id: "p3", source: "central", target: "house", kind: "thermal" },
  { id: "p4", source: "central", target: "eduard", kind: "thermal" },
  { id: "p5", source: "pv", target: "inverter", kind: "electric" }
] };
function U0(o) {
  if (!o || typeof o != "object") throw Error("Ungültiges Objekt");
  const h = o;
  if (h.version !== 1 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.pipes) || h.devices.length > 1e3 || h.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const x = /* @__PURE__ */ new Set();
  for (const r of h.devices) {
    if (!r || typeof r.id != "string" || x.has(r.id) || !Yn.some((f) => f.id === r.type) || typeof r.name != "string" || typeof r.x != "number" || typeof r.y != "number" || !Number.isFinite(r.x) || !Number.isFinite(r.y)) throw Error("Ungültiges Gerät");
    x.add(r.id);
  }
  for (const r of h.pipes) if (!r || !x.has(r.source) || !x.has(r.target) || r.source === r.target || !["thermal", "electric"].includes(r.kind) || r.lineType !== void 0 && !["supply", "return", "electric"].includes(r.lineType) || r.bendX !== void 0 && (!Number.isFinite(r.bendX) || typeof r.bendX != "number")) throw Error("Ungültige Leitung");
  return h;
}
const pr = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function H0(o) {
  if (o === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const h = Yn.find((f) => f.id === o);
  if (!h) return [];
  const x = h.kind === "electric", r = h.kind === "heat" || h.kind === "hydraulic";
  return x ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : r ? o === "schichtspeicher" || o === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function up(o, h = 120, x = 100, r) {
  const f = Yn.find((N) => N.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const p = o === "schichtspeicher" || o === "warmwasserspeicher", w = o === "gebaude", v = o === "wohnhaus";
  return {
    id: pr(),
    type: o,
    name: r || f.label,
    x: h,
    y: x,
    width: v ? 440 : w ? 360 : p ? 118 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: v ? 315 : w ? 290 : p ? 190 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: H0(o),
    temperatures: p ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: v ? [] : void 0,
    houseImages: v ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: p ? 1e3 : void 0
  };
}
function Es(o, h, x) {
  var r;
  return (r = o.devices.find((f) => f.id === h)) == null ? void 0 : r.ports.find((f) => f.id === x);
}
function qn(o, h) {
  const x = Math.max(0, Math.min(100, h.height)) / 100;
  return h.side === "top" ? { x: o.x + o.width * x, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * x, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * x };
}
function sp(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function Wg(o, h, x, r, f) {
  if (h === r) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const p = Es(o, h, x), w = Es(o, r, f);
  if (!p || !w || !sp(p, w)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const v = o.devices.find((U) => U.id === h), N = o.devices.find((U) => U.id === r), B = qn(v, p), D = qn(N, w), j = (B.x + D.x) / 2;
  return {
    id: pr(),
    fromId: h,
    fromPort: x,
    toId: r,
    toPort: f,
    medium: p.medium,
    role: p.medium === "electric" ? "neutral" : p.role === "neutral" ? w.role : p.role,
    width: 4,
    waypoints: [{ x: j, y: B.y }, { x: j, y: D.y }],
    sensors: []
  };
}
function L0(o) {
  return { ...o, sensors: [...o.sensors, { id: pr(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function R0(o) {
  const h = o.devices.map((f) => {
    var w;
    const p = up(f.type, f.x, f.y, f.name);
    return p.id = f.id, p.entityId = (w = f.bindings) == null ? void 0 : w.primary, f.id === "central" && (p.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (p.volumeLiters = 1e3), p;
  }), x = { schema: 2, name: o.name, devices: h, lines: [] }, r = (f) => h.find((p) => p.id === f);
  for (const f of o.pipes) {
    const p = r(f.source), w = r(f.target);
    if (!p || !w) continue;
    const v = f.kind === "electric" ? "electric" : "thermal", N = p.ports.find((j) => j.medium === v && j.role !== "return" && j.side === "right") || p.ports.find((j) => j.medium === v && j.role !== "return") || p.ports[0], B = w.ports.find((j) => j.medium === v && j.role === (N == null ? void 0 : N.role) && j.side === "left") || w.ports.find((j) => j.medium === v && j.role === (N == null ? void 0 : N.role)) || w.ports.find((j) => j.medium === v) || w.ports[0];
    if (!N || !B) continue;
    const D = {
      id: f.id,
      fromId: p.id,
      fromPort: N.id,
      toId: w.id,
      toPort: B.id,
      medium: v,
      role: v === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    x.lines.push(D);
  }
  return x;
}
const dr = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, je = (o) => typeof o == "number" && Number.isFinite(o);
function Yi(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const x = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || x.has(f.id) || !Yn.some((v) => v.id === f.type) || typeof f.name != "string" || !je(f.x) || !je(f.y) || !je(f.width) || !je(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (x.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((v) => !["overview", "electric", "heat"].includes(v)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.houseImages !== void 0) {
      const v = f.houseImages;
      if (f.type !== "wohnhaus" || typeof v != "object" || v === null || v.day !== void 0 && (typeof v.day != "string" || !v.day.startsWith("data:image/") || v.day.length > 9e5) || v.night !== void 0 && (typeof v.night != "string" || !v.night.startsWith("data:image/") || v.night.length > 9e5) || v.mode !== void 0 && !["auto", "day", "night"].includes(v.mode) || v.dayFrom !== void 0 && (!Number.isInteger(v.dayFrom) || v.dayFrom < 0 || v.dayFrom > 23) || v.nightFrom !== void 0 && (!Number.isInteger(v.nightFrom) || v.nightFrom < 0 || v.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (f.houseAddons !== void 0) {
      if (f.type !== "wohnhaus" || !Array.isArray(f.houseAddons) || f.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const v = /* @__PURE__ */ new Set();
      for (const N of f.houseAddons) {
        if (!N || typeof N.id != "string" || v.has(N.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(N.kind) || typeof N.label != "string" || !je(N.x) || !je(N.y) || N.x < 0 || N.x > 100 || N.y < 0 || N.y > 100 || N.cols !== void 0 && (!Number.isInteger(N.cols) || N.cols < 1 || N.cols > 12) || N.rows !== void 0 && (!Number.isInteger(N.rows) || N.rows < 1 || N.rows > 8) || N.entityId !== void 0 && typeof N.entityId != "string" || N.enabled !== void 0 && typeof N.enabled != "boolean" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display) || N.size !== void 0 && (!je(N.size) || N.size < 0.5 || N.size > 3))
          throw Error("Ungültiges Gebäudeelement");
        v.add(N.id);
      }
    }
    const p = /* @__PURE__ */ new Set();
    for (const v of f.ports) {
      if (!v || typeof v.id != "string" || p.has(v.id) || !je(v.height) || v.height < 0 || v.height > 100 || !["left", "right", "top", "bottom"].includes(v.side) || !["thermal", "electric"].includes(v.medium) || !["supply", "return", "neutral"].includes(v.role) || typeof v.label != "string") throw Error("Ungültiger Anschluss");
      p.add(v.id);
    }
    const w = /* @__PURE__ */ new Set();
    for (const v of f.temperatures) {
      if (!v || typeof v.id != "string" || w.has(v.id) || !je(v.height) || v.height < 0 || v.height > 100 || typeof v.entityId != "string" || typeof v.label != "string" || v.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(v.display)) throw Error("Ungültiger Temperatursensor");
      w.add(v.id);
    }
  }
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const p of h.freeLines) {
      if (!p || typeof p.id != "string" || f.has(p.id) || typeof p.name != "string" || !Array.isArray(p.points) || p.points.length < 2 || p.points.length > 40 || p.points.some((w) => !je(w == null ? void 0 : w.x) || !je(w == null ? void 0 : w.y)) || typeof p.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(p.color) || !je(p.width) || p.width < 1 || p.width > 24 || p.glow !== void 0 && typeof p.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(p.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !je(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const p = /* @__PURE__ */ new Set();
    for (const w of f.widgets) {
      if (!w || typeof w.id != "string" || p.has(w.id) || !["device", "sensor", "text", "clock"].includes(w.kind) || typeof w.title != "string" || w.title.length > 100 || w.deviceId !== void 0 && typeof w.deviceId != "string" || w.entityId !== void 0 && typeof w.entityId != "string" || w.text !== void 0 && (typeof w.text != "string" || w.text.length > 400) || w.enabled !== void 0 && typeof w.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      p.add(w.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const p = h.devices.find((w) => w.id === f.parentId);
      if (!p || p.type !== "gebaude" || p.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const r = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const p = Es(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), w = Es(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || r.has(f.id) || f.fromId === f.toId || !p || !w || !sp(p, w) || !["thermal", "electric"].includes(f.medium) || f.medium !== p.medium || !["supply", "return", "neutral"].includes(f.role) || !je(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    r.add(f.id);
    for (const v of f.waypoints) if (!je(v == null ? void 0 : v.x) || !je(v == null ? void 0 : v.y)) throw Error("Ungültiger Wegpunkt");
    for (const v of f.sensors) if (!v || typeof v.id != "string" || !je(v.position) || v.position < 0 || v.position > 1 || typeof v.entityId != "string" || typeof v.label != "string" || v.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(v.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function Ig(o, h) {
  const x = o.devices.find((B) => B.id === h.fromId), r = o.devices.find((B) => B.id === h.toId), f = x == null ? void 0 : x.ports.find((B) => B.id === h.fromPort), p = r == null ? void 0 : r.ports.find((B) => B.id === h.toPort);
  if (!x || !r || !f || !p) return [];
  const w = qn(x, f), v = qn(r, p);
  if (h.waypoints.length) return [w, ...h.waypoints, v];
  const N = (w.x + v.x) / 2;
  return [w, { x: N, y: w.y }, { x: N, y: v.y }, v];
}
function k0(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const x = o.slice(1).map((p, w) => Math.hypot(p.x - o[w].x, p.y - o[w].y)), r = x.reduce((p, w) => p + w, 0);
  if (r < 1e-3) return o[0];
  let f = r * Math.max(0, Math.min(1, h));
  for (let p = 0; p < x.length; p++) {
    if (f <= x[p]) {
      const w = x[p] ? f / x[p] : 0;
      return { x: o[p].x + (o[p + 1].x - o[p].x) * w, y: o[p].y + (o[p + 1].y - o[p].y) * w };
    }
    f -= x[p];
  }
  return o[o.length - 1];
}
function Ba(o, h) {
  var f;
  const x = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!x || x === "unknown" || x === "unavailable") return null;
  const r = Number(x);
  return Number.isFinite(r) ? r : null;
}
function mn(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Gi({ entityId: o, label: h, display: x = "value", hass: r, onOpen: f, insideTank: p = !1 }) {
  var K, xt, vt;
  const [w, v] = Bt.useState([]);
  if (Bt.useEffect(() => {
    const $ = r == null ? void 0 : r.callApi;
    if (x !== "chart" || !o || !$) return;
    let ft = !1;
    return (async () => {
      try {
        const Dt = /* @__PURE__ */ new Date(), Kt = new Date(Dt.getTime() - 6 * 36e5), Ht = "history/period/" + encodeURIComponent(Kt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Dt.toISOString()) + "&minimal_response&no_attributes", yt = await $("GET", Ht), ut = ((yt == null ? void 0 : yt[0]) || []).map((gt) => Number(gt.state)).filter(Number.isFinite);
        ft || v(ut.filter((gt, Wt) => Wt % Math.max(1, Math.floor(ut.length / 30)) === 0).slice(-32));
      } catch {
        ft || v([]);
      }
    })(), () => {
      ft = !0;
    };
  }, [x, o, r == null ? void 0 : r.callApi]), x === "hidden") return null;
  const N = (K = r == null ? void 0 : r.states) == null ? void 0 : K[o], B = N && !["unknown", "unavailable"].includes(N.state) ? N.state + (((xt = N.attributes) == null ? void 0 : xt.unit_of_measurement) || "") : "–", D = Ba(r == null ? void 0 : r.states, o), j = D === null ? "#9fb5c7" : mn(D), U = h || ((vt = N == null ? void 0 : N.attributes) == null ? void 0 : vt.friendly_name) || o;
  if (x === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: ($) => {
    $.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": U, children: [
    /* @__PURE__ */ u.jsx("circle", { r: p ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: p ? 3 : 5, fill: j })
  ] });
  if (x === "chart") {
    const $ = w.length ? Math.min(...w) : 0, ft = w.length ? Math.max(...w) : 1, jt = w.map((Dt, Kt) => `${-39 + (w.length === 1 ? 0 : Kt / (w.length - 1)) * 78},${-1 - (Dt - $) / (ft - $ || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (Dt) => {
      Dt.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": U, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      jt && /* @__PURE__ */ u.jsx("polyline", { points: jt, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: B })
    ] });
  }
  return p ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: ($) => {
    $.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": U, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: B })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: ($) => {
    $.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": U, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: j }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: B }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: U.length > 14 ? U.slice(0, 13) + "…" : U })
  ] });
}
const zl = 1100, El = 710, Se = (o, h, x) => Math.max(h, Math.min(x, o));
function B0({ device: o, index: h, states: x, hass: r, onOpenSensor: f }) {
  const p = "es-gradient-" + h, w = o.temperatures.map((B) => ({ height: B.height, value: Ba(x, B.entityId), id: B.id, label: B.label })).sort((B, D) => B.height - D.height), v = w.filter((B) => B.value !== null), N = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: p, x1: "0", x2: "0", y1: "0", y2: "1", children: v.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : v.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: mn(v[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: mn(v[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        v[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: mn(v[0].value) }),
        v.map((B) => /* @__PURE__ */ u.jsx("stop", { offset: B.height + "%", stopColor: mn(B.value) }, B.id)),
        v[v.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: mn(v[v.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: N, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: N - 8, rx: "4", fill: "url(#" + p + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + N, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    w.map((B) => {
      var D, j;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + B.height / 100 * (N - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ u.jsx(Gi, { entityId: ((D = o.temperatures.find((U) => U.id === B.id)) == null ? void 0 : D.entityId) || "", label: B.label, display: ((j = o.temperatures.find((U) => U.id === B.id)) == null ? void 0 : j.display) || "value", hass: r, insideTank: !0, onOpen: () => {
          var U;
          return f == null ? void 0 : f({ entityId: ((U = o.temperatures.find((K) => K.id === B.id)) == null ? void 0 : U.entityId) || "", label: o.name + " · " + B.label });
        } }) })
      ] }, B.id);
    })
  ] });
}
function G0({ device: o, states: h, index: x, hass: r, onOpenSensor: f, editing: p = !1 }) {
  var B, D, j, U, K, xt, vt;
  const w = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", v = o.type === "gebaude" || o.type === "wohnhaus", N = Ba(h, o.entityId || "");
  if (v && o.type === "gebaude") return /* @__PURE__ */ u.jsx(zs, { device: o });
  if (v && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (B = o.houseImages) != null && B.day || (D = o.houseImages) != null && D.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(zs, { device: { ...o, width: 370, height: 280 } }) }),
    p && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const $ = o.entityId ? (j = h == null ? void 0 : h[o.entityId]) == null ? void 0 : j.state : void 0, ft = $ && !["unknown", "unavailable"].includes($) ? $ : "–", jt = N === null ? ft || "–" : N.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: N === null ? "#9db4c5" : mn(N) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: jt }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { width: o.width, height: o.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    w ? /* @__PURE__ */ u.jsx(B0, { device: o, states: h, index: x, hass: r, onOpenSensor: f }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ u.jsx(zs, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((K = (U = r == null ? void 0 : r.states) == null ? void 0 : U[o.entityId || ""]) == null ? void 0 : K.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((vt = (xt = r == null ? void 0 : r.states) == null ? void 0 : xt[o.entityId || ""]) == null ? void 0 : vt.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9})`, children: /* @__PURE__ */ u.jsx(Gi, { entityId: o.entityId, label: o.name, display: o.display, hass: r, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function op({
  plant: o,
  states: h,
  hass: x,
  onOpenSensor: r,
  onOpenDevice: f,
  editing: p = !1,
  selectedDevice: w,
  selectedLine: v,
  onPickDevice: N,
  onPickPort: B,
  onConnectPorts: D,
  portEditing: j = !1,
  onMovePort: U,
  onPickLine: K,
  onPickLineSensor: xt,
  onMoveDevice: vt,
  onAssignParent: $,
  onResizeDevice: ft,
  onMoveWaypoint: jt,
  onAddWaypoint: Dt,
  onMoveHouseAddon: Kt,
  onPickHouseAddon: Ht,
  onPickFreeLine: yt,
  selectedFreeLine: ut,
  onMoveFreePoint: gt,
  drawing: Wt = !1,
  drawingPoints: at = [],
  onDrawPoint: Mt,
  onDrawStroke: Gt
}) {
  const Yt = Ct.useRef(null), te = Ct.useRef(null), Zt = Ct.useRef(null), [G, lt] = Ct.useState([]), [et, At] = Ct.useState(null), ht = Bt.useMemo(() => {
    if (p || !o.devices.length) return `0 0 ${zl} ${El}`;
    const z = [], M = [];
    for (const ee of o.devices)
      z.push(ee.x, ee.x + ee.width), M.push(ee.y, ee.y + ee.height);
    for (const ee of o.lines)
      for (const Je of Ig(o, ee))
        z.push(Je.x), M.push(Je.y);
    for (const ee of o.freeLines || [])
      for (const Je of ee.points)
        z.push(Je.x), M.push(Je.y);
    if (!z.length) return `0 0 ${zl} ${El}`;
    const q = Math.min(...z), J = Math.max(...z), Q = Math.min(...M), Z = Math.max(...M), P = Math.max(300, J - q), Tt = Math.max(240, Z - Q), ze = Math.max(45, P * 0.11), he = Math.max(44, Tt * 0.14);
    return `${q - ze} ${Q - he} ${P + ze * 2} ${Tt + he * 2}`;
  }, [p, o]);
  function Jt(z) {
    var Q;
    const M = (Q = Yt.current) == null ? void 0 : Q.getScreenCTM();
    if (!M || !Yt.current) return null;
    const q = Yt.current.createSVGPoint();
    q.x = z.clientX, q.y = z.clientY;
    const J = q.matrixTransform(M.inverse());
    return { x: J.x, y: J.y };
  }
  function Be(z) {
    if (!Wt || z.button !== 0) return;
    const M = Jt(z);
    if (!M) return;
    z.stopPropagation();
    const q = { x: Math.round(Se(M.x, 0, zl)), y: Math.round(Se(M.y, 0, El)) };
    Zt.current = { start: q, points: [q], moved: !1 }, lt([q]), z.currentTarget.setPointerCapture(z.pointerId);
  }
  function Oe(z) {
    const M = Zt.current;
    if (!Wt || !M) return;
    const q = Jt(z);
    if (!q) return;
    const J = { x: Math.round(Se(q.x, 0, zl)), y: Math.round(Se(q.y, 0, El)) };
    Math.hypot(J.x - M.start.x, J.y - M.start.y) > 8 && (M.moved = !0);
    const Q = M.points[M.points.length - 1];
    Math.hypot(J.x - Q.x, J.y - Q.y) >= 12 && M.points.length < 40 && (M.points.push(J), lt([...M.points]));
  }
  function b(z) {
    const M = Zt.current;
    if (!M) return;
    z.stopPropagation(), z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId), Zt.current = null, lt([]);
    const q = Jt(z), J = q ? { x: Math.round(Se(q.x, 0, zl)), y: Math.round(Se(q.y, 0, El)) } : M.start;
    if (M.moved) {
      const Q = M.points[M.points.length - 1];
      Math.hypot(J.x - Q.x, J.y - Q.y) >= 3 && M.points.length < 40 && M.points.push(J), M.points.length >= 2 && (Gt == null || Gt(M.points));
    } else
      Mt == null || Mt(M.start);
  }
  function k(z, M, q, J) {
    var Tt;
    if (!p) return;
    z.stopPropagation();
    const Q = Jt(z);
    if (!Q) return;
    const Z = o.devices.find((ze) => ze.id === M), P = o.lines.find((ze) => ze.id === M);
    q === "device" && (N == null || N(M)), te.current = {
      type: q,
      id: M,
      index: J,
      start: Q,
      origin: q === "waypoint" ? (P == null ? void 0 : P.waypoints[J || 0]) || Q : { x: (Z == null ? void 0 : Z.x) || 0, y: (Z == null ? void 0 : Z.y) || 0 },
      width: Z == null ? void 0 : Z.width,
      height: Z == null ? void 0 : Z.height
    }, (Tt = Yt.current) == null || Tt.setPointerCapture(z.pointerId);
  }
  function F(z, M, q) {
    var Z, P;
    if (!p) return;
    const J = (Z = M.houseAddons) == null ? void 0 : Z.find((Tt) => Tt.id === q);
    if (!J) return;
    z.stopPropagation();
    const Q = Jt(z);
    Q && (N == null || N(M.id), Ht == null || Ht(M.id, q), te.current = { type: "addon", id: M.id, addonId: q, start: Q, origin: { x: J.x, y: J.y } }, (P = Yt.current) == null || P.setPointerCapture(z.pointerId));
  }
  function H(z, M, q) {
    var Z, P;
    if (!p) return;
    z.stopPropagation();
    const J = Jt(z), Q = (Z = o.freeLines) == null ? void 0 : Z.find((Tt) => Tt.id === M);
    !J || !Q || (yt == null || yt(M), te.current = { type: "free-point", id: M, index: q, start: J, origin: Q.points[q] }, (P = Yt.current) == null || P.setPointerCapture(z.pointerId));
  }
  function nt(z, M, q) {
    var Z;
    if (!p) return;
    z.stopPropagation();
    const J = Jt(z);
    if (!J) return;
    const Q = j && w === M.id;
    te.current = { type: Q ? "port-adjust" : "port", id: M.id, portId: q.id, start: J, origin: J }, Q || At({ from: qn(M, q), to: J }), (Z = Yt.current) == null || Z.setPointerCapture(z.pointerId);
  }
  function ot(z, M) {
    const q = Jt(z);
    let J = !1;
    if (q && M.portId)
      for (const Q of o.devices) {
        for (const Z of Q.ports) {
          const P = qn(Q, Z);
          if (Q.id !== M.id && Math.hypot(q.x - P.x, q.y - P.y) < 19) {
            D == null || D(M.id, M.portId, Q.id, Z.id), J = !0;
            break;
          }
        }
        if (J) break;
      }
    !J && M.portId && Math.hypot(((q == null ? void 0 : q.x) || 0) - M.start.x, ((q == null ? void 0 : q.y) || 0) - M.start.y) < 14 && (B == null || B(M.id, M.portId)), At(null);
  }
  function it(z) {
    const M = te.current, q = Jt(z);
    if (!M || !q) return;
    if (M.type === "port") {
      At((Z) => Z ? { ...Z, to: q } : null);
      return;
    }
    if (M.type === "port-adjust" && M.portId) {
      const Z = o.devices.find((he) => he.id === M.id);
      if (!Z) return;
      const P = [
        { side: "left", v: Math.abs(q.x - Z.x) },
        { side: "right", v: Math.abs(q.x - (Z.x + Z.width)) },
        { side: "top", v: Math.abs(q.y - Z.y) },
        { side: "bottom", v: Math.abs(q.y - (Z.y + Z.height)) }
      ];
      P.sort((he, ee) => he.v - ee.v);
      const Tt = P[0].side, ze = Tt === "left" || Tt === "right" ? (q.y - Z.y) / Z.height : (q.x - Z.x) / Z.width;
      U == null || U(Z.id, M.portId, Tt, Math.round(Se(ze * 100, 0, 100)));
      return;
    }
    const J = q.x - M.start.x, Q = q.y - M.start.y;
    if (M.type === "addon" && M.addonId) {
      const Z = o.devices.find((P) => P.id === M.id);
      Z && (Kt == null || Kt(
        Z.id,
        M.addonId,
        Math.round(Se(M.origin.x + J / Z.width * 100, 0, 100)),
        Math.round(Se(M.origin.y + Q / Math.max(1, Z.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (M.type === "free-point" && M.index !== void 0) {
      gt == null || gt(M.id, M.index, { x: Math.round(Se(M.origin.x + J, 0, zl)), y: Math.round(Se(M.origin.y + Q, 0, El)) });
      return;
    }
    M.type === "device" && (vt == null || vt(M.id, Se(M.origin.x + J, 0, zl - 60), Se(M.origin.y + Q, 0, El - 60))), M.type === "resize" && (ft == null || ft(M.id, Se((M.width || 120) + J, 65, 850), Se((M.height || 130) + Q, 70, 650))), M.type === "waypoint" && M.index !== void 0 && (jt == null || jt(M.id, M.index, { x: Se(M.origin.x + J, 0, zl), y: Se(M.origin.y + Q, 0, El) }));
  }
  function Y(z) {
    var M, q;
    if (((M = te.current) == null ? void 0 : M.type) === "port" && ot(z, te.current), ((q = te.current) == null ? void 0 : q.type) === "device") {
      const J = o.devices.find((Q) => {
        var Z;
        return Q.id === ((Z = te.current) == null ? void 0 : Z.id);
      });
      if (J && J.type !== "gebaude") {
        const Q = J.x + J.width / 2, Z = J.y + J.height / 2, P = [...o.devices].reverse().find((Tt) => Tt.type === "gebaude" && Q > Tt.x + 12 && Q < Tt.x + Tt.width - 12 && Z > Tt.y + 30 && Z < Tt.y + Tt.height - 12);
        $ == null || $(J.id, P == null ? void 0 : P.id);
      }
    }
    te.current = null, z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: Yt,
      viewBox: ht,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (p ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: it,
      onPointerUp: Y,
      onPointerCancel: Y,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) })
        ] }),
        p && /* @__PURE__ */ u.jsx("rect", { width: zl, height: El, fill: "url(#es-studio-grid)" }),
        et && /* @__PURE__ */ u.jsx("path", { d: `M${et.from.x} ${et.from.y} L${et.to.x} ${et.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((z, M) => (z.type === "gebaude" ? -1 : 0) - (M.type === "gebaude" ? -1 : 0)).map((z, M) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${z.x},${z.y})`, className: p ? "es-studio-object-edit" : "es-studio-object-view", onClick: (q) => {
          p || (q.stopPropagation(), f == null || f(z.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: z.width + 6, height: z.height + 6, rx: "14", fill: "none", stroke: w === z.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ u.jsx(G0, { device: z, states: h, index: M, hass: x, editing: p, onOpenSensor: p ? void 0 : r }),
          p && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: z.width, height: z.type === "gebaude" ? 87 : (z.type === "wohnhaus", z.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (q) => k(q, z.id, "device") }),
          p && z.ports.map((q) => {
            const J = qn(z, q);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${J.x - z.x},${J.y - z.y})`, className: "es-studio-port", style: { cursor: j && w === z.id ? "move" : "crosshair" }, onPointerDown: (Q) => nt(Q, z, q), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: q.medium === "electric" ? "#e1ba72" : q.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, q.id);
          }),
          p && w === z.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (q) => k(q, z.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: z.width - 14, y: z.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${z.width - 9} ${z.height + 2}l11 -11 M${z.width - 2} ${z.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, z.id)),
        o.lines.map((z) => {
          const M = Ig(o, z);
          if (M.length < 2) return null;
          const q = M.map((Q) => `${Q.x},${Q.y}`).join(" "), J = z.medium === "electric" ? "#69d6fc" : z.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: p ? "es-studio-line-edit" : "", children: [
            p && /* @__PURE__ */ u.jsx("polyline", { points: q, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, z.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (Q) => {
              Q.stopPropagation(), K == null || K(z.id);
            }, onDoubleClick: (Q) => {
              if (!Dt) return;
              const Z = Jt(Q);
              Z && Dt(z.id, Z);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: q, fill: "none", stroke: J, strokeWidth: z.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: q, fill: "none", stroke: J, strokeWidth: z.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            z.sensors.map((Q) => {
              const Z = k0(M, Q.position);
              return Ba(h, Q.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${Z.x},${Z.y})`, onPointerDown: (P) => {
                p && (P.stopPropagation(), K == null || K(z.id), xt == null || xt(z.id, Q.id));
              }, className: p ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Gi, { entityId: Q.entityId, label: Q.label, display: Q.display, hass: x, onOpen: () => r == null ? void 0 : r({ entityId: Q.entityId, label: Q.label, display: Q.display }) }) }, Q.id);
            }),
            p && v === z.id && z.waypoints.map((Q, Z) => /* @__PURE__ */ u.jsx("rect", { x: Q.x - 7, y: Q.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (P) => k(P, z.id, "waypoint", Z) }, Z))
          ] }, z.id);
        }),
        (o.freeLines || []).map((z) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((M) => M.x + "," + M.y).join(" "), stroke: z.color, strokeWidth: z.width * 3, strokeOpacity: z.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((M) => M.x + "," + M.y).join(" "), stroke: z.color, strokeWidth: z.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          p && /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((M) => M.x + "," + M.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (M) => {
            M.stopPropagation(), yt == null || yt(z.id);
          } }),
          p && z.points.map((M, q) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (J) => H(J, z.id, q), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: M.x, cy: M.y, r: ut === z.id ? 9 : 6, fill: z.color, stroke: "#152336", strokeWidth: "2" }) }, q))
        ] }, z.id)),
        o.devices.filter((z) => z.type === "wohnhaus").flatMap((z) => (z.houseAddons || []).filter((M) => M.enabled !== !1 && M.kind !== "pv").map((M) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${z.x + z.width * M.x / 100},${z.y + (z.height - 29) * M.y / 100})`,
            onPointerDown: (q) => F(q, z, M.id),
            onClick: (q) => {
              p || (q.stopPropagation(), M.entityId ? r == null || r({ entityId: M.entityId, label: M.label, display: M.display }) : f == null || f(z.id));
            },
            style: { cursor: p ? "move" : "pointer" },
            children: [
              M.kind === "sensor" ? /* @__PURE__ */ u.jsx(Gi, { entityId: M.entityId || "", label: M.label, display: M.display || "value", hass: x, onOpen: () => r == null ? void 0 : r({ entityId: M.entityId || "", label: M.label, display: M.display }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${M.size || 1})`, children: /* @__PURE__ */ u.jsx(A0, { addon: M }) }),
              M.kind !== "sensor" && M.entityId && !p && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Gi, { entityId: M.entityId, label: M.label, display: M.display || "dot", hass: x, onOpen: () => r == null ? void 0 : r({ entityId: M.entityId || "", label: M.label }) }) }),
              p && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          z.id + "-" + M.id
        ))),
        p && Wt && /* @__PURE__ */ u.jsxs("g", { children: [
          at.length > 0 && /* @__PURE__ */ u.jsx("polyline", { points: at.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          at.map((z, M) => /* @__PURE__ */ u.jsx("circle", { cx: z.x, cy: z.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, M)),
          G.length > 1 && /* @__PURE__ */ u.jsx("polyline", { points: G.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx(
            "rect",
            {
              x: "0",
              y: "0",
              width: zl,
              height: El,
              fill: "transparent",
              style: { cursor: "crosshair", touchAction: "none" },
              onPointerDown: Be,
              onPointerMove: Oe,
              onPointerUp: b,
              onPointerCancel: () => {
                Zt.current = null, lt([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function Y0({ plant: o, device: h, hass: x, onClose: r, onSensor: f }) {
  const p = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), w = o.lines.filter((N) => N.fromId === h.id || N.toId === h.id), v = [...h.temperatures].filter((N) => Ba(x == null ? void 0 : x.states, N.entityId) !== null).sort((N, B) => N.height - B.height);
  return /* @__PURE__ */ u.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ u.jsx("h2", { children: h.name }),
        /* @__PURE__ */ u.jsx("span", { children: h.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: r, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(ap, { size: 20 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: p ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: v.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : v.map((N) => /* @__PURE__ */ u.jsx("stop", { offset: N.height + "%", stopColor: mn(Ba(x == null ? void 0 : x.states, N.entityId)) }, N.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ u.jsx(zs, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(Qg, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((N) => N.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((N) => N.enabled !== !1).map((N) => N.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: N.entityId, label: h.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: Ss(x, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: N.kind === "pv" ? (N.cols || 4) * (N.rows || 2) + " Module" : "–" })
        ] }, N.id))
      ] }),
      p && h.volumeLiters !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ u.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ u.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ u.jsx("strong", { children: Ss(x, h.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(np, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((N) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: N.entityId, label: h.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: Ss(x, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(Qg, { size: 16 }),
        " Verbindungen (",
        w.length,
        ")"
      ] }),
      w.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      w.map((N) => {
        const B = o.devices.find((D) => D.id === (N.fromId === h.id ? N.toId : N.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.medium === "electric" ? "Strom" : N.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (B == null ? void 0 : B.name) || "Verbindung" })
        ] }, N.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const ws = (o, h) => {
  var r;
  const x = o == null ? void 0 : o[h];
  return x && !["unknown", "unavailable"].includes(x.state) ? x.state + ((r = x.attributes) != null && r.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "") : "—";
}, q0 = (o) => o === "wohnhaus" ? y0 : ["pv_anlage", "wechselrichter"].includes(o) ? S0 : o === "batteriespeicher" ? p0 : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? np : gr, V0 = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function cp({ d: o, title: h, states: x, onSelect: r }) {
  const f = q0(o.type), p = o.temperatures.find((w) => w.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => r(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? ws(x, o.entityId) : p ? ws(x, p.entityId) : "›" })
  ] });
}
function Z0({ w: o, plant: h, states: x, onSelect: r, onSensor: f, time: p }) {
  if (o.enabled === !1) return null;
  const w = h.devices.find((v) => v.id === o.deviceId);
  return o.kind === "device" && w ? /* @__PURE__ */ u.jsx(cp, { d: w, title: o.title || w.name, states: x, onSelect: r }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(lp, { size: 15 }),
    /* @__PURE__ */ u.jsx("span", { children: o.title || "Uhrzeit" }),
    /* @__PURE__ */ u.jsx("strong", { children: p })
  ] }) : o.kind === "text" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ u.jsx("strong", { children: o.title }),
    /* @__PURE__ */ u.jsx("p", { children: o.text || "Notiz" })
  ] }) : o.kind === "sensor" ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => o.entityId && f({ entityId: o.entityId, label: o.title }), children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(gr, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      o.title || o.entityId || "Sensor",
      /* @__PURE__ */ u.jsx("small", { children: o.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: ws(x, o.entityId || "") })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    o.title,
    ": Bitte Objekt auswählen."
  ] });
}
function X0({ plant: o, states: h, onSelect: x, onSensor: r, onClose: f }) {
  var j;
  const [p, w] = Bt.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Bt.useEffect(() => {
    const U = window.setInterval(() => w((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(U);
  }, []);
  const v = o.sidebar, N = o.devices.filter((U) => V0.includes(U.type)), B = o.devices.filter((U) => U.type === "wohnhaus"), D = (v == null ? void 0 : v.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (v == null ? void 0 : v.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(b0, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(m0, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    D && N.length === 0 && !((j = v == null ? void 0 : v.widgets) != null && j.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      D && N.map((U) => /* @__PURE__ */ u.jsx(cp, { d: U, states: h, onSelect: x }, U.id)),
      ((v == null ? void 0 : v.widgets) || []).map((U) => /* @__PURE__ */ u.jsx(Z0, { w: U, plant: o, states: h, onSelect: x, onSensor: r, time: p }, U.id))
    ] }),
    D && B.some((U) => (U.houseAddons || []).some((K) => K.enabled !== !1 && K.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      B.flatMap((U) => (U.houseAddons || []).filter((K) => K.enabled !== !1 && K.kind !== "pv").map((K) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => K.entityId ? r({ entityId: K.entityId, label: K.label }) : x(U.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          K.kind === "wallbox" ? "ϟ" : K.kind === "klima" ? "❄" : K.kind === "grid" ? "⌁" : "◉",
          " ",
          K.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: K.entityId ? ws(h, K.entityId) : "›" })
      ] }, K.id)))
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const ka = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, sr = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, or = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, cr = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, rr = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, js = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, $g = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function Fg({ value: o, min: h, max: x, onCommit: r }) {
  const [f, p] = Bt.useState(String(Math.round(o)));
  Bt.useEffect(() => p(String(Math.round(o))), [o]);
  const w = () => {
    const v = Number(f);
    Number.isFinite(v) ? r(Math.max(h, Math.min(x, v))) : p(String(Math.round(o)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: x,
      value: f,
      onChange: (v) => p(v.target.value),
      onBlur: w,
      onKeyDown: (v) => {
        v.key === "Enter" && v.currentTarget.blur();
      }
    }
  );
}
function Q0({ plant: o, states: h, onSave: x, onClose: r, forceSave: f = !1 }) {
  var Xn, Qn, Zi, Xi, Ee, Qi, Va, Za, xn, Ki, Xa;
  const [p, w] = Ct.useState(() => structuredClone(o)), [v, N] = Ct.useState(null), [B, D] = Ct.useState(null), [j, U] = Ct.useState(null), [K, xt] = Ct.useState(!1), [vt, $] = Ct.useState([]), [ft, jt] = Ct.useState(!1), [Dt, Kt] = Ct.useState(null), [Ht, yt] = Ct.useState(null), [ut, gt] = Ct.useState("all"), [Wt, at] = Ct.useState(""), [Mt, Gt] = Ct.useState(!1), [Yt, te] = Ct.useState(!1), [Zt, G] = Ct.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [lt, et] = Ct.useState(!0), [At, ht] = Ct.useState(!0), [Jt, Be] = Ct.useState(!1), [Oe, b] = Ct.useState(!1), k = Ct.useMemo(() => Object.entries(h || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [h]), F = Ct.useMemo(() => Yn.filter((d) => (ut === "all" || or(d.id, d.kind) === ut) && d.label.toLowerCase().includes(Wt.toLowerCase())), [ut, Wt]), H = p.devices.find((d) => d.id === v), nt = p.lines.find((d) => d.id === B), ot = (p.freeLines || []).find((d) => d.id === j), it = (d) => {
    w((y) => d(y)), Gt(!0);
  }, Y = (d) => {
    v && it((y) => ({ ...y, devices: y.devices.map((A) => A.id === v ? { ...A, ...d } : A) }));
  }, z = (d) => {
    B && it((y) => ({ ...y, lines: y.lines.map((A) => A.id === B ? { ...A, ...d } : A) }));
  }, M = (d) => {
    j && it((y) => ({ ...y, freeLines: (y.freeLines || []).map((A) => A.id === j ? { ...A, ...d } : A) }));
  }, q = (d) => it((y) => {
    var A, V, ct;
    return { ...y, sidebar: { width: ((A = y.sidebar) == null ? void 0 : A.width) || 205, widgets: ((V = y.sidebar) == null ? void 0 : V.widgets) || [], showAuto: ((ct = y.sidebar) == null ? void 0 : ct.showAuto) ?? !0, ...d } };
  }), J = (d, y) => {
    var A;
    return q({ widgets: (((A = p.sidebar) == null ? void 0 : A.widgets) || []).map((V) => V.id === d ? { ...V, ...y } : V) });
  }, Q = async (d, y) => {
    if (!(!H || H.type !== "wohnhaus")) {
      if (!y.type.startsWith("image/")) {
        G("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const A = URL.createObjectURL(y), V = new Image();
        try {
          V.src = A, await V.decode();
        } finally {
          URL.revokeObjectURL(A);
        }
        const ct = Math.min(1, 1600 / Math.max(V.naturalWidth, V.naturalHeight)), dt = document.createElement("canvas");
        dt.width = Math.round(V.naturalWidth * ct), dt.height = Math.round(V.naturalHeight * ct);
        const oe = dt.getContext("2d");
        if (!oe) throw Error("Canvas nicht verfügbar");
        oe.drawImage(V, 0, 0, dt.width, dt.height);
        const Ce = dt.toDataURL("image/jpeg", 0.84);
        if (Ce.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        Y({ houseImages: { ...H.houseImages, [d]: Ce } }), G((d === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (A) {
        G("Bild konnte nicht geladen werden: " + (A instanceof Error ? A.message : "Dateifehler"));
      }
    }
  }, Z = (d, y) => {
    if (!H) return;
    const A = H.ports.map((V) => V.id === d ? { ...V, ...y } : V);
    Y({ ports: A });
  }, P = (d, y) => {
    H && Y({ temperatures: H.temperatures.map((A) => A.id === d ? { ...A, ...y } : A) });
  }, Tt = (d) => {
    const y = p.devices.length, A = p.devices.find((dt) => dt.id === v && dt.type === "gebaude"), V = d !== "gebaude" && d !== "wohnhaus" ? A : void 0, ct = up(d, V ? V.x + 70 : 55 + y % 5 * 170, V ? V.y + 95 : 65 + Math.floor(y / 5) % 3 * 160);
    V && (ct.parentId = V.id), it((dt) => ({ ...dt, devices: [...dt.devices, ct] })), N(ct.id), D(null), U(null), jt(!1), ht(!0), G("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, ze = (d, y) => {
    if (!Ht) {
      yt({ device: d, port: y }), G("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const A = Wg(p, Ht.device, Ht.port, d, y);
      it((V) => ({ ...V, lines: [...V.lines, A] })), D(A.id), U(null), N(null), jt(!1), G("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (A) {
      G(A instanceof Error ? A.message : "Verbindung nicht möglich");
    }
    yt(null);
  }, he = async () => {
    te(!0);
    try {
      await x(Yi(p)), Gt(!1), r();
    } catch (d) {
      G("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      te(!1);
    }
  }, ee = () => {
    H ? (it((d) => ({ ...d, lines: d.lines.filter((y) => y.fromId !== H.id && y.toId !== H.id), devices: d.devices.filter((y) => y.id !== H.id).map((y) => y.parentId === H.id ? { ...y, parentId: void 0 } : y) })), N(null)) : nt ? (it((d) => ({ ...d, lines: d.lines.filter((y) => y.id !== nt.id) })), D(null)) : ot && (it((d) => ({ ...d, freeLines: (d.freeLines || []).filter((y) => y.id !== ot.id) })), U(null));
  }, Je = () => {
    const d = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }), y = URL.createObjectURL(d), A = document.createElement("a");
    A.href = y, A.download = "energy-studio-anlage.json", A.click(), setTimeout(() => URL.revokeObjectURL(y), 2e3);
  }, Gl = async (d) => {
    var A;
    const y = (A = d.currentTarget.files) == null ? void 0 : A[0];
    if (y) {
      try {
        const V = Yi(JSON.parse(await y.text()));
        w(V), Gt(!0), N(null), D(null), yt(null), G("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (V) {
        G(V instanceof Error ? V.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, Yl = (d, y) => {
    nt && z({ sensors: nt.sensors.map((A) => A.id === d ? { ...A, ...y } : A) });
  }, Vn = () => {
    var y;
    if (!H) return;
    const d = ((y = Yn.find((A) => A.id === H.type)) == null ? void 0 : y.kind) === "electric" ? "electric" : "thermal";
    Y({ ports: [...H.ports, { id: ka(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, Ga = (d) => {
    H && (Y({ ports: H.ports.filter((y) => y.id !== d) }), it((y) => ({ ...y, lines: y.lines.filter((A) => !(A.fromId === H.id && A.fromPort === d) && !(A.toId === H.id && A.toPort === d)) })));
  }, qi = (d, y, A, V) => {
    try {
      const ct = Wg(p, d, y, A, V);
      it((dt) => ({ ...dt, lines: [...dt.lines, ct] })), D(ct.id), N(null), yt(null), ht(!0), G("Verbindung erstellt");
    } catch (ct) {
      G(ct instanceof Error ? ct.message : "Verbindung nicht möglich");
    }
  }, dl = (d) => {
    xt(!1), $([]), D(d), U(null), N(null), jt(!1), ht(!0);
  }, Ya = (d) => {
    xt(!1), $([]), U(d), D(null), N(null), jt(!1), ht(!0);
  }, Zn = (d) => {
    if (d.length < 2) return;
    const y = d.slice(0, 40).map((V) => ({ x: Math.round(V.x), y: Math.round(V.y) })), A = { id: ka(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: y };
    it((V) => ({ ...V, freeLines: [...V.freeLines || [], A] })), U(A.id), D(null), N(null), xt(!1), $([]), ht(!0), G("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, Ts = () => {
    if (vt.length < 2) {
      G("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Zn(vt);
  }, Vi = () => {
    xt(!0), $([]), N(null), D(null), U(null), yt(null), jt(!1), G("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, qa = (d) => {
    xt(!1), $([]), N(d), D(null), U(null), jt(!1), ht(!0);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ u.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ u.jsxs("span", { className: "studio-toolbar-count", children: [
        p.devices.length,
        " Objekte · ",
        p.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => et((d) => !d), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => ht((d) => !d), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: ft ? "studio-active" : "", onClick: () => {
        jt(!0), N(null), D(null), U(null), ht(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Im Hausbild frei zeichnen", className: K ? "studio-active" : "", onClick: K ? () => {
        xt(!1), $([]), G("Zeichnen abgebrochen.");
      } : Vi, type: "button", children: K ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      K && /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-save", onClick: Ts, disabled: vt.length < 2, children: "✓ Leitung fertig" }),
      K && vt.length > 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => $((d) => d.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Je, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          Gl(d);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (w({ schema: 2, name: p.name, devices: [], lines: [] }), Gt(!0), N(null), D(null), yt(null), G("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: he, disabled: !Mt && !f || Yt, children: Yt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: r, children: "Schließen" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      lt && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: F.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Wt, onChange: (d) => at(d.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(sr).map(([d, y]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: ut === d ? "active" : "", onClick: () => gt(d), children: [
          d === "all" ? "▦" : cr[d],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: y })
        ] }, d)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (ut === "all" && !Wt ? Object.keys(sr).filter((d) => d !== "all") : ["results"]).map((d) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          d !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            cr[d],
            " ",
            sr[d]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: F.filter((y) => d === "results" || or(y.id, y.kind) === d).map((y) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => Tt(y.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: cr[or(y.id, y.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: y.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, y.id)) })
        ] }, d)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: p.name }),
          /* @__PURE__ */ u.jsx("span", { children: K ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : Ht ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          Ht && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            yt(null), G("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          op,
          {
            plant: p,
            states: h,
            editing: !0,
            selectedDevice: v,
            selectedLine: B,
            selectedFreeLine: j,
            drawing: K,
            drawingPoints: vt,
            onDrawPoint: (d) => $((y) => y.length < 40 ? [...y, d] : y),
            onDrawStroke: (d) => Zn(d),
            onPickFreeLine: Ya,
            onMoveFreePoint: (d, y, A) => it((V) => ({ ...V, freeLines: (V.freeLines || []).map((ct) => ct.id === d ? { ...ct, points: ct.points.map((dt, oe) => oe === y ? A : dt) } : ct) })),
            onPickHouseAddon: (d, y) => {
              N(d), Kt(y), jt(!1), ht(!0);
            },
            onMoveHouseAddon: (d, y, A, V) => it((ct) => ({ ...ct, devices: ct.devices.map((dt) => dt.id === d ? { ...dt, houseAddons: (dt.houseAddons || []).map((oe) => oe.id === y ? { ...oe, x: A, y: V } : oe) } : dt) })),
            onPickDevice: qa,
            onPickLine: dl,
            onPickPort: ze,
            onConnectPorts: qi,
            portEditing: Oe && !!v,
            onMovePort: (d, y, A, V) => it((ct) => ({ ...ct, devices: ct.devices.map((dt) => dt.id === d ? { ...dt, ports: dt.ports.map((oe) => oe.id === y ? { ...oe, side: A, height: V } : oe) } : dt) })),
            onPickLineSensor: (d, y) => {
              D(d), ht(!0);
            },
            onMoveDevice: (d, y, A) => it((V) => {
              const ct = V.devices.find((Ce) => Ce.id === d);
              if (!ct) return V;
              const dt = y - ct.x, oe = A - ct.y;
              return { ...V, devices: V.devices.map((Ce) => Ce.id === d ? { ...Ce, x: y, y: A } : ct.type === "gebaude" && Ce.parentId === d ? { ...Ce, x: Ce.x + dt, y: Ce.y + oe } : Ce) };
            }),
            onAssignParent: (d, y) => it((A) => ({ ...A, devices: A.devices.map((V) => V.id === d ? { ...V, parentId: y } : V) })),
            onResizeDevice: (d, y, A) => it((V) => ({ ...V, devices: V.devices.map((ct) => ct.id === d ? { ...ct, width: y, height: A } : ct) })),
            onMoveWaypoint: (d, y, A) => it((V) => ({ ...V, lines: V.lines.map((ct) => ct.id === d ? { ...ct, waypoints: ct.waypoints.map((dt, oe) => oe === y ? A : dt) } : ct) })),
            onAddWaypoint: (d, y) => it((A) => ({ ...A, lines: A.lines.map((V) => V.id === d ? { ...V, waypoints: [...V.waypoints, y] } : V) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: Zt })
      ] }),
      At && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: ft ? "Seitenleiste" : "Eigenschaften" }),
        ft ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((Xn = p.sidebar) == null ? void 0 : Xn.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((Qn = p.sidebar) == null ? void 0 : Qn.width) || 205, onChange: (d) => q({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Zi = p.sidebar) == null ? void 0 : Zi.showAuto) !== !1, onChange: (d) => q({ showAuto: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            q({ showAuto: !1, widgets: p.devices.filter((y) => d.includes(y.type)).map((y) => ({ id: ka(), kind: "device", title: y.name, deviceId: y.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var y;
            return q({ widgets: [...((y = p.sidebar) == null ? void 0 : y.widgets) || [], { id: ka(), kind: d, title: d === "device" ? "Gerät" : d === "sensor" ? "Livewert" : d === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            d === "device" ? "Gerät" : d === "sensor" ? "Sensor" : d === "clock" ? "Uhrzeit" : "Text"
          ] }, d)) }),
          (((Xi = p.sidebar) == null ? void 0 : Xi.widgets) || []).map((d, y) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                y + 1,
                ". ",
                d.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => q({ widgets: p.sidebar.widgets.filter((A) => A.id !== d.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (A) => J(d.id, { enabled: A.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: d.title, onChange: (A) => J(d.id, { title: A.target.value }) })
            ] }),
            d.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: d.deviceId || "", onChange: (A) => J(d.id, { deviceId: A.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                p.devices.map((A) => /* @__PURE__ */ u.jsx("option", { value: A.id, children: A.name }, A.id))
              ] })
            ] }),
            d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (A) => J(d.id, { entityId: A.target.value }) })
            ] }),
            d.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: d.text || "", maxLength: 400, onChange: (A) => J(d.id, { text: A.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: y === 0, onClick: () => {
                const A = [...p.sidebar.widgets];
                [A[y - 1], A[y]] = [A[y], A[y - 1]], q({ widgets: A });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: y === p.sidebar.widgets.length - 1, onClick: () => {
                const A = [...p.sidebar.widgets];
                [A[y], A[y + 1]] = [A[y + 1], A[y]], q({ widgets: A });
              }, children: "↓" })
            ] })
          ] }, d.id))
        ] }) : H ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Ee = Yn.find((d) => d.id === H.type)) == null ? void 0 : Ee.label }),
          H.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: H.parentId || "", onChange: (d) => Y({ parentId: d.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              p.devices.filter((d) => d.type === "gebaude").map((d) => /* @__PURE__ */ u.jsx("option", { value: d.id, children: d.name }, d.id))
            ] })
          ] }),
          H.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              p.devices.filter((d) => d.parentId === H.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => et(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          H.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var A;
                const y = (A = d.currentTarget.files) == null ? void 0 : A[0];
                y && Q("day", y), d.currentTarget.value = "";
              } })
            ] }),
            ((Qi = H.houseImages) == null ? void 0 : Qi.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Y({ houseImages: { ...H.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var A;
                const y = (A = d.currentTarget.files) == null ? void 0 : A[0];
                y && Q("night", y), d.currentTarget.value = "";
              } })
            ] }),
            ((Va = H.houseImages) == null ? void 0 : Va.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Y({ houseImages: { ...H.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Za = H.houseImages) == null ? void 0 : Za.mode) || "auto", onChange: (d) => Y({ houseImages: { ...H.houseImages, mode: d.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((xn = H.houseImages) == null ? void 0 : xn.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Ki = H.houseImages) == null ? void 0 : Ki.dayFrom) ?? 7, onChange: (d) => Y({ houseImages: { ...H.houseImages, dayFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Xa = H.houseImages) == null ? void 0 : Xa.nightFrom) ?? 19, onChange: (d) => Y({ houseImages: { ...H.houseImages, nightFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(rr).filter((d) => d !== "pv").map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => Y({ houseAddons: [...H.houseAddons || [], { id: ka(), kind: d, label: rr[d] + " " + ((H.houseAddons || []).filter((y) => y.kind === d).length + 1), x: d === "sensor" ? 45 : d === "wallbox" ? 79 : d === "klima" ? 65 : d === "grid" ? 10 : 65, y: d === "sensor" ? 48 : d === "wallbox" ? 70 : d === "klima" ? 74 : d === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              rr[d]
            ] }, d)) }),
            (H.houseAddons || []).map((d) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                Dt === d.id ? "◎ " : d.enabled === !1 ? "○ " : "● ",
                d.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, label: y.target.value } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, enabled: y.target.checked } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, x: Math.min(100, Math.max(0, Number(y.target.value) || 0)) } : A) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, y: Math.min(100, Math.max(0, Number(y.target.value) || 0)) } : A) }) })
                ] })
              ] }),
              d.kind !== "sensor" && d.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                d.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: d.size || 1, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, size: Number(y.target.value) } : A) }) })
              ] }),
              d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, display: y.target.value } : A) }), children: Object.entries(js).map(([y, A]) => /* @__PURE__ */ u.jsx("option", { value: y, children: A }, y)) })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, cols: Math.min(12, Math.max(1, Number(y.target.value) || 1)) } : A) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, rows: Math.min(8, Math.max(1, Number(y.target.value) || 1)) } : A) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (y) => Y({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, entityId: y.target.value } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => Y({ houseAddons: H.houseAddons.filter((y) => y.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: H.name, onChange: (d) => Y({ name: d.target.value }) })
          ] }),
          H.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: H.display || "value", onChange: (d) => Y({ display: d.target.value }), children: Object.entries(js).map(([d, y]) => /* @__PURE__ */ u.jsx("option", { value: d, children: y }, d)) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(Fg, { value: H.width, min: 65, max: 800, onCommit: (d) => Y({ width: d }) }, H.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(Fg, { value: H.height, min: 70, max: 650, onCommit: (d) => Y({ height: d }) }, H.id + "-h")
            ] })
          ] }),
          $g(H.type) && /* @__PURE__ */ u.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: H.volumeLiters || 0, onChange: (d) => Y({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(H.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: H.showStatus !== !1, onChange: (d) => Y({ showStatus: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: H.entityId || "", onChange: (d) => Y({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (Oe ? " active" : ""), onClick: () => b((d) => !d), children: [
            "◎ Anschlüsse (",
            H.ports.length,
            ") ",
            Oe ? "· Ziehen aktiv" : "⌄"
          ] }),
          Oe && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            H.ports.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Ga(d.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (y) => Z(d.id, { label: y.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: d.role, disabled: d.medium === "electric", onChange: (y) => Z(d.id, { role: y.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ u.jsxs("select", { value: d.side, onChange: (y) => Z(d.id, { side: y.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ u.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ u.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ u.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position ",
                d.height,
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (y) => Z(d.id, { height: Number(y.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: Vn, children: "＋ Anschluss" })
          ] }),
          $g(H.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              H.temperatures.length,
              ")"
            ] }),
            H.temperatures.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Y({ temperatures: H.temperatures.filter((y) => y.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (y) => P(d.id, { label: y.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: d.entityId, onChange: (y) => P(d.id, { entityId: y.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (y) => P(d.id, { display: y.target.value }), children: Object.entries(js).map(([y, A]) => /* @__PURE__ */ u.jsx("option", { value: y, children: A }, y)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (y) => P(d.id, { height: Number(y.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Y({ temperatures: [...H.temperatures, { id: ka(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: ee, children: "✕ Löschen" })
        ] }) : ot ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: ot.name, onChange: (d) => M({ name: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: ot.color, onChange: (d) => M({ color: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            ot.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: ot.width, onChange: (d) => M({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ot.glow !== !1, onChange: (d) => M({ glow: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => M({ points: [...ot.points, { x: Math.round(ot.points.at(-1).x + 40), y: Math.round(ot.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          ot.points.map((d, y) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              y + 1,
              " (",
              Math.round(d.x),
              " / ",
              Math.round(d.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: ot.points.length <= 2, onClick: () => M({ points: ot.points.filter((A, V) => V !== y) }), children: "×" })
          ] }) }, y)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: ee, children: "Leitung entfernen" })
        ] }) : nt ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            nt.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          nt.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: nt.role, onChange: (d) => z({ role: d.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            nt.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: nt.width, onChange: (d) => z({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = p.devices.find((A) => A.id === nt.fromId), y = p.devices.find((A) => A.id === nt.toId);
            z({ waypoints: [...nt.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((y == null ? void 0 : y.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((y == null ? void 0 : y.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          nt.waypoints.map((d, y) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              y + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ waypoints: nt.waypoints.filter((A, V) => V !== y) }), children: "×" })
          ] }, y)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              nt.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z(L0(nt)), children: "＋ Sensor an Leitung" }),
            nt.sensors.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ sensors: nt.sensors.filter((y) => y.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (y) => Yl(d.id, { label: y.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (y) => Yl(d.id, { entityId: y.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (y) => Yl(d.id, { display: y.target.value }), children: Object.entries(js).map(([y, A]) => /* @__PURE__ */ u.jsx("option", { value: y, children: A }, y)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (y) => Yl(d.id, { position: Number(y.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: ee, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: k.map(([d, y]) => {
          var A;
          return /* @__PURE__ */ u.jsx("option", { value: d, label: ((A = y.attributes) == null ? void 0 : A.friendly_name) || d }, d);
        }) }),
        Jt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => Be((d) => !d), children: Jt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const rp = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}", K0 = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}';
function fr(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function J0(o) {
  try {
    if (o.plant) {
      const h = U0(o.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((r) => {
        var p;
        const f = ip.devices.find((w) => w.id === r.id);
        return f && f.type === r.type && f.name === r.name && f.x === r.x && f.y === r.y && !((p = r.bindings) != null && p.primary);
      }) ? structuredClone(dr) : R0(h);
    }
  } catch {
  }
  return structuredClone(dr);
}
function Pg(o) {
  try {
    const h = localStorage.getItem(fr(o));
    if (h) {
      const x = Yi(JSON.parse(h));
      return x.devices.length === 7 && x.lines.length === 5 && x.devices.every((f) => {
        const p = ip.devices.find((w) => w.id === f.id);
        return p && p.name === f.name && p.x === f.x && p.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((w) => !w.entityId);
      }) ? structuredClone(dr) : x;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return J0(o);
}
function tp(o, h) {
  var r, f;
  if (!h) return "–";
  const x = (r = o == null ? void 0 : o.states) == null ? void 0 : r[h];
  return !x || ["unknown", "unavailable"].includes(x.state) ? "–" : x.state + ((f = x.attributes) != null && f.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
}
function W0({ config: o, hass: h }) {
  var Wt;
  const [x, r] = Bt.useState(null), [f, p] = Bt.useState(null), w = Bt.useRef(null), [v, N] = Bt.useState(() => Pg(o)), [B, D] = Bt.useState(!1), [j, U] = Bt.useState(!0), [K, xt] = Bt.useState(""), [vt, $] = Bt.useState("loading"), [ft, jt] = Bt.useState(!1), Dt = Bt.useRef(0), Kt = Bt.useRef(null), Ht = o.project_id || "main";
  Bt.useEffect(() => {
    let at = !0;
    const Mt = Pg(o);
    N(Mt), $("loading"), jt(!1), Dt.current = 0;
    const Gt = h == null ? void 0 : h.callWS;
    if (!Gt) {
      $("local");
      return;
    }
    return Gt({ type: "energy_studio/get_plant", project_id: Ht }).then((Yt) => {
      at && (Dt.current = Yt.revision, Yt.plant && N(Yi(Yt.plant)), jt(!Yt.plant && Mt.devices.length > 0), $("connected"), !Yt.plant && Mt.devices.length > 0 ? xt("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : xt(""));
    }).catch(() => {
      at && ($("local"), xt("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      at = !1;
    };
  }, [Ht, h == null ? void 0 : h.callWS]), Bt.useEffect(() => {
    const at = Kt.current;
    at && (B && !at.open && at.showModal(), !B && at.open && at.close());
  }, [B]), Bt.useEffect(() => {
    const at = w.current;
    at && (f && !at.open && at.showModal(), !f && at.open && at.close());
  }, [f]);
  const yt = v, ut = async (at) => {
    const Mt = Yi(at), Gt = h == null ? void 0 : h.callWS;
    if (Gt && vt === "connected") {
      const Yt = await Gt({
        type: "energy_studio/save_plant",
        project_id: Ht,
        plant: Mt,
        revision: Dt.current
      });
      Dt.current = Yt.revision, N(Mt), jt(!1);
      try {
        localStorage.setItem(fr(o), JSON.stringify(Mt));
      } catch {
      }
      xt("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(fr(o), JSON.stringify(Mt)), N(Mt), xt("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, gt = ((Wt = h == null ? void 0 : h.user) == null ? void 0 : Wt.is_admin) !== !1;
  return Bt.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ u.jsx(gr, { size: 19 }),
        o.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ u.jsx("b", { children: "●" }),
          " ",
          h ? "Home Assistant" : "Vorschau"
        ] }),
        v.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => U((at) => !at), title: j ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ u.jsx(v0, { size: 15 }),
          /* @__PURE__ */ u.jsx("span", { children: "Übersicht" })
        ] }),
        gt && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => D(!0), children: [
          /* @__PURE__ */ u.jsx(j0, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + vt, children: vt === "connected" ? "● HA verbunden" : vt === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    v.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => D(!0), children: "Anlage erstellen" })
    ] }),
    v.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      j && /* @__PURE__ */ u.jsx(X0, { plant: v, states: h == null ? void 0 : h.states, onSelect: p, onSensor: r, onClose: () => U(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(op, { plant: yt, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: r, onOpenDevice: p }) }) })
    ] }),
    v.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: v.devices.map((at) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: at.name }),
      /* @__PURE__ */ u.jsx("small", { children: at.entityId ? tp(h, at.entityId) : at.temperatures.find((Mt) => Mt.entityId) ? tp(h, at.temperatures.find((Mt) => Mt.entityId).entityId) : "–" })
    ] }, at.id)) }),
    K && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: K }),
    /* @__PURE__ */ u.jsx("dialog", { ref: w, className: "es-object-dialog", onClose: () => p(null), onClick: (at) => {
      at.target === at.currentTarget && p(null);
    }, children: f && v.devices.find((at) => at.id === f) && /* @__PURE__ */ u.jsx(
      Y0,
      {
        plant: v,
        device: v.devices.find((at) => at.id === f),
        hass: h,
        onClose: () => p(null),
        onSensor: (at) => {
          p(null), r(at);
        }
      }
    ) }),
    x && /* @__PURE__ */ u.jsx(w0, { sensor: x, hass: h, onClose: () => r(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: Kt, className: "es-modal-dialog", onClose: () => D(!1), children: B && /* @__PURE__ */ u.jsx(Q0, { plant: v, states: h == null ? void 0 : h.states, forceSave: ft, onSave: ut, onClose: () => D(!1) }, Ht) })
  ] }));
}
class I0 extends HTMLElement {
  constructor() {
    super();
    La(this, "root");
    La(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    La(this, "homeAssistant");
    La(this, "container");
    const x = this.attachShadow({ mode: "open" }), r = document.createElement("style");
    r.textContent = rp + `
` + K0, x.append(r), this.container = document.createElement("div"), x.append(this.container), this.root = r0.createRoot(this.container);
  }
  setConfig(x) {
    if (!x || x.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...x }, this.render();
  }
  set hass(x) {
    this.homeAssistant = x, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ u.jsx(W0, { config: this.config, hass: this.homeAssistant }));
  }
  getCardSize() {
    return 6;
  }
  getLayoutOptions() {
    return { grid_columns: 12, grid_rows: 6, min_grid_columns: 4, min_grid_rows: 3 };
  }
  static getStubConfig() {
    return { type: "custom:energy-studio-card", title: "Energy Studio", project_id: "anlage_" + Math.random().toString(36).slice(2, 10) };
  }
  static getConfigElement() {
    return document.createElement("energy-studio-card-editor");
  }
}
class $0 extends HTMLElement {
  constructor() {
    super(...arguments);
    La(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(x) {
    this.config = { ...x }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(x) {
    this.config = { ...this.config, ...x }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const x = document.createElement("style");
    x.textContent = rp, this.append(x);
    const r = document.createElement("div");
    r.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", r.append(f);
    const p = (v, N, B, D) => {
      const j = document.createElement("label");
      j.textContent = v, r.append(j);
      const U = document.createElement("input");
      U.value = N, U.addEventListener("change", () => D(U.value)), r.append(U);
    };
    p("Titel", this.config.title || "Energy Studio", void 0, (v) => this.update({ title: v })), p("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (v) => this.update({ project_id: v }));
    const w = document.createElement("small");
    w.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", r.append(w), this.append(r);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", I0);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", $0);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
