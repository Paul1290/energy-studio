var R1 = Object.defineProperty;
var w1 = (s, m, E) => m in s ? R1(s, m, { enumerable: !0, configurable: !0, writable: !0, value: E }) : s[m] = E;
var xn = (s, m, E) => w1(s, typeof m != "symbol" ? m + "" : m, E);
function B1(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Cs = { exports: {} }, yu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var y0;
function q1() {
  if (y0) return yu;
  y0 = 1;
  var s = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function E(r, d, z) {
    var R = null;
    if (z !== void 0 && (R = "" + z), d.key !== void 0 && (R = "" + d.key), "key" in d) {
      z = {};
      for (var _ in d)
        _ !== "key" && (z[_] = d[_]);
    } else z = d;
    return d = z.ref, {
      $$typeof: s,
      type: r,
      key: R,
      ref: d !== void 0 ? d : null,
      props: z
    };
  }
  return yu.Fragment = m, yu.jsx = E, yu.jsxs = E, yu;
}
var Ds = { exports: {} }, nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var p0;
function Y1() {
  if (p0) return nt;
  p0 = 1;
  var s = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), z = Symbol.for("react.consumer"), R = Symbol.for("react.context"), _ = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), Y = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), B = Symbol.for("react.view_transition"), at = Symbol.iterator;
  function xt(g) {
    return g === null || typeof g != "object" ? null : (g = at && g[at] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var St = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, ut = {};
  function _t(g, w, W) {
    this.props = g, this.context = w, this.refs = ut, this.updater = W || St;
  }
  _t.prototype.isReactComponent = {}, _t.prototype.setState = function(g, w) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, w, "setState");
  }, _t.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function Tt() {
  }
  Tt.prototype = _t.prototype;
  function Ct(g, w, W) {
    this.props = g, this.context = w, this.refs = ut, this.updater = W || St;
  }
  var Ut = Ct.prototype = new Tt();
  Ut.constructor = Ct, I(Ut, _t.prototype), Ut.isPureReactComponent = !0;
  var it = Array.isArray;
  function et() {
  }
  var V = { H: null, A: null, T: null, S: null }, zt = Object.prototype.hasOwnProperty;
  function Ht(g, w, W) {
    var $ = W.ref;
    return {
      $$typeof: s,
      type: g,
      key: w,
      ref: $ !== void 0 ? $ : null,
      props: W
    };
  }
  function qt(g, w) {
    return Ht(g.type, w, g.props);
  }
  function ae(g) {
    return typeof g == "object" && g !== null && g.$$typeof === s;
  }
  function oe(g) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(W) {
      return w[W];
    });
  }
  var X = /\/+/g;
  function Z(g, w) {
    return typeof g == "object" && g !== null && g.key != null ? oe("" + g.key) : w.toString(36);
  }
  function A(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(et, et) : (g.status = "pending", g.then(
          function(w) {
            g.status === "pending" && (g.status = "fulfilled", g.value = w);
          },
          function(w) {
            g.status === "pending" && (g.status = "rejected", g.reason = w);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function C(g, w, W, $, yt) {
    var vt = typeof g;
    (vt === "undefined" || vt === "boolean") && (g = null);
    var dt = !1;
    if (g === null) dt = !0;
    else
      switch (vt) {
        case "bigint":
        case "string":
        case "number":
          dt = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case s:
            case m:
              dt = !0;
              break;
            case D:
              return dt = g._init, C(
                dt(g._payload),
                w,
                W,
                $,
                yt
              );
          }
      }
    if (dt)
      return yt = yt(g), dt = $ === "" ? "." + Z(g, 0) : $, it(yt) ? (W = "", dt != null && (W = dt.replace(X, "$&/") + "/"), C(yt, w, W, "", function(Je) {
        return Je;
      })) : yt != null && (ae(yt) && (yt = qt(
        yt,
        W + (yt.key == null || g && g.key === yt.key ? "" : ("" + yt.key).replace(
          X,
          "$&/"
        ) + "/") + dt
      )), w.push(yt)), 1;
    dt = 0;
    var k = $ === "" ? "." : $ + ":";
    if (it(g))
      for (var lt = 0; lt < g.length; lt++)
        $ = g[lt], vt = k + Z($, lt), dt += C(
          $,
          w,
          W,
          vt,
          yt
        );
    else if (lt = xt(g), typeof lt == "function")
      for (g = lt.call(g), lt = 0; !($ = g.next()).done; )
        $ = $.value, vt = k + Z($, lt++), dt += C(
          $,
          w,
          W,
          vt,
          yt
        );
    else if (vt === "object") {
      if (typeof g.then == "function")
        return C(
          A(g),
          w,
          W,
          $,
          yt
        );
      throw w = String(g), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return dt;
  }
  function U(g, w, W) {
    if (g == null) return g;
    var $ = [], yt = 0;
    return C(g, $, "", "", function(vt) {
      return w.call(W, vt, yt++);
    }), $;
  }
  function q(g) {
    if (g._status === -1) {
      var w = g._result, W = w();
      W.then(
        function($) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = $, W.status === void 0 && (W.status = "fulfilled", W.value = $));
        },
        function($) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = $, W.status === void 0 && (W.status = "rejected", W.reason = $));
        }
      ), g._status === -1 && (g._status = 0, g._result = W);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var J = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  };
  function gt(g) {
    var w = V.T, W = {};
    W.types = w !== null ? w.types : null, V.T = W;
    try {
      var $ = g(), yt = V.S;
      yt !== null && yt(W, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(et, J);
    } catch (vt) {
      J(vt);
    } finally {
      w !== null && W.types !== null && (w.types = W.types), V.T = w;
    }
  }
  function Jt(g) {
    var w = V.T;
    if (w !== null) {
      var W = w.types;
      W === null ? w.types = [g] : W.indexOf(g) === -1 && W.push(g);
    } else gt(Jt.bind(null, g));
  }
  var de = {
    map: U,
    forEach: function(g, w, W) {
      U(
        g,
        function() {
          w.apply(this, arguments);
        },
        W
      );
    },
    count: function(g) {
      var w = 0;
      return U(g, function() {
        w++;
      }), w;
    },
    toArray: function(g) {
      return U(g, function(w) {
        return w;
      }) || [];
    },
    only: function(g) {
      if (!ae(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return nt.Activity = x, nt.Children = de, nt.Component = _t, nt.Fragment = E, nt.Profiler = d, nt.PureComponent = Ct, nt.StrictMode = r, nt.Suspense = H, nt.ViewTransition = B, nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return V.H.useMemoCache(g);
    }
  }, nt.addTransitionType = Jt, nt.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, nt.cacheSignal = function() {
    return null;
  }, nt.cloneElement = function(g, w, W) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var $ = I({}, g.props), yt = g.key;
    if (w != null)
      for (vt in w.key !== void 0 && (yt = "" + w.key), w)
        !zt.call(w, vt) || vt === "key" || vt === "__self" || vt === "__source" || vt === "ref" && w.ref === void 0 || ($[vt] = w[vt]);
    var vt = arguments.length - 2;
    if (vt === 1) $.children = W;
    else if (1 < vt) {
      for (var dt = Array(vt), k = 0; k < vt; k++)
        dt[k] = arguments[k + 2];
      $.children = dt;
    }
    return Ht(g.type, yt, $);
  }, nt.createContext = function(g) {
    return g = {
      $$typeof: R,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: z,
      _context: g
    }, g;
  }, nt.createElement = function(g, w, W) {
    var $, yt = {}, vt = null;
    if (w != null)
      for ($ in w.key !== void 0 && (vt = "" + w.key), w)
        zt.call(w, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (yt[$] = w[$]);
    var dt = arguments.length - 2;
    if (dt === 1) yt.children = W;
    else if (1 < dt) {
      for (var k = Array(dt), lt = 0; lt < dt; lt++)
        k[lt] = arguments[lt + 2];
      yt.children = k;
    }
    if (g && g.defaultProps)
      for ($ in dt = g.defaultProps, dt)
        yt[$] === void 0 && (yt[$] = dt[$]);
    return Ht(g, vt, yt);
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(g) {
    return { $$typeof: _, render: g };
  }, nt.isValidElement = ae, nt.lazy = function(g) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: g },
      _init: q
    };
  }, nt.memo = function(g, w) {
    return {
      $$typeof: Y,
      type: g,
      compare: w === void 0 ? null : w
    };
  }, nt.startTransition = gt, nt.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, nt.use = function(g) {
    return V.H.use(g);
  }, nt.useActionState = function(g, w, W) {
    return V.H.useActionState(g, w, W);
  }, nt.useCallback = function(g, w) {
    return V.H.useCallback(g, w);
  }, nt.useContext = function(g) {
    return V.H.useContext(g);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(g, w) {
    return V.H.useDeferredValue(g, w);
  }, nt.useEffect = function(g, w) {
    return V.H.useEffect(g, w);
  }, nt.useEffectEvent = function(g) {
    return V.H.useEffectEvent(g);
  }, nt.useId = function() {
    return V.H.useId();
  }, nt.useImperativeHandle = function(g, w, W) {
    return V.H.useImperativeHandle(g, w, W);
  }, nt.useInsertionEffect = function(g, w) {
    return V.H.useInsertionEffect(g, w);
  }, nt.useLayoutEffect = function(g, w) {
    return V.H.useLayoutEffect(g, w);
  }, nt.useMemo = function(g, w) {
    return V.H.useMemo(g, w);
  }, nt.useOptimistic = function(g, w) {
    return V.H.useOptimistic(g, w);
  }, nt.useReducer = function(g, w, W) {
    return V.H.useReducer(g, w, W);
  }, nt.useRef = function(g) {
    return V.H.useRef(g);
  }, nt.useState = function(g) {
    return V.H.useState(g);
  }, nt.useSyncExternalStore = function(g, w, W) {
    return V.H.useSyncExternalStore(
      g,
      w,
      W
    );
  }, nt.useTransition = function() {
    return V.H.useTransition();
  }, nt.version = "19.3.1", nt;
}
var v0;
function Vs() {
  return v0 || (v0 = 1, Ds.exports = Y1()), Ds.exports;
}
var b0;
function L1() {
  return b0 || (b0 = 1, Cs.exports = q1()), Cs.exports;
}
var c = L1(), Lt = Vs();
const Vt = /* @__PURE__ */ B1(Lt);
var Us = { exports: {} }, pu = {}, Hs = { exports: {} }, Rs = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var x0;
function G1() {
  return x0 || (x0 = 1, (function(s) {
    function m(A, C) {
      var U = A.length;
      A.push(C);
      t: for (; 0 < U; ) {
        var q = U - 1 >>> 1, J = A[q];
        if (0 < d(J, C))
          A[q] = C, A[U] = J, U = q;
        else break t;
      }
    }
    function E(A) {
      return A.length === 0 ? null : A[0];
    }
    function r(A) {
      if (A.length === 0) return null;
      var C = A[0], U = A.pop();
      if (U !== C) {
        A[0] = U;
        t: for (var q = 0, J = A.length, gt = J >>> 1; q < gt; ) {
          var Jt = 2 * (q + 1) - 1, de = A[Jt], g = Jt + 1, w = A[g];
          if (0 > d(de, U))
            g < J && 0 > d(w, de) ? (A[q] = w, A[g] = U, q = g) : (A[q] = de, A[Jt] = U, q = Jt);
          else if (g < J && 0 > d(w, U))
            A[q] = w, A[g] = U, q = g;
          else break t;
        }
      }
      return C;
    }
    function d(A, C) {
      var U = A.sortIndex - C.sortIndex;
      return U !== 0 ? U : A.id - C.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var z = performance;
      s.unstable_now = function() {
        return z.now();
      };
    } else {
      var R = Date, _ = R.now();
      s.unstable_now = function() {
        return R.now() - _;
      };
    }
    var H = [], Y = [], D = 1, x = null, B = 3, at = !1, xt = !1, St = !1, I = !1, ut = typeof setTimeout == "function" ? setTimeout : null, _t = typeof clearTimeout == "function" ? clearTimeout : null, Tt = typeof setImmediate < "u" ? setImmediate : null;
    function Ct(A) {
      for (var C = E(Y); C !== null; ) {
        if (C.callback === null) r(Y);
        else if (C.startTime <= A)
          r(Y), C.sortIndex = C.expirationTime, m(H, C);
        else break;
        C = E(Y);
      }
    }
    function Ut(A) {
      if (St = !1, Ct(A), !xt)
        if (E(H) !== null)
          xt = !0, it || (it = !0, ae());
        else {
          var C = E(Y);
          C !== null && Z(Ut, C.startTime - A);
        }
    }
    var it = !1, et = -1, V = 5, zt = -1;
    function Ht() {
      return I ? !0 : !(s.unstable_now() - zt < V);
    }
    function qt() {
      if (I = !1, it) {
        var A = s.unstable_now();
        zt = A;
        var C = !0;
        try {
          t: {
            xt = !1, St && (St = !1, _t(et), et = -1), at = !0;
            var U = B;
            try {
              e: {
                for (Ct(A), x = E(H); x !== null && !(x.expirationTime > A && Ht()); ) {
                  var q = x.callback;
                  if (typeof q == "function") {
                    x.callback = null, B = x.priorityLevel;
                    var J = q(
                      x.expirationTime <= A
                    );
                    if (A = s.unstable_now(), typeof J == "function") {
                      x.callback = J, Ct(A), C = !0;
                      break e;
                    }
                    x === E(H) && r(H), Ct(A);
                  } else r(H);
                  x = E(H);
                }
                if (x !== null) C = !0;
                else {
                  var gt = E(Y);
                  gt !== null && Z(
                    Ut,
                    gt.startTime - A
                  ), C = !1;
                }
              }
              break t;
            } finally {
              x = null, B = U, at = !1;
            }
            C = void 0;
          }
        } finally {
          C ? ae() : it = !1;
        }
      }
    }
    var ae;
    if (typeof Tt == "function")
      ae = function() {
        Tt(qt);
      };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), X = oe.port2;
      oe.port1.onmessage = qt, ae = function() {
        X.postMessage(null);
      };
    } else
      ae = function() {
        ut(qt, 0);
      };
    function Z(A, C) {
      et = ut(function() {
        A(s.unstable_now());
      }, C);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, s.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < A ? Math.floor(1e3 / A) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, s.unstable_next = function(A) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var C = 3;
          break;
        default:
          C = B;
      }
      var U = B;
      B = C;
      try {
        return A();
      } finally {
        B = U;
      }
    }, s.unstable_requestPaint = function() {
      I = !0;
    }, s.unstable_runWithPriority = function(A, C) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var U = B;
      B = A;
      try {
        return C();
      } finally {
        B = U;
      }
    }, s.unstable_scheduleCallback = function(A, C, U) {
      var q = s.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? q + U : q) : U = q, A) {
        case 1:
          var J = -1;
          break;
        case 2:
          J = 250;
          break;
        case 5:
          J = 1073741823;
          break;
        case 4:
          J = 1e4;
          break;
        default:
          J = 5e3;
      }
      return J = U + J, A = {
        id: D++,
        callback: C,
        priorityLevel: A,
        startTime: U,
        expirationTime: J,
        sortIndex: -1
      }, U > q ? (A.sortIndex = U, m(Y, A), E(H) === null && A === E(Y) && (St ? (_t(et), et = -1) : St = !0, Z(Ut, U - q))) : (A.sortIndex = J, m(H, A), xt || at || (xt = !0, it || (it = !0, ae()))), A;
    }, s.unstable_shouldYield = Ht, s.unstable_wrapCallback = function(A) {
      var C = B;
      return function() {
        var U = B;
        B = C;
        try {
          return A.apply(this, arguments);
        } finally {
          B = U;
        }
      };
    };
  })(Rs)), Rs;
}
var S0;
function V1() {
  return S0 || (S0 = 1, Hs.exports = G1()), Hs.exports;
}
var ws = { exports: {} }, re = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var z0;
function Z1() {
  if (z0) return re;
  z0 = 1;
  var s = Vs();
  function m(D) {
    var x = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        x += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + D + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E() {
  }
  var r = {
    d: {
      f: E,
      r: function() {
        throw Error(m(522));
      },
      D: E,
      C: E,
      L: E,
      m: E,
      X: E,
      S: E,
      M: E
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal"), z = Symbol.for("react.recoverable"), R = Symbol.for("react.optimistic_key");
  function _(D, x, B) {
    var at = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: at == null ? null : at === R ? R : "" + at,
      children: D,
      containerInfo: x,
      implementation: B
    };
  }
  var H = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Y(D, x) {
    if (D === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return re.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, re.browser = function(D) {
    return { $$typeof: z, _reason: D };
  }, re.createPortal = function(D, x) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(m(299));
    return _(D, x, null, B);
  }, re.flushSync = function(D) {
    var x = H.T, B = r.p;
    try {
      if (H.T = null, r.p = 2, D) return D();
    } finally {
      H.T = x, r.p = B, r.d.f();
    }
  }, re.preconnect = function(D, x) {
    typeof D == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, r.d.C(D, x));
  }, re.prefetchDNS = function(D) {
    typeof D == "string" && r.d.D(D);
  }, re.preinit = function(D, x) {
    if (typeof D == "string" && x && typeof x.as == "string") {
      var B = x.as, at = Y(B, x.crossOrigin), xt = typeof x.integrity == "string" ? x.integrity : void 0, St = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      B === "style" ? r.d.S(
        D,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: at,
          integrity: xt,
          fetchPriority: St
        }
      ) : B === "script" && r.d.X(D, {
        crossOrigin: at,
        integrity: xt,
        fetchPriority: St,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, re.preinitModule = function(D, x) {
    if (typeof D == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var B = Y(
            x.as,
            x.crossOrigin
          );
          r.d.M(D, {
            crossOrigin: B,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && r.d.M(D);
  }, re.preload = function(D, x) {
    if (typeof D == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var B = x.as, at = Y(B, x.crossOrigin);
      r.d.L(D, B, {
        crossOrigin: at,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0,
        type: typeof x.type == "string" ? x.type : void 0,
        fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
        referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
        imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
        imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
        media: typeof x.media == "string" ? x.media : void 0
      });
    }
  }, re.preloadModule = function(D, x) {
    if (typeof D == "string")
      if (x) {
        var B = Y(x.as, x.crossOrigin);
        r.d.m(D, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: B,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else r.d.m(D);
  }, re.requestFormReset = function(D) {
    r.d.r(D);
  }, re.unstable_batchedUpdates = function(D, x) {
    return D(x);
  }, re.useFormState = function(D, x, B) {
    return H.H.useFormState(D, x, B);
  }, re.useFormStatus = function() {
    return H.H.useHostTransitionStatus();
  }, re.version = "19.3.1", re;
}
var E0;
function X1() {
  if (E0) return ws.exports;
  E0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (m) {
        console.error(m);
      }
  }
  return s(), ws.exports = Z1(), ws.exports;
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
var T0;
function Q1() {
  if (T0) return pu;
  T0 = 1;
  var s = V1(), m = Vs(), E = X1();
  function r(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function z(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function R(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function _(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function H(t) {
    if (z(t) !== t)
      throw Error(r(188));
  }
  function Y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = z(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return H(n), t;
          if (u === a) return H(n), e;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, f = n.child; f; ) {
          if (f === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (f === a) {
            i = !0, a = n, l = u;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = u.child; f; ) {
            if (f === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (f === a) {
              i = !0, a = u, l = n;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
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
  function x(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && x(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function B(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function at(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function xt(t) {
    var e = [null, null], l = B(t);
    return l === null || St(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function St(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && St(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function I(t) {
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
  var ut = null, _t = null;
  function Tt(t, e, l) {
    return t === l ? !0 : t === e ? (ut = t, !0) : !1;
  }
  function Ct(t, e, l) {
    return t === l ? (_t = t, !1) : t === e ? (_t !== null && (ut = t), !0) : !1;
  }
  function Ut(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function it(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var et = Object.assign, V = Symbol.for("react.element"), zt = Symbol.for("react.transitional.element"), Ht = Symbol.for("react.portal"), qt = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), oe = Symbol.for("react.profiler"), X = Symbol.for("react.consumer"), Z = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), U = Symbol.for("react.suspense_list"), q = Symbol.for("react.memo"), J = Symbol.for("react.lazy"), gt = Symbol.for("react.activity"), Jt = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), w = Symbol.for("react.recoverable"), W = Symbol.iterator;
  function $(t) {
    return t === null || typeof t != "object" ? null : (t = W && t[W] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var yt = Symbol.for("react.client.reference");
  function vt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === yt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case qt:
        return "Fragment";
      case oe:
        return "Profiler";
      case ae:
        return "StrictMode";
      case C:
        return "Suspense";
      case U:
        return "SuspenseList";
      case gt:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Ht:
          return "Portal";
        case Z:
          return t.displayName || "Context";
        case X:
          return (t._context.displayName || "Context") + ".Consumer";
        case A:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case q:
          return e = t.displayName || null, e !== null ? e : vt(t.type) || "Memo";
        case J:
          e = t._payload, t = t._init;
          try {
            return vt(t(e));
          } catch {
          }
      }
    return null;
  }
  var dt = Array.isArray, k = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = E.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Je = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, zn = [], Al = -1;
  function je(t) {
    return { current: t };
  }
  function y(t) {
    0 > Al || (t.current = zn[Al], zn[Al] = null, Al--);
  }
  function N(t, e) {
    Al++, zn[Al] = t.current, t.current = e;
  }
  var G = je(null), P = je(null), pt = je(null), Zt = je(null);
  function Be(t, e) {
    switch (N(pt, e), N(P, t), N(G, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? jh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = jh(e), t = _h(e, t);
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
    y(G), N(G, t);
  }
  function he() {
    y(G), y(P), y(pt);
  }
  function Wi(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, N(Zt, t)), e = G.current;
    var l = _h(e, t.type);
    e !== l && (N(P, t), N(G, l));
  }
  function bu(t) {
    P.current === t && (y(G), y(P)), Zt.current === t && (y(Zt), pn._currentValue = Je);
  }
  var Fi, Qs;
  function Ol(t) {
    if (Fi === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Fi = e && e[1] || "", Qs = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Fi + t + Qs;
  }
  var Ii = !1;
  function Pi(t, e) {
    if (!t || Ii) return "";
    Ii = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var M = function() {
                throw Error();
              };
              if (Object.defineProperty(M.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(M, []);
                } catch (L) {
                  var p = L;
                }
                Reflect.construct(t, [], M);
              } else {
                try {
                  M.call();
                } catch (L) {
                  p = L;
                }
                M = !1;
                try {
                  var T = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), M = !0, new t();
                } finally {
                  M && (T !== void 0 ? Object.defineProperty(t.prototype, "props", T) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                p = L;
              }
              (M = t()) && typeof M.catch == "function" && M.catch(function() {
              });
            }
          } catch (L) {
            if (L && p && typeof L.stack == "string")
              return [L.stack, p.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], f = u[1];
      if (i && f) {
        var o = i.split(`
`), b = f.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === b.length)
          for (a = o.length - 1, n = b.length - 1; 1 <= a && 0 <= n && o[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== b[n]) {
                  var j = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", t.displayName)), j;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Ii = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Ol(l) : "";
  }
  function Y0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ol(t.type);
      case 16:
        return Ol("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ol("Suspense Fallback") : Ol("Suspense");
      case 19:
        return Ol("SuspenseList");
      case 0:
      case 15:
        return Pi(t.type, !1);
      case 11:
        return Pi(t.type.render, !1);
      case 1:
        return Pi(t.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function Ks(t) {
    try {
      var e = "", l = null;
      do
        e += Y0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var tc = Object.prototype.hasOwnProperty, ec = s.unstable_scheduleCallback, lc = s.unstable_cancelCallback, L0 = s.unstable_shouldYield, G0 = s.unstable_requestPaint, _e = s.unstable_now, V0 = s.unstable_getCurrentPriorityLevel, Js = s.unstable_ImmediatePriority, ks = s.unstable_UserBlockingPriority, xu = s.unstable_NormalPriority, Z0 = s.unstable_LowPriority, $s = s.unstable_IdlePriority, X0 = s.log, Q0 = s.unstable_setDisableYieldValue, En = null, Ne = null;
  function Ml(t) {
    if (typeof X0 == "function" && Q0(t), Ne && typeof Ne.setStrictMode == "function")
      try {
        Ne.setStrictMode(En, t);
      } catch {
      }
  }
  var Ae = Math.clz32 ? Math.clz32 : k0, K0 = Math.log, J0 = Math.LN2;
  function k0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (K0(t) / J0 | 0) | 0;
  }
  var Su = 256, zu = 262144, Eu = 4194304;
  function na(t) {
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
  function Tu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~u, a !== 0 ? n = na(a) : (i &= f, i !== 0 ? n = na(i) : l || (l = f & ~t, l !== 0 && (n = na(l))))) : (f = a & ~u, f !== 0 ? n = na(f) : i !== 0 ? n = na(i) : l || (l = a & ~t, l !== 0 && (n = na(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Tn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Ws(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ae(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function $0(t, e) {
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
  function Fs() {
    var t = Eu;
    return Eu <<= 1, (Eu & 62914560) === 0 && (Eu = 4194304), t;
  }
  function ac(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function jn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function W0(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var f = t.entanglements, o = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var j = 31 - Ae(l), M = 1 << j;
      f[j] = 0, o[j] = -1;
      var p = b[j];
      if (p !== null)
        for (b[j] = null, j = 0; j < p.length; j++) {
          var T = p[j];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~M;
    }
    a !== 0 && Is(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function Is(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ae(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function Ps(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ae(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function tr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : nc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function nc(t) {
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
  function uc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function er() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : s0(t.type));
  }
  function lr(t, e) {
    var l = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = l;
    }
  }
  var dl = Math.random().toString(36).slice(2), ne = "__reactFiber$" + dl, be = "__reactProps$" + dl, Ma = "__reactContainer$" + dl, ar = "__reactEvents$" + dl, F0 = "__reactListeners$" + dl, I0 = "__reactHandles$" + dl, nr = "__reactResources$" + dl, _n = "__reactMarker$" + dl, ju = "__reactLoad$" + dl;
  function _u(t) {
    delete t[ne], delete t[be], delete t[F0], delete t[I0];
  }
  function ua(t) {
    var e;
    if (e = t[ne]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ma] || l[ne]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Zh(t); t !== null; ) {
            if (l = t[ne]) return l;
            t = Zh(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ca(t) {
    if (t = t[ne] || t[Ma]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Nn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Da(t) {
    var e = t[nr];
    return e || (e = t[nr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[_n] = !0;
  }
  function ur(t) {
    t[ju] = void 0;
  }
  var ir = /* @__PURE__ */ new Set(), cr = {};
  function ia(t, e) {
    Ua(t, e), Ua(t + "Capture", e);
  }
  function Ua(t, e) {
    for (cr[t] = e, t = 0; t < e.length; t++)
      ir.add(e[t]);
  }
  var P0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), fr = {}, sr = {};
  function tm(t) {
    return tc.call(sr, t) ? !0 : tc.call(fr, t) ? !1 : P0.test(t) ? sr[t] = !0 : (fr[t] = !0, !1);
  }
  var Et = !1;
  function rr() {
    var t = Et;
    return Et = !1, t;
  }
  function Nu(t, e, l) {
    if (tm(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Au(t, e, l) {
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
  function hl(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function Oe(t) {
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
  function or(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function em(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function ic(t) {
    if (!t._valueTracker) {
      var e = or(t) ? "checked" : "value";
      t._valueTracker = em(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function dr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = or(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var lm = /[\n"\\]/g;
  function qe(t) {
    return t.replace(
      lm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cc(t, e, l, a, n, u, i, f) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Oe(e)) : t.value !== "" + Oe(e) && (t.value = "" + Oe(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? fc(t, Oe(t.value)) : fc(t, Oe(e)) : l != null ? fc(t, Oe(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Oe(f) : t.removeAttribute("name");
  }
  function hr(t, e, l, a, n, u, i, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        ic(t);
        return;
      }
      l = l != null ? "" + Oe(l) : "", e = e != null ? "" + Oe(e) : l, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), ic(t);
  }
  function fc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ha(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Oe(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function mr(t, e, l) {
    if (e != null && (e = "" + Oe(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Oe(l) : "";
  }
  function gr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (dt(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Oe(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), ic(t);
  }
  function Ra(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var am = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function yr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || am.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function pr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Et = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (yr(t, n, a), Et = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && yr(t, u, e[u]);
  }
  function sc(t) {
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
  var nm = /* @__PURE__ */ new Map([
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
  ]), um = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ou(t) {
    return um.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function tl() {
  }
  var rc = null;
  function oc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var wa = null, Ba = null;
  function vr(t) {
    var e = Ca(t);
    if (e && (t = e.stateNode)) {
      var l = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (cc(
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
              'input[name="' + qe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[be] || null;
                if (!n) throw Error(r(90));
                cc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && dr(a);
          }
          break t;
        case "textarea":
          mr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ha(t, !!l.multiple, e, !1);
      }
    }
  }
  var dc = !1;
  function br(t, e, l) {
    if (dc) return t(e, l);
    dc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (dc = !1, (wa !== null || Ba !== null) && (Oi(), wa && (e = wa, t = Ba, Ba = wa = null, vr(e), t)))
        for (e = 0; e < t.length; e++) vr(t[e]);
    }
  }
  function An(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[be] || null;
    if (a === null) return null;
    l = a[e];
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
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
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
  var ml = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hc = !1;
  if (ml)
    try {
      var On = {};
      Object.defineProperty(On, "passive", {
        get: function() {
          hc = !0;
        }
      }), window.addEventListener("test", On, On), window.removeEventListener("test", On, On);
    } catch {
      hc = !1;
    }
  var Cl = null, mc = null, Mu = null;
  function xr() {
    if (Mu) return Mu;
    var t, e = mc, l = e.length, a, n = "value" in Cl ? Cl.value : Cl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Mu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Cu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function Sr() {
    return !1;
  }
  function ge(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (l = t[f], this[f] = l ? l(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : Sr, this.isPropagationStopped = Sr, this;
    }
    return et(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Du);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Du);
      },
      persist: function() {
      },
      isPersistent: Du
    }), e;
  }
  var Dl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Uu = ge(Dl), Mn = et({}, Dl, { view: 0, detail: 0 }), im = ge(Mn), gc, yc, Cn, Hu = et({}, Mn, {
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
    getModifierState: vc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Cn && (Cn && t.type === "mousemove" ? (gc = t.screenX - Cn.screenX, yc = t.screenY - Cn.screenY) : yc = gc = 0, Cn = t), gc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : yc;
    }
  }), zr = ge(Hu), cm = et({}, Hu, { dataTransfer: 0 }), fm = ge(cm), sm = et({}, Mn, { relatedTarget: 0 }), pc = ge(sm), rm = et({}, Dl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), om = ge(rm), dm = et({}, Dl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), hm = ge(dm), mm = et({}, Dl, { data: 0 }), Er = ge(mm), gm = {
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
  }, ym = {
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
  }, pm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function vm(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = pm[t]) ? !!e[t] : !1;
  }
  function vc() {
    return vm;
  }
  var bm = et({}, Mn, {
    key: function(t) {
      if (t.key) {
        var e = gm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? ym[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: vc,
    charCode: function(t) {
      return t.type === "keypress" ? Cu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Cu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), xm = ge(bm), Sm = et({}, Hu, {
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
  }), Tr = ge(Sm), zm = et({}, Dl, { submitter: 0 }), Em = ge(zm), Tm = et({}, Mn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: vc
  }), jm = ge(Tm), _m = et({}, Dl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Nm = ge(_m), Am = et({}, Hu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Om = ge(Am), Mm = et({}, Dl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Cm = ge(Mm), Dm = [9, 13, 27, 32], bc = ml && "CompositionEvent" in window, Dn = null;
  ml && "documentMode" in document && (Dn = document.documentMode);
  var Um = ml && "TextEvent" in window && !Dn, jr = ml && (!bc || Dn && 8 < Dn && 11 >= Dn), _r = " ", Nr = !1;
  function Ar(t, e) {
    switch (t) {
      case "keyup":
        return Dm.indexOf(e.keyCode) !== -1;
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
  function Or(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var qa = !1;
  function Hm(t, e) {
    switch (t) {
      case "compositionend":
        return Or(e);
      case "keypress":
        return e.which !== 32 ? null : (Nr = !0, _r);
      case "textInput":
        return t = e.data, t === _r && Nr ? null : t;
      default:
        return null;
    }
  }
  function Rm(t, e) {
    if (qa)
      return t === "compositionend" || !bc && Ar(t, e) ? (t = xr(), Mu = mc = Cl = null, qa = !1, t) : null;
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
        return jr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var wm = {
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
  function Mr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!wm[t.type] : e === "textarea";
  }
  function Cr(t, e, l, a) {
    wa ? Ba ? Ba.push(a) : Ba = [a] : wa = a, e = Ri(e, "onChange"), 0 < e.length && (l = new Uu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Un = null, Hn = null;
  function Bm(t) {
    bh(t, 0);
  }
  function Ru(t) {
    var e = Nn(t);
    if (dr(e)) return t;
  }
  function Dr(t, e) {
    if (t === "change") return e;
  }
  var Ur = !1;
  if (ml) {
    var xc;
    if (ml) {
      var Sc = "oninput" in document;
      if (!Sc) {
        var Hr = document.createElement("div");
        Hr.setAttribute("oninput", "return;"), Sc = typeof Hr.oninput == "function";
      }
      xc = Sc;
    } else xc = !1;
    Ur = xc && (!document.documentMode || 9 < document.documentMode);
  }
  function Rr() {
    Un && (Un.detachEvent("onpropertychange", wr), Hn = Un = null);
  }
  function wr(t) {
    if (t.propertyName === "value" && Ru(Hn)) {
      var e = [];
      Cr(
        e,
        Hn,
        t,
        oc(t)
      ), br(Bm, e);
    }
  }
  function qm(t, e, l) {
    t === "focusin" ? (Rr(), Un = e, Hn = l, Un.attachEvent("onpropertychange", wr)) : t === "focusout" && Rr();
  }
  function Ym(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ru(Hn);
  }
  function Lm(t, e) {
    if (t === "click") return Ru(e);
  }
  function Gm(t, e) {
    if (t === "input" || t === "change")
      return Ru(e);
  }
  function Vm(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Me = typeof Object.is == "function" ? Object.is : Vm;
  function Rn(t, e) {
    if (Me(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!tc.call(e, n) || !Me(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function zc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Br(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function qr(t, e) {
    var l = Br(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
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
      l = Br(l);
    }
  }
  function Yr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Yr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Lr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = zc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = zc(t.document);
    }
    return e;
  }
  function Ec(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Zm = ml && "documentMode" in document && 11 >= document.documentMode, Ya = null, Tc = null, wn = null, jc = !1;
  function Gr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    jc || Ya == null || Ya !== zc(a) || (a = Ya, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wn && Rn(wn, a) || (wn = a, a = Ri(Tc, "onSelect"), 0 < a.length && (e = new Uu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ya)));
  }
  function ca(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var La = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, _c = {}, Vr = {};
  ml && (Vr = document.createElement("div").style, "AnimationEvent" in window || (delete La.animationend.animation, delete La.animationiteration.animation, delete La.animationstart.animation), "TransitionEvent" in window || delete La.transitionend.transition);
  function fa(t) {
    if (_c[t]) return _c[t];
    if (!La[t]) return t;
    var e = La[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Vr)
        return _c[t] = e[l];
    return t;
  }
  var Zr = fa("animationend"), Xr = fa("animationiteration"), Qr = fa("animationstart"), Xm = fa("transitionrun"), Qm = fa("transitionstart"), Km = fa("transitioncancel"), Kr = fa("transitionend"), Jr = /* @__PURE__ */ new Map(), Nc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Nc.push("scrollEnd");
  function ke(t, e) {
    Jr.set(t, e), ia(e, [t]);
  }
  var Jm = 0;
  function gl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ie.identifierPrefix;
    var l = Jm++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function kr(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = cn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function yl(t, e) {
    return t = kr(t), e = kr(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var wu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], Ga = 0, Ac = 0;
  function Bu() {
    for (var t = Ga, e = Ac = Ga = 0; e < t; ) {
      var l = Ye[e];
      Ye[e++] = null;
      var a = Ye[e];
      Ye[e++] = null;
      var n = Ye[e];
      Ye[e++] = null;
      var u = Ye[e];
      if (Ye[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && $r(l, n, u);
    }
  }
  function qu(t, e, l, a) {
    Ye[Ga++] = t, Ye[Ga++] = e, Ye[Ga++] = l, Ye[Ga++] = a, Ac |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Oc(t, e, l, a) {
    return qu(t, e, l, a), Yu(t);
  }
  function sa(t, e) {
    return qu(t, null, null, e), Yu(t);
  }
  function $r(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ae(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Yu(t) {
    if (50 < nu)
      throw nu = 0, Ai = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Va = {};
  function km(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, l, a) {
    return new km(t, e, l, a);
  }
  function Mc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function pl(t, e) {
    var l = t.alternate;
    return l === null ? (l = xe(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Wr(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Lu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Mc(a) && (i = 1);
    else if (typeof a == "string")
      i = z1(
        t,
        l,
        G.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = xe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case qt:
          return ra(l.children, n, u, e);
        case ae:
          i = 8, n |= 24;
          break;
        case oe:
          return t = xe(12, l, e, n | 2), t.elementType = oe, t.lanes = u, t;
        case C:
          return t = xe(13, l, e, n), t.elementType = C, t.lanes = u, t;
        case U:
          return t = xe(19, l, e, n), t.elementType = U, t.lanes = u, t;
        case Jt:
        case g:
          return t = n | 32, t = xe(30, l, e, t), t.elementType = g, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Z:
                i = 10;
                break t;
              case X:
                i = 9;
                break t;
              case A:
                i = 11;
                break t;
              case q:
                i = 14;
                break t;
              case J:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = xe(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ra(t, e, l, a) {
    return t = xe(7, t, a, e), t.lanes = l, t;
  }
  function Cc(t, e, l) {
    return t = xe(6, t, null, e), t.lanes = l, t;
  }
  function Fr(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Dc(t, e, l) {
    return e = xe(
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
  var Ir = /* @__PURE__ */ new WeakMap();
  function Le(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Ir.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Ks(e)
      }, Ir.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ks(e)
    };
  }
  var Za = [], Xa = 0, Gu = null, Bn = 0, Ge = [], Ve = 0, Ul = null, el = 1, ll = "";
  function vl(t, e) {
    Za[Xa++] = Bn, Za[Xa++] = Gu, Gu = t, Bn = e;
  }
  function Pr(t, e, l) {
    Ge[Ve++] = el, Ge[Ve++] = ll, Ge[Ve++] = Ul, Ul = t;
    var a = el;
    t = ll;
    var n = 32 - Ae(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ae(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, el = 1 << 32 - Ae(e) + n | l << n | a, ll = u + t;
    } else
      el = 1 << u | l << n | a, ll = t;
  }
  function Vu(t) {
    t.return !== null && (vl(t, 1), Pr(t, 1, 0));
  }
  function Uc(t) {
    for (; t === Gu; )
      Gu = Za[--Xa], Za[Xa] = null, Bn = Za[--Xa], Za[Xa] = null;
    for (; t === Ul; )
      Ul = Ge[--Ve], Ge[Ve] = null, ll = Ge[--Ve], Ge[Ve] = null, el = Ge[--Ve], Ge[Ve] = null;
  }
  function to(t, e) {
    Ge[Ve++] = el, Ge[Ve++] = ll, Ge[Ve++] = Ul, el = e.id, ll = e.overflow, Ul = t;
  }
  var te = null, wt = null, st = !1, Hl = null, Ze = !1, Hc = Error(r(519));
  function Rl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qn(Le(e, t)), Hc;
  }
  function eo(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ne] = t, e[be] = a, l) {
      case "dialog":
        ot("cancel", e), ot("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ot("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < iu.length; l++)
          ot(iu[l], e);
        break;
      case "source":
        ot("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ot("error", e), ot("load", e);
        break;
      case "details":
        ot("toggle", e);
        break;
      case "input":
        ot("invalid", e), hr(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ot("invalid", e);
        break;
      case "textarea":
        ot("invalid", e), gr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Eh(e.textContent, l) ? (a.popover != null && (ot("beforetoggle", e), ot("toggle", e)), a.onScroll != null && ot("scroll", e), a.onScrollEnd != null && ot("scrollend", e), a.onClick != null && (e.onclick = tl), e = !0) : e = !1, e || Rl(t, !0);
  }
  function Zu(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Ze = !1;
          return;
        case 27:
        case 3:
          Ze = !0;
          return;
        default:
          te = te.return;
      }
  }
  function Qa(t) {
    if (t !== te) return !1;
    if (!st) return Zu(t), st = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || os(t.type, t.memoizedProps)), l = !l), l && wt && Rl(t), Zu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      wt = Vh(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      wt = Vh(t);
    } else
      e === 27 ? (e = wt, Fl(t.type) ? (t = xs, xs = null, wt = t) : wt = e) : wt = te ? Qe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function oa() {
    wt = te = null, st = !1;
  }
  function Rc() {
    var t = Hl;
    return t !== null && (Ee === null ? Ee = t : Ee.push.apply(
      Ee,
      t
    ), Hl = null), t;
  }
  function qn(t) {
    Hl === null ? Hl = [t] : Hl.push(t);
  }
  var wc = je(null), da = null, bl = null;
  function wl(t, e, l) {
    N(wc, e._currentValue), e._currentValue = l;
  }
  function xl(t) {
    t._currentValue = wc.current, y(wc);
  }
  function Xu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Bc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var f = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (f.context === e[o]) {
              u.lanes |= l, f = u.alternate, f !== null && (f.lanes |= l), Xu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = f.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(r(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Xu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Xu(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function ha(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var f = n.type;
          Me(n.pendingProps.value, i.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (n === Zt.current) {
        if (i = n.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(pn) : t = [pn]);
      }
      n = n.return;
    }
    return t !== null && Bc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Qu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Me(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ma(t) {
    da = t, bl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ue(t) {
    return lo(da, t);
  }
  function Ku(t, e) {
    return da === null && ma(t), lo(t, e);
  }
  function lo(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, bl === null) {
      if (t === null) throw Error(r(308));
      bl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else bl = bl.next = e;
    return l;
  }
  var $m = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Wm = s.unstable_scheduleCallback, Fm = s.unstable_NormalPriority, kt = {
    $$typeof: Z,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qc() {
    return {
      controller: new $m(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && Wm(Fm, function() {
      t.controller.abort();
    });
  }
  function ao(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Ln = null;
  function Im(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, Yc = 0, ga = 0, Ka = null;
  function Pm(t, e) {
    if (Gn === null) {
      var l = Gn = [];
      Yc = 0, ga = ls(), Ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Yc++, e.then(no, no), e;
  }
  function no() {
    if (--Yc === 0 && (Ln = null, Gn !== null)) {
      Ka !== null && (Ka.status = "fulfilled");
      var t = Gn;
      Gn = null, ga = 0, Ka = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function tg(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var uo = k.S;
  k.S = function(t, e) {
    if (Id = _e(), typeof e == "object" && e !== null && typeof e.then == "function" && Pm(t, e), Ln !== null)
      for (var l = on; l !== null; )
        ao(l, Ln), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = on; a !== null; )
        ao(a, l), a = a.next;
      if (ga !== 0) {
        a = Ln, a === null && (a = Ln = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    uo !== null && uo(t, e);
  };
  var ya = je(null);
  function Lc() {
    var t = ya.current;
    return t !== null ? t : Rt.pooledCache;
  }
  function Ju(t, e) {
    e === null ? N(ya, ya.current) : N(ya, e.pool);
  }
  function io() {
    var t = Lc();
    return t === null ? null : { parent: kt._currentValue, pool: t };
  }
  var Ja = Error(r(460)), Gc = Error(r(474)), ku = Error(r(542)), $u = { then: function() {
  } };
  function co(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function fo(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(tl, tl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, ro(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(tl, tl);
        else {
          if (t = Rt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, ro(t), t;
        }
        throw va = e, Ja;
    }
  }
  function pa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (va = l, Ja) : l;
    }
  }
  var va = null;
  function so() {
    if (va === null) throw Error(r(459));
    var t = va;
    return va = null, t;
  }
  function ro(t) {
    if (t === Ja || t === ku)
      throw Error(r(483));
  }
  var ka = null, Vn = 0;
  function Wu(t) {
    var e = Vn;
    return Vn += 1, ka === null && (ka = []), fo(ka, t, e);
  }
  function Bl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Fu(t, e) {
    throw e.$$typeof === V ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function oo(t) {
    function e(v, h) {
      if (t) {
        var S = v.deletions;
        S === null ? (v.deletions = [h], v.flags |= 16) : S.push(h);
      }
    }
    function l(v, h) {
      if (!t) return null;
      for (; h !== null; )
        e(v, h), h = h.sibling;
      return null;
    }
    function a(v) {
      for (var h = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? h.set(v.index, v) : h.set(v.key, v), v = v.sibling;
      return h;
    }
    function n(v, h) {
      return v = pl(v, h), v.index = 0, v.sibling = null, v;
    }
    function u(v, h, S) {
      return v.index = S, t ? (S = v.alternate, S !== null ? (S = S.index, S < h ? (v.flags |= 2, h) : S) : (v.flags |= 134217730, h)) : (v.flags |= 1048576, h);
    }
    function i(v) {
      return t && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, h, S, O) {
      return h === null || h.tag !== 6 ? (h = Cc(S, v.mode, O), h.return = v, h) : (h = n(h, S), h.return = v, h);
    }
    function o(v, h, S, O) {
      var Q = S.type;
      return Q === qt ? (v = j(
        v,
        h,
        S.props.children,
        O,
        S.key
      ), Bl(v, S), v) : h !== null && (h.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === J && pa(Q) === h.type) ? (h = n(h, S.props), Bl(h, S), h.return = v, h) : (h = Lu(
        S.type,
        S.key,
        S.props,
        null,
        v.mode,
        O
      ), Bl(h, S), h.return = v, h);
    }
    function b(v, h, S, O) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Dc(S, v.mode, O), h.return = v, h) : (h = n(h, S.children || []), h.return = v, h);
    }
    function j(v, h, S, O, Q) {
      return h === null || h.tag !== 7 ? (h = ra(
        S,
        v.mode,
        O,
        Q
      ), h.return = v, h) : (h = n(h, S), h.return = v, h);
    }
    function M(v, h, S) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Cc(
          "" + h,
          v.mode,
          S
        ), h.return = v, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case zt:
            return S = Lu(
              h.type,
              h.key,
              h.props,
              null,
              v.mode,
              S
            ), Bl(S, h), S.return = v, S;
          case Ht:
            return h = Dc(
              h,
              v.mode,
              S
            ), h.return = v, h;
          case J:
            return h = pa(h), M(v, h, S);
        }
        if (dt(h) || $(h))
          return h = ra(
            h,
            v.mode,
            S,
            null
          ), h.return = v, h;
        if (typeof h.then == "function")
          return M(v, Wu(h), S);
        if (h.$$typeof === Z)
          return M(
            v,
            Ku(v, h),
            S
          );
        Fu(v, h);
      }
      return null;
    }
    function p(v, h, S, O) {
      var Q = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return Q !== null ? null : f(v, h, "" + S, O);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case zt:
            return S.key === Q ? o(v, h, S, O) : null;
          case Ht:
            return S.key === Q ? b(v, h, S, O) : null;
          case J:
            return S = pa(S), p(v, h, S, O);
        }
        if (dt(S) || $(S))
          return Q !== null ? null : j(v, h, S, O, null);
        if (typeof S.then == "function")
          return p(
            v,
            h,
            Wu(S),
            O
          );
        if (S.$$typeof === Z)
          return p(
            v,
            h,
            Ku(v, S),
            O
          );
        Fu(v, S);
      }
      return null;
    }
    function T(v, h, S, O, Q) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return v = v.get(S) || null, f(h, v, "" + O, Q);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case zt:
            return v = v.get(
              O.key === null ? S : O.key
            ) || null, o(h, v, O, Q);
          case Ht:
            return v = v.get(
              O.key === null ? S : O.key
            ) || null, b(h, v, O, Q);
          case J:
            return O = pa(O), T(
              v,
              h,
              S,
              O,
              Q
            );
        }
        if (dt(O) || $(O))
          return v = v.get(S) || null, j(h, v, O, Q, null);
        if (typeof O.then == "function")
          return T(
            v,
            h,
            S,
            Wu(O),
            Q
          );
        if (O.$$typeof === Z)
          return T(
            v,
            h,
            S,
            Ku(h, O),
            Q
          );
        Fu(h, O);
      }
      return null;
    }
    function L(v, h, S, O) {
      for (var Q = null, mt = null, F = h, tt = h = 0, Ft = null; F !== null && tt < S.length; tt++) {
        F.index > tt ? (Ft = F, F = null) : Ft = F.sibling;
        var bt = p(
          v,
          F,
          S[tt],
          O
        );
        if (bt === null) {
          F === null && (F = Ft);
          break;
        }
        t && F && bt.alternate === null && e(v, F), h = u(bt, h, tt), mt === null ? Q = bt : mt.sibling = bt, mt = bt, F = Ft;
      }
      if (tt === S.length)
        return l(v, F), st && vl(v, tt), Q;
      if (F === null) {
        for (; tt < S.length; tt++)
          F = M(v, S[tt], O), F !== null && (h = u(
            F,
            h,
            tt
          ), mt === null ? Q = F : mt.sibling = F, mt = F);
        return st && vl(v, tt), Q;
      }
      for (F = a(F); tt < S.length; tt++)
        Ft = T(
          F,
          v,
          tt,
          S[tt],
          O
        ), Ft !== null && (t && (bt = Ft.alternate, bt !== null && F.delete(bt.key === null ? tt : bt.key)), h = u(
          Ft,
          h,
          tt
        ), mt === null ? Q = Ft : mt.sibling = Ft, mt = Ft);
      return t && F.forEach(function(la) {
        return e(v, la);
      }), st && vl(v, tt), Q;
    }
    function K(v, h, S, O) {
      if (S == null) throw Error(r(151));
      for (var Q = null, mt = null, F = h, tt = h = 0, Ft = null, bt = S.next(); F !== null && !bt.done; tt++, bt = S.next()) {
        F.index > tt ? (Ft = F, F = null) : Ft = F.sibling;
        var la = p(v, F, bt.value, O);
        if (la === null) {
          F === null && (F = Ft);
          break;
        }
        t && F && la.alternate === null && e(v, F), h = u(la, h, tt), mt === null ? Q = la : mt.sibling = la, mt = la, F = Ft;
      }
      if (bt.done)
        return l(v, F), st && vl(v, tt), Q;
      if (F === null) {
        for (; !bt.done; tt++, bt = S.next())
          bt = M(v, bt.value, O), bt !== null && (h = u(bt, h, tt), mt === null ? Q = bt : mt.sibling = bt, mt = bt);
        return st && vl(v, tt), Q;
      }
      for (F = a(F); !bt.done; tt++, bt = S.next())
        bt = T(F, v, tt, bt.value, O), bt !== null && (t && (Ft = bt.alternate, Ft !== null && F.delete(
          Ft.key === null ? tt : Ft.key
        )), h = u(bt, h, tt), mt === null ? Q = bt : mt.sibling = bt, mt = bt);
      return t && F.forEach(function(H1) {
        return e(v, H1);
      }), st && vl(v, tt), Q;
    }
    function ft(v, h, S, O) {
      if (typeof S == "object" && S !== null && S.type === qt && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case zt:
            t: {
              for (var Q = S.key; h !== null; ) {
                if (h.key === Q) {
                  if (Q = S.type, Q === qt) {
                    if (h.tag === 7) {
                      l(
                        v,
                        h.sibling
                      ), O = n(
                        h,
                        S.props.children
                      ), Bl(O, S), O.return = v, v = O;
                      break t;
                    }
                  } else if (h.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === J && pa(Q) === h.type) {
                    l(
                      v,
                      h.sibling
                    ), O = n(h, S.props), Bl(O, S), O.return = v, v = O;
                    break t;
                  }
                  l(v, h);
                  break;
                } else e(v, h);
                h = h.sibling;
              }
              S.type === qt ? (O = ra(
                S.props.children,
                v.mode,
                O,
                S.key
              ), Bl(O, S), O.return = v, v = O) : (O = Lu(
                S.type,
                S.key,
                S.props,
                null,
                v.mode,
                O
              ), Bl(O, S), O.return = v, v = O);
            }
            return i(v);
          case Ht:
            t: {
              for (Q = S.key; h !== null; ) {
                if (h.key === Q)
                  if (h.tag === 4 && h.stateNode.containerInfo === S.containerInfo && h.stateNode.implementation === S.implementation) {
                    l(
                      v,
                      h.sibling
                    ), O = n(h, S.children || []), O.return = v, v = O;
                    break t;
                  } else {
                    l(v, h);
                    break;
                  }
                else e(v, h);
                h = h.sibling;
              }
              O = Dc(S, v.mode, O), O.return = v, v = O;
            }
            return i(v);
          case J:
            return S = pa(S), ft(
              v,
              h,
              S,
              O
            );
        }
        if (dt(S))
          return L(
            v,
            h,
            S,
            O
          );
        if ($(S)) {
          if (Q = $(S), typeof Q != "function") throw Error(r(150));
          return S = Q.call(S), K(
            v,
            h,
            S,
            O
          );
        }
        if (typeof S.then == "function")
          return ft(
            v,
            h,
            Wu(S),
            O
          );
        if (S.$$typeof === Z)
          return ft(
            v,
            h,
            Ku(v, S),
            O
          );
        Fu(v, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, h !== null && h.tag === 6 ? (l(v, h.sibling), O = n(h, S), O.return = v, v = O) : (l(v, h), O = Cc(S, v.mode, O), O.return = v, v = O), i(v)) : l(v, h);
    }
    return function(v, h, S, O) {
      try {
        Vn = 0;
        var Q = ft(
          v,
          h,
          S,
          O
        );
        return ka = null, Q;
      } catch (F) {
        if (F === Ja || F === ku) throw F;
        var mt = xe(29, F, null, v.mode);
        return mt.lanes = O, mt.return = v, mt;
      } finally {
      }
    };
  }
  var ba = oo(!0), ho = oo(!1), ql = !1;
  function Vc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Yl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ll(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (jt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Yu(t), $r(t, null, l), e;
    }
    return qu(t, a, e, l), Yu(t);
  }
  function Zn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Ps(t, l);
    }
  }
  function Xc(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Qc = !1;
  function Xn() {
    if (Qc) {
      var t = Ka;
      if (t !== null) throw t;
    }
  }
  function Qn(t, e, l, a) {
    Qc = !1;
    var n = t.updateQueue;
    ql = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var o = f, b = o.next;
      o.next = null, i === null ? u = b : i.next = b, i = o;
      var j = t.alternate;
      j !== null && (j = j.updateQueue, f = j.lastBaseUpdate, f !== i && (f === null ? j.firstBaseUpdate = b : f.next = b, j.lastBaseUpdate = o));
    }
    if (u !== null) {
      var M = n.baseState;
      i = 0, j = b = o = null, f = u;
      do {
        var p = f.lane & -536870913, T = p !== f.lane;
        if (T ? (ht & p) === p : (a & p) === p) {
          p !== 0 && p === ga && (Qc = !0), j !== null && (j = j.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var L = t, K = f;
            p = e;
            var ft = l;
            switch (K.tag) {
              case 1:
                if (L = K.payload, typeof L == "function") {
                  M = L.call(ft, M, p);
                  break t;
                }
                M = L;
                break t;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = K.payload, p = typeof L == "function" ? L.call(ft, M, p) : L, p == null) break t;
                M = et({}, M, p);
                break t;
              case 2:
                ql = !0;
            }
          }
          p = f.callback, p !== null && (t.flags |= 64, T && (t.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [p] : T.push(p));
        } else
          T = {
            lane: p,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, j === null ? (b = j = T, o = M) : j = j.next = T, i |= p;
        if (f = f.next, f === null) {
          if (f = n.shared.pending, f === null)
            break;
          T = f, f = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      j === null && (o = M), n.baseState = o, n.firstBaseUpdate = b, n.lastBaseUpdate = j, u === null && (n.shared.lanes = 0), Jl |= i, t.lanes = i, t.memoizedState = M;
    }
  }
  function mo(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function go(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        mo(l[t], e);
  }
  var Gl = je(null), Iu = je(0);
  function yo(t, e) {
    t = jl, N(Iu, t), N(Gl, e), jl = t | e.baseLanes;
  }
  function Kc() {
    N(Iu, jl), N(Gl, Gl.current);
  }
  function Jc() {
    jl = Iu.current, y(Gl), y(Iu);
  }
  var ie = je(null), me = null;
  function Vl(t) {
    var e = t.alternate;
    N(ce, ce.current & 1), N(ie, t), me === null && (e === null || Gl.current !== null || e.memoizedState !== null) && (me = t);
  }
  function kc(t) {
    N(ce, ce.current), N(ie, t), me === null && (me = t);
  }
  function po(t) {
    t.tag === 22 ? (N(ce, ce.current), N(ie, t), me === null && (me = t)) : Zl();
  }
  function Zl() {
    N(ce, ce.current), N(ie, ie.current);
  }
  function Ce(t) {
    y(ie), me === t && (me = null), y(ce);
  }
  var ce = je(0);
  function Kn(t, e) {
    N(ie, ie.current), N(ce, e);
  }
  function $c(t) {
    y(ce), y(ie), me === t && (me = null);
  }
  function Pu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || vs(l) || bs(l)))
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
  var Sl = 0, ct = null, Dt = null, $t = null, ti = !1, $a = !1, xa = !1, ei = 0, Jn = 0, Wa = null, eg = 0;
  function Xt() {
    throw Error(r(321));
  }
  function Wc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Me(t[l], e[l])) return !1;
    return !0;
  }
  function Fc(t, e, l, a, n, u) {
    return Sl = u, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, k.H = t === null || t.memoizedState === null ? td : ed, xa = !1, u = l(a, n), xa = !1, $a && (u = bo(
      e,
      l,
      a,
      n
    )), vo(t), u;
  }
  function vo(t) {
    k.H = fi;
    var e = Dt !== null && Dt.next !== null;
    if (Sl = 0, $t = Dt = ct = null, ti = !1, Jn = 0, Wa = null, e) throw Error(r(300));
    t === null || Wt || (t = t.dependencies, t !== null && Qu(t) && (Wt = !0));
  }
  function bo(t, e, l, a) {
    ct = t;
    var n = 0;
    do {
      if ($a && (Wa = null), Jn = 0, $a = !1, 25 <= n) throw Error(r(301));
      if (n += 1, $t = Dt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      k.H = sg, u = e(l, a);
    } while ($a);
    return u;
  }
  function lg() {
    var t = k.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? kn(e) : e, t = t.useState()[0], (Dt !== null ? Dt.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function Ic() {
    var t = ei !== 0;
    return ei = 0, t;
  }
  function Pc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function tf(t) {
    if (ti) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ti = !1;
    }
    Sl = 0, $t = Dt = ct = null, $a = !1, Jn = ei = 0, Wa = null;
  }
  function ye() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $t === null ? ct.memoizedState = $t = t : $t = $t.next = t, $t;
  }
  function Kt() {
    if (Dt === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Dt.next;
    var e = $t === null ? ct.memoizedState : $t.next;
    if (e !== null)
      $t = e, Dt = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(r(467)) : Error(r(310));
      Dt = t, t = {
        memoizedState: Dt.memoizedState,
        baseState: Dt.baseState,
        baseQueue: Dt.baseQueue,
        queue: Dt.queue,
        next: null
      }, $t === null ? ct.memoizedState = $t = t : $t = $t.next = t;
    }
    return $t;
  }
  function li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kn(t) {
    var e = Jn;
    return Jn += 1, Wa === null && (Wa = []), t = fo(Wa, t, e), e = ct, ($t === null ? e.memoizedState : $t.next) === null && (e = e.alternate, k.H = e === null || e.memoizedState === null ? td : ed), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return kn(t);
      if (t.$$typeof === w) return;
      if (t.$$typeof === Z) return ue(t);
    }
    throw Error(r(438, String(t)));
  }
  function ef(t) {
    var e = null, l = ct.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = ct.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = li(), ct.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = de;
    return e.index++, l;
  }
  function zl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ni(t) {
    var e = Kt();
    return lf(e, Dt, t);
  }
  function lf(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var f = i = null, o = null, b = e, j = !1;
      do {
        var M = b.lane & -536870913;
        if (M !== b.lane ? (ht & M) === M : (Sl & M) === M) {
          var p = b.revertLane;
          if (p === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), M === ga && (j = !0);
          else if ((Sl & p) === p) {
            b = b.next, p === ga && (j = !0);
            continue;
          } else
            M = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, o === null ? (f = o = M, i = u) : o = o.next = M, ct.lanes |= p, Jl |= p;
          M = b.action, xa && l(u, M), u = b.hasEagerState ? b.eagerState : l(u, M);
        } else
          p = {
            lane: M,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, o === null ? (f = o = p, i = u) : o = o.next = p, ct.lanes |= M, Jl |= M;
        b = b.next;
      } while (b !== null && b !== e);
      if (o === null ? i = u : o.next = f, !Me(u, t.memoizedState) && (Wt = !0, j && (l = Ka, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function af(t) {
    var e = Kt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Me(u, e.memoizedState) || (Wt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function xo(t, e, l) {
    var a = ct, n = Kt(), u = st;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var i = !Me(
      (Dt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Wt = !0), n = n.queue, cf(Eo.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || $t !== null && ($t.memoizedState.tag & 1) !== 0, Fa(
      t ? 9 : 8,
      { destroy: void 0 },
      zo.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Rt === null) throw Error(r(349));
      u || (Sl & 127) !== 0 || So(a, e, l);
    }
    return l;
  }
  function So(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ct.updateQueue, e === null ? (e = li(), ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function zo(t, e, l, a) {
    e.value = l, e.getSnapshot = a, To(e) && jo(t);
  }
  function Eo(t, e, l) {
    return l(function() {
      To(e) && jo(t);
    });
  }
  function To(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Me(t, l);
    } catch {
      return !0;
    }
  }
  function jo(t) {
    var e = sa(t, 2);
    e !== null && Te(e, t, 2);
  }
  function nf(t) {
    var e = ye();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), xa) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: zl,
      lastRenderedState: t
    }, e;
  }
  function _o(t, e, l, a) {
    return t.baseState = l, lf(
      t,
      Dt,
      typeof a == "function" ? a : zl
    );
  }
  function ag(t, e, l, a, n) {
    if (ci(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      k.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, No(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function No(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = k.T, i = {};
      i.types = u !== null ? u.types : null, k.T = i;
      try {
        var f = l(n, a), o = k.S;
        o !== null && o(i, f), Ao(t, e, f);
      } catch (b) {
        uf(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), k.T = u;
      }
    } else
      try {
        u = l(n, a), Ao(t, e, u);
      } catch (b) {
        uf(t, e, b);
      }
  }
  function Ao(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Oo(t, e, a);
      },
      function(a) {
        return uf(t, e, a);
      }
    ) : Oo(t, e, l);
  }
  function Oo(t, e, l) {
    e.status = "fulfilled", e.value = l, Mo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, No(t, l)));
  }
  function uf(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Mo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Mo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Co(t, e) {
    return e;
  }
  function Do(t, e) {
    if (st) {
      var l = Rt.formState;
      if (l !== null) {
        t: {
          var a = ct;
          if (st) {
            if (wt) {
              e: {
                for (var n = wt, u = Ze; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Qe(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                wt = Qe(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Rl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ye(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Co,
      lastRenderedState: e
    }, l.queue = a, l = Fo.bind(
      null,
      ct,
      a
    ), a.dispatch = l, a = nf(!1), u = df.bind(
      null,
      ct,
      !1,
      a.queue
    ), a = ye(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = ag.bind(
      null,
      ct,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Uo(t) {
    var e = Kt();
    return Ho(e, Dt, t);
  }
  function Ho(t, e, l) {
    if (e = lf(
      t,
      e,
      Co
    )[0], t = ni(zl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = kn(e);
      } catch (i) {
        throw i === Ja ? ku : i;
      }
    else a = e;
    e = Kt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (ct.flags |= 2048, Fa(
      9,
      { destroy: void 0 },
      ng.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function ng(t, e) {
    t.action = e;
  }
  function Ro(t) {
    var e = Kt(), l = Dt;
    if (l !== null)
      return Ho(e, l, t);
    Kt(), e = e.memoizedState, l = Kt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Fa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ct.updateQueue, e === null && (e = li(), ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function wo() {
    return Kt().memoizedState;
  }
  function ui(t, e, l, a) {
    var n = ye();
    ct.flags |= t, n.memoizedState = Fa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ii(t, e, l, a) {
    var n = Kt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Dt !== null && a !== null && Wc(a, Dt.memoizedState.deps) ? n.memoizedState = Fa(e, u, l, a) : (ct.flags |= t, n.memoizedState = Fa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Bo(t, e) {
    ui(8390656, 8, t, e);
  }
  function cf(t, e) {
    ii(2048, 8, t, e);
  }
  function ug(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = li(), ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function qo(t) {
    var e = Kt().memoizedState;
    return ug({ ref: e, nextImpl: t }), function() {
      if ((jt & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Yo(t, e) {
    return ii(4, 2, t, e);
  }
  function Lo(t, e) {
    return ii(4, 4, t, e);
  }
  function Go(t, e) {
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
  function Vo(t, e, l) {
    l = l != null ? l.concat([t]) : null, ii(4, 4, Go.bind(null, e, t), l);
  }
  function ff() {
  }
  function Zo(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Wc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Xo(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Wc(e, a[1]))
      return a[0];
    if (a = t(), xa) {
      Ml(!0);
      try {
        t();
      } finally {
        Ml(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function sf(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (ht & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = th(), ct.lanes |= t, Jl |= t, l);
  }
  function Qo(t, e, l, a) {
    return Me(l, e) ? l : Gl.current !== null ? (t = sf(t, l, a), Me(t, e) || (Wt = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (ht & 261930) === 0 ? (Wt = !0, t.memoizedState = l) : (t = th(), ct.lanes |= t, Jl |= t, e);
  }
  function Ko(t, e, l, a, n) {
    var u = lt.p;
    lt.p = u !== 0 && 8 > u ? u : 8;
    var i = k.T, f = {};
    f.types = i !== null ? i.types : null, k.T = f, df(t, !1, e, l);
    try {
      var o = n(), b = k.S;
      if (b !== null && b(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var j = tg(
          o,
          a
        );
        $n(
          t,
          e,
          j,
          Re(t)
        );
      } else
        $n(
          t,
          e,
          a,
          Re(t)
        );
    } catch (M) {
      $n(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: M },
        Re()
      );
    } finally {
      lt.p = u, i !== null && f.types !== null && (i.types = f.types), k.T = i;
    }
  }
  function ig() {
  }
  function rf(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = Jo(t).queue;
    Ko(
      t,
      n,
      e,
      Je,
      l === null ? ig : function() {
        return ko(t), l(a);
      }
    );
  }
  function Jo(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Je,
      baseState: Je,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: zl,
        lastRenderedState: Je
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
        lastRenderedReducer: zl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ko(t) {
    var e = Jo(t);
    e.next === null && (e = t.alternate.memoizedState), $n(
      t,
      e.next.queue,
      {},
      Re()
    );
  }
  function of() {
    return ue(pn);
  }
  function $o() {
    return Kt().memoizedState;
  }
  function Wo() {
    return Kt().memoizedState;
  }
  function cg(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = Yl(l);
          var a = Ll(e, t, l);
          a !== null && (Te(a, e, l), Zn(a, e, l)), e = { cache: qc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function fg(t, e, l) {
    var a = Re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t) ? Io(e, l) : (l = Oc(t, e, l, a), l !== null && (Te(l, t, a), Po(l, e, a)));
  }
  function Fo(t, e, l) {
    var a = Re();
    $n(t, e, l, a);
  }
  function $n(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ci(t)) Io(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, f = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = f, Me(f, i))
            return qu(t, e, n, 0), Rt === null && Bu(), !1;
        } catch {
        } finally {
        }
      if (l = Oc(t, e, n, a), l !== null)
        return Te(l, t, a), Po(l, e, a), !0;
    }
    return !1;
  }
  function df(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: ls(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t)) {
      if (e) throw Error(r(479));
    } else
      e = Oc(
        t,
        l,
        a,
        2
      ), e !== null && Te(e, t, 2);
  }
  function ci(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function Io(t, e) {
    $a = ti = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Po(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, Ps(t, l);
    }
  }
  var fi = {
    readContext: ue,
    use: ai,
    useCallback: Xt,
    useContext: Xt,
    useEffect: Xt,
    useImperativeHandle: Xt,
    useLayoutEffect: Xt,
    useInsertionEffect: Xt,
    useMemo: Xt,
    useReducer: Xt,
    useRef: Xt,
    useState: Xt,
    useDebugValue: Xt,
    useDeferredValue: Xt,
    useTransition: Xt,
    useSyncExternalStore: Xt,
    useId: Xt,
    useHostTransitionStatus: Xt,
    useFormState: Xt,
    useActionState: Xt,
    useOptimistic: Xt,
    useMemoCache: Xt,
    useCacheRefresh: Xt,
    useEffectEvent: Xt
  }, td = {
    readContext: ue,
    use: ai,
    useCallback: function(t, e) {
      return ye().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Bo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ui(
        4194308,
        4,
        Go.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ui(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ui(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ye();
      e = e === void 0 ? null : e;
      var a = t();
      if (xa) {
        Ml(!0);
        try {
          t();
        } finally {
          Ml(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ye();
      if (l !== void 0) {
        var n = l(e);
        if (xa) {
          Ml(!0);
          try {
            l(e);
          } finally {
            Ml(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = fg.bind(
        null,
        ct,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ye();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = nf(t);
      var e = t.queue, l = Fo.bind(null, ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ff,
    useDeferredValue: function(t, e) {
      var l = ye();
      return sf(l, t, e);
    },
    useTransition: function() {
      var t = nf(!1);
      return t = Ko.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), ye().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ct, n = ye();
      if (st) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Rt === null)
          throw Error(r(349));
        (ht & 127) !== 0 || So(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Bo(Eo.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Fa(
        9,
        { destroy: void 0 },
        zo.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ye(), e = Rt.identifierPrefix;
      if (st) {
        var l = ll, a = el;
        l = (a & ~(1 << 32 - Ae(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = eg++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: of,
    useFormState: Do,
    useActionState: Do,
    useOptimistic: function(t) {
      var e = ye();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = df.bind(
        null,
        ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ef,
    useCacheRefresh: function() {
      return ye().memoizedState = cg.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = ye(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((jt & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, ed = {
    readContext: ue,
    use: ai,
    useCallback: Zo,
    useContext: ue,
    useEffect: cf,
    useImperativeHandle: Vo,
    useInsertionEffect: Yo,
    useLayoutEffect: Lo,
    useMemo: Xo,
    useReducer: ni,
    useRef: wo,
    useState: function() {
      return ni(zl);
    },
    useDebugValue: ff,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Qo(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ni(zl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: xo,
    useId: $o,
    useHostTransitionStatus: of,
    useFormState: Uo,
    useActionState: Uo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return _o(l, Dt, t, e);
    },
    useMemoCache: ef,
    useCacheRefresh: Wo,
    useEffectEvent: qo
  }, sg = {
    readContext: ue,
    use: ai,
    useCallback: Zo,
    useContext: ue,
    useEffect: cf,
    useImperativeHandle: Vo,
    useInsertionEffect: Yo,
    useLayoutEffect: Lo,
    useMemo: Xo,
    useReducer: af,
    useRef: wo,
    useState: function() {
      return af(zl);
    },
    useDebugValue: ff,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Dt === null ? sf(l, t, e) : Qo(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = af(zl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: xo,
    useId: $o,
    useHostTransitionStatus: of,
    useFormState: Ro,
    useActionState: Ro,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Dt !== null ? _o(l, Dt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ef,
    useCacheRefresh: Wo,
    useEffectEvent: qo
  };
  function hf(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : et({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var mf = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = Ll(t, n, a), e !== null && (Te(e, t, a), Zn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ll(t, n, a), e !== null && (Te(e, t, a), Zn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ll(t, a, l), e !== null && (Te(e, t, l), Zn(e, t, l));
    }
  };
  function ld(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Rn(l, a) || !Rn(n, u) : !0;
  }
  function ad(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && mf.enqueueReplaceState(e, e.state, null);
  }
  function Sa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = et({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function nd(t) {
    wu(t);
  }
  function ud(t) {
    console.error(t);
  }
  function id(t) {
    wu(t);
  }
  function si(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function cd(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function gf(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      si(t, e);
    }, l;
  }
  function fd(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function sd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        cd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      cd(e, l, a), typeof n != "function" && (kl === null ? kl = /* @__PURE__ */ new Set([this]) : kl.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function rg(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ha(
        e,
        l,
        n,
        !0
      ), l = ie.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Mi() : l.alternate === null && Qt === 0 && (Qt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === $u ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Pf(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === $u ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Pf(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return Pf(t, a, n), Mi(), !1;
    }
    if (st)
      return e = ie.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Hc && (t = Error(r(422), { cause: a }), qn(Le(t, l)))) : (a !== Hc && (e = Error(r(423), {
        cause: a
      }), qn(
        Le(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Le(a, l), n = gf(
        t.stateNode,
        a,
        n
      ), Xc(t, n), Qt !== 4 && (Qt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = Le(u, l), au === null ? au = [u] : au.push(u), Qt !== 4 && (Qt = 2), e === null) return !0;
    a = Le(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = gf(l.stateNode, a, t), Xc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (kl === null || !kl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = fd(n), sd(
              n,
              t,
              l,
              a
            ), Xc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var yf = Error(r(461)), Wt = !1;
  function It(t, e, l, a) {
    e.child = t === null ? ho(e, null, l, a) : ba(
      e,
      t.child,
      l,
      a
    );
  }
  function rd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var f in a)
        f !== "ref" && (i[f] = a[f]);
    } else i = a;
    return ma(e), a = Fc(
      t,
      e,
      l,
      i,
      u,
      n
    ), f = Ic(), t !== null && !Wt ? (Pc(t, e, n), El(t, e, n)) : (st && f && Vu(e), e.flags |= 1, It(t, e, a, n), e.child);
  }
  function od(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Mc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, dd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Lu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Tf(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Rn, l(i, a) && t.ref === e.ref)
        return El(t, e, n);
    }
    return e.flags |= 1, t = pl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function dd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Rn(u, a) && t.ref === e.ref)
        if (Wt = !1, e.pendingProps = a = u, Tf(t, n))
          (t.flags & 131072) !== 0 && (Wt = !0);
        else
          return e.lanes = t.lanes, El(t, e, n);
    }
    return pf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function hd(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return md(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ju(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? yo(e, u) : Kc(), po(e);
      else
        return a = e.lanes = 536870912, md(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ju(e, u.cachePool), yo(e, u), Zl(), e.memoizedState = null) : (t !== null && Ju(e, null), Kc(), Zl());
    return It(t, e, n, l), e.child;
  }
  function Wn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function md(t, e, l, a, n) {
    var u = Lc();
    return u = u === null ? null : { parent: kt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ju(e, null), Kc(), po(e), t !== null && ha(t, e, a, !0), e.childLanes = n, null;
  }
  function ri(t, e) {
    return e = oi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function gd(t, e, l) {
    return ba(e, t.child, null, l), t = ri(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function og(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (st) {
        if (a.mode === "hidden")
          return t = ri(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Wn(null, t);
        if (kc(e), (t = wt) ? (t = Gh(
          t,
          Ze
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fr(t), l.return = e, e.child = l, te = e, wt = null)) : t = null, t === null) throw Rl(e);
        return e.lanes = 536870912, null;
      }
      return ri(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (kc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = gd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (Wt || ha(t, e, l, !1), n = (l & t.childLanes) !== 0, Wt || n) {
        if (Gl.current === null) {
          if (a = Rt, a !== null && (i = tr(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, sa(t, i), Te(a, t, i), yf;
          Mi();
        }
        e = gd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, wt = Qe(i.nextSibling), te = e, st = !0, Hl = null, Ze = !1, t !== null && to(e, t), e = ri(e, a), e.flags |= 134221824;
      return e;
    }
    return t = pl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ia(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function pf(t, e, l, a, n) {
    return ma(e), l = Fc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = Ic(), t !== null && !Wt ? (Pc(t, e, n), El(t, e, n)) : (st && a && Vu(e), e.flags |= 1, It(t, e, l, n), e.child);
  }
  function yd(t, e, l, a, n, u) {
    return ma(e), e.updateQueue = null, l = bo(
      e,
      a,
      l,
      n
    ), vo(t), a = Ic(), t !== null && !Wt ? (Pc(t, e, u), El(t, e, u)) : (st && a && Vu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function pd(t, e, l, a, n) {
    if (ma(e), e.stateNode === null) {
      var u = Va, i = l.contextType;
      typeof i == "object" && i !== null && (u = ue(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = mf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Vc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? ue(i) : Va, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (hf(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && mf.enqueueReplaceState(u, u.state, null), Qn(e, a, u, n), Xn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, o = Sa(l, f);
      u.props = o;
      var b = u.context, j = l.contextType;
      i = Va, typeof j == "object" && j !== null && (i = ue(j));
      var M = l.getDerivedStateFromProps;
      j = typeof M == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, j || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || b !== i) && ad(
        e,
        u,
        a,
        i
      ), ql = !1;
      var p = e.memoizedState;
      u.state = p, Qn(e, a, u, n), Xn(), b = e.memoizedState, f || p !== b || ql ? (typeof M == "function" && (hf(
        e,
        l,
        M,
        a
      ), b = e.memoizedState), (o = ql || ld(
        e,
        l,
        o,
        a,
        p,
        b,
        i
      )) ? (j || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Zc(t, e), i = e.memoizedProps, j = Sa(l, i), u.props = j, M = e.pendingProps, p = u.context, b = l.contextType, o = Va, typeof b == "object" && b !== null && (o = ue(b)), f = l.getDerivedStateFromProps, (b = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== M || p !== o) && ad(
        e,
        u,
        a,
        o
      ), ql = !1, p = e.memoizedState, u.state = p, Qn(e, a, u, n), Xn();
      var T = e.memoizedState;
      i !== M || p !== T || ql || t !== null && t.dependencies !== null && Qu(t.dependencies) ? (typeof f == "function" && (hf(
        e,
        l,
        f,
        a
      ), T = e.memoizedState), (j = ql || ld(
        e,
        l,
        j,
        a,
        p,
        T,
        o
      ) || t !== null && t.dependencies !== null && Qu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = T), u.props = a, u.state = T, u.context = o, a = j) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Ia(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = ba(
      e,
      t.child,
      null,
      n
    ), e.child = ba(
      e,
      null,
      l,
      n
    )) : It(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = El(
      t,
      e,
      n
    ), t;
  }
  function vd(t, e, l, a) {
    return oa(), e.flags |= 256, It(t, e, l, a), e.child;
  }
  var vf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bf(t) {
    return { baseLanes: t, cachePool: io() };
  }
  function xf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= He), t;
  }
  function bd(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ce.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (st) {
        if (n ? Vl(e) : Zl(), (t = wt) ? (t = Gh(
          t,
          Ze
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: el, overflow: ll } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Fr(t), l.return = e, e.child = l, te = e, wt = null)) : t = null, t === null) throw Rl(e);
        return bs(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Zl(), n = e.mode, u = oi(
        { mode: "hidden", children: u },
        n
      ), a = ra(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = bf(l), a.childLanes = xf(
        t,
        i,
        l
      ), e.memoizedState = vf, Wn(null, a)) : (Vl(e), Sf(e, u));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var o = f.dehydrated;
      if (o !== null)
        return dg(
          t,
          e,
          u,
          i,
          a,
          o,
          f,
          l
        );
    }
    return n ? (Zl(), n = a.fallback, u = e.mode, f = t.child, o = f.sibling, a = pl(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? n = pl(o, n) : (n = ra(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Wn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = bf(l) : (u = n.cachePool, u !== null ? (f = kt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = io(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = xf(
      t,
      i,
      l
    ), e.memoizedState = vf, Wn(t.child, a)) : (Vl(e), l = t.child, t = l.sibling, l = pl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Sf(t, e) {
    return e = oi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function oi(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return ba(e, t.child, null, l), t = Sf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function dg(t, e, l, a, n, u, i, f) {
    if (l)
      return e.flags & 256 ? (Vl(e), e.flags &= -257, di(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), u = n.fallback, i = e.mode, n = oi(
        { mode: "visible", children: n.children },
        i
      ), u = ra(
        u,
        i,
        f,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ba(e, t.child, null, f), n = e.child, n.memoizedState = bf(f), n.childLanes = xf(
        t,
        a,
        f
      ), e.memoizedState = vf, Wn(null, n));
    if (Vl(e), bs(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, qn({ value: n, source: null, stack: null })), di(
        t,
        e,
        f
      );
    }
    if (Wt || ha(t, e, f, !1), a = (f & t.childLanes) !== 0, Wt || a) {
      if (Gl.current !== null)
        return di(
          t,
          e,
          f
        );
      if (a = Rt, a !== null && (n = tr(
        a,
        f
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, sa(t, n), Te(a, t, n), yf;
      return vs(u) || Mi(), di(
        t,
        e,
        f
      );
    }
    return vs(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, wt = Qe(u.nextSibling), te = e, st = !0, Hl = null, Ze = !1, t !== null && to(e, t), e = Sf(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function xd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Xu(t.return, e, l);
  }
  function Sd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Pu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function hi(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function zf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Ef(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ce.current;
    if (e.flags & 128)
      return Kn(e, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Kn(e, i), n === "backwards" && t !== null ? (zf(t), It(t, e, a, l), zf(t)) : It(t, e, a, l), a = st ? Bn : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && xd(t, l, e);
        else if (t.tag === 19)
          xd(t, l, e);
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
    switch (n) {
      case "backwards":
        l = Sd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, zf(e)), hi(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Pu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        hi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        hi(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Sd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), hi(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function zd(t, e, l) {
    var a = e.pendingProps;
    return wl(e, e.type, a.value), It(t, e, a.children, l), e.child;
  }
  function El(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Jl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ha(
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
      for (t = e.child, l = pl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = pl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Tf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Qu(t)));
  }
  function hg(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), wl(e, kt, t.memoizedState.cache), oa();
        break;
      case 27:
      case 5:
        Wi(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
        break;
      case 10:
        wl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, kc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Vl(e), e.flags |= 128, null;
          a = ha(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? bd(t, e, l) : (Vl(e), t = El(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Vl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Ef(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (ha(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Ef(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Kn(e, ce.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, hd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        wl(e, kt, t.memoizedState.cache);
    }
    return El(t, e, l);
  }
  function Ed(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Wt = !0;
      else {
        if (!Tf(t, l) && (e.flags & 128) === 0)
          return Wt = !1, hg(
            t,
            e,
            l
          );
        Wt = (t.flags & 131072) !== 0;
      }
    else
      Wt = !1, st && (e.flags & 1048576) !== 0 && Pr(e, Bn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = pa(e.elementType), e.type = t, typeof t == "function")
            Mc(t) ? (a = Sa(t, a), e.tag = 1, e = pd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = pf(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === A) {
                e.tag = 11, e = rd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === q) {
                e.tag = 14, e = od(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Z) {
                e.tag = 10, e.type = t, e = zd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = vt(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return pf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Sa(
          a,
          e.pendingProps
        ), pd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Be(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Zc(t, e), Qn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, wl(e, kt, a), a !== u.cache && Bc(
            e,
            [kt],
            l,
            !0
          ), Xn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = vd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Le(
                Error(r(424)),
                e
              ), qn(n), e = vd(
                t,
                e,
                a,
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
              for (wt = Qe(t.firstChild), te = e, st = !0, Hl = null, Ze = !0, l = ho(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (oa(), a === n) {
              e = El(
                t,
                e,
                l
              );
              break t;
            }
            It(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ia(t, e), t === null ? (l = kh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : st || (e.stateNode = Nh(
          e.type,
          e.pendingProps,
          pt.current,
          e
        )) : e.memoizedState = kh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Wi(e), t === null && st && (a = e.stateNode = Xh(
          e.type,
          e.pendingProps,
          pt.current
        ), te = e, Ze = !0, n = wt, Fl(e.type) ? (xs = n, wt = Qe(a.firstChild)) : wt = n), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ia(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && st && ((n = a = wt) && (a = c1(
          a,
          e.type,
          e.pendingProps,
          Ze
        ), a !== null ? (e.stateNode = a, te = e, wt = Qe(a.firstChild), Ze = !1, n = !0) : n = !1), n || Rl(e)), Wi(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, os(n, u) ? a = null : i !== null && os(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = Fc(
          t,
          e,
          lg,
          null,
          null,
          l
        ), pn._currentValue = n), Ia(t, e), It(t, e, a, l), e.child;
      case 6:
        return t === null && st && ((t = l = wt) && (l = f1(
          l,
          e.pendingProps,
          Ze
        ), l !== null ? (e.stateNode = l, te = e, wt = null, t = !0) : t = !1), t || Rl(e)), null;
      case 13:
        return bd(t, e, l);
      case 4:
        return Be(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ba(
          e,
          null,
          a,
          l
        ) : It(t, e, a, l), e.child;
      case 11:
        return rd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ia(t, e), It(t, e, a, l), e.child;
      case 8:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return zd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ma(e), n = ue(n), a = a(n), e.flags |= 1, It(t, e, a, l), e.child;
      case 14:
        return od(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return dd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Ef(t, e, l);
      case 31:
        return og(t, e, l);
      case 22:
        return hd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ma(e), a = ue(kt), t === null ? (n = Lc(), n === null && (n = Rt, u = qc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Vc(e), wl(e, kt, n)) : ((t.lanes & l) !== 0 && (Zc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), wl(e, kt, a)) : (a = u.cache, wl(e, kt, a), a !== n.cache && Bc(
          e,
          [kt],
          l,
          !0
        ))), It(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : st && Vu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ia(t, e), It(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Tl(t) {
    t.flags |= 4;
  }
  function jf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? Ih(e, a) : Ih(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (nh()) t.flags |= 8192;
        else
          throw va = $u, Gc;
    } else t.flags &= -16777217;
  }
  function Td(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Ph(e))
      if (nh()) t.flags |= 8192;
      else
        throw va = $u, Gc;
  }
  function mi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Fs() : 536870912, t.lanes |= e, an |= e);
  }
  function Fn(t, e) {
    if (!st)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Bt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function mg(t, e, l) {
    var a = e.pendingProps;
    switch (Uc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Bt(e), null;
      case 1:
        return Bt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), xl(kt), he(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Qa(e) ? Tl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Rc())), Bt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Tl(e), u !== null ? (Bt(e), Td(e, u)) : (Bt(e), jf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Tl(e), Bt(e), Td(e, u)) : (Bt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Tl(e), Bt(e), jf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = pt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Bt(e), e.subtreeFlags &= -33554433, null;
          }
          t = G.current, Qa(e) ? eo(e) : (t = Xh(n, a, l), e.stateNode = t, Tl(e));
        }
        return Bt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Bt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = G.current, Qa(e))
            eo(e);
          else {
            var i = fu(
              pt.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[ne] = e, u[be] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (se(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Tl(e);
          }
        }
        return Bt(e), e.subtreeFlags &= -33554433, jf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = pt.current, Qa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ne] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Eh(t.nodeValue, l)), t || Rl(e, !0);
          } else
            t = fu(t).createTextNode(
              a
            ), t[ne] = e, e.stateNode = t;
        }
        return Bt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Qa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ne] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Bt(e), t = !1;
          } else
            l = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Bt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Qa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ne] = e;
            } else
              oa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Bt(e), n = !1;
          } else
            n = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mi(e, e.updateQueue), Bt(e), null);
      case 4:
        return he(), t === null && is(e.stateNode.containerInfo), e.flags |= 67108864, Bt(e), null;
      case 10:
        return xl(e.type), Bt(e), null;
      case 19:
        if ($c(e), a = e.memoizedState, a === null) return Bt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Fn(a, !1);
          else {
            if (Qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, Fn(a, !1), t = u.updateQueue, e.updateQueue = t, mi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Wr(l, t), l = l.sibling;
                  return Kn(
                    e,
                    ce.current & 1 | 2
                  ), st && vl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && _e() > _i && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mi(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !st)
                return Bt(e), null;
            } else
              2 * _e() - a.renderingStartTime > _i && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = _e(), t.sibling = null, u = ce.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || st ? Kn(e, u) : (l = u, N(ie, e), N(ce, l), me === null && (me = e)), st && vl(e, a.treeForkCount), t;
        }
        return Bt(e), null;
      case 22:
      case 23:
        return Ce(e), Jc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Bt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Bt(e), l = e.updateQueue, l !== null && mi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && y(ya), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), xl(kt), Bt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Bt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function gg(t, e) {
    switch (Uc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return xl(kt), he(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(r(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          oa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return $c(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return he(), null;
      case 10:
        return xl(e.type), null;
      case 22:
      case 23:
        return Ce(e), Jc(), t !== null && y(ya), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return xl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function jd(t, e) {
    switch (Uc(e), e.tag) {
      case 3:
        xl(kt), he();
        break;
      case 26:
      case 27:
      case 5:
        bu(e);
        break;
      case 4:
        he();
        break;
      case 31:
        e.memoizedState !== null && Ce(e);
        break;
      case 13:
        Ce(e);
        break;
      case 19:
        $c(e);
        break;
      case 10:
        xl(e.type);
        break;
      case 22:
      case 23:
        Ce(e), Jc(), t !== null && y(ya);
        break;
      case 24:
        xl(kt);
    }
  }
  function In(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (f) {
      Ot(e, e.return, f);
    }
  }
  function Xl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, n = e;
              var o = l, b = f;
              try {
                b();
              } catch (j) {
                Ot(
                  n,
                  o,
                  j
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (j) {
      Ot(e, e.return, j);
    }
  }
  function _d(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        go(e, l);
      } catch (a) {
        Ot(t, t.return, a);
      }
    }
  }
  function Nd(t, e, l) {
    l.props = Sa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ot(t, e, a);
    }
  }
  function al(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = gl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Hh(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new we(t);
              x(
                t.child,
                !1,
                u1,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (f) {
      Ot(t, e, f);
    }
  }
  function fe(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ot(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ot(t, e, n);
        }
      else l.current = null;
  }
  function gi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Lh(
          t.stateNode,
          e[l]
        );
  }
  function Ad(t) {
    for (var e = t.return; e !== null && (Nf(e) && Lh(t.stateNode, e.stateNode), !_f(e)); )
      e = e.return;
  }
  function Pn(t) {
    for (var e = t.return; e !== null && (Nf(e) && i1(t.stateNode, e.stateNode), !_f(e)); )
      e = e.return;
  }
  function _f(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Nf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Af(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Ot(t, t.return, n);
    }
  }
  function Of(t, e, l) {
    try {
      var a = t.stateNode;
      Gg(a, t.type, l, e), a[be] = e;
    } catch (n) {
      Ot(t, t.return, n);
    }
  }
  function Od(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fl(t.type) || t.tag === 4;
  }
  function Mf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Od(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Fl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Cf(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = tl)), gi(t, a), Et = !0;
    else if (n !== 4 && (n === 27 && (gi(t, a), a = null, Fl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Cf(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Cf(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function yi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), gi(t, a), Et = !0;
    else if (n !== 4 && (n === 27 && (gi(t, a), a = null, Fl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (yi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        yi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Md(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      se(e, a, l), e[ne] = t, e[be] = l;
    } catch (u) {
      Ot(t, t.return, u);
    }
  }
  var pi = !1, De = null;
  function Cd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (pi = !0);
  }
  var nl = null;
  function Dd() {
    var t = nl;
    return nl = null, t;
  }
  var Se = 0;
  function Pa(t, e, l, a, n) {
    return Se = 0, Ud(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Ud(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var f = ms(i);
          a.push(f), f.view && (u = !0);
        } else
          u || ms(i).view && (u = !0);
        pi = !0, Dh(
          i,
          Se === 0 ? e : e + "_" + Se,
          l
        ), Se++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Ud(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ul(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Uh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ul(
        t.child,
        e
      )), t = t.sibling;
  }
  function vi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (vi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = yl(e.default, e.share), e !== "none" && (Pa(
            t,
            l,
            e,
            null,
            !1
          ) || ul(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Df(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = gl(a, l), u = yl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Pa(t, n, u, null, !1) ? (vi(t), l.paired || e || fn(t, a.onEnter)) : ul(t.child, !1) : vi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Df(t, e), t = t.sibling;
    else vi(t);
  }
  function Uf(t) {
    if (De !== null && De.size !== 0) {
      var e = De;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = yl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Pa(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, fn(t, l.onShare)) : ul(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Uf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Hf(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = gl(e, t.stateNode), a = De !== null ? De.get(l) : void 0, n = yl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Pa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, De.delete(l), fn(t, e.onShare)) : fn(t, e.onExit) : ul(t.child, !1)), De !== null && Uf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hf(t), t = t.sibling;
    else
      De !== null && Uf(t);
  }
  function Hd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = gl(e, t.stateNode);
        e = yl(e.default, e.update), t.flags &= -5, e !== "none" && Pa(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Hd(t);
      t = t.sibling;
    }
  }
  function Rf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ul(t.child, !1));
          }
          Rf(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ul(t.child, !1), Rf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else Rf(t);
  }
  function Rd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ul(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Rd(t), t = t.sibling;
  }
  function wf(t, e, l, a, n, u, i) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && Se < u.length) {
          var b = u[Se], j = ms(o);
          (b.view || j.view) && (f = !0);
          var M;
          if (M = (t.flags & 4) === 0)
            if (j.clip) M = !0;
            else {
              M = b.rect;
              var p = j.rect;
              M = M.y !== p.y || M.x !== p.x || M.height !== p.height || M.width !== p.width;
            }
          M && (t.flags |= 4), j.abs ? j = !b.abs : (b = b.rect, j = j.rect, j = b.height !== j.height || b.width !== j.width), j && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Dh(
          o,
          Se === 0 ? l : l + "_" + Se,
          n
        ), f && (t.flags & 4) !== 0 || (nl === null && (nl = []), nl.push(
          o,
          Se === 0 ? a : a + "_" + Se,
          e.memoizedProps
        )), Se++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : wf(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function wd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = gl(l, a), u = yl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        Se = 0, n = wf(
          a,
          f,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && fn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && wd(t);
      t = t.sibling;
    }
  }
  var ee = !1, Nt = !1, il = !1, Bf = !1, Bd = typeof WeakSet == "function" ? WeakSet : Set, le = null, cl = !1, tu = !1, xi = !1, qf = !1;
  function yg(t, e, l) {
    if (t = t.containerInfo, ss = vn, t = Lr(t), Ec(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, o = -1, b = -1, j = 0, M = 0, p = t, T = null;
            e: for (; ; ) {
              for (var L; p !== a || u !== 0 && p.nodeType !== 3 || (o = f + u), p !== i || n !== 0 && p.nodeType !== 3 || (b = f + n), p.nodeType === 3 && (f += p.nodeValue.length), (L = p.firstChild) !== null; )
                T = p, p = L;
              for (; ; ) {
                if (p === t) break e;
                if (T === a && ++j === u && (o = f), T === i && ++M === n && (b = f), (L = p.nextSibling) !== null) break;
                p = T, T = p.parentNode;
              }
              p = L;
            }
            a = o === -1 || b === -1 ? null : { start: o, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (rs = { focusedElem: t, selectionRange: a }, vn = !1, l = (l & 335544064) === l, le = e, e = l ? 9270 : 1024; le !== null; ) {
      if (t = le, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Hf(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Cd(t), Si(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Hf(a), Si(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Cd(t), Si(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, le = a) : (l && Hd(t), Si(l));
      }
    }
    De = null;
  }
  function Si(t) {
    for (; le !== null; ) {
      var e = le, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var i = Sa(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (f) {
              Ot(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              ps(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ps(a);
                  break;
                default:
                  a.textContent = "";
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
          l && a !== null && (l = gl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = yl(n.default, n.update), n !== "none" && Pa(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, le = a;
        break;
      }
      le = e.return;
    }
  }
  function qd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        fl(t, l), a & 4 && In(5, l);
        break;
      case 1:
        if (fl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              Ot(l, l.return, i);
            }
          else {
            var n = Sa(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              Ot(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && _d(l), a & 512 && al(l, l.return);
        break;
      case 3:
        if (fl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            go(t, e);
          } catch (i) {
            Ot(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Md(l);
      case 26:
      case 5:
        fl(t, l), e === null && a & 4 && Af(l), a & 512 && al(l, l.return);
        break;
      case 12:
        fl(t, l);
        break;
      case 31:
        fl(t, l), a & 4 && Vd(t, l);
        break;
      case 13:
        fl(t, l), a & 4 && Zd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Ag.bind(
          null,
          l
        ), s1(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ee, !a) {
          var u = e !== null && e.memoizedState !== null || Nt;
          e = ee, n = Nt, ee = a, (Nt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Fe(
            t,
            l,
            a
          )) : fl(t, l), ee = e, Nt = n;
        }
        break;
      case 30:
        fl(t, l), a & 512 && al(l, l.return);
        break;
      case 7:
        a & 512 && al(l, l.return);
      default:
        fl(t, l);
    }
  }
  function Yf(t, e) {
    for (t = t.child; t !== null; )
      Yd(t, e), t = t.sibling;
  }
  function Yd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (o) {
          Ot(t, t.return, o);
        }
        Lf(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Et = !0;
        } catch (o) {
          Ot(t, t.return, o);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? Ch(f, !0) : Ch(t.stateNode, !1);
        } catch (o) {
          Ot(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Yf(t, e);
        break;
      default:
        Yf(t, e);
    }
  }
  function Lf(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Yd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Lf(l, a);
              break t;
            default:
              Lf(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Ld(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Ld(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && _u(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Yt = null, ze = !1;
  function $e(t, e, l) {
    for (l = l.child; l !== null; )
      Gd(t, e, l), l = l.sibling;
  }
  function Gd(t, e, l) {
    if (Ne && typeof Ne.onCommitFiberUnmount == "function")
      try {
        Ne.onCommitFiberUnmount(En, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Nt || fe(l, e), $e(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Nt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Nt || fe(l, e), Pn(l);
        var a = Yt, n = ze;
        Fl(l.type) && (Yt = l.stateNode, ze = !1), $e(
          t,
          e,
          l
        ), Qh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Yt = a, ze = n;
        break;
      case 5:
        Nt || fe(l, e), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = Yt, n = ze, Yt = null, $e(
          t,
          e,
          l
        ), Yt = a, ze = n, Yt !== null)
          if (ze)
            try {
              (Yt.nodeType === 9 ? Yt.body : Yt.nodeName === "HTML" ? Yt.ownerDocument.body : Yt).removeChild(l.stateNode), Et = !0;
            } catch (u) {
              Ot(
                l,
                e,
                u
              );
            }
          else
            try {
              Yt.removeChild(l.stateNode), Et = !0;
            } catch (u) {
              Ot(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Yt !== null && (ze ? (t = Yt, Mh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), bn(t)) : Mh(Yt, l.stateNode));
        break;
      case 4:
        a = Yt, n = ze, Yt = l.stateNode.containerInfo, ze = !0, $e(
          t,
          e,
          l
        ), Yt = a, ze = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xl(2, l, e), Nt || Xl(4, l, e), $e(
          t,
          e,
          l
        );
        break;
      case 1:
        Nt || (fe(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Nd(
          l,
          e,
          a
        )), $e(
          t,
          e,
          l
        );
        break;
      case 21:
        $e(
          t,
          e,
          l
        );
        break;
      case 22:
        Nt = (a = Nt) || l.memoizedState !== null, $e(
          t,
          e,
          l
        ), Nt = a;
        break;
      case 30:
        fe(l, e), $e(
          t,
          e,
          l
        );
        break;
      case 7:
        Nt || fe(l, e), $e(
          t,
          e,
          l
        );
        break;
      default:
        $e(
          t,
          e,
          l
        );
    }
  }
  function Vd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        bn(t);
      } catch (l) {
        Ot(e, e.return, l);
      }
    }
  }
  function Zd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        bn(t);
      } catch (l) {
        Ot(e, e.return, l);
      }
  }
  function pg(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Bd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Bd()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function zi(t, e) {
    var l = pg(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Og.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function pe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, f = e, o = f;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Fl(o.type)) {
                Yt = o.stateNode, ze = !1;
                break t;
              }
              break;
            case 5:
              Yt = o.stateNode, ze = !1;
              break t;
            case 3:
            case 4:
              Yt = o.stateNode.containerInfo, ze = !0;
              break t;
          }
          o = o.return;
        }
        if (Yt === null) throw Error(r(160));
        Gd(i, f, u), Yt = null, ze = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Xd(e, t, l), e = e.sibling;
  }
  var We = null;
  function Xd(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        pe(e, t, l), ve(t), n & 4 && (Xl(3, t, t.return), In(3, t), Xl(5, t, t.return));
        break;
      case 1:
        pe(e, t, l), ve(t), n & 512 && (Nt || a === null || fe(a, a.return)), n & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = We, pe(e, t, l), ve(t), n & 512 && (Nt || a === null || fe(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = Nh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[_n] || a[ne] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), se(a, e, l), a[ne] = t, Pt(a), e = a;
                        break t;
                      case "link":
                        if (u = Fh(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = Fh(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[ne] = t, Pt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || Ts(u, t.type, t.stateNode);
            else
              t.stateNode = Wh(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Nt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || Ts(u, t.type, t.stateNode) : Wh(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Of(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        pe(e, t, l), ve(t), n & 512 && (Nt || a === null || fe(a, a.return)), a !== null && n & 4 && Of(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = il, il = !1, pe(e, t, l), il = u, ve(t), n & 512 && (Nt || a === null || fe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ra(e, ""), Et = !0;
          } catch (j) {
            Ot(t, t.return, j);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Of(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Bf = !0);
        break;
      case 6:
        if (pe(e, t, l), ve(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Et = !0;
          } catch (j) {
            Ot(t, t.return, j);
          }
        }
        break;
      case 3:
        if (Et = !1, Bi = null, u = We, We = su(e.containerInfo), pe(e, t, l), We = u, ve(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(e.containerInfo);
          } catch (j) {
            Ot(t, t.return, j);
          }
        Bf && (Bf = !1, Qd(t)), Et = !1;
        break;
      case 4:
        n = il, il = ee, a = rr(), u = We, We = su(
          t.stateNode.containerInfo
        ), pe(e, t, l), ve(t), We = u, Et && tu && (xi = !0), Et = a, il = n;
        break;
      case 12:
        pe(e, t, l), ve(t);
        break;
      case 31:
        pe(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, zi(t, e)));
        break;
      case 13:
        pe(e, t, l), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ji = _e()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, zi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var f = ee, o = Nt, b = il;
        ee = f || u, il = b || u, Nt = o || i, pe(e, t, l), Nt = o, il = b, ee = f, ve(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || ee || Nt || (e = i || Nt, l = ee, a = Nt, ee = u || ee, Nt = e, Ql(t, 2), ee = l, Nt = a), !u && il || Yf(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, zi(t, l))));
        break;
      case 19:
        pe(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, zi(t, e)));
        break;
      case 30:
        n & 512 && (Nt || a === null || fe(a, a.return)), n = rr(), u = tu, i = (l & 335544064) === l, f = t.memoizedProps, tu = i && yl(
          f.default,
          f.update
        ) !== "none", pe(e, t, l), ve(t), i && a !== null && Et && (t.flags |= 4), tu = u, Et = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Nt || a === null || fe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        pe(e, t, l), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Od(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Nf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (_f(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var f = l.stateNode, o = Mf(t);
            yi(
              t,
              o,
              f,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (Ra(b, ""), l.flags &= -33);
            var j = Mf(t);
            yi(
              t,
              j,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var M = l.stateNode.containerInfo, p = Mf(t);
            Cf(
              t,
              p,
              M,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (T) {
        Ot(t, t.return, T);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Qd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Qd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, vn = !0, e.reset(), vn = !1), t = t.sibling;
      }
  }
  function tn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Kd(e, t), e = e.sibling;
    else wd(e);
  }
  function Kd(t, e) {
    var l = t.alternate;
    if (l === null) Df(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (qf = cl = !1, Dd(), tn(e, t), !cl && !xi) {
            if (t = nl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Uh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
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
            )), qf = !0;
          }
          nl = null;
          break;
        case 5:
          tn(e, t);
          break;
        case 4:
          a = cl, cl = !1, tn(e, t), cl && (xi = !0), cl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Df(t, !1) : tn(e, t));
          break;
        case 30:
          a = cl, n = Dd(), cl = !1, tn(e, t), cl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = gl(u, i), i = gl(l.memoizedProps, i);
          var f = yl(u.default, u.update);
          f === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, Se = 0, e = wf(
            t,
            l,
            e,
            i,
            f,
            u,
            !0
          ), Se !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (fn(
            t,
            t.memoizedProps.onUpdate
          ), nl = n) : n !== null && (n.push.apply(n, nl), nl = n), cl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          tn(e, t);
      }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        qd(t, e.alternate, e), e = e.sibling;
  }
  function Ql(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Xl(4, l, l.return), Ql(
            l,
            a
          );
          break;
        case 1:
          fe(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Nd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Qh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          fe(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Ql(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          fe(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Nt || n.parentNode.removeChild(n), Ql(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ql(
            l,
            a
          );
          break;
        case 30:
          fe(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          fe(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Fe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, f = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Fe(
            n,
            u,
            l
          ), In(4, u);
          break;
        case 1:
          if (Fe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (j) {
              Ot(a, a.return, j);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  mo(b[n], o);
            } catch (j) {
              Ot(a, a.return, j);
            }
          }
          f && i & 64 && _d(u), al(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Md(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Ad(u), Fe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Af(u), al(u, u.return);
          break;
        case 6:
          Ad(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || ee || Ts(
            su(o.ownerDocument),
            u.type,
            o
          ), Fe(
            n,
            u,
            l
          ), f && a === null && i & 4 && Af(u), al(u, u.return);
          break;
        case 12:
          Fe(
            n,
            u,
            l
          );
          break;
        case 31:
          Fe(
            n,
            u,
            l
          ), f && i & 4 && Vd(n, u);
          break;
        case 13:
          Fe(
            n,
            u,
            l
          ), f && i & 4 && Zd(n, u);
          break;
        case 22:
          u.memoizedState === null && Fe(
            n,
            u,
            l
          ), al(u, u.return);
          break;
        case 30:
          Fe(
            n,
            u,
            l
          ), al(u, u.return);
          break;
        case 7:
          al(u, u.return);
        default:
          Fe(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Gf(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function Vf(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Jd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Rd(e);
  }
  function Jd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && bi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && In(9, e);
        break;
      case 1:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Xe(
          t,
          e,
          l,
          a
        ), n && qf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Yn(u)));
        break;
      case 12:
        if (u & 2048) {
          Xe(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, f = i.id, o = i.onPostCommit;
            typeof o == "function" && o(
              f,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Ot(e, e.return, b);
          }
        } else
          Xe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, f = e.alternate, e.memoizedState !== null ? (n && f !== null && f.memoizedState === null && bi(f), i._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : eu(
          t,
          e
        )) : (n && f !== null && f.memoizedState !== null && bi(e), i._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, en(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Gf(f, e);
        break;
      case 24:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && Vf(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ul(u.child, !0), ul(e.child, !0))), Xe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Xe(
          t,
          e,
          l,
          a
        );
    }
  }
  function en(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, f = l, o = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          en(
            u,
            i,
            f,
            o,
            n
          ), In(8, i);
          break;
        case 23:
          break;
        case 22:
          var j = i.stateNode;
          i.memoizedState !== null ? j._visibility & 2 ? en(
            u,
            i,
            f,
            o,
            n
          ) : eu(
            u,
            i
          ) : (j._visibility |= 2, en(
            u,
            i,
            f,
            o,
            n
          )), n && b & 2048 && Gf(
            i.alternate,
            i
          );
          break;
        case 24:
          en(
            u,
            i,
            f,
            o,
            n
          ), n && b & 2048 && Vf(i.alternate, i);
          break;
        default:
          en(
            u,
            i,
            f,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function eu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            eu(l, a), n & 2048 && Gf(
              a.alternate,
              a
            );
            break;
          case 24:
            eu(l, a), n & 2048 && Vf(a.alternate, a);
            break;
          default:
            eu(l, a);
        }
        e = e.sibling;
      }
  }
  var za = 8192;
  function Ea(t, e, l) {
    if (t.subtreeFlags & za)
      for (t = t.child; t !== null; )
        kd(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function kd(t, e, l) {
    switch (t.tag) {
      case 26:
        Ea(
          t,
          e,
          l
        ), t.flags & za && (t.memoizedState !== null ? E1(
          l,
          We,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && e0(l, t)));
        break;
      case 5:
        Ea(
          t,
          e,
          l
        ), t.flags & za && (t = t.stateNode, (e & 335544128) === e && e0(l, t));
        break;
      case 3:
      case 4:
        var a = We;
        We = su(t.stateNode.containerInfo), Ea(
          t,
          e,
          l
        ), We = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = za, za = 16777216, Ea(
          t,
          e,
          l
        ), za = a) : Ea(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & za) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, De === null && (De = /* @__PURE__ */ new Map()), De.set(a, n);
        }
        Ea(
          t,
          e,
          l
        );
        break;
      default:
        Ea(
          t,
          e,
          l
        );
    }
  }
  function $d(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function lu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, Fd(
            a,
            t
          );
        }
      $d(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Wd(t), t = t.sibling;
  }
  function Wd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        lu(t), t.flags & 2048 && Xl(9, t, t.return);
        break;
      case 3:
        lu(t);
        break;
      case 12:
        lu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ei(t)) : lu(t);
        break;
      default:
        lu(t);
    }
  }
  function Ei(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, Fd(
            a,
            t
          );
        }
      $d(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, e, e.return), Ei(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ei(e));
          break;
        default:
          Ei(e);
      }
      t = t.sibling;
    }
  }
  function Fd(t, e) {
    for (; le !== null; ) {
      var l = le;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Yn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, le = a;
      else
        t: for (l = t; le !== null; ) {
          a = le;
          var n = a.sibling, u = a.return;
          if (Ld(a), a === l) {
            le = null;
            break t;
          }
          if (n !== null) {
            n.return = u, le = n;
            break t;
          }
          le = u;
        }
    }
  }
  var vg = {
    getCacheForType: function(t) {
      var e = ue(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue(kt).controller.signal;
    }
  }, bg = typeof WeakMap == "function" ? WeakMap : Map, jt = 0, Rt = null, rt = null, ht = 0, At = 0, Ue = null, Kl = !1, ln = !1, Zf = !1, jl = 0, Qt = 0, Jl = 0, Ta = 0, Ti = 0, He = 0, an = 0, au = null, Ee = null, Xf = !1, ji = 0, Id = 0, _i = 1 / 0, Ni = null, kl = null, Gt = 0, Ie = null, ja = null, sl = 0, Qf = 0, Kf = null, Pd = null, nn = null, un = null, cn = null, nu = 0, Ai = null;
  function Re() {
    return (jt & 2) !== 0 && ht !== 0 ? ht & -ht : k.T !== null ? ls() : er();
  }
  function th() {
    if (He === 0)
      if ((ht & 536870912) === 0 || st) {
        var t = zu;
        zu <<= 1, (zu & 3932160) === 0 && (zu = 262144), He = t;
      } else He = 536870912;
    return t = ie.current, t !== null && (t.flags |= 32), He;
  }
  function fn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Hh(
        gl(t.memoizedProps, l)
      )), un === null && (un = []), un.push(e.bind(null, a));
    }
  }
  function Te(t, e, l) {
    (t === Rt && (At === 2 || At === 9) || t.cancelPendingCommit !== null) && (sn(t, 0), $l(
      t,
      ht,
      He,
      !1
    )), jn(t, l), ((jt & 2) === 0 || t !== Rt) && (t === Rt && ((jt & 2) === 0 && (Ta |= l), Qt === 4 && $l(
      t,
      ht,
      He,
      !1
    )), rl(t));
  }
  function eh(t, e, l) {
    if ((jt & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Tn(t, e), n = a ? zg(t, e) : kf(t, e, !0), u = a;
    do {
      if (n === 0) {
        ln && !a && $l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !xg(l)) {
          n = kf(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var f = t;
              n = au;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (sn(f, i).flags |= 256), i = kf(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Zf && !o) {
                  f.errorRecoveryDisabledLanes |= u, Ta |= u, n = 4;
                  break t;
                }
                u = Ee, Ee = n, u !== null && (Ee === null ? Ee = u : Ee.push.apply(
                  Ee,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          sn(t, 0), $l(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              $l(
                a,
                e,
                He,
                !Kl
              );
              break t;
            case 2:
              Ee = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (n = ji + 300 - _e(), 10 < n)) {
            if ($l(
              a,
              e,
              He,
              !Kl
            ), Tu(a, 0, !0) !== 0) break t;
            sl = e, a.timeoutHandle = hs(
              lh.bind(
                null,
                a,
                l,
                Ee,
                Ni,
                Xf,
                e,
                He,
                Ta,
                an,
                Kl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          lh(
            a,
            l,
            Ee,
            Ni,
            Xf,
            e,
            He,
            Ta,
            an,
            Kl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    rl(t);
  }
  function lh(t, e, l, a, n, u, i, f, o, b, j, M, p, T) {
    t.timeoutHandle = -1;
    var L = e.subtreeFlags, K = (u & 335544064) === u;
    if (M = null, (K || L & 8192 || (L & 16785408) === 16785408) && (M = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tl
    }, De = null, kd(
      e,
      u,
      M
    ), K && (L = M, K = t.containerInfo, K = (K.nodeType === 9 ? K : K.ownerDocument).__reactViewTransition, K != null && (L.count++, L.waitingForViewTransition = !0, L = du.bind(L), K.finished.then(L, L))), L = (u & 62914560) === u ? ji - _e() : (u & 4194048) === u ? Id - _e() : 0, L = T1(
      M,
      L
    ), L !== null)) {
      sl = u, t.cancelPendingCommit = L(
        rh.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          f,
          o,
          b,
          j,
          M,
          null,
          p,
          T
        )
      ), $l(t, u, i, !b);
      return;
    }
    rh(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      f,
      o,
      b,
      j,
      M
    );
  }
  function xg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Me(u(), n)) return !1;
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
  function $l(t, e, l, a) {
    e = Ws(t, e), e &= ~Ti, e &= ~Ta, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ae(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Is(t, l, e);
  }
  function Oi() {
    return (jt & 6) === 0 ? (uu(0), !1) : !0;
  }
  function Jf() {
    if (rt !== null) {
      if (At === 0)
        var t = rt.return;
      else
        t = rt, bl = da = null, tf(t), ka = null, Vn = 0, t = rt;
      for (; t !== null; )
        jd(t.alternate, t), t = t.return;
      rt = null;
    }
  }
  function sn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Xg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), sl = 0, Jf(), Rt = t, rt = l = pl(t.current, null), ht = e, At = 0, Ue = null, Kl = !1, ln = Tn(t, e), Zf = !1, an = He = Ti = Ta = Jl = Qt = 0, Ee = au = null, Xf = !1, jl = Ws(t, e), Bu(), l;
  }
  function ah(t, e) {
    ct = null, k.H = fi, e === Ja || e === ku ? (e = so(), At = 3) : e === Gc ? (e = so(), At = 4) : At = e === yf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ue = e, rt === null && (Qt = 1, si(
      t,
      Le(e, t.current)
    ));
  }
  function nh() {
    var t = ie.current;
    return t === null ? !0 : (ht & 4194048) === ht ? me === null : (ht & 62914560) === ht || (ht & 536870912) !== 0 ? t === me : !1;
  }
  function uh() {
    var t = k.H;
    return k.H = fi, t === null ? fi : t;
  }
  function ih() {
    var t = k.A;
    return k.A = vg, t;
  }
  function Mi() {
    Qt = 4, Kl || (ht & 4194048) !== ht && ie.current !== null || (ln = !0), (Jl & 134217727) === 0 && (Ta & 134217727) === 0 || Rt === null || $l(
      Rt,
      ht,
      He,
      !1
    );
  }
  function kf(t, e, l) {
    var a = jt;
    jt |= 2;
    var n = uh(), u = ih();
    (Rt !== t || ht !== e) && (Ni = null, sn(t, e)), e = !1;
    var i = Qt;
    t: do
      try {
        if (At !== 0 && rt !== null) {
          var f = rt, o = Ue;
          switch (At) {
            case 8:
              Jf(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ie.current === null && (e = !0);
              var b = At;
              if (At = 0, Ue = null, rn(t, f, o, b), l && ln) {
                i = 0;
                break t;
              }
              break;
            default:
              b = At, At = 0, Ue = null, rn(t, f, o, b);
          }
        }
        Sg(), i = Qt;
        break;
      } catch (j) {
        ah(t, j);
      }
    while (!0);
    return e && t.shellSuspendCounter++, bl = da = null, jt = a, k.H = n, k.A = u, rt === null && (Rt = null, ht = 0, Bu()), i;
  }
  function Sg() {
    for (; rt !== null; ) ch(rt);
  }
  function zg(t, e) {
    var l = jt;
    jt |= 2;
    var a = uh(), n = ih();
    Rt !== t || ht !== e ? (Ni = null, _i = _e() + 500, sn(t, e)) : ln = Tn(
      t,
      e
    );
    t: do
      try {
        if (At !== 0 && rt !== null) {
          e = rt;
          var u = Ue;
          e: switch (At) {
            case 1:
              At = 0, Ue = null, rn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (co(u)) {
                At = 0, Ue = null, fh(e);
                break;
              }
              e = function() {
                At !== 2 && At !== 9 || Rt !== t || (At = 7), rl(t);
              }, u.then(e, e);
              break t;
            case 3:
              At = 7;
              break t;
            case 4:
              At = 5;
              break t;
            case 7:
              co(u) ? (At = 0, Ue = null, fh(e)) : (At = 0, Ue = null, rn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (rt.tag) {
                case 26:
                  i = rt.memoizedState;
                case 5:
                case 27:
                  var f = rt;
                  if (i ? Ph(i) : f.stateNode.complete) {
                    At = 0, Ue = null;
                    var o = f.sibling;
                    if (o !== null) rt = o;
                    else {
                      var b = f.return;
                      b !== null ? (rt = b, Ci(b)) : rt = null;
                    }
                    break e;
                  }
              }
              At = 0, Ue = null, rn(t, e, u, 5);
              break;
            case 6:
              At = 0, Ue = null, rn(t, e, u, 6);
              break;
            case 8:
              Jf(), Qt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Eg();
        break;
      } catch (j) {
        ah(t, j);
      }
    while (!0);
    return bl = da = null, k.H = a, k.A = n, jt = l, rt !== null ? 0 : (Rt = null, ht = 0, Bu(), Qt);
  }
  function Eg() {
    for (; rt !== null && !L0(); )
      ch(rt);
  }
  function ch(t) {
    var e = Ed(t.alternate, t, jl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : rt = e;
  }
  function fh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = yd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ht
        );
        break;
      case 11:
        e = yd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ht
        );
        break;
      case 5:
        tf(e);
        var a = e;
        a === te && (st ? (Zu(a), a.tag === 5 && a.stateNode != null && (wt = a.stateNode)) : (Zu(a), st = !0));
      default:
        jd(l, e), e = rt = Wr(e, jl), e = Ed(l, e, jl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : rt = e;
  }
  function rn(t, e, l, a) {
    bl = da = null, tf(e), ka = null, Vn = 0;
    var n = e.return;
    try {
      if (rg(
        t,
        n,
        e,
        l,
        ht
      )) {
        Qt = 1, si(
          t,
          Le(l, t.current)
        ), rt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw rt = n, u;
      Qt = 1, si(
        t,
        Le(l, t.current)
      ), rt = null;
      return;
    }
    e.flags & 32768 ? (st || a === 1 ? t = !0 : ln || (ht & 536870912) !== 0 ? t = !1 : (Kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ie.current, a !== null && a.tag === 13 && (a.flags |= 16384))), sh(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        sh(
          e,
          Kl
        );
        return;
      }
      t = e.return;
      var l = mg(
        e.alternate,
        e,
        jl
      );
      if (l !== null) {
        rt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        rt = e;
        return;
      }
      rt = e = t;
    } while (e !== null);
    Qt === 0 && (Qt = 5);
  }
  function sh(t, e) {
    do {
      var l = gg(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, rt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        rt = t;
        return;
      }
      rt = t = l;
    } while (t !== null);
    Qt = 6, rt = null;
  }
  function rh(t, e, l, a, n, u, i, f, o, b, j, M) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Gt !== 0);
    if ((jt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Rt && (rt = Rt = null, ht = 0), ja = e, Ie = t, sl = l, Kf = n, Pd = a, Tg(
        t,
        e,
        l,
        i,
        f,
        o,
        M
      );
    }
  }
  function Tg(t, e, l, a, n, u, i) {
    var f = e.lanes | e.childLanes;
    if (Qf = f, f |= Ac, W0(
      t,
      l,
      f,
      a,
      n,
      u
    ), un = null, (l & 335544064) === l ? (cn = Im(t), a = 10262) : (cn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Mg(xu, function() {
      return If(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), pi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = k.T, k.T = null, n = lt.p, lt.p = 2, u = jt, jt |= 4;
      try {
        yg(t, e, l);
      } finally {
        jt = u, lt.p = n, k.T = a;
      }
    }
    Gt = 1, pi ? nn = Wg(
      i,
      t.containerInfo,
      cn,
      $f,
      Wf,
      _g,
      Ff,
      If,
      jg
    ) : ($f(), Wf(), Ff());
  }
  function jg(t) {
    if (Gt !== 0) {
      var e = Ie.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function _g() {
    Gt === 3 && (Gt = 0, Kd(ja, Ie), Gt = 4);
  }
  function $f() {
    if (Gt === 1) {
      Gt = 0;
      var t = Ie, e = ja, l = sl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = k.T, k.T = null;
        var n = lt.p;
        lt.p = 2;
        var u = jt;
        jt |= 4;
        try {
          tu = xi = !1, Xd(e, t, l), l = rs;
          var i = Lr(t.containerInfo), f = l.focusedElem, o = l.selectionRange;
          if (i !== f && f && f.ownerDocument && Yr(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && Ec(f)) {
              var b = o.start, j = o.end;
              if (j === void 0 && (j = b), "selectionStart" in f)
                f.selectionStart = b, f.selectionEnd = Math.min(
                  j,
                  f.value.length
                );
              else {
                var M = f.ownerDocument || document, p = M && M.defaultView || window;
                if (p.getSelection) {
                  var T = p.getSelection(), L = f.textContent.length, K = Math.min(o.start, L), ft = o.end === void 0 ? K : Math.min(o.end, L);
                  !T.extend && K > ft && (i = ft, ft = K, K = i);
                  var v = qr(
                    f,
                    K
                  ), h = qr(
                    f,
                    ft
                  );
                  if (v && h && (T.rangeCount !== 1 || T.anchorNode !== v.node || T.anchorOffset !== v.offset || T.focusNode !== h.node || T.focusOffset !== h.offset)) {
                    var S = M.createRange();
                    S.setStart(v.node, v.offset), T.removeAllRanges(), K > ft ? (T.addRange(S), T.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), T.addRange(S));
                  }
                }
              }
            }
            for (M = [], T = f; T = T.parentNode; )
              T.nodeType === 1 && M.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < M.length; f++) {
              var O = M[f];
              O.element.scrollLeft = O.left, O.element.scrollTop = O.top;
            }
          }
          vn = !!ss, rs = ss = null;
        } finally {
          jt = u, lt.p = n, k.T = a;
        }
      }
      t.current = e, Gt = 2;
    }
  }
  function Wf() {
    if (Gt === 2) {
      Gt = 0;
      var t = Ie, e = ja, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = k.T, k.T = null;
        var a = lt.p;
        lt.p = 2;
        var n = jt;
        jt |= 4;
        try {
          qd(t, e.alternate, e);
        } finally {
          jt = n, lt.p = a, k.T = l;
        }
      }
      Gt = 3;
    }
  }
  function Ff() {
    if (Gt === 4 || Gt === 3) {
      Gt = 0;
      var t = nn;
      nn = null, G0();
      var e = Ie, l = ja, a = sl, n = Pd, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Gt = 5 : (Gt = 0, ja = Ie = null, oh(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (kl = null), uc(a), l = l.stateNode, Ne && typeof Ne.onCommitFiberRoot == "function")
        try {
          Ne.onCommitFiberRoot(
            En,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = k.T, u = lt.p, lt.p = 2, k.T = null;
        try {
          for (var i = e.onRecoverableError, f = 0; f < n.length; f++) {
            var o = n[f];
            i(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          k.T = l, lt.p = u;
        }
      }
      if (n = un, i = cn, cn = null, n !== null && (un = null, i === null && (i = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (sl & 3) !== 0 && Di(), rl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ai ? nu++ : (nu = 0, Ai = e) : (nu = 0, Ai = null), uu(0);
    }
  }
  function oh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Di() {
    return nn !== null && (nn.skipTransition(), nn = null), $f(), Wf(), Ff(), If();
  }
  function If() {
    if (Gt !== 5) return !1;
    var t = Ie, e = Qf;
    Qf = 0;
    var l = uc(sl), a = k.T, n = lt.p;
    try {
      lt.p = 32 > l ? 32 : l, k.T = null, l = Kf, Kf = null;
      var u = Ie, i = sl;
      if (Gt = 0, ja = Ie = null, sl = 0, (jt & 6) !== 0) throw Error(r(331));
      var f = jt;
      if (jt |= 4, Wd(u.current), Jd(
        u,
        u.current,
        i,
        l
      ), jt = f, uu(0, !1), Ne && typeof Ne.onPostCommitFiberRoot == "function")
        try {
          Ne.onPostCommitFiberRoot(En, u);
        } catch {
        }
      return !0;
    } finally {
      lt.p = n, k.T = a, oh(t, e);
    }
  }
  function dh(t, e, l) {
    e = Le(l, e), e = gf(t.stateNode, e, 2), t = Ll(t, e, 2), t !== null && (jn(t, 2), rl(t));
  }
  function Ot(t, e, l) {
    if (t.tag === 3)
      dh(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          dh(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (kl === null || !kl.has(a))) {
            t = Le(l, t), l = fd(2), a = Ll(e, l, 2), a !== null && (sd(
              l,
              a,
              e,
              t
            ), jn(a, 2), rl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Pf(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new bg();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Zf = !0, n.add(l), t = Ng.bind(null, t, e, l), e.then(t, t));
  }
  function Ng(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Rt === t && (ht & l) === l && ((Qt === 4 || Qt === 3 && (ht & 62914560) === ht && 300 > _e() - ji) && (jt & 2) === 0 ? sn(t, 0) : Ti |= l, an === ht && (an = 0)), rl(t);
  }
  function hh(t, e) {
    e === 0 && (e = Fs()), t = sa(t, e), t !== null && (jn(t, e), rl(t));
  }
  function Ag(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), hh(t, l);
  }
  function Og(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(e), hh(t, l);
  }
  function Mg(t, e) {
    return ec(t, e);
  }
  var on = null, dn = null, ts = !1, Ui = !1, es = !1, Wl = 0;
  function rl(t) {
    t !== dn && t.next === null && (dn === null ? on = dn = t : dn = dn.next = t), Ui = !0, ts || (ts = !0, Dg());
  }
  function uu(t, e) {
    if (!es && Ui) {
      es = !0;
      do
        for (var l = !1, a = on; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, f = a.pingedLanes;
              u = (1 << 31 - Ae(42 | t) + 1) - 1, u &= n & ~(i & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, ph(a, u));
          } else
            u = ht, u = Tu(
              a,
              a === Rt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Tn(a, u) || (l = !0, ph(a, u));
          a = a.next;
        }
      while (l);
      es = !1;
    }
  }
  function Cg() {
    mh();
  }
  function mh() {
    Ui = ts = !1;
    var t = 0;
    Wl !== 0 && Zg() && (t = Wl);
    for (var e = _e(), l = null, a = on; a !== null; ) {
      var n = a.next, u = gh(a, e);
      u === 0 ? (a.next = null, l === null ? on = n : l.next = n, n === null && (dn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ui = !0)), a = n;
    }
    Gt !== 0 && Gt !== 5 || uu(t), Wl !== 0 && (Wl = 0);
  }
  function gh(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Ae(u), f = 1 << i, o = n[i];
      o === -1 ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = $0(f, e)) : o <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Rt, l = ht, l = Tu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (At === 2 || At === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && lc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Tn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && lc(a), uc(l)) {
        case 2:
        case 8:
          l = ks;
          break;
        case 32:
          l = xu;
          break;
        case 268435456:
          l = $s;
          break;
        default:
          l = xu;
      }
      return a = yh.bind(null, t), l = ec(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && lc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function yh(t, e) {
    if (Gt !== 0 && Gt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = ht;
    return a = Tu(
      t,
      t === Rt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (eh(t, a, e), gh(t, _e()), t.callbackNode != null && t.callbackNode === l ? yh.bind(null, t) : null);
  }
  function ph(t, e) {
    if (Di()) return null;
    eh(t, e, !0);
  }
  function Dg() {
    Qg(function() {
      (jt & 6) !== 0 ? ec(
        Js,
        Cg
      ) : mh();
    });
  }
  function ls() {
    if (Wl === 0) {
      var t = ga;
      t === 0 && (t = Su, Su <<= 1, (Su & 261888) === 0 && (Su = 256)), Wl = t;
    }
    return Wl;
  }
  function vh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ou(t);
  }
  function Ug(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = vh(
        (n[be] || null).action
      ), i = a.submitter;
      i && (e = (e = i[be] || null) ? vh(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var f = new Uu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Wl !== 0) {
                  var o = new FormData(n, i);
                  rf(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (f.preventDefault(), o = new FormData(n, i), rf(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var as = 0; as < Nc.length; as++) {
    var ns = Nc[as], Hg = ns.toLowerCase(), Rg = ns[0].toUpperCase() + ns.slice(1);
    ke(
      Hg,
      "on" + Rg
    );
  }
  ke(Zr, "onAnimationEnd"), ke(Xr, "onAnimationIteration"), ke(Qr, "onAnimationStart"), ke("dblclick", "onDoubleClick"), ke("focusin", "onFocus"), ke("focusout", "onBlur"), ke(Xm, "onTransitionRun"), ke(Qm, "onTransitionStart"), ke(Km, "onTransitionCancel"), ke(Kr, "onTransitionEnd"), Ua("onMouseEnter", ["mouseout", "mouseover"]), Ua("onMouseLeave", ["mouseout", "mouseover"]), Ua("onPointerEnter", ["pointerout", "pointerover"]), Ua("onPointerLeave", ["pointerout", "pointerover"]), ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var iu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), wg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(iu)
  );
  function bh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var f = a[i], o = f.instance, b = f.currentTarget;
            if (f = f.listener, o !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = b;
            try {
              u(n);
            } catch (j) {
              wu(j);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (f = a[i], o = f.instance, b = f.currentTarget, f = f.listener, o !== u && n.isPropagationStopped())
              break t;
            u = f, n.currentTarget = b;
            try {
              u(n);
            } catch (j) {
              wu(j);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function ot(t, e) {
    var l = e[ar];
    l === void 0 && (l = e[ar] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (xh(e, t, 2, !1), l.add(a));
  }
  function us(t, e, l) {
    var a = 0;
    e && (a |= 4), xh(
      l,
      t,
      a,
      e
    );
  }
  var Hi = "_reactListening" + Math.random().toString(36).slice(2);
  function is(t) {
    if (!t[Hi]) {
      t[Hi] = !0, ir.forEach(function(l) {
        l !== "selectionchange" && (wg.has(l) || us(l, !1, t), us(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Hi] || (e[Hi] = !0, us("selectionchange", !1, e));
    }
  }
  function xh(t, e, l, a) {
    switch (s0(e)) {
      case 2:
        var n = A1;
        break;
      case 8:
        n = O1;
        break;
      default:
        n = _s;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !hc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function cs(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = ua(f), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = i;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    br(function() {
      var b = u, j = oc(l), M = [];
      t: {
        var p = Jr.get(t);
        if (p !== void 0) {
          var T = Uu, L = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              T = xm;
              break;
            case "focusin":
              L = "focus", T = pc;
              break;
            case "focusout":
              L = "blur", T = pc;
              break;
            case "beforeblur":
            case "afterblur":
              T = pc;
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
              T = zr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = fm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = jm;
              break;
            case Zr:
            case Xr:
            case Qr:
              T = om;
              break;
            case Kr:
              T = Nm;
              break;
            case "scroll":
            case "scrollend":
              T = im;
              break;
            case "wheel":
              T = Om;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = hm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Tr;
              break;
            case "submit":
              T = Em;
              break;
            case "toggle":
            case "beforetoggle":
              T = Cm;
          }
          var K = (e & 4) !== 0, ft = !K && (t === "scroll" || t === "scrollend"), v = K ? p !== null ? p + "Capture" : null : p;
          K = [];
          for (var h = b, S; h !== null; ) {
            var O = h;
            if (S = O.stateNode, O = O.tag, O !== 5 && O !== 26 && O !== 27 || S === null || v === null || (O = An(h, v), O != null && K.push(
              cu(h, O, S)
            )), ft) break;
            h = h.return;
          }
          0 < K.length && (p = new T(
            p,
            L,
            null,
            l,
            j
          ), M.push({ event: p, listeners: K }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (T = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", T && l !== rc && (L = l.relatedTarget || l.fromElement) && (ua(L) || L[Ma]))
            break t;
          (p || T) && (L = j.window === j ? j : (T = j.ownerDocument) ? T.defaultView || T.parentWindow : window, p ? (T = l.relatedTarget || l.toElement, p = b, T = T ? ua(T) : null, T !== null && (ft = z(T), K = T.tag, T !== ft || K !== 5 && K !== 27 && K !== 6) && (T = null)) : (p = null, T = b), p !== T && (K = zr, O = "onMouseLeave", v = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (K = Tr, O = "onPointerLeave", v = "onPointerEnter", h = "pointer"), ft = p == null ? L : Nn(p), S = T == null ? L : Nn(T), L = new K(
            O,
            h + "leave",
            p,
            l,
            j
          ), L.target = ft, L.relatedTarget = S, O = null, ua(j) === b && (K = new K(
            v,
            h + "enter",
            T,
            l,
            j
          ), K.target = S, K.relatedTarget = ft, O = K), ft = O, K = p && T ? it(
            p,
            T,
            Bg
          ) : null, p !== null && Sh(
            M,
            L,
            p,
            K,
            !1
          ), T !== null && ft !== null && Sh(
            M,
            ft,
            T,
            K,
            !0
          )));
        }
        t: {
          if (p = b ? Nn(b) : window, T = p.nodeName && p.nodeName.toLowerCase(), T === "select" || T === "input" && p.type === "file")
            var Q = Dr;
          else if (Mr(p))
            if (Ur)
              Q = Gm;
            else {
              Q = Ym;
              var mt = qm;
            }
          else
            T = p.nodeName, !T || T.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? b && sc(b.elementType) && (Q = Dr) : Q = Lm;
          if (Q && (Q = Q(t, b))) {
            Cr(
              M,
              Q,
              l,
              j
            );
            break t;
          }
          mt && mt(t, p, b);
        }
        switch (mt = b ? Nn(b) : window, t) {
          case "focusin":
            (Mr(mt) || mt.contentEditable === "true") && (Ya = mt, Tc = b, wn = null);
            break;
          case "focusout":
            wn = Tc = Ya = null;
            break;
          case "mousedown":
            jc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            jc = !1, Gr(M, l, j);
            break;
          case "selectionchange":
            if (Zm) break;
          case "keydown":
          case "keyup":
            Gr(M, l, j);
        }
        var F;
        if (bc)
          t: {
            switch (t) {
              case "compositionstart":
                var tt = "onCompositionStart";
                break t;
              case "compositionend":
                tt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                tt = "onCompositionUpdate";
                break t;
            }
            tt = void 0;
          }
        else
          qa ? Ar(t, l) && (tt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (tt = "onCompositionStart");
        tt && (jr && l.locale !== "ko" && (qa || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && qa && (F = xr()) : (Cl = j, mc = "value" in Cl ? Cl.value : Cl.textContent, qa = !0)), mt = Ri(b, tt), 0 < mt.length && (tt = new Er(
          tt,
          t,
          null,
          l,
          j
        ), M.push({ event: tt, listeners: mt }), F ? tt.data = F : (F = Or(l), F !== null && (tt.data = F)))), (F = Um ? Hm(t, l) : Rm(t, l)) && (tt = Ri(b, "onBeforeInput"), 0 < tt.length && (mt = new Er(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          j
        ), M.push({
          event: mt,
          listeners: tt
        }), mt.data = F)), Ug(
          M,
          t,
          b,
          l,
          j
        );
      }
      bh(M, e);
    });
  }
  function cu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Ri(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = An(t, l), n != null && a.unshift(
        cu(t, n, u)
      ), n = An(t, e), n != null && a.push(
        cu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Bg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Sh(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var f = l, o = f.alternate, b = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || b === null || (o = b, n ? (b = An(l, u), b != null && i.unshift(
        cu(l, b, o)
      )) : n || (b = An(l, u), b != null && i.push(
        cu(l, b, o)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var qg = /\r\n?/g, Yg = /\u0000|\uFFFD/g;
  function zh(t) {
    return (typeof t == "string" ? t : "" + t).replace(qg, `
`).replace(Yg, "");
  }
  function Eh(t, e) {
    return e = zh(e), zh(t) === e;
  }
  function Mt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ra(t, "" + a);
        else return;
        break;
      case "className":
        Au(t, "class", a);
        break;
      case "tabIndex":
        Au(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Au(t, l, a);
        break;
      case "style":
        pr(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Au(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Mt(t, e, "name", n.name, n, null), Mt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Mt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Mt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Mt(t, e, "encType", n.encType, n, null), Mt(t, e, "method", n.method, n, null), Mt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ou(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = tl);
        return;
      case "onScroll":
        a != null && ot("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ot("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Ou(a), t.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        ot("beforetoggle", t), ot("toggle", t), Nu(t, "popover", a);
        break;
      case "xlinkActuate":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        hl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        hl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        hl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        hl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Nu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = nm.get(l) || l, Nu(t, l, a);
        else return;
    }
    Et = !0;
  }
  function fs(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        pr(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ra(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ot("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ot("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = tl);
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
        if (!cr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[be] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Et = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Nu(t, l, a);
          }
        return;
    }
    Et = !0;
  }
  function se(t, e, l) {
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
        ot("error", t), ot("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  Mt(t, e, u, i, l, null);
              }
          }
        n && Mt(t, e, "srcSet", l.srcSet, l, null), a && Mt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ot("invalid", t);
        var f = u = i = n = null, o = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var j = l[a];
            if (j != null)
              switch (a) {
                case "name":
                  n = j;
                  break;
                case "type":
                  i = j;
                  break;
                case "checked":
                  o = j;
                  break;
                case "defaultChecked":
                  b = j;
                  break;
                case "value":
                  u = j;
                  break;
                case "defaultValue":
                  f = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Mt(t, e, a, j, l, null);
              }
          }
        hr(
          t,
          u,
          f,
          o,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        ot("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (f = l[n], f != null))
            switch (n) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                a = f;
              default:
                Mt(t, e, n, f, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ha(t, !!a, e, !1) : l != null && Ha(t, !!a, l, !0);
        return;
      case "textarea":
        ot("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (f = l[i], f != null))
            switch (i) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(r(91));
                break;
              default:
                Mt(t, e, i, f, l, null);
            }
        gr(t, a, n, u);
        return;
      case "option":
        for (o in l)
          if (l.hasOwnProperty(o) && (a = l[o], a != null))
            switch (o) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Mt(t, e, o, a, l, null);
            }
        return;
      case "dialog":
        ot("beforetoggle", t), ot("toggle", t), ot("cancel", t), ot("close", t);
        break;
      case "iframe":
      case "object":
        ot("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < iu.length; a++)
          ot(iu[a], t);
        break;
      case "image":
        ot("error", t), ot("load", t);
        break;
      case "details":
        ot("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ot("error", t), ot("load", t);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Mt(t, e, b, a, l, null);
            }
        return;
      default:
        if (sc(e)) {
          for (j in l)
            l.hasOwnProperty(j) && (a = l[j], a !== void 0 && fs(
              t,
              e,
              j,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && (a = l[f], a != null && Mt(t, e, f, a, l, null));
  }
  var Lg = {};
  function Gg(t, e, l, a) {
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
        var n = null, u = null, i = null, f = null, o = null, b = null, j = null;
        for (T in l) {
          var M = l[T];
          if (l.hasOwnProperty(T) && M != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = M;
              default:
                a.hasOwnProperty(T) || Mt(t, e, T, null, a, M);
            }
        }
        for (var p in a) {
          var T = a[p];
          if (M = l[p], a.hasOwnProperty(p) && (T != null || M != null))
            switch (p) {
              case "type":
                T !== M && (Et = !0), u = T;
                break;
              case "name":
                T !== M && (Et = !0), n = T;
                break;
              case "checked":
                T !== M && (Et = !0), b = T;
                break;
              case "defaultChecked":
                T !== M && (Et = !0), j = T;
                break;
              case "value":
                T !== M && (Et = !0), i = T;
                break;
              case "defaultValue":
                T !== M && (Et = !0), f = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(r(137, e));
                break;
              default:
                T !== M && Mt(
                  t,
                  e,
                  p,
                  T,
                  a,
                  M
                );
            }
        }
        cc(
          t,
          i,
          f,
          o,
          b,
          j,
          u,
          n
        );
        return;
      case "select":
        T = i = f = p = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = o;
              default:
                a.hasOwnProperty(u) || Mt(
                  t,
                  e,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
            switch (n) {
              case "value":
                u !== o && (Et = !0), p = u;
                break;
              case "defaultValue":
                u !== o && (Et = !0), f = u;
                break;
              case "multiple":
                u !== o && (Et = !0), i = u;
              default:
                u !== o && Mt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  o
                );
            }
        e = f, l = i, a = T, p != null ? Ha(t, !!l, p, !1) : !!a != !!l && (e != null ? Ha(t, !!l, e, !0) : Ha(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = p = null;
        for (f in l)
          if (n = l[f], l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Mt(t, e, f, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (Et = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (Et = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && Mt(t, e, i, n, a, u);
            }
        mr(t, p, T);
        return;
      case "option":
        for (var L in l)
          if (p = l[L], l.hasOwnProperty(L) && p != null && !a.hasOwnProperty(L))
            switch (L) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Mt(
                  t,
                  e,
                  L,
                  null,
                  a,
                  p
                );
            }
        for (o in a)
          if (p = a[o], T = l[o], a.hasOwnProperty(o) && p !== T && (p != null || T != null))
            switch (o) {
              case "selected":
                p !== T && (Et = !0), t.selected = p && typeof p != "function" && typeof p != "symbol";
                break;
              default:
                Mt(
                  t,
                  e,
                  o,
                  p,
                  a,
                  T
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
        for (var K in l)
          p = l[K], l.hasOwnProperty(K) && p != null && !a.hasOwnProperty(K) && Mt(t, e, K, null, a, p);
        for (b in a)
          if (p = a[b], T = l[b], a.hasOwnProperty(b) && p !== T && (p != null || T != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(r(137, e));
                break;
              default:
                Mt(
                  t,
                  e,
                  b,
                  p,
                  a,
                  T
                );
            }
        return;
      default:
        if (sc(e)) {
          for (var ft in l)
            p = l[ft], l.hasOwnProperty(ft) && p !== void 0 && !a.hasOwnProperty(ft) && fs(
              t,
              e,
              ft,
              void 0,
              a,
              p
            );
          for (j in a)
            p = a[j], T = l[j], !a.hasOwnProperty(j) || p === T || p === void 0 && T === void 0 || fs(
              t,
              e,
              j,
              p,
              a,
              T
            );
          return;
        }
    }
    for (var v in l)
      p = l[v], l.hasOwnProperty(v) && p != null && !a.hasOwnProperty(v) && Mt(t, e, v, null, a, p);
    for (M in a)
      p = a[M], T = l[M], !a.hasOwnProperty(M) || p === T || p == null && T == null || Mt(t, e, M, p, a, T);
  }
  function Th(t) {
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
  function Vg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, f = n.duration;
        if (u && f && Th(i)) {
          for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], b = o.startTime;
            if (b > f) break;
            var j = o.transferSize, M = o.initiatorType;
            j && Th(M) && (o = o.responseEnd, i += j * (o < f ? 1 : (f - b) / (o - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ss = null, rs = null;
  function fu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function jh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _h(t, e) {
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
  function Nh(t, e, l, a) {
    return l = fu(
      l
    ).createElement(t), l[ne] = a, l[be] = e, se(l, t, e), Pt(l), l;
  }
  function os(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var ds = null;
  function Zg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === ds ? !1 : (ds = t, !0) : (ds = null, !1);
  }
  var hs = typeof setTimeout == "function" ? setTimeout : void 0, Xg = typeof clearTimeout == "function" ? clearTimeout : void 0, Ah = typeof Promise == "function" ? Promise : void 0, Oh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : hs, Qg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ah < "u" ? function(t) {
    return Ah.resolve(null).then(t).catch(Kg);
  } : hs;
  function Kg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Mh(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), bn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Ss(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Ss(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, f = u.nodeName;
            u[_n] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Ss(t.ownerDocument.body);
      l = n;
    } while (l);
    bn(e);
  }
  function Ch(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function Dh(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Uh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Jg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ms(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return Jg(e, l, t);
  }
  function kg(t) {
    return t.documentElement.clientHeight;
  }
  function $g(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Wg(t, e, l, a, n, u, i, f, o) {
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var j = b.startViewTransition({
        update: function() {
          var p = b.defaultView, T = p.navigation && p.navigation.transition, L = b.fonts.status;
          a();
          var K = [];
          if (L === "loaded" && (kg(b), b.fonts.status === "loading" && K.push(b.fonts.ready)), L = K.length, t !== null)
            for (var ft = t.suspenseyImages, v = 0, h = 0; h < ft.length; h++) {
              var S = ft[h];
              if (!S.complete) {
                var O = S.getBoundingClientRect();
                if (0 < O.bottom && 0 < O.right && O.top < p.innerHeight && O.left < p.innerWidth) {
                  if (v += t0(S), v > qi) {
                    K.length = L;
                    break;
                  }
                  S = new Promise(
                    $g.bind(S)
                  ), K.push(S);
                }
              }
            }
          if (0 < K.length)
            return p = Promise.race([
              Promise.all(K),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(n, n), (T ? Promise.allSettled([T.finished, p]) : p).then(u, u);
          if (n(), T)
            return T.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      b.__reactViewTransition = j;
      var M = [];
      return j.ready.then(
        function() {
          for (var p = b.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < p.length; T++) {
            var L = p[T], K = L.effect, ft = K.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              M.push(L), L = K.getKeyframes();
              for (var v = ft = void 0, h = !0, S = 0; S < L.length; S++) {
                var O = L[S], Q = O.width;
                if (ft === void 0) ft = Q;
                else if (ft !== Q) {
                  h = !1;
                  break;
                }
                if (Q = O.height, v === void 0) v = Q;
                else if (v !== Q) {
                  h = !1;
                  break;
                }
                delete O.width, delete O.height, O.transform === "none" && delete O.transform;
              }
              h && ft !== void 0 && v !== void 0 && (K.setKeyframes(L), h = getComputedStyle(
                K.target,
                K.pseudoElement
              ), h.width !== ft || h.height !== v) && (h = L[0], h.width = ft, h.height = v, h = L[L.length - 1], h.width = ft, h.height = v, K.setKeyframes(L));
            }
          }
          i();
        },
        function(p) {
          b.__reactViewTransition === j && (b.__reactViewTransition = null);
          try {
            if (typeof p == "object" && p !== null)
              switch (p.name) {
                case "InvalidStateError":
                  (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null);
              }
            p !== null && o(p);
          } finally {
            a(), n(), i();
          }
        }
      ), j.finished.finally(function() {
        for (var p = 0; p < M.length; p++)
          M[p].cancel();
        b.__reactViewTransition === j && (b.__reactViewTransition = null), f();
      }), j;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function _a(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  _a.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : et({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, _a.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, _a.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Hh(t) {
    return {
      name: t,
      group: new _a("group", t),
      imagePair: new _a("image-pair", t),
      old: new _a("old", t),
      new: new _a("new", t)
    };
  }
  function we(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  we.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (wh(u, t, e, l) === -1) {
        var i = this, f = e;
        l != null && typeof l != "boolean" && l.once === !0 && (f = function(o) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, o) : e.handleEvent(o);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: f,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          Fg,
          t,
          f,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Fg(t, e, l, a) {
    return I(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  we.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = wh(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = hn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        Ig,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Ig(t, e, l, a) {
    return I(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function hn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Rh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function wh(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Rh(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Rh(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  we.prototype.dispatchEvent = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = I(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            hn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            hn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, we.prototype.focus = function(t) {
    x(
      this._fragmentFiber.child,
      !0,
      Bh,
      t,
      void 0,
      void 0
    );
  };
  function Bh(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), r1(t, e));
  }
  we.prototype.focusLast = function(t) {
    var e = [];
    x(
      this._fragmentFiber.child,
      !0,
      gs,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Bh(e[l], t); l--) ;
  };
  function gs(t, e) {
    return e.push(t), !1;
  }
  we.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = I(t), t = fu(t).activeElement, t !== null && x(
      this._fragmentFiber.child,
      !1,
      Pg,
      t,
      void 0,
      void 0
    ));
  };
  function Pg(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  we.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), x(
      this._fragmentFiber.child,
      !1,
      t1,
      t,
      void 0,
      void 0
    );
  };
  function t1(t, e) {
    return t.tag === 6 || (t = I(t), e.observe(t)), !1;
  }
  we.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), x(
        this._fragmentFiber.child,
        !1,
        e1,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Pe.length; l++) {
        var a = Pe[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Pe[e++] = a;
      }
      Pe.length = e;
    }
  };
  function e1(t, e) {
    return t.tag === 6 || (t = I(t), e.unobserve(t)), !1;
  }
  var Pe = [], ys = !1;
  function l1(t, e, l) {
    Pe.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), ys || (ys = !0, o1(function() {
      ys = !1;
      var a = Pe;
      Pe = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  we.prototype.getClientRects = function() {
    var t = [];
    return x(
      this._fragmentFiber.child,
      !1,
      a1,
      t,
      void 0,
      void 0
    ), t;
  };
  function a1(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = I(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  we.prototype.getRootNode = function(t) {
    var e = B(
      this._fragmentFiber
    );
    return e === null ? this : I(e).getRootNode(t);
  }, we.prototype.compareDocumentPosition = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      gs,
      l,
      void 0,
      void 0
    );
    var a = I(e);
    if (l.length === 0) {
      if (l = a, at(this._fragmentFiber)) {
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
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = xt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = I(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = I(l[0]), n = I(l[l.length - 1]);
    var u = at(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), f = n.compareDocumentPosition(t), o = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || n1(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function n1(t, e, l, a, n) {
    var u = ua(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = B(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = it(
      l,
      u,
      Ut
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Tt,
      u,
      l
    ), u = ut, ut = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = it(
      a,
      u,
      Ut
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Ct,
      u,
      a
    ), u = ut, _t = ut = null, e = u !== null)), e) : !1;
  }
  function qh(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  we.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    x(
      this._fragmentFiber.child,
      !1,
      gs,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = xt(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = I(a), qh(t, l);
        return;
      }
      if (a = I(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = I(n), qh(n, l)) : I(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function u1(t, e) {
    return t = I(t), Yh(t, e), !1;
  }
  function Yh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Lh(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, f = 0; f < Pe.length; f++) {
        var o = Pe[f];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (Pe[i++] = o);
      }
      Pe.length = i, u.observe(t);
    }), Yh(t, e));
  }
  function i1(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? l1(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function ps(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ps(l), _u(l);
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
  function c1(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[_n])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Qe(t.nextSibling), t === null) break;
    }
    return null;
  }
  function f1(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Gh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function vs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function bs(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function s1(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Qe(t) {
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
  var xs = null;
  function Vh(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Qe(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Zh(t) {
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
  function r1(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function o1(t) {
    Oh(function() {
      Oh(function(e) {
        return t(e);
      });
    });
  }
  function Xh(t, e, l) {
    switch (e = fu(l), t) {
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
  function Qh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Mt(t, e, a, null, Lg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === tl && (t.onclick = null), _u(t);
  }
  function Ss(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    _u(t);
  }
  var Ke = /* @__PURE__ */ new Map(), Kh = /* @__PURE__ */ new Set();
  function su(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var _l = lt.d;
  lt.d = {
    f: d1,
    r: h1,
    D: m1,
    C: g1,
    L: y1,
    m: p1,
    X: b1,
    S: v1,
    M: x1
  };
  function d1() {
    var t = _l.f(), e = Oi();
    return t || e;
  }
  function h1(t) {
    var e = Ca(t);
    e !== null && e.tag === 5 && e.type === "form" ? ko(e) : _l.r(t);
  }
  var mn = typeof document > "u" ? null : document;
  function Jh(t, e, l) {
    var a = mn;
    if (a && typeof e == "string" && e) {
      var n = qe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Kh.has(n) || (Kh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), se(e, "link", t), Pt(e), a.head.appendChild(e)));
    }
  }
  function m1(t) {
    _l.D(t), Jh("dns-prefetch", t, null);
  }
  function g1(t, e) {
    _l.C(t, e), Jh("preconnect", t, e);
  }
  function y1(t, e, l) {
    _l.L(t, e, l);
    var a = mn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + qe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + qe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + qe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + qe(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = gn(t);
          break;
        case "script":
          u = yn(t);
      }
      if (!(Ke.has(u) || (t = et(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ke.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(ru(u)) || e === "script" && a.querySelector(ou(u))))) {
        var i = a.createElement("link");
        se(i, "link", t), e === "style" && (i[ju] = !0, i.onload = i.onerror = function() {
          ur(i);
        }), Pt(i), a.head.appendChild(i);
      }
    }
  }
  function p1(t, e) {
    _l.m(t, e);
    var l = mn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + qe(a) + '"][href="' + qe(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = yn(t);
      }
      if (!Ke.has(u) && (t = et({ rel: "modulepreload", href: t }, e), Ke.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ou(u)))
              return;
        }
        a = l.createElement("link"), se(a, "link", t), Pt(a), l.head.appendChild(a);
      }
    }
  }
  function v1(t, e, l) {
    _l.S(t, e, l);
    var a = mn;
    if (a && t) {
      var n = Da(a).hoistableStyles, u = gn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = a.querySelector(
          ru(u)
        ))
          f.loading = 5;
        else {
          t = et(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ke.get(u)) && zs(t, l);
          var o = i = a.createElement("link");
          Pt(o), se(o, "link", t), o._p = new Promise(function(b, j) {
            o.onload = b, o.onerror = j;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, wi(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, n.set(u, i);
      }
    }
  }
  function b1(t, e) {
    _l.X(t, e);
    var l = mn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ou(n)), u || (t = et({ src: t, async: !0 }, e), (e = Ke.get(n)) && Es(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function x1(t, e) {
    _l.M(t, e);
    var l = mn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ou(n)), u || (t = et({ src: t, async: !0, type: "module" }, e), (e = Ke.get(n)) && Es(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function kh(t, e, l, a) {
    var n = (n = pt.current) ? su(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = gn(l.href), e = Da(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = gn(l.href);
          var u = Da(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            ru(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ke.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ke.set(t, u)), S1(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = yn(l), e = Da(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function gn(t) {
    return 'href="' + qe(t) + '"';
  }
  function ru(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function $h(t) {
    return et({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function S1(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ju] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ju] = !0, e.onload = e.onerror = ur.bind(null, e), se(e, "link", l), Pt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function yn(t) {
    return '[src="' + qe(t) + '"]';
  }
  function ou(t) {
    return "script[async]" + t;
  }
  function Wh(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + qe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Pt(a), a;
          var n = et({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(a), se(a, "style", n), wi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var u = t.querySelector(
            ru(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Pt(u), u;
          a = $h(l), (n = Ke.get(n)) && zs(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var i = u;
          return i._p = new Promise(function(f, o) {
            i.onload = f, i.onerror = o;
          }), se(u, "link", a), e.state.loading |= 4, wi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = yn(l.src), (n = t.querySelector(
            ou(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = Ke.get(u)) && (a = et({}, l), Es(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), se(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, wi(a, l.precedence, t));
    return e.instance;
  }
  function wi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var f = a[i];
      if (f.dataset.precedence === e) u = f;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function zs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Es(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Bi = null;
  function Fh(t, e, l) {
    if (Bi === null) {
      var a = /* @__PURE__ */ new Map(), n = Bi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Bi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[_n] || u[ne] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var f = a.get(i);
        f ? f.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Ts(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function z1(t, e, l) {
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
  function Ih(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Ph(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function t0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function e0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += t0(e), t.suspenseyImages.push(e)), t = j1.bind(t), e.decode().then(t, t));
  }
  function E1(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), u = e.querySelector(
          ru(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = du.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = $h(a), (n = Ke.get(n)) && zs(a, n), u = u.createElement("link"), Pt(u);
        var i = u;
        i._p = new Promise(function(f, o) {
          i.onload = f, i.onerror = o;
        }), se(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = du.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var qi = 0;
  function T1(t, e) {
    return t.stylesheets && t.count === 0 && Li(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Li(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && qi === 0 && (qi = 62500 * Vg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Li(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > qi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function l0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Li(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function du() {
    this.count--, l0(this);
  }
  function j1() {
    this.imgCount--, l0(this);
  }
  var Yi = null;
  function Li(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yi = /* @__PURE__ */ new Map(), e.forEach(_1, t), Yi = null, du.call(t));
  }
  function _1(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Yi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Yi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = du.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var pn = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: Je,
    _currentValue2: Je,
    _threadCount: 0
  };
  function N1(t, e, l, a, n, u, i, f, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ac(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ac(0), this.hiddenUpdates = ac(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function a0(t, e, l, a, n, u, i, f, o, b, j, M) {
    return t = new N1(
      t,
      e,
      l,
      i,
      o,
      b,
      j,
      M,
      f
    ), e = 1, u === !0 && (e |= 24), u = xe(3, null, null, e), t.current = u, u.stateNode = t, e = qc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Vc(u), t;
  }
  function n0(t) {
    return t ? (t = Va, t) : Va;
  }
  function u0(t, e, l, a, n, u) {
    n = n0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Ll(t, a, e), l !== null && (Te(l, t, e), Zn(l, t, e));
  }
  function i0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function js(t, e) {
    i0(t, e), (t = t.alternate) && i0(t, e);
  }
  function c0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = sa(t, 67108864);
      e !== null && Te(e, t, 67108864), js(t, 67108864);
    }
  }
  function f0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Re();
      e = nc(e);
      var l = sa(t, e);
      l !== null && Te(l, t, e), js(t, e);
    }
  }
  var vn = !0;
  function A1(t, e, l, a) {
    var n = k.T;
    k.T = null;
    var u = lt.p;
    try {
      lt.p = 2, _s(t, e, l, a);
    } finally {
      lt.p = u, k.T = n;
    }
  }
  function O1(t, e, l, a) {
    var n = k.T;
    k.T = null;
    var u = lt.p;
    try {
      lt.p = 8, _s(t, e, l, a);
    } finally {
      lt.p = u, k.T = n;
    }
  }
  function _s(t, e, l, a) {
    if (vn) {
      var n = Ns(a);
      if (n === null)
        cs(
          t,
          e,
          a,
          Gi,
          l
        ), r0(t, a);
      else if (C1(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (r0(t, a), e & 4 && -1 < M1.indexOf(t)) {
        for (; n !== null; ) {
          var u = Ca(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = na(u.pendingLanes);
                  if (i !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - Ae(i);
                      f.entanglements[1] |= o, i &= ~o;
                    }
                    rl(u), (jt & 6) === 0 && (_i = _e() + 500, uu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = sa(u, 2), f !== null && Te(f, u, 2), Oi(), js(u, 2);
            }
          if (u = Ns(a), u === null && cs(
            t,
            e,
            a,
            Gi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        cs(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Ns(t) {
    return t = oc(t), As(t);
  }
  var Gi = null;
  function As(t) {
    if (Gi = null, t = ua(t), t !== null) {
      var e = z(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = R(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = _(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Gi = t, null;
  }
  function s0(t) {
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
        switch (V0()) {
          case Js:
            return 2;
          case ks:
            return 8;
          case xu:
          case Z0:
            return 32;
          case $s:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Os = !1, Il = null, Pl = null, ta = null, hu = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Map(), ea = [], M1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function r0(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Il = null;
        break;
      case "dragenter":
      case "dragleave":
        Pl = null;
        break;
      case "mouseover":
      case "mouseout":
        ta = null;
        break;
      case "pointerover":
      case "pointerout":
        hu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mu.delete(e.pointerId);
    }
  }
  function gu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Ca(e), e !== null && c0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function C1(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Il = gu(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Pl = gu(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ta = gu(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return hu.set(
          u,
          gu(
            hu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, mu.set(
          u,
          gu(
            mu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function o0(t) {
    var e = ua(t.target);
    if (e !== null) {
      var l = z(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = R(l), e !== null) {
            t.blockedOn = e, lr(t.priority, function() {
              f0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = _(l), e !== null) {
            t.blockedOn = e, lr(t.priority, function() {
              f0(l);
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
  function Vi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Ns(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        rc = a, l.target.dispatchEvent(a), rc = null;
      } else
        return e = Ca(l), e !== null && c0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function d0(t, e, l) {
    Vi(t) && l.delete(e);
  }
  function D1() {
    Os = !1, Il !== null && Vi(Il) && (Il = null), Pl !== null && Vi(Pl) && (Pl = null), ta !== null && Vi(ta) && (ta = null), hu.forEach(d0), mu.forEach(d0);
  }
  function Zi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Os || (Os = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      D1
    )));
  }
  var Xi = null;
  function h0(t) {
    Xi !== t && (Xi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Xi === t && (Xi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (As(a || l) === null)
              continue;
            break;
          }
          var u = Ca(l);
          u !== null && (t.splice(e, 3), e -= 3, rf(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function bn(t) {
    function e(o) {
      return Zi(o, t);
    }
    Il !== null && Zi(Il, t), Pl !== null && Zi(Pl, t), ta !== null && Zi(ta, t), hu.forEach(e), mu.forEach(e);
    for (var l = 0; l < ea.length; l++) {
      var a = ea[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (l = ea[0], l.blockedOn === null); )
      o0(l), l.blockedOn === null && ea.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[be] || null;
        if (typeof u == "function")
          i || h0(l);
        else if (i) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[be] || null)
              f = i.formAction;
            else if (As(n) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? l[a + 1] = f : (l.splice(a, 3), a -= 3), h0(l);
        }
      }
  }
  function m0() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Ms(t) {
    this._internalRoot = t;
  }
  Qi.prototype.render = Ms.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Re();
    u0(l, a, t, e, null, null);
  }, Qi.prototype.unmount = Ms.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      u0(t.current, 2, null, t, null, null), Oi(), e[Ma] = null;
    }
  };
  function Qi(t) {
    this._internalRoot = t;
  }
  Qi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = er();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ea.length && e !== 0 && e < ea[l].priority; l++) ;
      ea.splice(l, 0, t), l === 0 && o0(t);
    }
  };
  var g0 = m.version;
  if (g0 !== "19.3.1")
    throw Error(
      r(
        527,
        g0,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = Y(e), t = t !== null ? D(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var U1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ki.isDisabled && Ki.supportsFiber)
      try {
        En = Ki.inject(
          U1
        ), Ne = Ki;
      } catch {
      }
  }
  return pu.createRoot = function(t, e) {
    if (!d(t)) throw Error(r(299));
    var l = !1, a = "", n = nd, u = ud, i = id;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = a0(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      m0
    ), t[Ma] = e.current, is(t), new Ms(e);
  }, pu.hydrateRoot = function(t, e, l) {
    if (!d(t)) throw Error(r(299));
    var a = !1, n = "", u = nd, i = ud, f = id, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (f = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = a0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      i,
      f,
      m0
    ), e.context = n0(null), l = e.current, a = Re(), a = nc(a), n = Yl(a), n.callback = null, Ll(l, n, a), l = a, e.current.lanes = l, jn(e, l), rl(e), t[Ma] = e.current, is(t), new Qi(e);
  }, pu.version = "19.3.1", pu;
}
var j0;
function K1() {
  if (j0) return Us.exports;
  j0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (m) {
        console.error(m);
      }
  }
  return s(), Us.exports = Q1(), Us.exports;
}
var J1 = K1();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k1 = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), D0 = (...s) => s.filter((m, E, r) => !!m && m.trim() !== "" && r.indexOf(m) === E).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var $1 = {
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
const W1 = Lt.forwardRef(
  ({
    color: s = "currentColor",
    size: m = 24,
    strokeWidth: E = 2,
    absoluteStrokeWidth: r,
    className: d = "",
    children: z,
    iconNode: R,
    ..._
  }, H) => Lt.createElement(
    "svg",
    {
      ref: H,
      ...$1,
      width: m,
      height: m,
      stroke: s,
      strokeWidth: r ? Number(E) * 24 / Number(m) : E,
      className: D0("lucide", d),
      ..._
    },
    [
      ...R.map(([Y, D]) => Lt.createElement(Y, D)),
      ...Array.isArray(z) ? z : [z]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nl = (s, m) => {
  const E = Lt.forwardRef(
    ({ className: r, ...d }, z) => Lt.createElement(W1, {
      ref: z,
      iconNode: m,
      className: D0(`lucide-${k1(s)}`, r),
      ...d
    })
  );
  return E.displayName = `${s}`, E;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F1 = Nl("Activity", [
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
const I1 = Nl("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P1 = Nl("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ty = Nl("GitBranch", [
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
const ey = Nl("Pencil", [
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
const ly = Nl("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = Nl("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U0 = Nl("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ny = Nl("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), qs = (s, m) => {
  var r, d;
  const E = (r = s == null ? void 0 : s.states) == null ? void 0 : r[m];
  return !E || ["unavailable", "unknown"].includes(E.state) ? "–" : E.state + ((d = E.attributes) != null && d.unit_of_measurement ? " " + E.attributes.unit_of_measurement : "");
};
function uy({ data: s, unit: m }) {
  const E = s.map((D) => ({ t: Date.parse(D.last_changed || D.last_updated || ""), v: Number(D.state) })).filter((D) => Number.isFinite(D.t) && Number.isFinite(D.v));
  if (E.length < 2) return /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let r = Math.min(...E.map((D) => D.v)), d = Math.max(...E.map((D) => D.v));
  r === d && (r -= 1, d += 1);
  const z = E[0].t, R = E[E.length - 1].t, _ = (D) => 34 + (D - z) / Math.max(1, R - z) * 462, H = (D) => 162 - (D - r) / (d - r) * 139, Y = E.map((D) => `${_(D.t)},${H(D.v)}`).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ c.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((D) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("line", { x1: "34", y1: 23 + D * 46.3, x2: "496", y2: 23 + D * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ c.jsx("text", { x: "29", y: 27 + D * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (d - (d - r) * D / 3).toFixed(1) })
    ] }, D)),
    /* @__PURE__ */ c.jsx("polygon", { points: `34,162 ${Y} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ c.jsx("polyline", { points: Y, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(z).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(R).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: m })
  ] }) });
}
function iy({ sensor: s, hass: m, onClose: E }) {
  var at, xt, St, I;
  const [r, d] = Vt.useState(24), [z, R] = Vt.useState([]), [_, H] = Vt.useState(!1), [Y, D] = Vt.useState(""), x = (at = m == null ? void 0 : m.states) == null ? void 0 : at[s.entityId], B = ((xt = x == null ? void 0 : x.attributes) == null ? void 0 : xt.unit_of_measurement) || "";
  return Vt.useEffect(() => {
    let ut = !1;
    return (async () => {
      if (R([]), D(""), !s.entityId) {
        D("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(m != null && m.callApi)) {
        D("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      H(!0);
      try {
        const Tt = /* @__PURE__ */ new Date(), Ct = new Date(Tt.getTime() - r * 36e5), Ut = "history/period/" + encodeURIComponent(Ct.toISOString()) + "?filter_entity_id=" + encodeURIComponent(s.entityId) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", it = await m.callApi("GET", Ut);
        ut || R(Array.isArray(it == null ? void 0 : it[0]) ? it[0] : []);
      } catch (Tt) {
        ut || D("Historie konnte nicht geladen werden: " + (Tt instanceof Error ? Tt.message : "HA Recorder prüfen"));
      } finally {
        ut || H(!1);
      }
    })(), () => {
      ut = !0;
    };
  }, [s.entityId, r, m == null ? void 0 : m.callApi]), /* @__PURE__ */ c.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ut) => {
    ut.target === ut.currentTarget && E();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + s.label, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ c.jsx("h3", { children: s.label || ((St = x == null ? void 0 : x.attributes) == null ? void 0 : St.friendly_name) || s.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: E, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(U0, { size: 19 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ c.jsx("strong", { children: qs(m, s.entityId) })
      ] }),
      /* @__PURE__ */ c.jsx(P1, { size: 33 })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(F1, { size: 14 }),
        " ",
        ((I = x == null ? void 0 : x.attributes) == null ? void 0 : I.friendly_name) || s.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(I1, { size: 14 }),
        " ",
        x != null && x.last_changed ? new Date(x.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        /* @__PURE__ */ c.jsx(ay, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ c.jsx("div", { children: [6, 24, 168].map((ut) => /* @__PURE__ */ c.jsx("button", { type: "button", className: r === ut ? "active" : "", onClick: () => d(ut), children: ut === 168 ? "7 Tage" : ut + " h" }, ut)) })
    ] }),
    _ ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : Y ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: Y }) : /* @__PURE__ */ c.jsx(uy, { data: z, unit: B }),
    /* @__PURE__ */ c.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
function Ys({ device: s }) {
  const { width: m, height: E, type: r } = s, d = m / 2, z = Math.min(E * 0.45, 85);
  if (r === "schichtspeicher" || r === "warmwasserspeicher") return null;
  if (r === "gebaude")
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "2", width: m - 4, height: E - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ c.jsxs("g", { transform: `scale(${m / 360} ${E / 290})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ c.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ c.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: s.name }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gebäude · Gruppe" })
      ] })
    ] });
  if (r === "pv_anlage" || r === "solarthermie")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d - 47},${z - 38})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ c.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ c.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (r === "windkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d},${z - 7})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-6 2L-10 48H10L6 2Z", fill: "#899ba9" }),
      /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: "22", height: "9", rx: "4", fill: "#a5b4be" }),
      /* @__PURE__ */ c.jsxs("g", { fill: "#c6d6df", stroke: "#718fa5", children: [
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L-5 -43Q3 -57 7 -39L4 0Z" }),
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L-37 18Q-53 16 -38 7L0 -4Z" }),
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L33 27Q44 41 30 33L-3 4Z" })
      ] }),
      /* @__PURE__ */ c.jsx("circle", { r: "7", fill: "#e1e9ed" })
    ] });
  if (r === "wasserkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d},${z})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (_, H) => /* @__PURE__ */ c.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${H * 45} 18 21)` }, H)),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (r === "batteriespeicher" || r === "wechselrichter" || r === "stromzaehler" || r === "wallbox")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d - 35},${z - 35})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ c.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ c.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ c.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (r === "waermepumpe")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d - 47},${z - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ c.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ c.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (_, H) => /* @__PURE__ */ c.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${H * 72} 35 42)` }, H)),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(r)) {
    const _ = r === "holzvergaser" ? "#e58b52" : r === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d - 43},${z - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ c.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ c.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: _ }),
      /* @__PURE__ */ c.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(r) ? /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d},${z - 5}) scale(${r === "pumpe" ? 0.7 : 0.78})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-51 -8H-27V12H-51M51 -8H27V12H51", fill: "#7e98a9" }),
    /* @__PURE__ */ c.jsx("circle", { r: "31", fill: "#17283c", fillOpacity: ".75", stroke: "#b8d5ea", strokeOpacity: ".44", strokeWidth: "1.8" }),
    /* @__PURE__ */ c.jsx("circle", { r: "23", fill: "#40596c", fillOpacity: ".7", stroke: "#c6e2f1", strokeOpacity: ".25", strokeWidth: "1.5" }),
    r === "pumpe" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-13 -13L17 0L-13 13Z", fill: "#e1eff8", fillOpacity: ".9" }),
      /* @__PURE__ */ c.jsx("circle", { r: "6", fill: "#39556c" })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-20 -17L20 17M20 -17L-20 17", stroke: "#d0dce5", strokeWidth: "5" }),
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#405769" })
    ] }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: "-8", cy: "-9", rx: "12", ry: "6", fill: "#ffffff", fillOpacity: ".12" })
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: `translate(${d},${z - 3})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
const cy = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], fy = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], sy = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], ry = ["Gebäude", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], oy = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Aa = [
  ["heat", cy],
  ["hydraulic", fy],
  ["electric", sy],
  ["general", ry]
].flatMap(([s, m]) => m.map((E) => ({
  id: oy(E),
  label: E,
  kind: s,
  inPort: s === "heat" || s === "hydraulic" ? "thermal" : s === "electric" ? "electric" : void 0,
  outPort: s === "heat" || s === "hydraulic" ? "thermal" : s === "electric" ? "electric" : void 0
}))), H0 = { version: 1, name: "Meine Energieanlage", devices: [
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
function dy(s) {
  if (!s || typeof s != "object") throw Error("Ungültiges Objekt");
  const m = s;
  if (m.version !== 1 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.pipes) || m.devices.length > 1e3 || m.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const E = /* @__PURE__ */ new Set();
  for (const r of m.devices) {
    if (!r || typeof r.id != "string" || E.has(r.id) || !Aa.some((d) => d.id === r.type) || typeof r.name != "string" || typeof r.x != "number" || typeof r.y != "number" || !Number.isFinite(r.x) || !Number.isFinite(r.y)) throw Error("Ungültiges Gerät");
    E.add(r.id);
  }
  for (const r of m.pipes) if (!r || !E.has(r.source) || !E.has(r.target) || r.source === r.target || !["thermal", "electric"].includes(r.kind) || r.lineType !== void 0 && !["supply", "return", "electric"].includes(r.lineType) || r.bendX !== void 0 && (!Number.isFinite(r.bendX) || typeof r.bendX != "number")) throw Error("Ungültige Leitung");
  return m;
}
const Zs = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function hy(s) {
  const m = Aa.find((d) => d.id === s);
  if (!m) return [];
  const E = m.kind === "electric", r = m.kind === "heat" || m.kind === "hydraulic";
  return E ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : r ? s === "schichtspeicher" || s === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function R0(s, m = 120, E = 100, r) {
  const d = Aa.find((_) => _.id === s);
  if (!d) throw Error("Unbekannter Komponententyp");
  const z = s === "schichtspeicher" || s === "warmwasserspeicher", R = s === "gebaude";
  return {
    id: Zs(),
    type: s,
    name: r || d.label,
    x: m,
    y: E,
    width: R ? 360 : z ? 118 : s === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s) ? 106 : 140,
    height: R ? 290 : z ? 190 : s === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s) ? 77 : 130,
    ports: hy(s),
    temperatures: z ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    volumeLiters: z ? 1e3 : void 0
  };
}
function $i(s, m, E) {
  var r;
  return (r = s.devices.find((d) => d.id === m)) == null ? void 0 : r.ports.find((d) => d.id === E);
}
function Oa(s, m) {
  const E = Math.max(0, Math.min(100, m.height)) / 100;
  return m.side === "top" ? { x: s.x + s.width * E, y: s.y } : m.side === "bottom" ? { x: s.x + s.width * E, y: s.y + s.height } : { x: s.x + (m.side === "left" ? 0 : s.width), y: s.y + s.height * E };
}
function w0(s, m) {
  return s.medium !== m.medium ? !1 : s.medium === "thermal" ? s.role === "neutral" || m.role === "neutral" ? !0 : s.role === m.role : !0;
}
function _0(s, m, E, r, d) {
  if (m === r) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const z = $i(s, m, E), R = $i(s, r, d);
  if (!z || !R || !w0(z, R)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const _ = s.devices.find((B) => B.id === m), H = s.devices.find((B) => B.id === r), Y = Oa(_, z), D = Oa(H, R), x = (Y.x + D.x) / 2;
  return {
    id: Zs(),
    fromId: m,
    fromPort: E,
    toId: r,
    toPort: d,
    medium: z.medium,
    role: z.medium === "electric" ? "neutral" : z.role === "neutral" ? R.role : z.role,
    width: 4,
    waypoints: [{ x, y: Y.y }, { x, y: D.y }],
    sensors: []
  };
}
function my(s) {
  return { ...s, sensors: [...s.sensors, { id: Zs(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function gy(s) {
  const m = s.devices.map((d) => {
    var R;
    const z = R0(d.type, d.x, d.y, d.name);
    return z.id = d.id, z.entityId = (R = d.bindings) == null ? void 0 : R.primary, d.id === "central" && (z.volumeLiters = 1500), (d.id === "house" || d.id === "eduard") && (z.volumeLiters = 1e3), z;
  }), E = { schema: 2, name: s.name, devices: m, lines: [] }, r = (d) => m.find((z) => z.id === d);
  for (const d of s.pipes) {
    const z = r(d.source), R = r(d.target);
    if (!z || !R) continue;
    const _ = d.kind === "electric" ? "electric" : "thermal", H = z.ports.find((x) => x.medium === _ && x.role !== "return" && x.side === "right") || z.ports.find((x) => x.medium === _ && x.role !== "return") || z.ports[0], Y = R.ports.find((x) => x.medium === _ && x.role === (H == null ? void 0 : H.role) && x.side === "left") || R.ports.find((x) => x.medium === _ && x.role === (H == null ? void 0 : H.role)) || R.ports.find((x) => x.medium === _) || R.ports[0];
    if (!H || !Y) continue;
    const D = {
      id: d.id,
      fromId: z.id,
      fromPort: H.id,
      toId: R.id,
      toPort: Y.id,
      medium: _,
      role: _ === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    E.lines.push(D);
  }
  return E;
}
const Ls = { schema: 2, name: "Meine Anlage", devices: [], lines: [] }, ol = (s) => typeof s == "number" && Number.isFinite(s);
function vu(s) {
  if (!s || typeof s != "object") throw Error("Ungültige Anlagenkonfiguration");
  const m = s;
  if (m.schema !== 2 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.lines) || m.devices.length > 400 || m.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const E = /* @__PURE__ */ new Set();
  for (const d of m.devices) {
    if (!d || typeof d.id != "string" || E.has(d.id) || !Aa.some((_) => _.id === d.type) || typeof d.name != "string" || !ol(d.x) || !ol(d.y) || !ol(d.width) || !ol(d.height) || d.width < 60 || d.height < 60 || d.width > 1e3 || d.height > 1e3 || !Array.isArray(d.ports) || !Array.isArray(d.temperatures) || d.ports.length > 30 || d.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (E.add(d.id), d.parentId !== void 0 && typeof d.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (d.views !== void 0 && (!Array.isArray(d.views) || d.views.some((_) => !["overview", "electric", "heat"].includes(_)))) throw Error("Ungültige Seitenzuordnung");
    if (d.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(d.display)) throw Error("Ungültige Sensor-Darstellung");
    if (d.showStatus !== void 0 && typeof d.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    const z = /* @__PURE__ */ new Set();
    for (const _ of d.ports) {
      if (!_ || typeof _.id != "string" || z.has(_.id) || !ol(_.height) || _.height < 0 || _.height > 100 || !["left", "right", "top", "bottom"].includes(_.side) || !["thermal", "electric"].includes(_.medium) || !["supply", "return", "neutral"].includes(_.role) || typeof _.label != "string") throw Error("Ungültiger Anschluss");
      z.add(_.id);
    }
    const R = /* @__PURE__ */ new Set();
    for (const _ of d.temperatures) {
      if (!_ || typeof _.id != "string" || R.has(_.id) || !ol(_.height) || _.height < 0 || _.height > 100 || typeof _.entityId != "string" || typeof _.label != "string" || _.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(_.display)) throw Error("Ungültiger Temperatursensor");
      R.add(_.id);
    }
  }
  for (const d of m.devices)
    if (d.parentId) {
      const z = m.devices.find((R) => R.id === d.parentId);
      if (!z || z.type !== "gebaude" || z.id === d.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const r = /* @__PURE__ */ new Set();
  for (const d of m.lines) {
    const z = $i(m, d == null ? void 0 : d.fromId, d == null ? void 0 : d.fromPort), R = $i(m, d == null ? void 0 : d.toId, d == null ? void 0 : d.toPort);
    if (!d || typeof d.id != "string" || r.has(d.id) || d.fromId === d.toId || !z || !R || !w0(z, R) || !["thermal", "electric"].includes(d.medium) || d.medium !== z.medium || !["supply", "return", "neutral"].includes(d.role) || !ol(d.width) || d.width < 1 || d.width > 24 || !Array.isArray(d.waypoints) || d.waypoints.length > 40 || !Array.isArray(d.sensors) || d.sensors.length > 20) throw Error("Ungültige Leitung");
    r.add(d.id);
    for (const _ of d.waypoints) if (!ol(_ == null ? void 0 : _.x) || !ol(_ == null ? void 0 : _.y)) throw Error("Ungültiger Wegpunkt");
    for (const _ of d.sensors) if (!_ || typeof _.id != "string" || !ol(_.position) || _.position < 0 || _.position > 1 || typeof _.entityId != "string" || typeof _.label != "string" || _.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(_.display)) throw Error("Ungültiger Leitungssensor");
  }
  return m;
}
function yy(s, m) {
  const E = s.devices.find((Y) => Y.id === m.fromId), r = s.devices.find((Y) => Y.id === m.toId), d = E == null ? void 0 : E.ports.find((Y) => Y.id === m.fromPort), z = r == null ? void 0 : r.ports.find((Y) => Y.id === m.toPort);
  if (!E || !r || !d || !z) return [];
  const R = Oa(E, d), _ = Oa(r, z);
  if (m.waypoints.length) return [R, ...m.waypoints, _];
  const H = (R.x + _.x) / 2;
  return [R, { x: H, y: R.y }, { x: H, y: _.y }, _];
}
function py(s, m) {
  if (!s.length) return { x: 0, y: 0 };
  const E = s.slice(1).map((z, R) => Math.hypot(z.x - s[R].x, z.y - s[R].y)), r = E.reduce((z, R) => z + R, 0);
  if (r < 1e-3) return s[0];
  let d = r * Math.max(0, Math.min(1, m));
  for (let z = 0; z < E.length; z++) {
    if (d <= E[z]) {
      const R = E[z] ? d / E[z] : 0;
      return { x: s[z].x + (s[z + 1].x - s[z].x) * R, y: s[z].y + (s[z + 1].y - s[z].y) * R };
    }
    d -= E[z];
  }
  return s[s.length - 1];
}
function Sn(s, m) {
  var d;
  const E = m ? (d = s == null ? void 0 : s[m]) == null ? void 0 : d.state : void 0;
  if (!E || E === "unknown" || E === "unavailable") return null;
  const r = Number(E);
  return Number.isFinite(r) ? r : null;
}
function aa(s) {
  return s < 25 ? "#367ac9" : s < 35 ? "#56a2de" : s < 45 ? "#52b7c8" : s < 55 ? "#d6c36b" : s < 65 ? "#e4aa59" : s < 75 ? "#e98652" : "#ce534b";
}
function Xs({ entityId: s, label: m, display: E = "value", hass: r, onOpen: d, insideTank: z = !1 }) {
  var at, xt, St;
  const [R, _] = Vt.useState([]);
  if (Vt.useEffect(() => {
    const I = r == null ? void 0 : r.callApi;
    if (E !== "chart" || !s || !I) return;
    let ut = !1;
    return (async () => {
      try {
        const Tt = /* @__PURE__ */ new Date(), Ct = new Date(Tt.getTime() - 6 * 36e5), Ut = "history/period/" + encodeURIComponent(Ct.toISOString()) + "?filter_entity_id=" + encodeURIComponent(s) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", it = await I("GET", Ut), et = ((it == null ? void 0 : it[0]) || []).map((V) => Number(V.state)).filter(Number.isFinite);
        ut || _(et.filter((V, zt) => zt % Math.max(1, Math.floor(et.length / 30)) === 0).slice(-32));
      } catch {
        ut || _([]);
      }
    })(), () => {
      ut = !0;
    };
  }, [E, s, r == null ? void 0 : r.callApi]), E === "hidden") return null;
  const H = (at = r == null ? void 0 : r.states) == null ? void 0 : at[s], Y = H && !["unknown", "unavailable"].includes(H.state) ? H.state + (((xt = H.attributes) == null ? void 0 : xt.unit_of_measurement) || "") : "–", D = Sn(r == null ? void 0 : r.states, s), x = D === null ? "#9fb5c7" : aa(D), B = m || ((St = H == null ? void 0 : H.attributes) == null ? void 0 : St.friendly_name) || s;
  if (E === "dot") return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("circle", { r: z ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ c.jsx("circle", { r: z ? 3 : 5, fill: x })
  ] });
  if (E === "chart") {
    const I = R.length ? Math.min(...R) : 0, ut = R.length ? Math.max(...R) : 1, _t = R.map((Tt, Ct) => `${-39 + (R.length === 1 ? 0 : Ct / (R.length - 1)) * 78},${-1 - (Tt - I) / (ut - I || 1) * 20}`).join(" ");
    return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (Tt) => {
      Tt.stopPropagation(), d == null || d();
    }, role: d ? "button" : void 0, "aria-label": B, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      _t && /* @__PURE__ */ c.jsx("polyline", { points: _t, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ c.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: Y })
    ] });
  }
  return z ? /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ c.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: Y })
  ] }) : /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: x }),
    /* @__PURE__ */ c.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: Y }),
    /* @__PURE__ */ c.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: B.length > 14 ? B.slice(0, 13) + "…" : B })
  ] });
}
const Ji = 1100, ki = 710, Na = (s, m, E) => Math.max(m, Math.min(E, s));
function vy({ device: s, index: m, states: E, hass: r, onOpenSensor: d }) {
  const z = "es-gradient-" + m, R = s.temperatures.map((Y) => ({ height: Y.height, value: Sn(E, Y.entityId), id: Y.id, label: Y.label })).sort((Y, D) => Y.height - D.height), _ = R.filter((Y) => Y.value !== null), H = s.height - 35;
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsx("linearGradient", { id: z, x1: "0", x2: "0", y1: "0", y2: "1", children: _.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : _.length === 1 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: aa(_[0].value) }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: aa(_[0].value) })
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        _[0].height > 0 && /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: aa(_[0].value) }),
        _.map((Y) => /* @__PURE__ */ c.jsx("stop", { offset: Y.height + "%", stopColor: aa(Y.value) }, Y.id)),
        _[_.length - 1].height < 100 && /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: aa(_[_.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-steel-" + m, children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ c.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("rect", { x: s.width * 0.27, y: "12", width: s.width * 0.46, height: H, rx: "9", fill: "url(#es-steel-" + m + ")" }),
    /* @__PURE__ */ c.jsx("rect", { x: s.width * 0.32, y: "16", width: s.width * 0.36, height: H - 8, rx: "4", fill: "url(#" + z + ")" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: s.width * 0.5, cy: "15", rx: s.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: s.width * 0.5, cy: 12 + H, rx: s.width * 0.23, ry: "7", fill: "#425b73" }),
    R.map((Y) => {
      var D, x;
      return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${s.width * 0.5},${16 + Y.height / 100 * (H - 8)})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: `M-${s.width * 0.2} 0H${s.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ c.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ c.jsx(Xs, { entityId: ((D = s.temperatures.find((B) => B.id === Y.id)) == null ? void 0 : D.entityId) || "", label: Y.label, display: ((x = s.temperatures.find((B) => B.id === Y.id)) == null ? void 0 : x.display) || "value", hass: r, insideTank: !0, onOpen: () => {
          var B;
          return d == null ? void 0 : d({ entityId: ((B = s.temperatures.find((at) => at.id === Y.id)) == null ? void 0 : B.entityId) || "", label: s.name + " · " + Y.label });
        } }) })
      ] }, Y.id);
    })
  ] });
}
function by({ device: s, states: m, index: E, hass: r, onOpenSensor: d }) {
  var H, Y, D, x, B;
  const z = s.type === "schichtspeicher" || s.type === "warmwasserspeicher", R = s.type === "gebaude", _ = Sn(m, s.entityId || "");
  if (R) return /* @__PURE__ */ c.jsx(Ys, { device: s });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s.type)) {
    const at = s.entityId ? (H = m == null ? void 0 : m[s.entityId]) == null ? void 0 : H.state : void 0, xt = at && !["unknown", "unavailable"].includes(at) ? at : "–", St = _ === null ? xt || "–" : _.toFixed(1) + "°C";
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "12", width: s.width - 4, height: s.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ c.jsx("path", { d: `M18 15 H${s.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: s.height * 0.44, r: "4", fill: _ === null ? "#9db4c5" : aa(_) }),
      /* @__PURE__ */ c.jsx("text", { x: s.width * 0.57, y: s.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: St }),
      /* @__PURE__ */ c.jsx("text", { x: s.width / 2, y: s.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: s.name.length > 18 ? s.name.slice(0, 17) + "…" : s.name })
    ] });
  }
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("rect", { width: s.width, height: s.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    z ? /* @__PURE__ */ c.jsx(vy, { device: s, states: m, index: E, hass: r, onOpenSensor: d }) : /* @__PURE__ */ c.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: s.width,
        height: Math.max(1, s.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ c.jsx(Ys, { device: { ...s, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ c.jsx("text", { x: s.width / 2, y: s.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: s.name.length > 21 ? s.name.slice(0, 20) + "…" : s.name }),
    s.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(s.type) && /* @__PURE__ */ c.jsxs("g", { transform: `translate(${s.width - 13},13)`, children: [
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ c.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((D = (Y = r == null ? void 0 : r.states) == null ? void 0 : Y[s.entityId || ""]) == null ? void 0 : D.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((B = (x = r == null ? void 0 : r.states) == null ? void 0 : x[s.entityId || ""]) == null ? void 0 : B.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    s.entityId && /* @__PURE__ */ c.jsx("g", { transform: `translate(${s.width / 2},${s.height - 9})`, children: /* @__PURE__ */ c.jsx(Xs, { entityId: s.entityId, label: s.name, display: s.display, hass: r, onOpen: () => d == null ? void 0 : d({ entityId: s.entityId || "", label: s.name }) }) })
  ] });
}
function B0({
  plant: s,
  states: m,
  hass: E,
  onOpenSensor: r,
  onOpenDevice: d,
  editing: z = !1,
  selectedDevice: R,
  selectedLine: _,
  onPickDevice: H,
  onPickPort: Y,
  onConnectPorts: D,
  portEditing: x = !1,
  onMovePort: B,
  onPickLine: at,
  onPickLineSensor: xt,
  onMoveDevice: St,
  onAssignParent: I,
  onResizeDevice: ut,
  onMoveWaypoint: _t,
  onAddWaypoint: Tt
}) {
  const Ct = Lt.useRef(null), Ut = Lt.useRef(null), [it, et] = Lt.useState(null);
  function V(X) {
    var U;
    const Z = (U = Ct.current) == null ? void 0 : U.getScreenCTM();
    if (!Z || !Ct.current) return null;
    const A = Ct.current.createSVGPoint();
    A.x = X.clientX, A.y = X.clientY;
    const C = A.matrixTransform(Z.inverse());
    return { x: C.x, y: C.y };
  }
  function zt(X, Z, A, C) {
    var gt;
    if (!z) return;
    X.stopPropagation();
    const U = V(X);
    if (!U) return;
    const q = s.devices.find((Jt) => Jt.id === Z), J = s.lines.find((Jt) => Jt.id === Z);
    A === "device" && (H == null || H(Z)), Ut.current = {
      type: A,
      id: Z,
      index: C,
      start: U,
      origin: A === "waypoint" ? (J == null ? void 0 : J.waypoints[C || 0]) || U : { x: (q == null ? void 0 : q.x) || 0, y: (q == null ? void 0 : q.y) || 0 },
      width: q == null ? void 0 : q.width,
      height: q == null ? void 0 : q.height
    }, (gt = Ct.current) == null || gt.setPointerCapture(X.pointerId);
  }
  function Ht(X, Z, A) {
    var q;
    if (!z) return;
    X.stopPropagation();
    const C = V(X);
    if (!C) return;
    const U = x && R === Z.id;
    Ut.current = { type: U ? "port-adjust" : "port", id: Z.id, portId: A.id, start: C, origin: C }, U || et({ from: Oa(Z, A), to: C }), (q = Ct.current) == null || q.setPointerCapture(X.pointerId);
  }
  function qt(X, Z) {
    const A = V(X);
    let C = !1;
    if (A && Z.portId)
      for (const U of s.devices) {
        for (const q of U.ports) {
          const J = Oa(U, q);
          if (U.id !== Z.id && Math.hypot(A.x - J.x, A.y - J.y) < 19) {
            D == null || D(Z.id, Z.portId, U.id, q.id), C = !0;
            break;
          }
        }
        if (C) break;
      }
    !C && Z.portId && Math.hypot(((A == null ? void 0 : A.x) || 0) - Z.start.x, ((A == null ? void 0 : A.y) || 0) - Z.start.y) < 14 && (Y == null || Y(Z.id, Z.portId)), et(null);
  }
  function ae(X) {
    const Z = Ut.current, A = V(X);
    if (!Z || !A) return;
    if (Z.type === "port") {
      et((q) => q ? { ...q, to: A } : null);
      return;
    }
    if (Z.type === "port-adjust" && Z.portId) {
      const q = s.devices.find((de) => de.id === Z.id);
      if (!q) return;
      const J = [
        { side: "left", v: Math.abs(A.x - q.x) },
        { side: "right", v: Math.abs(A.x - (q.x + q.width)) },
        { side: "top", v: Math.abs(A.y - q.y) },
        { side: "bottom", v: Math.abs(A.y - (q.y + q.height)) }
      ];
      J.sort((de, g) => de.v - g.v);
      const gt = J[0].side, Jt = gt === "left" || gt === "right" ? (A.y - q.y) / q.height : (A.x - q.x) / q.width;
      B == null || B(q.id, Z.portId, gt, Math.round(Na(Jt * 100, 0, 100)));
      return;
    }
    const C = A.x - Z.start.x, U = A.y - Z.start.y;
    Z.type === "device" && (St == null || St(Z.id, Na(Z.origin.x + C, 0, Ji - 60), Na(Z.origin.y + U, 0, ki - 60))), Z.type === "resize" && (ut == null || ut(Z.id, Na((Z.width || 120) + C, 65, 420), Na((Z.height || 130) + U, 70, 440))), Z.type === "waypoint" && Z.index !== void 0 && (_t == null || _t(Z.id, Z.index, { x: Na(Z.origin.x + C, 0, Ji), y: Na(Z.origin.y + U, 0, ki) }));
  }
  function oe(X) {
    var Z, A;
    if (((Z = Ut.current) == null ? void 0 : Z.type) === "port" && qt(X, Ut.current), ((A = Ut.current) == null ? void 0 : A.type) === "device") {
      const C = s.devices.find((U) => {
        var q;
        return U.id === ((q = Ut.current) == null ? void 0 : q.id);
      });
      if (C && C.type !== "gebaude") {
        const U = C.x + C.width / 2, q = C.y + C.height / 2, J = [...s.devices].reverse().find((gt) => gt.type === "gebaude" && U > gt.x + 12 && U < gt.x + gt.width - 12 && q > gt.y + 30 && q < gt.y + gt.height - 12);
        I == null || I(C.id, J == null ? void 0 : J.id);
      }
    }
    Ut.current = null, X.currentTarget.hasPointerCapture(X.pointerId) && X.currentTarget.releasePointerCapture(X.pointerId);
  }
  return /* @__PURE__ */ c.jsxs(
    "svg",
    {
      ref: Ct,
      viewBox: `0 0 ${Ji} ${ki}`,
      className: "es-studio-svg" + (z ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: ae,
      onPointerUp: oe,
      onPointerCancel: oe,
      children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ c.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }) }),
        z && /* @__PURE__ */ c.jsx("rect", { width: Ji, height: ki, fill: "url(#es-studio-grid)" }),
        s.lines.map((X) => {
          const Z = yy(s, X);
          if (Z.length < 2) return null;
          const A = Z.map((U) => `${U.x},${U.y}`).join(" "), C = X.medium === "electric" ? "#dfbf75" : X.role === "return" ? "#4f93ca" : "#dd6855";
          return /* @__PURE__ */ c.jsxs("g", { className: z ? "es-studio-line-edit" : "", children: [
            z && /* @__PURE__ */ c.jsx("polyline", { points: A, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, X.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (U) => {
              U.stopPropagation(), at == null || at(X.id);
            }, onDoubleClick: (U) => {
              if (!Tt) return;
              const q = V(U);
              q && Tt(X.id, q);
            } }),
            /* @__PURE__ */ c.jsx("polyline", { points: A, fill: "none", stroke: C, strokeWidth: X.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            X.sensors.map((U) => {
              const q = py(Z, U.position);
              return Sn(m, U.entityId), /* @__PURE__ */ c.jsx("g", { transform: `translate(${q.x},${q.y})`, onPointerDown: (J) => {
                z && (J.stopPropagation(), at == null || at(X.id), xt == null || xt(X.id, U.id));
              }, className: z ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ c.jsx(Xs, { entityId: U.entityId, label: U.label, display: U.display, hass: E, onOpen: () => r == null ? void 0 : r({ entityId: U.entityId, label: U.label, display: U.display }) }) }, U.id);
            }),
            z && _ === X.id && X.waypoints.map((U, q) => /* @__PURE__ */ c.jsx("rect", { x: U.x - 7, y: U.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (J) => zt(J, X.id, "waypoint", q) }, q))
          ] }, X.id);
        }),
        it && /* @__PURE__ */ c.jsx("path", { d: `M${it.from.x} ${it.from.y} L${it.to.x} ${it.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...s.devices].sort((X, Z) => (X.type === "gebaude" ? -1 : 0) - (Z.type === "gebaude" ? -1 : 0)).map((X, Z) => /* @__PURE__ */ c.jsxs("g", { transform: `translate(${X.x},${X.y})`, className: z ? "es-studio-object-edit" : "es-studio-object-view", onClick: (A) => {
          z || (A.stopPropagation(), d == null || d(X.id));
        }, children: [
          /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: X.width + 6, height: X.height + 6, rx: "14", fill: "none", stroke: R === X.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ c.jsx(by, { device: X, states: m, index: Z, hass: E, onOpenSensor: z ? void 0 : r }),
          z && /* @__PURE__ */ c.jsx("rect", { x: (X.type === "gebaude", 0), y: 0, width: X.width, height: X.type === "gebaude" ? 87 : X.height, rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (A) => zt(A, X.id, "device") }),
          z && X.ports.map((A) => {
            const C = Oa(X, A);
            return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${C.x - X.x},${C.y - X.y})`, className: "es-studio-port", style: { cursor: x && R === X.id ? "move" : "crosshair" }, onPointerDown: (U) => Ht(U, X, A), children: [
              /* @__PURE__ */ c.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ c.jsx("circle", { r: "6", fill: A.medium === "electric" ? "#e1ba72" : A.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, A.id);
          }),
          z && R === X.id && /* @__PURE__ */ c.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (A) => zt(A, X.id, "resize"), children: [
            /* @__PURE__ */ c.jsx("rect", { x: X.width - 14, y: X.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ c.jsx("path", { d: `M${X.width - 9} ${X.height + 2}l11 -11 M${X.width - 2} ${X.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, X.id))
      ]
    }
  );
}
function xy({ plant: s, device: m, hass: E, onClose: r, onSensor: d }) {
  const z = ["schichtspeicher", "warmwasserspeicher"].includes(m.type), R = s.lines.filter((H) => H.fromId === m.id || H.toId === m.id), _ = [...m.temperatures].filter((H) => Sn(E == null ? void 0 : E.states, H.entityId) !== null).sort((H, Y) => H.height - Y.height);
  return /* @__PURE__ */ c.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ c.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ c.jsx("h2", { children: m.name }),
        /* @__PURE__ */ c.jsx("span", { children: m.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: r, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(U0, { size: 20 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-object-preview", children: z ? /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: _.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : _.map((H) => /* @__PURE__ */ c.jsx("stop", { offset: H.height + "%", stopColor: aa(Sn(E == null ? void 0 : E.states, H.entityId)) }, H.id)) }) }),
        /* @__PURE__ */ c.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ c.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": m.name, children: /* @__PURE__ */ c.jsx(Ys, { device: { ...m, width: 140, height: 130 } }) }) }),
      z && m.volumeLiters !== void 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ c.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ c.jsxs("strong", { children: [
          m.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      m.entityId && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => d({ entityId: m.entityId, label: m.name }), children: [
        /* @__PURE__ */ c.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ c.jsx("strong", { children: qs(E, m.entityId) }),
        /* @__PURE__ */ c.jsx("span", { children: "›" })
      ] }),
      m.temperatures.length > 0 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(ly, { size: 16 }),
          " Temperaturen"
        ] }),
        m.temperatures.map((H) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => d({ entityId: H.entityId, label: m.name + " · " + H.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: H.label }),
          /* @__PURE__ */ c.jsx("strong", { children: qs(E, H.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, H.id))
      ] }),
      /* @__PURE__ */ c.jsxs("h3", { children: [
        /* @__PURE__ */ c.jsx(ty, { size: 16 }),
        " Verbindungen (",
        R.length,
        ")"
      ] }),
      R.length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      R.map((H) => {
        const Y = s.devices.find((D) => D.id === (H.fromId === m.id ? H.toId : H.fromId));
        return /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: H.medium === "electric" ? "Strom" : H.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ c.jsx("strong", { children: (Y == null ? void 0 : Y.name) || "Verbindung" })
        ] }, H.id);
      }),
      /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const N0 = () => {
  var s;
  return ((s = crypto.randomUUID) == null ? void 0 : s.call(crypto)) || Math.random().toString(36).slice(2);
}, Sy = { all: "Alle Komponenten", heat: "Wärmeerzeugung", hydraulic: "Hydraulik", electric: "Elektrik", general: "Sonstiges" }, Bs = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, A0 = (s) => s === "schichtspeicher" || s === "warmwasserspeicher";
function O0({ value: s, min: m, max: E, onCommit: r }) {
  const [d, z] = Vt.useState(String(Math.round(s)));
  Vt.useEffect(() => z(String(Math.round(s))), [s]);
  const R = () => {
    const _ = Number(d);
    Number.isFinite(_) ? r(Math.max(m, Math.min(E, _))) : z(String(Math.round(s)));
  };
  return /* @__PURE__ */ c.jsx(
    "input",
    {
      type: "number",
      min: m,
      max: E,
      value: d,
      onChange: (_) => z(_.target.value),
      onBlur: R,
      onKeyDown: (_) => {
        _.key === "Enter" && _.currentTarget.blur();
      }
    }
  );
}
function zy({ plant: s, states: m, onSave: E, onClose: r, forceSave: d = !1 }) {
  var je;
  const [z, R] = Lt.useState(() => structuredClone(s)), [_, H] = Lt.useState(null), [Y, D] = Lt.useState(null), [x, B] = Lt.useState(null), [at, xt] = Lt.useState("all"), [St, I] = Lt.useState(""), [ut, _t] = Lt.useState(!1), [Tt, Ct] = Lt.useState(!1), [Ut, it] = Lt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [et, V] = Lt.useState(!0), [zt, Ht] = Lt.useState(!0), [qt, ae] = Lt.useState(!1), [oe, X] = Lt.useState(!1), Z = Lt.useMemo(() => Object.entries(m || {}).filter(([y]) => y.startsWith("sensor.") || y.startsWith("binary_sensor.") || y.startsWith("switch.") || y.startsWith("number.")).slice(0, 2e3), [m]), A = Lt.useMemo(() => Aa.filter((y) => (at === "all" || y.kind === at) && y.label.toLowerCase().includes(St.toLowerCase())), [at, St]), C = z.devices.find((y) => y.id === _), U = z.lines.find((y) => y.id === Y), q = (y) => {
    R((N) => y(N)), _t(!0);
  }, J = (y) => {
    _ && q((N) => ({ ...N, devices: N.devices.map((G) => G.id === _ ? { ...G, ...y } : G) }));
  }, gt = (y) => {
    Y && q((N) => ({ ...N, lines: N.lines.map((G) => G.id === Y ? { ...G, ...y } : G) }));
  }, Jt = (y, N) => {
    if (!C) return;
    const G = C.ports.map((P) => P.id === y ? { ...P, ...N } : P);
    J({ ports: G });
  }, de = (y, N) => {
    C && J({ temperatures: C.temperatures.map((G) => G.id === y ? { ...G, ...N } : G) });
  }, g = (y) => {
    const N = z.devices.length, G = z.devices.find((Zt) => Zt.id === _ && Zt.type === "gebaude"), P = y !== "gebaude" ? G : void 0, pt = R0(y, P ? P.x + 70 : 55 + N % 5 * 170, P ? P.y + 95 : 65 + Math.floor(N / 5) % 3 * 160);
    P && (pt.parentId = P.id), q((Zt) => ({ ...Zt, devices: [...Zt.devices, pt] })), H(pt.id), D(null), Ht(!0), it("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, w = (y, N) => {
    if (!x) {
      B({ device: y, port: N }), it("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const G = _0(z, x.device, x.port, y, N);
      q((P) => ({ ...P, lines: [...P.lines, G] })), D(G.id), H(null), it("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (G) {
      it(G instanceof Error ? G.message : "Verbindung nicht möglich");
    }
    B(null);
  }, W = async () => {
    Ct(!0);
    try {
      await E(vu(z)), _t(!1), r();
    } catch (y) {
      it("Speichern fehlgeschlagen: " + (y instanceof Error ? y.message : "Bitte erneut versuchen"));
    } finally {
      Ct(!1);
    }
  }, $ = () => {
    C ? (q((y) => ({ ...y, lines: y.lines.filter((N) => N.fromId !== C.id && N.toId !== C.id), devices: y.devices.filter((N) => N.id !== C.id).map((N) => N.parentId === C.id ? { ...N, parentId: void 0 } : N) })), H(null)) : U && (q((y) => ({ ...y, lines: y.lines.filter((N) => N.id !== U.id) })), D(null));
  }, yt = () => {
    const y = new Blob([JSON.stringify(z, null, 2)], { type: "application/json" }), N = URL.createObjectURL(y), G = document.createElement("a");
    G.href = N, G.download = "energy-studio-anlage.json", G.click(), setTimeout(() => URL.revokeObjectURL(N), 2e3);
  }, vt = async (y) => {
    var G;
    const N = (G = y.currentTarget.files) == null ? void 0 : G[0];
    if (N) {
      try {
        const P = vu(JSON.parse(await N.text()));
        R(P), _t(!0), H(null), D(null), B(null), it("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (P) {
        it(P instanceof Error ? P.message : "Ungültige JSON-Datei");
      }
      y.currentTarget.value = "";
    }
  }, dt = (y, N) => {
    U && gt({ sensors: U.sensors.map((G) => G.id === y ? { ...G, ...N } : G) });
  }, k = () => {
    var N;
    if (!C) return;
    const y = ((N = Aa.find((G) => G.id === C.type)) == null ? void 0 : N.kind) === "electric" ? "electric" : "thermal";
    J({ ports: [...C.ports, { id: N0(), label: "Neuer Anschluss", medium: y, role: "neutral", side: "right", height: 50 }] });
  }, lt = (y) => {
    C && (J({ ports: C.ports.filter((N) => N.id !== y) }), q((N) => ({ ...N, lines: N.lines.filter((G) => !(G.fromId === C.id && G.fromPort === y) && !(G.toId === C.id && G.toPort === y)) })));
  }, Je = (y, N, G, P) => {
    try {
      const pt = _0(z, y, N, G, P);
      q((Zt) => ({ ...Zt, lines: [...Zt.lines, pt] })), D(pt.id), H(null), B(null), Ht(!0), it("Verbindung erstellt");
    } catch (pt) {
      it(pt instanceof Error ? pt.message : "Verbindung nicht möglich");
    }
  }, zn = (y) => {
    D(y), H(null), Ht(!0);
  }, Al = (y) => {
    H(y), D(null), Ht(!0);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ c.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: "studio-toolbar-count", children: [
        z.devices.length,
        " Objekte · ",
        z.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Komponenten", onClick: () => V((y) => !y), type: "button", children: "＋" }),
      /* @__PURE__ */ c.jsx("button", { title: "Eigenschaften", onClick: () => Ht((y) => !y), type: "button", children: "⚙" }),
      /* @__PURE__ */ c.jsx("button", { title: "Anlage als JSON sichern", onClick: yt, type: "button", children: "↓" }),
      /* @__PURE__ */ c.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (y) => {
          vt(y);
        } })
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (R({ schema: 2, name: z.name, devices: [], lines: [] }), _t(!0), H(null), D(null), B(null), it("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-save", type: "button", onClick: W, disabled: !ut && !d || Tt, children: Tt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-close", type: "button", onClick: r, children: "Schließen" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "studio-panels", children: [
      et && /* @__PURE__ */ c.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ c.jsx("h3", { children: "＋ Komponenten" }),
        /* @__PURE__ */ c.jsx("input", { placeholder: "Komponente suchen …", value: St, onChange: (y) => I(y.target.value) }),
        /* @__PURE__ */ c.jsx("select", { value: at, onChange: (y) => xt(y.target.value), children: Object.entries(Sy).map(([y, N]) => /* @__PURE__ */ c.jsx("option", { value: y, children: N }, y)) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-catalog", children: A.map((y) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => g(y.id), children: [
          "＋ ",
          y.label
        ] }, y.id)) })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ c.jsx("strong", { children: z.name }),
          /* @__PURE__ */ c.jsx("span", { children: x ? "● Zielanschluss wählen" : "Ziehen · Verbinden · Skalieren" }),
          x && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            B(null), it("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ c.jsx(
          B0,
          {
            plant: z,
            states: m,
            editing: !0,
            selectedDevice: _,
            selectedLine: Y,
            onPickDevice: Al,
            onPickLine: zn,
            onPickPort: w,
            onConnectPorts: Je,
            portEditing: oe && !!_,
            onMovePort: (y, N, G, P) => q((pt) => ({ ...pt, devices: pt.devices.map((Zt) => Zt.id === y ? { ...Zt, ports: Zt.ports.map((Be) => Be.id === N ? { ...Be, side: G, height: P } : Be) } : Zt) })),
            onPickLineSensor: (y, N) => {
              D(y), Ht(!0);
            },
            onMoveDevice: (y, N, G) => q((P) => {
              const pt = P.devices.find((he) => he.id === y);
              if (!pt) return P;
              const Zt = N - pt.x, Be = G - pt.y;
              return { ...P, devices: P.devices.map((he) => he.id === y ? { ...he, x: N, y: G } : pt.type === "gebaude" && he.parentId === y ? { ...he, x: he.x + Zt, y: he.y + Be } : he) };
            }),
            onAssignParent: (y, N) => q((G) => ({ ...G, devices: G.devices.map((P) => P.id === y ? { ...P, parentId: N } : P) })),
            onResizeDevice: (y, N, G) => q((P) => ({ ...P, devices: P.devices.map((pt) => pt.id === y ? { ...pt, width: N, height: G } : pt) })),
            onMoveWaypoint: (y, N, G) => q((P) => ({ ...P, lines: P.lines.map((pt) => pt.id === y ? { ...pt, waypoints: pt.waypoints.map((Zt, Be) => Be === N ? G : Zt) } : pt) })),
            onAddWaypoint: (y, N) => q((G) => ({ ...G, lines: G.lines.map((P) => P.id === y ? { ...P, waypoints: [...P.waypoints, N] } : P) }))
          }
        ) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-message", children: Ut })
      ] }),
      zt && /* @__PURE__ */ c.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ c.jsx("h3", { children: "Eigenschaften" }),
        C ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsx("p", { className: "studio-kind", children: (je = Aa.find((y) => y.id === C.type)) == null ? void 0 : je.label }),
          C.type !== "gebaude" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ c.jsxs("select", { value: C.parentId || "", onChange: (y) => J({ parentId: y.target.value || void 0 }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Ohne Gebäude" }),
              z.devices.filter((y) => y.type === "gebaude").map((y) => /* @__PURE__ */ c.jsx("option", { value: y.id, children: y.name }, y.id))
            ] })
          ] }),
          C.type === "gebaude" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "Gebäudegruppe" }),
            /* @__PURE__ */ c.jsxs("small", { children: [
              z.devices.filter((y) => y.parentId === C.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => V(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ c.jsx("input", { value: C.name, onChange: (y) => J({ name: y.target.value }) })
          ] }),
          C.entityId && /* @__PURE__ */ c.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ c.jsx("select", { value: C.display || "value", onChange: (y) => J({ display: y.target.value }), children: Object.entries(Bs).map(([y, N]) => /* @__PURE__ */ c.jsx("option", { value: y, children: N }, y)) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ c.jsx(O0, { value: C.width, min: 65, max: 420, onCommit: (y) => J({ width: y }) }, C.id + "-w")
            ] }),
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ c.jsx(O0, { value: C.height, min: 70, max: 440, onCommit: (y) => J({ height: y }) }, C.id + "-h")
            ] })
          ] }),
          A0(C.type) && /* @__PURE__ */ c.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", value: C.volumeLiters || 0, onChange: (y) => J({ volumeLiters: Number(y.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(C.type) && /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: C.showStatus !== !1, onChange: (y) => J({ showStatus: y.target.checked }) })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: C.entityId || "", onChange: (y) => J({ entityId: y.target.value }) })
          ] }),
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: "studio-section-toggle" + (oe ? " active" : ""), onClick: () => X((y) => !y), children: [
            "◎ Anschlüsse (",
            C.ports.length,
            ") ",
            oe ? "· Ziehen aktiv" : "⌄"
          ] }),
          oe && /* @__PURE__ */ c.jsxs("div", { className: "studio-collapsible", children: [
            C.ports.map((y) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: y.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => lt(y.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: y.label, onChange: (N) => Jt(y.id, { label: N.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ c.jsxs("select", { value: y.role, disabled: y.medium === "electric", onChange: (N) => Jt(y.id, { role: N.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ c.jsxs("select", { value: y.side, onChange: (N) => Jt(y.id, { side: N.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ c.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ c.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ c.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position ",
                y.height,
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: y.height, onChange: (N) => Jt(y.id, { height: Number(N.target.value) }) })
              ] })
            ] }, y.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: k, children: "＋ Anschluss" })
          ] }),
          A0(C.type) && /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              C.temperatures.length,
              ")"
            ] }),
            C.temperatures.map((y) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: y.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => J({ temperatures: C.temperatures.filter((N) => N.id !== y.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ c.jsx("input", { value: y.label, onChange: (N) => de(y.id, { label: N.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: y.entityId, onChange: (N) => de(y.id, { entityId: N.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: y.display || "value", onChange: (N) => de(y.id, { display: N.target.value }), children: Object.entries(Bs).map(([N, G]) => /* @__PURE__ */ c.jsx("option", { value: N, children: G }, N)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Messhöhe ",
                y.height,
                "% (0% oben)",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: y.height, onChange: (N) => de(y.id, { height: Number(N.target.value) }) })
              ] })
            ] }, y.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => J({ temperatures: [...C.temperatures, { id: N0(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: $, children: "✕ Löschen" })
        ] }) : U ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            U.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          U.medium === "thermal" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ c.jsxs("select", { value: U.role, onChange: (y) => gt({ role: y.target.value }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Dicke der Leitung: ",
            U.width,
            "px",
            /* @__PURE__ */ c.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: U.width, onChange: (y) => gt({ width: Number(y.target.value) }) })
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            const y = z.devices.find((G) => G.id === U.fromId), N = z.devices.find((G) => G.id === U.toId);
            gt({ waypoints: [...U.waypoints, { x: (((y == null ? void 0 : y.x) || 0) + ((N == null ? void 0 : N.x) || 400)) / 2, y: (((y == null ? void 0 : y.y) || 0) + ((N == null ? void 0 : N.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          U.waypoints.map((y, N) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              N + 1,
              ": ",
              Math.round(y.x),
              " / ",
              Math.round(y.y)
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ waypoints: U.waypoints.filter((G, P) => P !== N) }), children: "×" })
          ] }, N)),
          /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "◎ Sensoren (",
              U.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt(my(U)), children: "＋ Sensor an Leitung" }),
            U.sensors.map((y) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: y.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ sensors: U.sensors.filter((N) => N.id !== y.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: y.label, onChange: (N) => dt(y.id, { label: N.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", value: y.entityId, placeholder: "sensor.vorlauf", onChange: (N) => dt(y.id, { entityId: N.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: y.display || "value", onChange: (N) => dt(y.id, { display: N.target.value }), children: Object.entries(Bs).map(([N, G]) => /* @__PURE__ */ c.jsx("option", { value: N, children: G }, N)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(y.position * 100),
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(y.position * 100), onChange: (N) => dt(y.id, { position: Number(N.target.value) / 100 }) })
              ] })
            ] }, y.id))
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: $, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ c.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ c.jsx("datalist", { id: "studio-entities", children: Z.map(([y, N]) => {
          var G;
          return /* @__PURE__ */ c.jsx("option", { value: y, label: ((G = N.attributes) == null ? void 0 : G.friendly_name) || y }, y);
        }) }),
        qt && /* @__PURE__ */ c.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ c.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ c.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => ae((y) => !y), children: qt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const q0 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}", Ey = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}';
function Gs(s) {
  return "energy-studio-project-v2:" + (s.project_id || "main");
}
function Ty(s) {
  try {
    if (s.plant) {
      const m = dy(s.plant);
      return m.devices.length === 7 && m.pipes.length === 5 && m.devices.every((r) => {
        var z;
        const d = H0.devices.find((R) => R.id === r.id);
        return d && d.type === r.type && d.name === r.name && d.x === r.x && d.y === r.y && !((z = r.bindings) != null && z.primary);
      }) ? structuredClone(Ls) : gy(m);
    }
  } catch {
  }
  return structuredClone(Ls);
}
function M0(s) {
  try {
    const m = localStorage.getItem(Gs(s));
    if (m) {
      const E = vu(JSON.parse(m));
      return E.devices.length === 7 && E.lines.length === 5 && E.devices.every((d) => {
        const z = H0.devices.find((R) => R.id === d.id);
        return z && z.name === d.name && z.x === d.x && z.y === d.y && !d.entityId && !d.parentId && d.temperatures.every((R) => !R.entityId);
      }) ? structuredClone(Ls) : E;
    }
  } catch (m) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", m);
  }
  return Ty(s);
}
function C0(s, m) {
  var r, d;
  if (!m) return "–";
  const E = (r = s == null ? void 0 : s.states) == null ? void 0 : r[m];
  return !E || ["unknown", "unavailable"].includes(E.state) ? "–" : E.state + ((d = E.attributes) != null && d.unit_of_measurement ? " " + E.attributes.unit_of_measurement : "");
}
function jy({ config: s, hass: m }) {
  var et;
  const [E, r] = Vt.useState(null), [d, z] = Vt.useState(null), R = Vt.useRef(null), [_, H] = Vt.useState(() => M0(s)), [Y, D] = Vt.useState(!1), [x, B] = Vt.useState(""), [at, xt] = Vt.useState("loading"), [St, I] = Vt.useState(!1), ut = Vt.useRef(0), _t = Vt.useRef(null), Tt = s.project_id || "main";
  Vt.useEffect(() => {
    let V = !0;
    const zt = M0(s);
    H(zt), xt("loading"), I(!1), ut.current = 0;
    const Ht = m == null ? void 0 : m.callWS;
    if (!Ht) {
      xt("local");
      return;
    }
    return Ht({ type: "energy_studio/get_plant", project_id: Tt }).then((qt) => {
      V && (ut.current = qt.revision, qt.plant && H(vu(qt.plant)), I(!qt.plant && zt.devices.length > 0), xt("connected"), !qt.plant && zt.devices.length > 0 ? B("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : B(""));
    }).catch(() => {
      V && (xt("local"), B("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      V = !1;
    };
  }, [Tt, m == null ? void 0 : m.callWS]), Vt.useEffect(() => {
    const V = _t.current;
    V && (Y && !V.open && V.showModal(), !Y && V.open && V.close());
  }, [Y]), Vt.useEffect(() => {
    const V = R.current;
    V && (d && !V.open && V.showModal(), !d && V.open && V.close());
  }, [d]);
  const Ct = _, Ut = async (V) => {
    const zt = vu(V), Ht = m == null ? void 0 : m.callWS;
    if (Ht && at === "connected") {
      const qt = await Ht({
        type: "energy_studio/save_plant",
        project_id: Tt,
        plant: zt,
        revision: ut.current
      });
      ut.current = qt.revision, H(zt), I(!1);
      try {
        localStorage.setItem(Gs(s), JSON.stringify(zt));
      } catch {
      }
      B("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(Gs(s), JSON.stringify(zt)), H(zt), B("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, it = ((et = m == null ? void 0 : m.user) == null ? void 0 : et.is_admin) !== !1;
  return Vt.createElement("ha-card", null, /* @__PURE__ */ c.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ c.jsx(ny, { size: 19 }),
        s.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ c.jsx("b", { children: "●" }),
          " ",
          m ? "Home Assistant" : "Vorschau"
        ] }),
        it && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => D(!0), children: [
          /* @__PURE__ */ c.jsx(ey, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ c.jsx("span", { className: "es-storage-state es-storage-" + at, children: at === "connected" ? "● HA verbunden" : at === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    _.devices.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ c.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ c.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => D(!0), children: "Anlage erstellen" })
    ] }),
    _.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ c.jsx(B0, { plant: Ct, states: m == null ? void 0 : m.states, hass: m, onOpenSensor: r, onOpenDevice: z }) }),
    _.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-mobile", children: _.devices.map((V) => /* @__PURE__ */ c.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ c.jsx("span", { children: V.name }),
      /* @__PURE__ */ c.jsx("small", { children: V.entityId ? C0(m, V.entityId) : V.temperatures.find((zt) => zt.entityId) ? C0(m, V.temperatures.find((zt) => zt.entityId).entityId) : "–" })
    ] }, V.id)) }),
    x && /* @__PURE__ */ c.jsx("div", { className: "es-hint", children: x }),
    /* @__PURE__ */ c.jsx("dialog", { ref: R, className: "es-object-dialog", onClose: () => z(null), onClick: (V) => {
      V.target === V.currentTarget && z(null);
    }, children: d && _.devices.find((V) => V.id === d) && /* @__PURE__ */ c.jsx(
      xy,
      {
        plant: _,
        device: _.devices.find((V) => V.id === d),
        hass: m,
        onClose: () => z(null),
        onSensor: (V) => {
          z(null), r(V);
        }
      }
    ) }),
    E && /* @__PURE__ */ c.jsx(iy, { sensor: E, hass: m, onClose: () => r(null) }),
    /* @__PURE__ */ c.jsx("dialog", { ref: _t, className: "es-modal-dialog", onClose: () => D(!1), children: Y && /* @__PURE__ */ c.jsx(zy, { plant: _, states: m == null ? void 0 : m.states, forceSave: St, onSave: Ut, onClose: () => D(!1) }, Tt) })
  ] }));
}
class _y extends HTMLElement {
  constructor() {
    super();
    xn(this, "root");
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    xn(this, "homeAssistant");
    xn(this, "container");
    const E = this.attachShadow({ mode: "open" }), r = document.createElement("style");
    r.textContent = q0 + `
` + Ey, E.append(r), this.container = document.createElement("div"), E.append(this.container), this.root = J1.createRoot(this.container);
  }
  setConfig(E) {
    if (!E || E.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...E }, this.render();
  }
  set hass(E) {
    this.homeAssistant = E, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ c.jsx(jy, { config: this.config, hass: this.homeAssistant }));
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
class Ny extends HTMLElement {
  constructor() {
    super(...arguments);
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(E) {
    this.config = { ...E }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(E) {
    this.config = { ...this.config, ...E }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const E = document.createElement("style");
    E.textContent = q0, this.append(E);
    const r = document.createElement("div");
    r.className = "es-editor";
    const d = document.createElement("strong");
    d.textContent = "Energy Studio – Kartenoptionen", r.append(d);
    const z = (_, H, Y, D) => {
      const x = document.createElement("label");
      x.textContent = _, r.append(x);
      const B = document.createElement("input");
      B.value = H, B.addEventListener("change", () => D(B.value)), r.append(B);
    };
    z("Titel", this.config.title || "Energy Studio", void 0, (_) => this.update({ title: _ })), z("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (_) => this.update({ project_id: _ }));
    const R = document.createElement("small");
    R.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", r.append(R), this.append(r);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", _y);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", Ny);
window.customCards = window.customCards || [];
window.customCards.some((s) => s.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.7");
