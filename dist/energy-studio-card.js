var Yg = Object.defineProperty;
var qg = (f, m, S) => m in f ? Yg(f, m, { enumerable: !0, configurable: !0, writable: !0, value: S }) : f[m] = S;
var xn = (f, m, S) => qg(f, typeof m != "symbol" ? m + "" : m, S);
function Gg(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Df = { exports: {} }, yu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var S0;
function Zg() {
  if (S0) return yu;
  S0 = 1;
  var f = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function S(o, h, j) {
    var H = null;
    if (j !== void 0 && (H = "" + j), h.key !== void 0 && (H = "" + h.key), "key" in h) {
      j = {};
      for (var N in h)
        N !== "key" && (j[N] = h[N]);
    } else j = h;
    return h = j.ref, {
      $$typeof: f,
      type: o,
      key: H,
      ref: h !== void 0 ? h : null,
      props: j
    };
  }
  return yu.Fragment = m, yu.jsx = S, yu.jsxs = S, yu;
}
var wf = { exports: {} }, nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var j0;
function Vg() {
  if (j0) return nt;
  j0 = 1;
  var f = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), S = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), H = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), q = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), B = Symbol.for("react.view_transition"), lt = Symbol.iterator;
  function St(y) {
    return y === null || typeof y != "object" ? null : (y = lt && y[lt] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var xt = {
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
  function At(y, L, $) {
    this.props = y, this.context = L, this.refs = ut, this.updater = $ || xt;
  }
  At.prototype.isReactComponent = {}, At.prototype.setState = function(y, L) {
    if (typeof y != "object" && typeof y != "function" && y != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, y, L, "setState");
  }, At.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function Et() {
  }
  Et.prototype = At.prototype;
  function Ct(y, L, $) {
    this.props = y, this.context = L, this.refs = ut, this.updater = $ || xt;
  }
  var wt = Ct.prototype = new Et();
  wt.constructor = Ct, I(wt, At.prototype), wt.isPureReactComponent = !0;
  var it = Array.isArray;
  function et() {
  }
  var Z = { H: null, A: null, T: null, S: null }, jt = Object.prototype.hasOwnProperty;
  function Ut(y, L, $) {
    var W = $.ref;
    return {
      $$typeof: f,
      type: y,
      key: L,
      ref: W !== void 0 ? W : null,
      props: $
    };
  }
  function Bt(y, L) {
    return Ut(y.type, L, y.props);
  }
  function ae(y) {
    return typeof y == "object" && y !== null && y.$$typeof === f;
  }
  function re(y) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function($) {
      return L[$];
    });
  }
  var V = /\/+/g;
  function X(y, L) {
    return typeof y == "object" && y !== null && y.key != null ? re("" + y.key) : L.toString(36);
  }
  function O(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (typeof y.status == "string" ? y.then(et, et) : (y.status = "pending", y.then(
          function(L) {
            y.status === "pending" && (y.status = "fulfilled", y.value = L);
          },
          function(L) {
            y.status === "pending" && (y.status = "rejected", y.reason = L);
          }
        )), y.status) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function M(y, L, $, W, yt) {
    var vt = typeof y;
    (vt === "undefined" || vt === "boolean") && (y = null);
    var dt = !1;
    if (y === null) dt = !0;
    else
      switch (vt) {
        case "bigint":
        case "string":
        case "number":
          dt = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case f:
            case m:
              dt = !0;
              break;
            case w:
              return dt = y._init, M(
                dt(y._payload),
                L,
                $,
                W,
                yt
              );
          }
      }
    if (dt)
      return yt = yt(y), dt = W === "" ? "." + X(y, 0) : W, it(yt) ? ($ = "", dt != null && ($ = dt.replace(V, "$&/") + "/"), M(yt, L, $, "", function(Je) {
        return Je;
      })) : yt != null && (ae(yt) && (yt = Bt(
        yt,
        $ + (yt.key == null || y && y.key === yt.key ? "" : ("" + yt.key).replace(
          V,
          "$&/"
        ) + "/") + dt
      )), L.push(yt)), 1;
    dt = 0;
    var J = W === "" ? "." : W + ":";
    if (it(y))
      for (var at = 0; at < y.length; at++)
        W = y[at], vt = J + X(W, at), dt += M(
          W,
          L,
          $,
          vt,
          yt
        );
    else if (at = St(y), typeof at == "function")
      for (y = at.call(y), at = 0; !(W = y.next()).done; )
        W = W.value, vt = J + X(W, at++), dt += M(
          W,
          L,
          $,
          vt,
          yt
        );
    else if (vt === "object") {
      if (typeof y.then == "function")
        return M(
          O(y),
          L,
          $,
          W,
          yt
        );
      throw L = String(y), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return dt;
  }
  function U(y, L, $) {
    if (y == null) return y;
    var W = [], yt = 0;
    return M(y, W, "", "", function(vt) {
      return L.call($, vt, yt++);
    }), W;
  }
  function Y(y) {
    if (y._status === -1) {
      var L = y._result, $ = L();
      $.then(
        function(W) {
          (y._status === 0 || y._status === -1) && (y._status = 1, y._result = W, $.status === void 0 && ($.status = "fulfilled", $.value = W));
        },
        function(W) {
          (y._status === 0 || y._status === -1) && (y._status = 2, y._result = W, $.status === void 0 && ($.status = "rejected", $.reason = W));
        }
      ), y._status === -1 && (y._status = 0, y._result = $);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var Q = typeof reportError == "function" ? reportError : function(y) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof y == "object" && y !== null && typeof y.message == "string" ? String(y.message) : String(y),
        error: y
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", y);
      return;
    }
    console.error(y);
  };
  function gt(y) {
    var L = Z.T, $ = {};
    $.types = L !== null ? L.types : null, Z.T = $;
    try {
      var W = y(), yt = Z.S;
      yt !== null && yt($, W), typeof W == "object" && W !== null && typeof W.then == "function" && W.then(et, Q);
    } catch (vt) {
      Q(vt);
    } finally {
      L !== null && $.types !== null && (L.types = $.types), Z.T = L;
    }
  }
  function Kt(y) {
    var L = Z.T;
    if (L !== null) {
      var $ = L.types;
      $ === null ? L.types = [y] : $.indexOf(y) === -1 && $.push(y);
    } else gt(Kt.bind(null, y));
  }
  var de = {
    map: U,
    forEach: function(y, L, $) {
      U(
        y,
        function() {
          L.apply(this, arguments);
        },
        $
      );
    },
    count: function(y) {
      var L = 0;
      return U(y, function() {
        L++;
      }), L;
    },
    toArray: function(y) {
      return U(y, function(L) {
        return L;
      }) || [];
    },
    only: function(y) {
      if (!ae(y))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return y;
    }
  };
  return nt.Activity = x, nt.Children = de, nt.Component = At, nt.Fragment = S, nt.Profiler = h, nt.PureComponent = Ct, nt.StrictMode = o, nt.Suspense = _, nt.ViewTransition = B, nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z, nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(y) {
      return Z.H.useMemoCache(y);
    }
  }, nt.addTransitionType = Kt, nt.cache = function(y) {
    return function() {
      return y.apply(null, arguments);
    };
  }, nt.cacheSignal = function() {
    return null;
  }, nt.cloneElement = function(y, L, $) {
    if (y == null)
      throw Error(
        "The argument must be a React element, but you passed " + y + "."
      );
    var W = I({}, y.props), yt = y.key;
    if (L != null)
      for (vt in L.key !== void 0 && (yt = "" + L.key), L)
        !jt.call(L, vt) || vt === "key" || vt === "__self" || vt === "__source" || vt === "ref" && L.ref === void 0 || (W[vt] = L[vt]);
    var vt = arguments.length - 2;
    if (vt === 1) W.children = $;
    else if (1 < vt) {
      for (var dt = Array(vt), J = 0; J < vt; J++)
        dt[J] = arguments[J + 2];
      W.children = dt;
    }
    return Ut(y.type, yt, W);
  }, nt.createContext = function(y) {
    return y = {
      $$typeof: H,
      _currentValue: y,
      _currentValue2: y,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, y.Provider = y, y.Consumer = {
      $$typeof: j,
      _context: y
    }, y;
  }, nt.createElement = function(y, L, $) {
    var W, yt = {}, vt = null;
    if (L != null)
      for (W in L.key !== void 0 && (vt = "" + L.key), L)
        jt.call(L, W) && W !== "key" && W !== "__self" && W !== "__source" && (yt[W] = L[W]);
    var dt = arguments.length - 2;
    if (dt === 1) yt.children = $;
    else if (1 < dt) {
      for (var J = Array(dt), at = 0; at < dt; at++)
        J[at] = arguments[at + 2];
      yt.children = J;
    }
    if (y && y.defaultProps)
      for (W in dt = y.defaultProps, dt)
        yt[W] === void 0 && (yt[W] = dt[W]);
    return Ut(y, vt, yt);
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(y) {
    return { $$typeof: N, render: y };
  }, nt.isValidElement = ae, nt.lazy = function(y) {
    return {
      $$typeof: w,
      _payload: { _status: -1, _result: y },
      _init: Y
    };
  }, nt.memo = function(y, L) {
    return {
      $$typeof: q,
      type: y,
      compare: L === void 0 ? null : L
    };
  }, nt.startTransition = gt, nt.unstable_useCacheRefresh = function() {
    return Z.H.useCacheRefresh();
  }, nt.use = function(y) {
    return Z.H.use(y);
  }, nt.useActionState = function(y, L, $) {
    return Z.H.useActionState(y, L, $);
  }, nt.useCallback = function(y, L) {
    return Z.H.useCallback(y, L);
  }, nt.useContext = function(y) {
    return Z.H.useContext(y);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(y, L) {
    return Z.H.useDeferredValue(y, L);
  }, nt.useEffect = function(y, L) {
    return Z.H.useEffect(y, L);
  }, nt.useEffectEvent = function(y) {
    return Z.H.useEffectEvent(y);
  }, nt.useId = function() {
    return Z.H.useId();
  }, nt.useImperativeHandle = function(y, L, $) {
    return Z.H.useImperativeHandle(y, L, $);
  }, nt.useInsertionEffect = function(y, L) {
    return Z.H.useInsertionEffect(y, L);
  }, nt.useLayoutEffect = function(y, L) {
    return Z.H.useLayoutEffect(y, L);
  }, nt.useMemo = function(y, L) {
    return Z.H.useMemo(y, L);
  }, nt.useOptimistic = function(y, L) {
    return Z.H.useOptimistic(y, L);
  }, nt.useReducer = function(y, L, $) {
    return Z.H.useReducer(y, L, $);
  }, nt.useRef = function(y) {
    return Z.H.useRef(y);
  }, nt.useState = function(y) {
    return Z.H.useState(y);
  }, nt.useSyncExternalStore = function(y, L, $) {
    return Z.H.useSyncExternalStore(
      y,
      L,
      $
    );
  }, nt.useTransition = function() {
    return Z.H.useTransition();
  }, nt.version = "19.3.1", nt;
}
var z0;
function Kf() {
  return z0 || (z0 = 1, wf.exports = Vg()), wf.exports;
}
var E0;
function Xg() {
  return E0 || (E0 = 1, Df.exports = Zg()), Df.exports;
}
var c = Xg(), qt = Kf();
const Zt = /* @__PURE__ */ Gg(qt);
var Uf = { exports: {} }, pu = {}, Hf = { exports: {} }, Rf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var T0;
function Qg() {
  return T0 || (T0 = 1, (function(f) {
    function m(O, M) {
      var U = O.length;
      O.push(M);
      t: for (; 0 < U; ) {
        var Y = U - 1 >>> 1, Q = O[Y];
        if (0 < h(Q, M))
          O[Y] = M, O[U] = Q, U = Y;
        else break t;
      }
    }
    function S(O) {
      return O.length === 0 ? null : O[0];
    }
    function o(O) {
      if (O.length === 0) return null;
      var M = O[0], U = O.pop();
      if (U !== M) {
        O[0] = U;
        t: for (var Y = 0, Q = O.length, gt = Q >>> 1; Y < gt; ) {
          var Kt = 2 * (Y + 1) - 1, de = O[Kt], y = Kt + 1, L = O[y];
          if (0 > h(de, U))
            y < Q && 0 > h(L, de) ? (O[Y] = L, O[y] = U, Y = y) : (O[Y] = de, O[Kt] = U, Y = Kt);
          else if (y < Q && 0 > h(L, U))
            O[Y] = L, O[y] = U, Y = y;
          else break t;
        }
      }
      return M;
    }
    function h(O, M) {
      var U = O.sortIndex - M.sortIndex;
      return U !== 0 ? U : O.id - M.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var j = performance;
      f.unstable_now = function() {
        return j.now();
      };
    } else {
      var H = Date, N = H.now();
      f.unstable_now = function() {
        return H.now() - N;
      };
    }
    var _ = [], q = [], w = 1, x = null, B = 3, lt = !1, St = !1, xt = !1, I = !1, ut = typeof setTimeout == "function" ? setTimeout : null, At = typeof clearTimeout == "function" ? clearTimeout : null, Et = typeof setImmediate < "u" ? setImmediate : null;
    function Ct(O) {
      for (var M = S(q); M !== null; ) {
        if (M.callback === null) o(q);
        else if (M.startTime <= O)
          o(q), M.sortIndex = M.expirationTime, m(_, M);
        else break;
        M = S(q);
      }
    }
    function wt(O) {
      if (xt = !1, Ct(O), !St)
        if (S(_) !== null)
          St = !0, it || (it = !0, ae());
        else {
          var M = S(q);
          M !== null && X(wt, M.startTime - O);
        }
    }
    var it = !1, et = -1, Z = 5, jt = -1;
    function Ut() {
      return I ? !0 : !(f.unstable_now() - jt < Z);
    }
    function Bt() {
      if (I = !1, it) {
        var O = f.unstable_now();
        jt = O;
        var M = !0;
        try {
          t: {
            St = !1, xt && (xt = !1, At(et), et = -1), lt = !0;
            var U = B;
            try {
              e: {
                for (Ct(O), x = S(_); x !== null && !(x.expirationTime > O && Ut()); ) {
                  var Y = x.callback;
                  if (typeof Y == "function") {
                    x.callback = null, B = x.priorityLevel;
                    var Q = Y(
                      x.expirationTime <= O
                    );
                    if (O = f.unstable_now(), typeof Q == "function") {
                      x.callback = Q, Ct(O), M = !0;
                      break e;
                    }
                    x === S(_) && o(_), Ct(O);
                  } else o(_);
                  x = S(_);
                }
                if (x !== null) M = !0;
                else {
                  var gt = S(q);
                  gt !== null && X(
                    wt,
                    gt.startTime - O
                  ), M = !1;
                }
              }
              break t;
            } finally {
              x = null, B = U, lt = !1;
            }
            M = void 0;
          }
        } finally {
          M ? ae() : it = !1;
        }
      }
    }
    var ae;
    if (typeof Et == "function")
      ae = function() {
        Et(Bt);
      };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), V = re.port2;
      re.port1.onmessage = Bt, ae = function() {
        V.postMessage(null);
      };
    } else
      ae = function() {
        ut(Bt, 0);
      };
    function X(O, M) {
      et = ut(function() {
        O(f.unstable_now());
      }, M);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, f.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Z = 0 < O ? Math.floor(1e3 / O) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, f.unstable_next = function(O) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var M = 3;
          break;
        default:
          M = B;
      }
      var U = B;
      B = M;
      try {
        return O();
      } finally {
        B = U;
      }
    }, f.unstable_requestPaint = function() {
      I = !0;
    }, f.unstable_runWithPriority = function(O, M) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var U = B;
      B = O;
      try {
        return M();
      } finally {
        B = U;
      }
    }, f.unstable_scheduleCallback = function(O, M, U) {
      var Y = f.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? Y + U : Y) : U = Y, O) {
        case 1:
          var Q = -1;
          break;
        case 2:
          Q = 250;
          break;
        case 5:
          Q = 1073741823;
          break;
        case 4:
          Q = 1e4;
          break;
        default:
          Q = 5e3;
      }
      return Q = U + Q, O = {
        id: w++,
        callback: M,
        priorityLevel: O,
        startTime: U,
        expirationTime: Q,
        sortIndex: -1
      }, U > Y ? (O.sortIndex = U, m(q, O), S(_) === null && O === S(q) && (xt ? (At(et), et = -1) : xt = !0, X(wt, U - Y))) : (O.sortIndex = Q, m(_, O), St || lt || (St = !0, it || (it = !0, ae()))), O;
    }, f.unstable_shouldYield = Ut, f.unstable_wrapCallback = function(O) {
      var M = B;
      return function() {
        var U = B;
        B = M;
        try {
          return O.apply(this, arguments);
        } finally {
          B = U;
        }
      };
    };
  })(Rf)), Rf;
}
var A0;
function kg() {
  return A0 || (A0 = 1, Hf.exports = Qg()), Hf.exports;
}
var Lf = { exports: {} }, oe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N0;
function Kg() {
  if (N0) return oe;
  N0 = 1;
  var f = Kf();
  function m(w) {
    var x = "https://react.dev/errors/" + w;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        x += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + w + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function S() {
  }
  var o = {
    d: {
      f: S,
      r: function() {
        throw Error(m(522));
      },
      D: S,
      C: S,
      L: S,
      m: S,
      X: S,
      S,
      M: S
    },
    p: 0,
    findDOMNode: null
  }, h = Symbol.for("react.portal"), j = Symbol.for("react.recoverable"), H = Symbol.for("react.optimistic_key");
  function N(w, x, B) {
    var lt = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: lt == null ? null : lt === H ? H : "" + lt,
      children: w,
      containerInfo: x,
      implementation: B
    };
  }
  var _ = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(w, x) {
    if (w === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, oe.browser = function(w) {
    return { $$typeof: j, _reason: w };
  }, oe.createPortal = function(w, x) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(m(299));
    return N(w, x, null, B);
  }, oe.flushSync = function(w) {
    var x = _.T, B = o.p;
    try {
      if (_.T = null, o.p = 2, w) return w();
    } finally {
      _.T = x, o.p = B, o.d.f();
    }
  }, oe.preconnect = function(w, x) {
    typeof w == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, o.d.C(w, x));
  }, oe.prefetchDNS = function(w) {
    typeof w == "string" && o.d.D(w);
  }, oe.preinit = function(w, x) {
    if (typeof w == "string" && x && typeof x.as == "string") {
      var B = x.as, lt = q(B, x.crossOrigin), St = typeof x.integrity == "string" ? x.integrity : void 0, xt = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      B === "style" ? o.d.S(
        w,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: lt,
          integrity: St,
          fetchPriority: xt
        }
      ) : B === "script" && o.d.X(w, {
        crossOrigin: lt,
        integrity: St,
        fetchPriority: xt,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, oe.preinitModule = function(w, x) {
    if (typeof w == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var B = q(
            x.as,
            x.crossOrigin
          );
          o.d.M(w, {
            crossOrigin: B,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && o.d.M(w);
  }, oe.preload = function(w, x) {
    if (typeof w == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var B = x.as, lt = q(B, x.crossOrigin);
      o.d.L(w, B, {
        crossOrigin: lt,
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
  }, oe.preloadModule = function(w, x) {
    if (typeof w == "string")
      if (x) {
        var B = q(x.as, x.crossOrigin);
        o.d.m(w, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: B,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else o.d.m(w);
  }, oe.requestFormReset = function(w) {
    o.d.r(w);
  }, oe.unstable_batchedUpdates = function(w, x) {
    return w(x);
  }, oe.useFormState = function(w, x, B) {
    return _.H.useFormState(w, x, B);
  }, oe.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, oe.version = "19.3.1", oe;
}
var _0;
function Jg() {
  if (_0) return Lf.exports;
  _0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (m) {
        console.error(m);
      }
  }
  return f(), Lf.exports = Kg(), Lf.exports;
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
var M0;
function Wg() {
  if (M0) return pu;
  M0 = 1;
  var f = kg(), m = Kf(), S = Jg();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function j(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function H(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function N(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function _(t) {
    if (j(t) !== t)
      throw Error(o(188));
  }
  function q(t) {
    var e = t.alternate;
    if (!e) {
      if (e = j(t), e === null) throw Error(o(188));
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
          if (u === l) return _(n), t;
          if (u === a) return _(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, s = n.child; s; ) {
          if (s === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (s === a) {
            i = !0, a = n, l = u;
            break;
          }
          s = s.sibling;
        }
        if (!i) {
          for (s = u.child; s; ) {
            if (s === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (s === a) {
              i = !0, a = u, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function w(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = w(t), e !== null) return e;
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
  function lt(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function St(t) {
    var e = [null, null], l = B(t);
    return l === null || xt(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function xt(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && xt(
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
        throw Error(o(559));
    }
  }
  var ut = null, At = null;
  function Et(t, e, l) {
    return t === l ? !0 : t === e ? (ut = t, !0) : !1;
  }
  function Ct(t, e, l) {
    return t === l ? (At = t, !1) : t === e ? (At !== null && (ut = t), !0) : !1;
  }
  function wt(t) {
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
  var et = Object.assign, Z = Symbol.for("react.element"), jt = Symbol.for("react.transitional.element"), Ut = Symbol.for("react.portal"), Bt = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), X = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), U = Symbol.for("react.suspense_list"), Y = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), gt = Symbol.for("react.activity"), Kt = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), y = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function W(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var yt = Symbol.for("react.client.reference");
  function vt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === yt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Bt:
        return "Fragment";
      case re:
        return "Profiler";
      case ae:
        return "StrictMode";
      case M:
        return "Suspense";
      case U:
        return "SuspenseList";
      case gt:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Ut:
          return "Portal";
        case X:
          return t.displayName || "Context";
        case V:
          return (t._context.displayName || "Context") + ".Consumer";
        case O:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Y:
          return e = t.displayName || null, e !== null ? e : vt(t.type) || "Memo";
        case Q:
          e = t._payload, t = t._init;
          try {
            return vt(t(e));
          } catch {
          }
      }
    return null;
  }
  var dt = Array.isArray, J = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = S.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Je = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jn = [], _l = -1;
  function Te(t) {
    return { current: t };
  }
  function d(t) {
    0 > _l || (t.current = jn[_l], jn[_l] = null, _l--);
  }
  function E(t, e) {
    _l++, jn[_l] = t.current, t.current = e;
  }
  var R = Te(null), P = Te(null), pt = Te(null), Vt = Te(null);
  function Le(t, e) {
    switch (E(pt, e), E(P, t), E(R, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Oh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Oh(e), t = Ch(e, t);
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
    d(R), E(R, t);
  }
  function he() {
    d(R), d(P), d(pt);
  }
  function Fi(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, E(Vt, t)), e = R.current;
    var l = Ch(e, t.type);
    e !== l && (E(P, t), E(R, l));
  }
  function bu(t) {
    P.current === t && (d(R), d(P)), Vt.current === t && (d(Vt), pn._currentValue = Je);
  }
  var Ii, $f;
  function Ml(t) {
    if (Ii === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Ii = e && e[1] || "", $f = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ii + t + $f;
  }
  var Pi = !1;
  function tc(t, e) {
    if (!t || Pi) return "";
    Pi = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var D = function() {
                throw Error();
              };
              if (Object.defineProperty(D.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(D, []);
                } catch (G) {
                  var p = G;
                }
                Reflect.construct(t, [], D);
              } else {
                try {
                  D.call();
                } catch (G) {
                  p = G;
                }
                D = !1;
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
                  }), D = !0, new t();
                } finally {
                  D && (T !== void 0 ? Object.defineProperty(t.prototype, "props", T) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                p = G;
              }
              (D = t()) && typeof D.catch == "function" && D.catch(function() {
              });
            }
          } catch (G) {
            if (G && p && typeof G.stack == "string")
              return [G.stack, p.stack];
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
      var u = a.DetermineComponentFrameRoot(), i = u[0], s = u[1];
      if (i && s) {
        var r = i.split(`
`), b = s.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === b.length)
          for (a = r.length - 1, n = b.length - 1; 1 <= a && 0 <= n && r[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== b[n]) {
                  var A = `
` + r[a].replace(" at new ", " at ");
                  return t.displayName && A.includes("<anonymous>") && (A = A.replace("<anonymous>", t.displayName)), A;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Pi = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Ml(l) : "";
  }
  function V0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ml(t.type);
      case 16:
        return Ml("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ml("Suspense Fallback") : Ml("Suspense");
      case 19:
        return Ml("SuspenseList");
      case 0:
      case 15:
        return tc(t.type, !1);
      case 11:
        return tc(t.type.render, !1);
      case 1:
        return tc(t.type, !0);
      case 31:
        return Ml("Activity");
      case 30:
        return Ml("ViewTransition");
      default:
        return "";
    }
  }
  function Ff(t) {
    try {
      var e = "", l = null;
      do
        e += V0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ec = Object.prototype.hasOwnProperty, lc = f.unstable_scheduleCallback, ac = f.unstable_cancelCallback, X0 = f.unstable_shouldYield, Q0 = f.unstable_requestPaint, Ae = f.unstable_now, k0 = f.unstable_getCurrentPriorityLevel, If = f.unstable_ImmediatePriority, Pf = f.unstable_UserBlockingPriority, xu = f.unstable_NormalPriority, K0 = f.unstable_LowPriority, to = f.unstable_IdlePriority, J0 = f.log, W0 = f.unstable_setDisableYieldValue, zn = null, Ne = null;
  function Ol(t) {
    if (typeof J0 == "function" && W0(t), Ne && typeof Ne.setStrictMode == "function")
      try {
        Ne.setStrictMode(zn, t);
      } catch {
      }
  }
  var _e = Math.clz32 ? Math.clz32 : I0, $0 = Math.log, F0 = Math.LN2;
  function I0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - ($0(t) / F0 | 0) | 0;
  }
  var Su = 256, ju = 262144, zu = 4194304;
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
  function Eu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = na(a) : (i &= s, i !== 0 ? n = na(i) : l || (l = s & ~t, l !== 0 && (n = na(l))))) : (s = a & ~u, s !== 0 ? n = na(s) : i !== 0 ? n = na(i) : l || (l = a & ~t, l !== 0 && (n = na(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function En(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function eo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - _e(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function P0(t, e) {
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
  function lo() {
    var t = zu;
    return zu <<= 1, (zu & 62914560) === 0 && (zu = 4194304), t;
  }
  function nc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Tn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function tm(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, r = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var A = 31 - _e(l), D = 1 << A;
      s[A] = 0, r[A] = -1;
      var p = b[A];
      if (p !== null)
        for (b[A] = null, A = 0; A < p.length; A++) {
          var T = p[A];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~D;
    }
    a !== 0 && ao(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function ao(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - _e(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function no(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - _e(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function uo(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : uc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function uc(t) {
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
  function ic(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function io() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : m0(t.type));
  }
  function co(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var dl = Math.random().toString(36).slice(2), ne = "__reactFiber$" + dl, be = "__reactProps$" + dl, Oa = "__reactContainer$" + dl, so = "__reactEvents$" + dl, em = "__reactListeners$" + dl, lm = "__reactHandles$" + dl, fo = "__reactResources$" + dl, An = "__reactMarker$" + dl, Tu = "__reactLoad$" + dl;
  function Au(t) {
    delete t[ne], delete t[be], delete t[em], delete t[lm];
  }
  function ua(t) {
    var e;
    if (e = t[ne]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[ne]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Jh(t); t !== null; ) {
            if (l = t[ne]) return l;
            t = Jh(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ca(t) {
    if (t = t[ne] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Nn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Da(t) {
    var e = t[fo];
    return e || (e = t[fo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[An] = !0;
  }
  function oo(t) {
    t[Tu] = void 0;
  }
  var ro = /* @__PURE__ */ new Set(), ho = {};
  function ia(t, e) {
    wa(t, e), wa(t + "Capture", e);
  }
  function wa(t, e) {
    for (ho[t] = e, t = 0; t < e.length; t++)
      ro.add(e[t]);
  }
  var am = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mo = {}, go = {};
  function nm(t) {
    return ec.call(go, t) ? !0 : ec.call(mo, t) ? !1 : am.test(t) ? go[t] = !0 : (mo[t] = !0, !1);
  }
  var zt = !1;
  function yo() {
    var t = zt;
    return zt = !1, t;
  }
  function Nu(t, e, l) {
    if (nm(e))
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
  function _u(t, e, l) {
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
  function Me(t) {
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
  function po(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function um(t, e, l) {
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
  function cc(t) {
    if (!t._valueTracker) {
      var e = po(t) ? "checked" : "value";
      t._valueTracker = um(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function vo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = po(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var im = /[\n"\\]/g;
  function Be(t) {
    return t.replace(
      im,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function sc(t, e, l, a, n, u, i, s) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Me(e)) : t.value !== "" + Me(e) && (t.value = "" + Me(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? fc(t, Me(t.value)) : fc(t, Me(e)) : l != null ? fc(t, Me(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Me(s) : t.removeAttribute("name");
  }
  function bo(t, e, l, a, n, u, i, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        cc(t);
        return;
      }
      l = l != null ? "" + Me(l) : "", e = e != null ? "" + Me(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), cc(t);
  }
  function fc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ua(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Me(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function xo(t, e, l) {
    if (e != null && (e = "" + Me(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Me(l) : "";
  }
  function So(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (dt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Me(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), cc(t);
  }
  function Ha(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var cm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function jo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || cm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function zo(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", zt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (jo(t, n, a), zt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && jo(t, u, e[u]);
  }
  function oc(t) {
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
  var sm = /* @__PURE__ */ new Map([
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
  ]), fm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Mu(t) {
    return fm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function el() {
  }
  var rc = null;
  function dc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ra = null, La = null;
  function Eo(t) {
    var e = Ca(t);
    if (e && (t = e.stateNode)) {
      var l = t[be] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (sc(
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
              'input[name="' + Be(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[be] || null;
                if (!n) throw Error(o(90));
                sc(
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
              a = l[e], a.form === t.form && vo(a);
          }
          break t;
        case "textarea":
          xo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ua(t, !!l.multiple, e, !1);
      }
    }
  }
  var hc = !1;
  function To(t, e, l) {
    if (hc) return t(e, l);
    hc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (hc = !1, (Ra !== null || La !== null) && (Mi(), Ra && (e = Ra, t = La, La = Ra = null, Eo(e), t)))
        for (e = 0; e < t.length; e++) Eo(t[e]);
    }
  }
  function _n(t, e) {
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
        o(231, e, typeof l)
      );
    return l;
  }
  var ml = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), mc = !1;
  if (ml)
    try {
      var Mn = {};
      Object.defineProperty(Mn, "passive", {
        get: function() {
          mc = !0;
        }
      }), window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
    } catch {
      mc = !1;
    }
  var Cl = null, gc = null, Ou = null;
  function Ao() {
    if (Ou) return Ou;
    var t, e = gc, l = e.length, a, n = "value" in Cl ? Cl.value : Cl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Ou = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Cu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function No() {
    return !1;
  }
  function ge(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Du : No, this.isPropagationStopped = No, this;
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
  }, wu = ge(Dl), On = et({}, Dl, { view: 0, detail: 0 }), om = ge(On), yc, pc, Cn, Uu = et({}, On, {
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
    getModifierState: bc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Cn && (Cn && t.type === "mousemove" ? (yc = t.screenX - Cn.screenX, pc = t.screenY - Cn.screenY) : pc = yc = 0, Cn = t), yc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : pc;
    }
  }), _o = ge(Uu), rm = et({}, Uu, { dataTransfer: 0 }), dm = ge(rm), hm = et({}, On, { relatedTarget: 0 }), vc = ge(hm), mm = et({}, Dl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), gm = ge(mm), ym = et({}, Dl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), pm = ge(ym), vm = et({}, Dl, { data: 0 }), Mo = ge(vm), bm = {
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
  }, xm = {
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
  }, Sm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function jm(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Sm[t]) ? !!e[t] : !1;
  }
  function bc() {
    return jm;
  }
  var zm = et({}, On, {
    key: function(t) {
      if (t.key) {
        var e = bm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Cu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? xm[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bc,
    charCode: function(t) {
      return t.type === "keypress" ? Cu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Cu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Em = ge(zm), Tm = et({}, Uu, {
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
  }), Oo = ge(Tm), Am = et({}, Dl, { submitter: 0 }), Nm = ge(Am), _m = et({}, On, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bc
  }), Mm = ge(_m), Om = et({}, Dl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Cm = ge(Om), Dm = et({}, Uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), wm = ge(Dm), Um = et({}, Dl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Hm = ge(Um), Rm = [9, 13, 27, 32], xc = ml && "CompositionEvent" in window, Dn = null;
  ml && "documentMode" in document && (Dn = document.documentMode);
  var Lm = ml && "TextEvent" in window && !Dn, Co = ml && (!xc || Dn && 8 < Dn && 11 >= Dn), Do = " ", wo = !1;
  function Uo(t, e) {
    switch (t) {
      case "keyup":
        return Rm.indexOf(e.keyCode) !== -1;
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
  function Ho(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ba = !1;
  function Bm(t, e) {
    switch (t) {
      case "compositionend":
        return Ho(e);
      case "keypress":
        return e.which !== 32 ? null : (wo = !0, Do);
      case "textInput":
        return t = e.data, t === Do && wo ? null : t;
      default:
        return null;
    }
  }
  function Ym(t, e) {
    if (Ba)
      return t === "compositionend" || !xc && Uo(t, e) ? (t = Ao(), Ou = gc = Cl = null, Ba = !1, t) : null;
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
        return Co && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var qm = {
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
  function Ro(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!qm[t.type] : e === "textarea";
  }
  function Lo(t, e, l, a) {
    Ra ? La ? La.push(a) : La = [a] : Ra = a, e = Hi(e, "onChange"), 0 < e.length && (l = new wu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var wn = null, Un = null;
  function Gm(t) {
    Eh(t, 0);
  }
  function Hu(t) {
    var e = Nn(t);
    if (vo(e)) return t;
  }
  function Bo(t, e) {
    if (t === "change") return e;
  }
  var Yo = !1;
  if (ml) {
    var Sc;
    if (ml) {
      var jc = "oninput" in document;
      if (!jc) {
        var qo = document.createElement("div");
        qo.setAttribute("oninput", "return;"), jc = typeof qo.oninput == "function";
      }
      Sc = jc;
    } else Sc = !1;
    Yo = Sc && (!document.documentMode || 9 < document.documentMode);
  }
  function Go() {
    wn && (wn.detachEvent("onpropertychange", Zo), Un = wn = null);
  }
  function Zo(t) {
    if (t.propertyName === "value" && Hu(Un)) {
      var e = [];
      Lo(
        e,
        Un,
        t,
        dc(t)
      ), To(Gm, e);
    }
  }
  function Zm(t, e, l) {
    t === "focusin" ? (Go(), wn = e, Un = l, wn.attachEvent("onpropertychange", Zo)) : t === "focusout" && Go();
  }
  function Vm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hu(Un);
  }
  function Xm(t, e) {
    if (t === "click") return Hu(e);
  }
  function Qm(t, e) {
    if (t === "input" || t === "change")
      return Hu(e);
  }
  function km(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Oe = typeof Object.is == "function" ? Object.is : km;
  function Hn(t, e) {
    if (Oe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!ec.call(e, n) || !Oe(t[n], e[n]))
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
  function Vo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xo(t, e) {
    var l = Vo(t);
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
      l = Vo(l);
    }
  }
  function Qo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Qo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ko(t) {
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
  var Km = ml && "documentMode" in document && 11 >= document.documentMode, Ya = null, Tc = null, Rn = null, Ac = !1;
  function Ko(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ac || Ya == null || Ya !== zc(a) || (a = Ya, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Rn && Hn(Rn, a) || (Rn = a, a = Hi(Tc, "onSelect"), 0 < a.length && (e = new wu(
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
  var qa = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, Nc = {}, Jo = {};
  ml && (Jo = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function sa(t) {
    if (Nc[t]) return Nc[t];
    if (!qa[t]) return t;
    var e = qa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Jo)
        return Nc[t] = e[l];
    return t;
  }
  var Wo = sa("animationend"), $o = sa("animationiteration"), Fo = sa("animationstart"), Jm = sa("transitionrun"), Wm = sa("transitionstart"), $m = sa("transitioncancel"), Io = sa("transitionend"), Po = /* @__PURE__ */ new Map(), _c = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _c.push("scrollEnd");
  function We(t, e) {
    Po.set(t, e), ia(e, [t]);
  }
  var Fm = 0;
  function gl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Pe.identifierPrefix;
    var l = Fm++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function tr(t) {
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
    return t = tr(t), e = tr(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ru = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], Ga = 0, Mc = 0;
  function Lu() {
    for (var t = Ga, e = Mc = Ga = 0; e < t; ) {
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
      u !== 0 && er(l, n, u);
    }
  }
  function Bu(t, e, l, a) {
    Ye[Ga++] = t, Ye[Ga++] = e, Ye[Ga++] = l, Ye[Ga++] = a, Mc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Oc(t, e, l, a) {
    return Bu(t, e, l, a), Yu(t);
  }
  function fa(t, e) {
    return Bu(t, null, null, e), Yu(t);
  }
  function er(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - _e(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Yu(t) {
    if (50 < nu)
      throw nu = 0, _i = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Za = {};
  function Im(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(t, e, l, a) {
    return new Im(t, e, l, a);
  }
  function Cc(t) {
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
  function lr(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function qu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Cc(a) && (i = 1);
    else if (typeof a == "string")
      i = Ag(
        t,
        l,
        R.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = xe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case Bt:
          return oa(l.children, n, u, e);
        case ae:
          i = 8, n |= 24;
          break;
        case re:
          return t = xe(12, l, e, n | 2), t.elementType = re, t.lanes = u, t;
        case M:
          return t = xe(13, l, e, n), t.elementType = M, t.lanes = u, t;
        case U:
          return t = xe(19, l, e, n), t.elementType = U, t.lanes = u, t;
        case Kt:
        case y:
          return t = n | 32, t = xe(30, l, e, t), t.elementType = y, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case X:
                i = 10;
                break t;
              case V:
                i = 9;
                break t;
              case O:
                i = 11;
                break t;
              case Y:
                i = 14;
                break t;
              case Q:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = xe(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function oa(t, e, l, a) {
    return t = xe(7, t, a, e), t.lanes = l, t;
  }
  function Dc(t, e, l) {
    return t = xe(6, t, null, e), t.lanes = l, t;
  }
  function ar(t) {
    var e = xe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function wc(t, e, l) {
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
  var nr = /* @__PURE__ */ new WeakMap();
  function qe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = nr.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Ff(e)
      }, nr.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ff(e)
    };
  }
  var Va = [], Xa = 0, Gu = null, Ln = 0, Ge = [], Ze = 0, wl = null, ll = 1, al = "";
  function vl(t, e) {
    Va[Xa++] = Ln, Va[Xa++] = Gu, Gu = t, Ln = e;
  }
  function ur(t, e, l) {
    Ge[Ze++] = ll, Ge[Ze++] = al, Ge[Ze++] = wl, wl = t;
    var a = ll;
    t = al;
    var n = 32 - _e(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - _e(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, ll = 1 << 32 - _e(e) + n | l << n | a, al = u + t;
    } else
      ll = 1 << u | l << n | a, al = t;
  }
  function Zu(t) {
    t.return !== null && (vl(t, 1), ur(t, 1, 0));
  }
  function Uc(t) {
    for (; t === Gu; )
      Gu = Va[--Xa], Va[Xa] = null, Ln = Va[--Xa], Va[Xa] = null;
    for (; t === wl; )
      wl = Ge[--Ze], Ge[Ze] = null, al = Ge[--Ze], Ge[Ze] = null, ll = Ge[--Ze], Ge[Ze] = null;
  }
  function ir(t, e) {
    Ge[Ze++] = ll, Ge[Ze++] = al, Ge[Ze++] = wl, ll = e.id, al = e.overflow, wl = t;
  }
  var te = null, Rt = null, ft = !1, Ul = null, Ve = !1, Hc = Error(o(519));
  function Hl(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Bn(qe(e, t)), Hc;
  }
  function cr(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ne] = t, e[be] = a, l) {
      case "dialog":
        rt("cancel", e), rt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        rt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < iu.length; l++)
          rt(iu[l], e);
        break;
      case "source":
        rt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        rt("error", e), rt("load", e);
        break;
      case "details":
        rt("toggle", e);
        break;
      case "input":
        rt("invalid", e), bo(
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
        rt("invalid", e);
        break;
      case "textarea":
        rt("invalid", e), So(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || _h(e.textContent, l) ? (a.popover != null && (rt("beforetoggle", e), rt("toggle", e)), a.onScroll != null && rt("scroll", e), a.onScrollEnd != null && rt("scrollend", e), a.onClick != null && (e.onclick = el), e = !0) : e = !1, e || Hl(t, !0);
  }
  function Vu(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Ve = !1;
          return;
        case 27:
        case 3:
          Ve = !0;
          return;
        default:
          te = te.return;
      }
  }
  function Qa(t) {
    if (t !== te) return !1;
    if (!ft) return Vu(t), ft = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || df(t.type, t.memoizedProps)), l = !l), l && Rt && Hl(t), Vu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Rt = Kh(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Rt = Kh(t);
    } else
      e === 27 ? (e = Rt, Fl(t.type) ? (t = Sf, Sf = null, Rt = t) : Rt = e) : Rt = te ? Qe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ra() {
    Rt = te = null, ft = !1;
  }
  function Rc() {
    var t = Ul;
    return t !== null && (ze === null ? ze = t : ze.push.apply(
      ze,
      t
    ), Ul = null), t;
  }
  function Bn(t) {
    Ul === null ? Ul = [t] : Ul.push(t);
  }
  var Lc = Te(null), da = null, bl = null;
  function Rl(t, e, l) {
    E(Lc, e._currentValue), e._currentValue = l;
  }
  function xl(t) {
    t._currentValue = Lc.current, d(Lc);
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
          var s = u;
          u = n;
          for (var r = 0; r < e.length; r++)
            if (s.context === e[r]) {
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Xu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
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
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var s = n.type;
          Oe(n.pendingProps.value, i.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === Vt.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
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
      if (!Oe(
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
    return sr(da, t);
  }
  function ku(t, e) {
    return da === null && ma(t), sr(t, e);
  }
  function sr(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, bl === null) {
      if (t === null) throw Error(o(308));
      bl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else bl = bl.next = e;
    return l;
  }
  var Pm = typeof AbortController < "u" ? AbortController : function() {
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
  }, t1 = f.unstable_scheduleCallback, e1 = f.unstable_NormalPriority, Jt = {
    $$typeof: X,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Yc() {
    return {
      controller: new Pm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && t1(e1, function() {
      t.controller.abort();
    });
  }
  function fr(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var qn = null;
  function l1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, qc = 0, ga = 0, ka = null;
  function a1(t, e) {
    if (Gn === null) {
      var l = Gn = [];
      qc = 0, ga = lf(), ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return qc++, e.then(or, or), e;
  }
  function or() {
    if (--qc === 0 && (qn = null, Gn !== null)) {
      ka !== null && (ka.status = "fulfilled");
      var t = Gn;
      Gn = null, ga = 0, ka = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function n1(t, e) {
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
  var rr = J.S;
  J.S = function(t, e) {
    if (ah = Ae(), typeof e == "object" && e !== null && typeof e.then == "function" && a1(t, e), qn !== null)
      for (var l = rn; l !== null; )
        fr(l, qn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = rn; a !== null; )
        fr(a, l), a = a.next;
      if (ga !== 0) {
        a = qn, a === null && (a = qn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    rr !== null && rr(t, e);
  };
  var ya = Te(null);
  function Gc() {
    var t = ya.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function Ku(t, e) {
    e === null ? E(ya, ya.current) : E(ya, e.pool);
  }
  function dr() {
    var t = Gc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var Ka = Error(o(460)), Zc = Error(o(474)), Ju = Error(o(542)), Wu = { then: function() {
  } };
  function hr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function mr(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(el, el), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, yr(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(el, el);
        else {
          if (t = Ht, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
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
            throw t = e.reason, yr(t), t;
        }
        throw va = e, Ka;
    }
  }
  function pa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (va = l, Ka) : l;
    }
  }
  var va = null;
  function gr() {
    if (va === null) throw Error(o(459));
    var t = va;
    return va = null, t;
  }
  function yr(t) {
    if (t === Ka || t === Ju)
      throw Error(o(483));
  }
  var Ja = null, Zn = 0;
  function $u(t) {
    var e = Zn;
    return Zn += 1, Ja === null && (Ja = []), mr(Ja, t, e);
  }
  function Ll(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Fu(t, e) {
    throw e.$$typeof === Z ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function pr(t) {
    function e(v, g) {
      if (t) {
        var z = v.deletions;
        z === null ? (v.deletions = [g], v.flags |= 16) : z.push(g);
      }
    }
    function l(v, g) {
      if (!t) return null;
      for (; g !== null; )
        e(v, g), g = g.sibling;
      return null;
    }
    function a(v) {
      for (var g = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? g.set(v.index, v) : g.set(v.key, v), v = v.sibling;
      return g;
    }
    function n(v, g) {
      return v = pl(v, g), v.index = 0, v.sibling = null, v;
    }
    function u(v, g, z) {
      return v.index = z, t ? (z = v.alternate, z !== null ? (z = z.index, z < g ? (v.flags |= 2, g) : z) : (v.flags |= 134217730, g)) : (v.flags |= 1048576, g);
    }
    function i(v) {
      return t && v.alternate === null && (v.flags |= 134217730), v;
    }
    function s(v, g, z, C) {
      return g === null || g.tag !== 6 ? (g = Dc(z, v.mode, C), g.return = v, g) : (g = n(g, z), g.return = v, g);
    }
    function r(v, g, z, C) {
      var k = z.type;
      return k === Bt ? (v = A(
        v,
        g,
        z.props.children,
        C,
        z.key
      ), Ll(v, z), v) : g !== null && (g.elementType === k || typeof k == "object" && k !== null && k.$$typeof === Q && pa(k) === g.type) ? (g = n(g, z.props), Ll(g, z), g.return = v, g) : (g = qu(
        z.type,
        z.key,
        z.props,
        null,
        v.mode,
        C
      ), Ll(g, z), g.return = v, g);
    }
    function b(v, g, z, C) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== z.containerInfo || g.stateNode.implementation !== z.implementation ? (g = wc(z, v.mode, C), g.return = v, g) : (g = n(g, z.children || []), g.return = v, g);
    }
    function A(v, g, z, C, k) {
      return g === null || g.tag !== 7 ? (g = oa(
        z,
        v.mode,
        C,
        k
      ), g.return = v, g) : (g = n(g, z), g.return = v, g);
    }
    function D(v, g, z) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Dc(
          "" + g,
          v.mode,
          z
        ), g.return = v, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case jt:
            return z = qu(
              g.type,
              g.key,
              g.props,
              null,
              v.mode,
              z
            ), Ll(z, g), z.return = v, z;
          case Ut:
            return g = wc(
              g,
              v.mode,
              z
            ), g.return = v, g;
          case Q:
            return g = pa(g), D(v, g, z);
        }
        if (dt(g) || W(g))
          return g = oa(
            g,
            v.mode,
            z,
            null
          ), g.return = v, g;
        if (typeof g.then == "function")
          return D(v, $u(g), z);
        if (g.$$typeof === X)
          return D(
            v,
            ku(v, g),
            z
          );
        Fu(v, g);
      }
      return null;
    }
    function p(v, g, z, C) {
      var k = g !== null ? g.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return k !== null ? null : s(v, g, "" + z, C);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case jt:
            return z.key === k ? r(v, g, z, C) : null;
          case Ut:
            return z.key === k ? b(v, g, z, C) : null;
          case Q:
            return z = pa(z), p(v, g, z, C);
        }
        if (dt(z) || W(z))
          return k !== null ? null : A(v, g, z, C, null);
        if (typeof z.then == "function")
          return p(
            v,
            g,
            $u(z),
            C
          );
        if (z.$$typeof === X)
          return p(
            v,
            g,
            ku(v, z),
            C
          );
        Fu(v, z);
      }
      return null;
    }
    function T(v, g, z, C, k) {
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return v = v.get(z) || null, s(g, v, "" + C, k);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case jt:
            return v = v.get(
              C.key === null ? z : C.key
            ) || null, r(g, v, C, k);
          case Ut:
            return v = v.get(
              C.key === null ? z : C.key
            ) || null, b(g, v, C, k);
          case Q:
            return C = pa(C), T(
              v,
              g,
              z,
              C,
              k
            );
        }
        if (dt(C) || W(C))
          return v = v.get(z) || null, A(g, v, C, k, null);
        if (typeof C.then == "function")
          return T(
            v,
            g,
            z,
            $u(C),
            k
          );
        if (C.$$typeof === X)
          return T(
            v,
            g,
            z,
            ku(g, C),
            k
          );
        Fu(g, C);
      }
      return null;
    }
    function G(v, g, z, C) {
      for (var k = null, mt = null, F = g, tt = g = 0, Ft = null; F !== null && tt < z.length; tt++) {
        F.index > tt ? (Ft = F, F = null) : Ft = F.sibling;
        var bt = p(
          v,
          F,
          z[tt],
          C
        );
        if (bt === null) {
          F === null && (F = Ft);
          break;
        }
        t && F && bt.alternate === null && e(v, F), g = u(bt, g, tt), mt === null ? k = bt : mt.sibling = bt, mt = bt, F = Ft;
      }
      if (tt === z.length)
        return l(v, F), ft && vl(v, tt), k;
      if (F === null) {
        for (; tt < z.length; tt++)
          F = D(v, z[tt], C), F !== null && (g = u(
            F,
            g,
            tt
          ), mt === null ? k = F : mt.sibling = F, mt = F);
        return ft && vl(v, tt), k;
      }
      for (F = a(F); tt < z.length; tt++)
        Ft = T(
          F,
          v,
          tt,
          z[tt],
          C
        ), Ft !== null && (t && (bt = Ft.alternate, bt !== null && F.delete(bt.key === null ? tt : bt.key)), g = u(
          Ft,
          g,
          tt
        ), mt === null ? k = Ft : mt.sibling = Ft, mt = Ft);
      return t && F.forEach(function(la) {
        return e(v, la);
      }), ft && vl(v, tt), k;
    }
    function K(v, g, z, C) {
      if (z == null) throw Error(o(151));
      for (var k = null, mt = null, F = g, tt = g = 0, Ft = null, bt = z.next(); F !== null && !bt.done; tt++, bt = z.next()) {
        F.index > tt ? (Ft = F, F = null) : Ft = F.sibling;
        var la = p(v, F, bt.value, C);
        if (la === null) {
          F === null && (F = Ft);
          break;
        }
        t && F && la.alternate === null && e(v, F), g = u(la, g, tt), mt === null ? k = la : mt.sibling = la, mt = la, F = Ft;
      }
      if (bt.done)
        return l(v, F), ft && vl(v, tt), k;
      if (F === null) {
        for (; !bt.done; tt++, bt = z.next())
          bt = D(v, bt.value, C), bt !== null && (g = u(bt, g, tt), mt === null ? k = bt : mt.sibling = bt, mt = bt);
        return ft && vl(v, tt), k;
      }
      for (F = a(F); !bt.done; tt++, bt = z.next())
        bt = T(F, v, tt, bt.value, C), bt !== null && (t && (Ft = bt.alternate, Ft !== null && F.delete(
          Ft.key === null ? tt : Ft.key
        )), g = u(bt, g, tt), mt === null ? k = bt : mt.sibling = bt, mt = bt);
      return t && F.forEach(function(Bg) {
        return e(v, Bg);
      }), ft && vl(v, tt), k;
    }
    function st(v, g, z, C) {
      if (typeof z == "object" && z !== null && z.type === Bt && z.key === null && z.props.ref === void 0 && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case jt:
            t: {
              for (var k = z.key; g !== null; ) {
                if (g.key === k) {
                  if (k = z.type, k === Bt) {
                    if (g.tag === 7) {
                      l(
                        v,
                        g.sibling
                      ), C = n(
                        g,
                        z.props.children
                      ), Ll(C, z), C.return = v, v = C;
                      break t;
                    }
                  } else if (g.elementType === k || typeof k == "object" && k !== null && k.$$typeof === Q && pa(k) === g.type) {
                    l(
                      v,
                      g.sibling
                    ), C = n(g, z.props), Ll(C, z), C.return = v, v = C;
                    break t;
                  }
                  l(v, g);
                  break;
                } else e(v, g);
                g = g.sibling;
              }
              z.type === Bt ? (C = oa(
                z.props.children,
                v.mode,
                C,
                z.key
              ), Ll(C, z), C.return = v, v = C) : (C = qu(
                z.type,
                z.key,
                z.props,
                null,
                v.mode,
                C
              ), Ll(C, z), C.return = v, v = C);
            }
            return i(v);
          case Ut:
            t: {
              for (k = z.key; g !== null; ) {
                if (g.key === k)
                  if (g.tag === 4 && g.stateNode.containerInfo === z.containerInfo && g.stateNode.implementation === z.implementation) {
                    l(
                      v,
                      g.sibling
                    ), C = n(g, z.children || []), C.return = v, v = C;
                    break t;
                  } else {
                    l(v, g);
                    break;
                  }
                else e(v, g);
                g = g.sibling;
              }
              C = wc(z, v.mode, C), C.return = v, v = C;
            }
            return i(v);
          case Q:
            return z = pa(z), st(
              v,
              g,
              z,
              C
            );
        }
        if (dt(z))
          return G(
            v,
            g,
            z,
            C
          );
        if (W(z)) {
          if (k = W(z), typeof k != "function") throw Error(o(150));
          return z = k.call(z), K(
            v,
            g,
            z,
            C
          );
        }
        if (typeof z.then == "function")
          return st(
            v,
            g,
            $u(z),
            C
          );
        if (z.$$typeof === X)
          return st(
            v,
            g,
            ku(v, z),
            C
          );
        Fu(v, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, g !== null && g.tag === 6 ? (l(v, g.sibling), C = n(g, z), C.return = v, v = C) : (l(v, g), C = Dc(z, v.mode, C), C.return = v, v = C), i(v)) : l(v, g);
    }
    return function(v, g, z, C) {
      try {
        Zn = 0;
        var k = st(
          v,
          g,
          z,
          C
        );
        return Ja = null, k;
      } catch (F) {
        if (F === Ka || F === Ju) throw F;
        var mt = xe(29, F, null, v.mode);
        return mt.lanes = C, mt.return = v, mt;
      } finally {
      }
    };
  }
  var ba = pr(!0), vr = pr(!1), Bl = !1;
  function Vc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xc(t, e) {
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
  function ql(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Tt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Yu(t), er(t, null, l), e;
    }
    return Bu(t, a, e, l), Yu(t);
  }
  function Vn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, no(t, l);
    }
  }
  function Qc(t, e) {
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
  var kc = !1;
  function Xn() {
    if (kc) {
      var t = ka;
      if (t !== null) throw t;
    }
  }
  function Qn(t, e, l, a) {
    kc = !1;
    var n = t.updateQueue;
    Bl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var r = s, b = r.next;
      r.next = null, i === null ? u = b : i.next = b, i = r;
      var A = t.alternate;
      A !== null && (A = A.updateQueue, s = A.lastBaseUpdate, s !== i && (s === null ? A.firstBaseUpdate = b : s.next = b, A.lastBaseUpdate = r));
    }
    if (u !== null) {
      var D = n.baseState;
      i = 0, A = b = r = null, s = u;
      do {
        var p = s.lane & -536870913, T = p !== s.lane;
        if (T ? (ht & p) === p : (a & p) === p) {
          p !== 0 && p === ga && (kc = !0), A !== null && (A = A.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var G = t, K = s;
            p = e;
            var st = l;
            switch (K.tag) {
              case 1:
                if (G = K.payload, typeof G == "function") {
                  D = G.call(st, D, p);
                  break t;
                }
                D = G;
                break t;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = K.payload, p = typeof G == "function" ? G.call(st, D, p) : G, p == null) break t;
                D = et({}, D, p);
                break t;
              case 2:
                Bl = !0;
            }
          }
          p = s.callback, p !== null && (t.flags |= 64, T && (t.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [p] : T.push(p));
        } else
          T = {
            lane: p,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, A === null ? (b = A = T, r = D) : A = A.next = T, i |= p;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          T = s, s = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      A === null && (r = D), n.baseState = r, n.firstBaseUpdate = b, n.lastBaseUpdate = A, u === null && (n.shared.lanes = 0), Kl |= i, t.lanes = i, t.memoizedState = D;
    }
  }
  function br(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function xr(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        br(l[t], e);
  }
  var Gl = Te(null), Iu = Te(0);
  function Sr(t, e) {
    t = Tl, E(Iu, t), E(Gl, e), Tl = t | e.baseLanes;
  }
  function Kc() {
    E(Iu, Tl), E(Gl, Gl.current);
  }
  function Jc() {
    Tl = Iu.current, d(Gl), d(Iu);
  }
  var ie = Te(null), me = null;
  function Zl(t) {
    var e = t.alternate;
    E(ce, ce.current & 1), E(ie, t), me === null && (e === null || Gl.current !== null || e.memoizedState !== null) && (me = t);
  }
  function Wc(t) {
    E(ce, ce.current), E(ie, t), me === null && (me = t);
  }
  function jr(t) {
    t.tag === 22 ? (E(ce, ce.current), E(ie, t), me === null && (me = t)) : Vl();
  }
  function Vl() {
    E(ce, ce.current), E(ie, ie.current);
  }
  function Ce(t) {
    d(ie), me === t && (me = null), d(ce);
  }
  var ce = Te(0);
  function kn(t, e) {
    E(ie, ie.current), E(ce, e);
  }
  function $c(t) {
    d(ce), d(ie), me === t && (me = null);
  }
  function Pu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || bf(l) || xf(l)))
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
  var Sl = 0, ct = null, Dt = null, Wt = null, ti = !1, Wa = !1, xa = !1, ei = 0, Kn = 0, $a = null, u1 = 0;
  function Xt() {
    throw Error(o(321));
  }
  function Fc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Oe(t[l], e[l])) return !1;
    return !0;
  }
  function Ic(t, e, l, a, n, u) {
    return Sl = u, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, J.H = t === null || t.memoizedState === null ? ud : id, xa = !1, u = l(a, n), xa = !1, Wa && (u = Er(
      e,
      l,
      a,
      n
    )), zr(t), u;
  }
  function zr(t) {
    J.H = si;
    var e = Dt !== null && Dt.next !== null;
    if (Sl = 0, Wt = Dt = ct = null, ti = !1, Kn = 0, $a = null, e) throw Error(o(300));
    t === null || $t || (t = t.dependencies, t !== null && Qu(t) && ($t = !0));
  }
  function Er(t, e, l, a) {
    ct = t;
    var n = 0;
    do {
      if (Wa && ($a = null), Kn = 0, Wa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Wt = Dt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      J.H = h1, u = e(l, a);
    } while (Wa);
    return u;
  }
  function i1() {
    var t = J.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Jn(e) : e, t = t.useState()[0], (Dt !== null ? Dt.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function Pc() {
    var t = ei !== 0;
    return ei = 0, t;
  }
  function ts(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function es(t) {
    if (ti) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ti = !1;
    }
    Sl = 0, Wt = Dt = ct = null, Wa = !1, Kn = ei = 0, $a = null;
  }
  function ye() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Wt === null ? ct.memoizedState = Wt = t : Wt = Wt.next = t, Wt;
  }
  function kt() {
    if (Dt === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Dt.next;
    var e = Wt === null ? ct.memoizedState : Wt.next;
    if (e !== null)
      Wt = e, Dt = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(o(467)) : Error(o(310));
      Dt = t, t = {
        memoizedState: Dt.memoizedState,
        baseState: Dt.baseState,
        baseQueue: Dt.baseQueue,
        queue: Dt.queue,
        next: null
      }, Wt === null ? ct.memoizedState = Wt = t : Wt = Wt.next = t;
    }
    return Wt;
  }
  function li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jn(t) {
    var e = Kn;
    return Kn += 1, $a === null && ($a = []), t = mr($a, t, e), e = ct, (Wt === null ? e.memoizedState : Wt.next) === null && (e = e.alternate, J.H = e === null || e.memoizedState === null ? ud : id), t;
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Jn(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === X) return ue(t);
    }
    throw Error(o(438, String(t)));
  }
  function ls(t) {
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
  function jl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ni(t) {
    var e = kt();
    return as(e, Dt, t);
  }
  function as(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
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
      var s = i = null, r = null, b = e, A = !1;
      do {
        var D = b.lane & -536870913;
        if (D !== b.lane ? (ht & D) === D : (Sl & D) === D) {
          var p = b.revertLane;
          if (p === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), D === ga && (A = !0);
          else if ((Sl & p) === p) {
            b = b.next, p === ga && (A = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, r === null ? (s = r = D, i = u) : r = r.next = D, ct.lanes |= p, Kl |= p;
          D = b.action, xa && l(u, D), u = b.hasEagerState ? b.eagerState : l(u, D);
        } else
          p = {
            lane: D,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, r === null ? (s = r = p, i = u) : r = r.next = p, ct.lanes |= D, Kl |= D;
        b = b.next;
      } while (b !== null && b !== e);
      if (r === null ? i = u : r.next = s, !Oe(u, t.memoizedState) && ($t = !0, A && (l = ka, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = r, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function ns(t) {
    var e = kt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Oe(u, e.memoizedState) || ($t = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Tr(t, e, l) {
    var a = ct, n = kt(), u = ft;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !Oe(
      (Dt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, $t = !0), n = n.queue, cs(_r.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Wt !== null && (Wt.memoizedState.tag & 1) !== 0, Fa(
      t ? 9 : 8,
      { destroy: void 0 },
      Nr.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Ht === null) throw Error(o(349));
      u || (Sl & 127) !== 0 || Ar(a, e, l);
    }
    return l;
  }
  function Ar(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ct.updateQueue, e === null ? (e = li(), ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Nr(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Mr(e) && Or(t);
  }
  function _r(t, e, l) {
    return l(function() {
      Mr(e) && Or(t);
    });
  }
  function Mr(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Oe(t, l);
    } catch {
      return !0;
    }
  }
  function Or(t) {
    var e = fa(t, 2);
    e !== null && Ee(e, t, 2);
  }
  function us(t) {
    var e = ye();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), xa) {
        Ol(!0);
        try {
          l();
        } finally {
          Ol(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jl,
      lastRenderedState: t
    }, e;
  }
  function Cr(t, e, l, a) {
    return t.baseState = l, as(
      t,
      Dt,
      typeof a == "function" ? a : jl
    );
  }
  function c1(t, e, l, a, n) {
    if (ci(t)) throw Error(o(485));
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
      J.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Dr(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Dr(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = J.T, i = {};
      i.types = u !== null ? u.types : null, J.T = i;
      try {
        var s = l(n, a), r = J.S;
        r !== null && r(i, s), wr(t, e, s);
      } catch (b) {
        is(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), J.T = u;
      }
    } else
      try {
        u = l(n, a), wr(t, e, u);
      } catch (b) {
        is(t, e, b);
      }
  }
  function wr(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Ur(t, e, a);
      },
      function(a) {
        return is(t, e, a);
      }
    ) : Ur(t, e, l);
  }
  function Ur(t, e, l) {
    e.status = "fulfilled", e.value = l, Hr(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Dr(t, l)));
  }
  function is(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Hr(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Hr(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Rr(t, e) {
    return e;
  }
  function Lr(t, e) {
    if (ft) {
      var l = Ht.formState;
      if (l !== null) {
        t: {
          var a = ct;
          if (ft) {
            if (Rt) {
              e: {
                for (var n = Rt, u = Ve; n.nodeType !== 8; ) {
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
                Rt = Qe(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Hl(a);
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
      lastRenderedReducer: Rr,
      lastRenderedState: e
    }, l.queue = a, l = ld.bind(
      null,
      ct,
      a
    ), a.dispatch = l, a = us(!1), u = ds.bind(
      null,
      ct,
      !1,
      a.queue
    ), a = ye(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = c1.bind(
      null,
      ct,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Br(t) {
    var e = kt();
    return Yr(e, Dt, t);
  }
  function Yr(t, e, l) {
    if (e = as(
      t,
      e,
      Rr
    )[0], t = ni(jl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Jn(e);
      } catch (i) {
        throw i === Ka ? Ju : i;
      }
    else a = e;
    e = kt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (ct.flags |= 2048, Fa(
      9,
      { destroy: void 0 },
      s1.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function s1(t, e) {
    t.action = e;
  }
  function qr(t) {
    var e = kt(), l = Dt;
    if (l !== null)
      return Yr(e, l, t);
    kt(), e = e.memoizedState, l = kt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Fa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ct.updateQueue, e === null && (e = li(), ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Gr() {
    return kt().memoizedState;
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
    var n = kt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Dt !== null && a !== null && Fc(a, Dt.memoizedState.deps) ? n.memoizedState = Fa(e, u, l, a) : (ct.flags |= t, n.memoizedState = Fa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Zr(t, e) {
    ui(8390656, 8, t, e);
  }
  function cs(t, e) {
    ii(2048, 8, t, e);
  }
  function f1(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = li(), ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Vr(t) {
    var e = kt().memoizedState;
    return f1({ ref: e, nextImpl: t }), function() {
      if ((Tt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Xr(t, e) {
    return ii(4, 2, t, e);
  }
  function Qr(t, e) {
    return ii(4, 4, t, e);
  }
  function kr(t, e) {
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
  function Kr(t, e, l) {
    l = l != null ? l.concat([t]) : null, ii(4, 4, kr.bind(null, e, t), l);
  }
  function ss() {
  }
  function Jr(t, e) {
    var l = kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Fc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Wr(t, e) {
    var l = kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Fc(e, a[1]))
      return a[0];
    if (a = t(), xa) {
      Ol(!0);
      try {
        t();
      } finally {
        Ol(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function fs(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (ht & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = uh(), ct.lanes |= t, Kl |= t, l);
  }
  function $r(t, e, l, a) {
    return Oe(l, e) ? l : Gl.current !== null ? (t = fs(t, l, a), Oe(t, e) || ($t = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (ht & 261930) === 0 ? ($t = !0, t.memoizedState = l) : (t = uh(), ct.lanes |= t, Kl |= t, e);
  }
  function Fr(t, e, l, a, n) {
    var u = at.p;
    at.p = u !== 0 && 8 > u ? u : 8;
    var i = J.T, s = {};
    s.types = i !== null ? i.types : null, J.T = s, ds(t, !1, e, l);
    try {
      var r = n(), b = J.S;
      if (b !== null && b(s, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var A = n1(
          r,
          a
        );
        Wn(
          t,
          e,
          A,
          He(t)
        );
      } else
        Wn(
          t,
          e,
          a,
          He(t)
        );
    } catch (D) {
      Wn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: D },
        He()
      );
    } finally {
      at.p = u, i !== null && s.types !== null && (i.types = s.types), J.T = i;
    }
  }
  function o1() {
  }
  function os(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Ir(t).queue;
    Fr(
      t,
      n,
      e,
      Je,
      l === null ? o1 : function() {
        return Pr(t), l(a);
      }
    );
  }
  function Ir(t) {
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
        lastRenderedReducer: jl,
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
        lastRenderedReducer: jl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Pr(t) {
    var e = Ir(t);
    e.next === null && (e = t.alternate.memoizedState), Wn(
      t,
      e.next.queue,
      {},
      He()
    );
  }
  function rs() {
    return ue(pn);
  }
  function td() {
    return kt().memoizedState;
  }
  function ed() {
    return kt().memoizedState;
  }
  function r1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = He();
          t = Yl(l);
          var a = ql(e, t, l);
          a !== null && (Ee(a, e, l), Vn(a, e, l)), e = { cache: Yc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function d1(t, e, l) {
    var a = He();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t) ? ad(e, l) : (l = Oc(t, e, l, a), l !== null && (Ee(l, t, a), nd(l, e, a)));
  }
  function ld(t, e, l) {
    var a = He();
    Wn(t, e, l, a);
  }
  function Wn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ci(t)) ad(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, s = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = s, Oe(s, i))
            return Bu(t, e, n, 0), Ht === null && Lu(), !1;
        } catch {
        } finally {
        }
      if (l = Oc(t, e, n, a), l !== null)
        return Ee(l, t, a), nd(l, e, a), !0;
    }
    return !1;
  }
  function ds(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: lf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ci(t)) {
      if (e) throw Error(o(479));
    } else
      e = Oc(
        t,
        l,
        a,
        2
      ), e !== null && Ee(e, t, 2);
  }
  function ci(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function ad(t, e) {
    Wa = ti = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function nd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, no(t, l);
    }
  }
  var si = {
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
  }, ud = {
    readContext: ue,
    use: ai,
    useCallback: function(t, e) {
      return ye().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Zr,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ui(
        4194308,
        4,
        kr.bind(null, e, t),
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
        Ol(!0);
        try {
          t();
        } finally {
          Ol(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ye();
      if (l !== void 0) {
        var n = l(e);
        if (xa) {
          Ol(!0);
          try {
            l(e);
          } finally {
            Ol(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = d1.bind(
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
      t = us(t);
      var e = t.queue, l = ld.bind(null, ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: ss,
    useDeferredValue: function(t, e) {
      var l = ye();
      return fs(l, t, e);
    },
    useTransition: function() {
      var t = us(!1);
      return t = Fr.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), ye().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ct, n = ye();
      if (ft) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Ht === null)
          throw Error(o(349));
        (ht & 127) !== 0 || Ar(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Zr(_r.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Fa(
        9,
        { destroy: void 0 },
        Nr.bind(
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
      var t = ye(), e = Ht.identifierPrefix;
      if (ft) {
        var l = al, a = ll;
        l = (a & ~(1 << 32 - _e(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = ei++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = u1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: rs,
    useFormState: Lr,
    useActionState: Lr,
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
      return e.queue = l, e = ds.bind(
        null,
        ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ls,
    useCacheRefresh: function() {
      return ye().memoizedState = r1.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = ye(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Tt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, id = {
    readContext: ue,
    use: ai,
    useCallback: Jr,
    useContext: ue,
    useEffect: cs,
    useImperativeHandle: Kr,
    useInsertionEffect: Xr,
    useLayoutEffect: Qr,
    useMemo: Wr,
    useReducer: ni,
    useRef: Gr,
    useState: function() {
      return ni(jl);
    },
    useDebugValue: ss,
    useDeferredValue: function(t, e) {
      var l = kt();
      return $r(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ni(jl)[0], e = kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Tr,
    useId: td,
    useHostTransitionStatus: rs,
    useFormState: Br,
    useActionState: Br,
    useOptimistic: function(t, e) {
      var l = kt();
      return Cr(l, Dt, t, e);
    },
    useMemoCache: ls,
    useCacheRefresh: ed,
    useEffectEvent: Vr
  }, h1 = {
    readContext: ue,
    use: ai,
    useCallback: Jr,
    useContext: ue,
    useEffect: cs,
    useImperativeHandle: Kr,
    useInsertionEffect: Xr,
    useLayoutEffect: Qr,
    useMemo: Wr,
    useReducer: ns,
    useRef: Gr,
    useState: function() {
      return ns(jl);
    },
    useDebugValue: ss,
    useDeferredValue: function(t, e) {
      var l = kt();
      return Dt === null ? fs(l, t, e) : $r(
        l,
        Dt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ns(jl)[0], e = kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Tr,
    useId: td,
    useHostTransitionStatus: rs,
    useFormState: qr,
    useActionState: qr,
    useOptimistic: function(t, e) {
      var l = kt();
      return Dt !== null ? Cr(l, Dt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ls,
    useCacheRefresh: ed,
    useEffectEvent: Vr
  };
  function hs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : et({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var ms = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = He(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (Ee(e, t, a), Vn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = He(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (Ee(e, t, a), Vn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = He(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = ql(t, a, l), e !== null && (Ee(e, t, l), Vn(e, t, l));
    }
  };
  function cd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Hn(l, a) || !Hn(n, u) : !0;
  }
  function sd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && ms.enqueueReplaceState(e, e.state, null);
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
  function fd(t) {
    Ru(t);
  }
  function od(t) {
    console.error(t);
  }
  function rd(t) {
    Ru(t);
  }
  function fi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function dd(t, e, l) {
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
  function gs(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
    }, l;
  }
  function hd(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function md(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        dd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      dd(e, l, a), typeof n != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function m1(t, e, l, a, n) {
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
            return me === null ? Oi() : l.alternate === null && Qt === 0 && (Qt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Wu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Ps(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Wu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Ps(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return Ps(t, a, n), Oi(), !1;
    }
    if (ft)
      return e = ie.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Hc && (t = Error(o(422), { cause: a }), Bn(qe(t, l)))) : (a !== Hc && (e = Error(o(423), {
        cause: a
      }), Bn(
        qe(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = qe(a, l), n = gs(
        t.stateNode,
        a,
        n
      ), Qc(t, n), Qt !== 4 && (Qt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = qe(u, l), au === null ? au = [u] : au.push(u), Qt !== 4 && (Qt = 2), e === null) return !0;
    a = qe(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = gs(l.stateNode, a, t), Qc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Jl === null || !Jl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = hd(n), md(
              n,
              t,
              l,
              a
            ), Qc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ys = Error(o(461)), $t = !1;
  function It(t, e, l, a) {
    e.child = t === null ? vr(e, null, l, a) : ba(
      e,
      t.child,
      l,
      a
    );
  }
  function gd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var s in a)
        s !== "ref" && (i[s] = a[s]);
    } else i = a;
    return ma(e), a = Ic(
      t,
      e,
      l,
      i,
      u,
      n
    ), s = Pc(), t !== null && !$t ? (ts(t, e, n), zl(t, e, n)) : (ft && s && Zu(e), e.flags |= 1, It(t, e, a, n), e.child);
  }
  function yd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Cc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, pd(
        t,
        e,
        u,
        a,
        n
      )) : (t = qu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Es(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Hn, l(i, a) && t.ref === e.ref)
        return zl(t, e, n);
    }
    return e.flags |= 1, t = pl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function pd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Hn(u, a) && t.ref === e.ref)
        if ($t = !1, e.pendingProps = a = u, Es(t, n))
          (t.flags & 131072) !== 0 && ($t = !0);
        else
          return e.lanes = t.lanes, zl(t, e, n);
    }
    return ps(
      t,
      e,
      l,
      a,
      n
    );
  }
  function vd(t, e, l, a) {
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
        return bd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ku(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Sr(e, u) : Kc(), jr(e);
      else
        return a = e.lanes = 536870912, bd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Ku(e, u.cachePool), Sr(e, u), Vl(), e.memoizedState = null) : (t !== null && Ku(e, null), Kc(), Vl());
    return It(t, e, n, l), e.child;
  }
  function $n(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function bd(t, e, l, a, n) {
    var u = Gc();
    return u = u === null ? null : { parent: Jt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Ku(e, null), Kc(), jr(e), t !== null && ha(t, e, a, !0), e.childLanes = n, null;
  }
  function oi(t, e) {
    return e = ri(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xd(t, e, l) {
    return ba(e, t.child, null, l), t = oi(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function g1(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ft) {
        if (a.mode === "hidden")
          return t = oi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, $n(null, t);
        if (Wc(e), (t = Rt) ? (t = kh(
          t,
          Ve
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: wl !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ar(t), l.return = e, e.child = l, te = e, Rt = null)) : t = null, t === null) throw Hl(e);
        return e.lanes = 536870912, null;
      }
      return oi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Wc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = xd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if ($t || ha(t, e, l, !1), n = (l & t.childLanes) !== 0, $t || n) {
        if (Gl.current === null) {
          if (a = Ht, a !== null && (i = uo(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, fa(t, i), Ee(a, t, i), ys;
          Oi();
        }
        e = xd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Rt = Qe(i.nextSibling), te = e, ft = !0, Ul = null, Ve = !1, t !== null && ir(e, t), e = oi(e, a), e.flags |= 134221824;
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
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function ps(t, e, l, a, n) {
    return ma(e), l = Ic(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = Pc(), t !== null && !$t ? (ts(t, e, n), zl(t, e, n)) : (ft && a && Zu(e), e.flags |= 1, It(t, e, l, n), e.child);
  }
  function Sd(t, e, l, a, n, u) {
    return ma(e), e.updateQueue = null, l = Er(
      e,
      a,
      l,
      n
    ), zr(t), a = Pc(), t !== null && !$t ? (ts(t, e, u), zl(t, e, u)) : (ft && a && Zu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function jd(t, e, l, a, n) {
    if (ma(e), e.stateNode === null) {
      var u = Za, i = l.contextType;
      typeof i == "object" && i !== null && (u = ue(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = ms, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Vc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? ue(i) : Za, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (hs(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && ms.enqueueReplaceState(u, u.state, null), Qn(e, a, u, n), Xn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, r = Sa(l, s);
      u.props = r;
      var b = u.context, A = l.contextType;
      i = Za, typeof A == "object" && A !== null && (i = ue(A));
      var D = l.getDerivedStateFromProps;
      A = typeof D == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, A || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || b !== i) && sd(
        e,
        u,
        a,
        i
      ), Bl = !1;
      var p = e.memoizedState;
      u.state = p, Qn(e, a, u, n), Xn(), b = e.memoizedState, s || p !== b || Bl ? (typeof D == "function" && (hs(
        e,
        l,
        D,
        a
      ), b = e.memoizedState), (r = Bl || cd(
        e,
        l,
        r,
        a,
        p,
        b,
        i
      )) ? (A || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = r) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Xc(t, e), i = e.memoizedProps, A = Sa(l, i), u.props = A, D = e.pendingProps, p = u.context, b = l.contextType, r = Za, typeof b == "object" && b !== null && (r = ue(b)), s = l.getDerivedStateFromProps, (b = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== D || p !== r) && sd(
        e,
        u,
        a,
        r
      ), Bl = !1, p = e.memoizedState, u.state = p, Qn(e, a, u, n), Xn();
      var T = e.memoizedState;
      i !== D || p !== T || Bl || t !== null && t.dependencies !== null && Qu(t.dependencies) ? (typeof s == "function" && (hs(
        e,
        l,
        s,
        a
      ), T = e.memoizedState), (A = Bl || cd(
        e,
        l,
        A,
        a,
        p,
        T,
        r
      ) || t !== null && t.dependencies !== null && Qu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, T, r), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        T,
        r
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = T), u.props = a, u.state = T, u.context = r, a = A) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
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
    )) : It(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = zl(
      t,
      e,
      n
    ), t;
  }
  function zd(t, e, l, a) {
    return ra(), e.flags |= 256, It(t, e, l, a), e.child;
  }
  var vs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bs(t) {
    return { baseLanes: t, cachePool: dr() };
  }
  function xs(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ue), t;
  }
  function Ed(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (ce.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ft) {
        if (n ? Zl(e) : Vl(), (t = Rt) ? (t = kh(
          t,
          Ve
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: wl !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ar(t), l.return = e, e.child = l, te = e, Rt = null)) : t = null, t === null) throw Hl(e);
        return xf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Vl(), n = e.mode, u = ri(
        { mode: "hidden", children: u },
        n
      ), a = oa(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = bs(l), a.childLanes = xs(
        t,
        i,
        l
      ), e.memoizedState = vs, $n(null, a)) : (Zl(e), Ss(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var r = s.dehydrated;
      if (r !== null)
        return y1(
          t,
          e,
          u,
          i,
          a,
          r,
          s,
          l
        );
    }
    return n ? (Vl(), n = a.fallback, u = e.mode, s = t.child, r = s.sibling, a = pl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, r !== null ? n = pl(r, n) : (n = oa(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, $n(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = bs(l) : (u = n.cachePool, u !== null ? (s = Jt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = dr(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = xs(
      t,
      i,
      l
    ), e.memoizedState = vs, $n(t.child, a)) : (Zl(e), l = t.child, t = l.sibling, l = pl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Ss(t, e) {
    return e = ri(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ri(t, e) {
    return t = xe(22, t, null, e), t.lanes = 0, t;
  }
  function di(t, e, l) {
    return ba(e, t.child, null, l), t = Ss(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function y1(t, e, l, a, n, u, i, s) {
    if (l)
      return e.flags & 256 ? (Zl(e), e.flags &= -257, di(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Vl(), e.child = t.child, e.flags |= 128, null) : (Vl(), u = n.fallback, i = e.mode, n = ri(
        { mode: "visible", children: n.children },
        i
      ), u = oa(
        u,
        i,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, ba(e, t.child, null, s), n = e.child, n.memoizedState = bs(s), n.childLanes = xs(
        t,
        a,
        s
      ), e.memoizedState = vs, $n(null, n));
    if (Zl(e), xf(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var r = a.dgst;
      return a = r, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Bn({ value: n, source: null, stack: null })), di(
        t,
        e,
        s
      );
    }
    if ($t || ha(t, e, s, !1), a = (s & t.childLanes) !== 0, $t || a) {
      if (Gl.current !== null)
        return di(
          t,
          e,
          s
        );
      if (a = Ht, a !== null && (n = uo(
        a,
        s
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, fa(t, n), Ee(a, t, n), ys;
      return bf(u) || Oi(), di(
        t,
        e,
        s
      );
    }
    return bf(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Rt = Qe(u.nextSibling), te = e, ft = !0, Ul = null, Ve = !1, t !== null && ir(e, t), e = Ss(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Td(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Xu(t.return, e, l);
  }
  function Ad(t) {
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
  function js(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function zs(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = ce.current;
    if (e.flags & 128)
      return kn(e, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, kn(e, i), n === "backwards" && t !== null ? (js(t), It(t, e, a, l), js(t)) : It(t, e, a, l), a = ft ? Ln : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Td(t, l, e);
        else if (t.tag === 19)
          Td(t, l, e);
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, js(e)), hi(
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), hi(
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
  function Nd(t, e, l) {
    var a = e.pendingProps;
    return Rl(e, e.type, a.value), It(t, e, a.children, l), e.child;
  }
  function zl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Kl |= e.lanes, (l & e.childLanes) === 0)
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
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = pl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = pl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Es(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Qu(t)));
  }
  function p1(t, e, l) {
    switch (e.tag) {
      case 3:
        Le(e, e.stateNode.containerInfo), Rl(e, Jt, t.memoizedState.cache), ra();
        break;
      case 27:
      case 5:
        Fi(e);
        break;
      case 4:
        Le(e, e.stateNode.containerInfo);
        break;
      case 10:
        Rl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Wc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Zl(e), e.flags |= 128, null;
          a = ha(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Ed(t, e, l) : (Zl(e), t = zl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Zl(e);
        break;
      case 19:
        if (e.flags & 128)
          return zs(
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
            return zs(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), kn(e, ce.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, vd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Rl(e, Jt, t.memoizedState.cache);
    }
    return zl(t, e, l);
  }
  function _d(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        $t = !0;
      else {
        if (!Es(t, l) && (e.flags & 128) === 0)
          return $t = !1, p1(
            t,
            e,
            l
          );
        $t = (t.flags & 131072) !== 0;
      }
    else
      $t = !1, ft && (e.flags & 1048576) !== 0 && ur(e, Ln, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = pa(e.elementType), e.type = t, typeof t == "function")
            Cc(t) ? (a = Sa(t, a), e.tag = 1, e = jd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = ps(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === O) {
                e.tag = 11, e = gd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Y) {
                e.tag = 14, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === X) {
                e.tag = 10, e.type = t, e = Nd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = vt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return ps(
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
        ), jd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Le(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Xc(t, e), Qn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Rl(e, Jt, a), a !== u.cache && Bc(
            e,
            [Jt],
            l,
            !0
          ), Xn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = zd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = qe(
                Error(o(424)),
                e
              ), Bn(n), e = zd(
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
              for (Rt = Qe(t.firstChild), te = e, ft = !0, Ul = null, Ve = !0, l = vr(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ra(), a === n) {
              e = zl(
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
        return Ia(t, e), t === null ? (l = Ph(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ft || (e.stateNode = Dh(
          e.type,
          e.pendingProps,
          pt.current,
          e
        )) : e.memoizedState = Ph(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Fi(e), t === null && ft && (a = e.stateNode = Wh(
          e.type,
          e.pendingProps,
          pt.current
        ), te = e, Ve = !0, n = Rt, Fl(e.type) ? (Sf = n, Rt = Qe(a.firstChild)) : Rt = n), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ia(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ft && ((n = a = Rt) && (a = rg(
          a,
          e.type,
          e.pendingProps,
          Ve
        ), a !== null ? (e.stateNode = a, te = e, Rt = Qe(a.firstChild), Ve = !1, n = !0) : n = !1), n || Hl(e)), Fi(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, df(n, u) ? a = null : i !== null && df(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = Ic(
          t,
          e,
          i1,
          null,
          null,
          l
        ), pn._currentValue = n), Ia(t, e), It(t, e, a, l), e.child;
      case 6:
        return t === null && ft && ((t = l = Rt) && (l = dg(
          l,
          e.pendingProps,
          Ve
        ), l !== null ? (e.stateNode = l, te = e, Rt = null, t = !0) : t = !1), t || Hl(e)), null;
      case 13:
        return Ed(t, e, l);
      case 4:
        return Le(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ba(
          e,
          null,
          a,
          l
        ) : It(t, e, a, l), e.child;
      case 11:
        return gd(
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
        return Nd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ma(e), n = ue(n), a = a(n), e.flags |= 1, It(t, e, a, l), e.child;
      case 14:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return zs(t, e, l);
      case 31:
        return g1(t, e, l);
      case 22:
        return vd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ma(e), a = ue(Jt), t === null ? (n = Gc(), n === null && (n = Ht, u = Yc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Vc(e), Rl(e, Jt, n)) : ((t.lanes & l) !== 0 && (Xc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Rl(e, Jt, a)) : (a = u.cache, Rl(e, Jt, a), a !== n.cache && Bc(
          e,
          [Jt],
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ft && Zu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ia(t, e), It(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function El(t) {
    t.flags |= 4;
  }
  function Ts(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? a0(e, a) : a0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (fh()) t.flags |= 8192;
        else
          throw va = Wu, Zc;
    } else t.flags &= -16777217;
  }
  function Md(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !n0(e))
      if (fh()) t.flags |= 8192;
      else
        throw va = Wu, Zc;
  }
  function mi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? lo() : 536870912, t.lanes |= e, an |= e);
  }
  function Fn(t, e) {
    if (!ft)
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
  function Lt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function v1(t, e, l) {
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
        return Lt(e), null;
      case 1:
        return Lt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), xl(Jt), he(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Qa(e) ? El(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Rc())), Lt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (El(e), u !== null ? (Lt(e), Md(e, u)) : (Lt(e), Ts(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (El(e), Lt(e), Md(e, u)) : (Lt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && El(e), Lt(e), Ts(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bu(e), l = pt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          t = R.current, Qa(e) ? cr(e) : (t = Wh(n, a, l), e.stateNode = t, El(e));
        }
        return Lt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = R.current, Qa(e))
            cr(e);
          else {
            var i = su(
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
            t: switch (fe(u, n, a), n) {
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
            a && El(e);
          }
        }
        return Lt(e), e.subtreeFlags &= -33554433, Ts(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && El(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = pt.current, Qa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ne] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || _h(t.nodeValue, l)), t || Hl(e, !0);
          } else
            t = su(t).createTextNode(
              a
            ), t[ne] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Qa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ne] = e;
            } else
              ra(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), t = !1;
          } else
            l = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Lt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Qa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[ne] = e;
            } else
              ra(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), n = !1;
          } else
            n = Rc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mi(e, e.updateQueue), Lt(e), null);
      case 4:
        return he(), t === null && cf(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return xl(e.type), Lt(e), null;
      case 19:
        if ($c(e), a = e.memoizedState, a === null) return Lt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Fn(a, !1);
          else {
            if (Qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Pu(t), u !== null) {
                  for (e.flags |= 128, Fn(a, !1), t = u.updateQueue, e.updateQueue = t, mi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    lr(l, t), l = l.sibling;
                  return kn(
                    e,
                    ce.current & 1 | 2
                  ), ft && vl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ae() > Ai && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pu(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mi(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ft)
                return Lt(e), null;
            } else
              2 * Ae() - a.renderingStartTime > Ai && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ae(), t.sibling = null, u = ce.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ft ? kn(e, u) : (l = u, E(ie, e), E(ce, l), me === null && (me = e)), ft && vl(e, a.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return Ce(e), Jc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), l = e.updateQueue, l !== null && mi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && d(ya), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), xl(Jt), Lt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Lt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function b1(t, e) {
    switch (Uc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return xl(Jt), he(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(o(340));
          ra();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          ra();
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
        return Ce(e), Jc(), t !== null && d(ya), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return xl(Jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Uc(e), e.tag) {
      case 3:
        xl(Jt), he();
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
        Ce(e), Jc(), t !== null && d(ya);
        break;
      case 24:
        xl(Jt);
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
    } catch (s) {
      Mt(e, e.return, s);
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
            var i = a.inst, s = i.destroy;
            if (s !== void 0) {
              i.destroy = void 0, n = e;
              var r = l, b = s;
              try {
                b();
              } catch (A) {
                Mt(
                  n,
                  r,
                  A
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (A) {
      Mt(e, e.return, A);
    }
  }
  function Cd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        xr(e, l);
      } catch (a) {
        Mt(t, t.return, a);
      }
    }
  }
  function Dd(t, e, l) {
    l.props = Sa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Mt(t, e, a);
    }
  }
  function nl(t, e) {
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
            (n.ref === null || n.ref.name !== u) && (n.ref = Yh(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Re(t);
              x(
                t.child,
                !1,
                fg,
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
    } catch (s) {
      Mt(t, e, s);
    }
  }
  function se(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Mt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Mt(t, e, n);
        }
      else l.current = null;
  }
  function gi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Qh(
          t.stateNode,
          e[l]
        );
  }
  function wd(t) {
    for (var e = t.return; e !== null && (Ns(e) && Qh(t.stateNode, e.stateNode), !As(e)); )
      e = e.return;
  }
  function Pn(t) {
    for (var e = t.return; e !== null && (Ns(e) && og(t.stateNode, e.stateNode), !As(e)); )
      e = e.return;
  }
  function As(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ns(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function _s(t) {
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
      Mt(t, t.return, n);
    }
  }
  function Ms(t, e, l) {
    try {
      var a = t.stateNode;
      Q1(a, t.type, l, e), a[be] = e;
    } catch (n) {
      Mt(t, t.return, n);
    }
  }
  function Ud(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fl(t.type) || t.tag === 4;
  }
  function Os(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ud(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Fl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Cs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = el)), gi(t, a), zt = !0;
    else if (n !== 4 && (n === 27 && (gi(t, a), a = null, Fl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Cs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Cs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function yi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), gi(t, a), zt = !0;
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
  function Hd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      fe(e, a, l), e[ne] = t, e[be] = l;
    } catch (u) {
      Mt(t, t.return, u);
    }
  }
  var pi = !1, De = null;
  function Rd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (pi = !0);
  }
  var ul = null;
  function Ld() {
    var t = ul;
    return ul = null, t;
  }
  var Se = 0;
  function Pa(t, e, l, a, n) {
    return Se = 0, Bd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Bd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var s = gf(i);
          a.push(s), s.view && (u = !0);
        } else
          u || gf(i).view && (u = !0);
        pi = !0, Lh(
          i,
          Se === 0 ? e : e + "_" + Se,
          l
        ), Se++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Bd(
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
  function il(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Bh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || il(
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
            throw Error(o(544));
          var l = e.name;
          e = yl(e.default, e.share), e !== "none" && (Pa(
            t,
            l,
            e,
            null,
            !1
          ) || il(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ds(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = gl(a, l), u = yl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Pa(t, n, u, null, !1) ? (vi(t), l.paired || e || sn(t, a.onEnter)) : il(t.child, !1) : vi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ds(t, e), t = t.sibling;
    else vi(t);
  }
  function ws(t) {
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
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, sn(t, l.onShare)) : il(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            ws(t);
          }
          t = t.sibling;
        }
    }
  }
  function Us(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = gl(e, t.stateNode), a = De !== null ? De.get(l) : void 0, n = yl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Pa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, De.delete(l), sn(t, e.onShare)) : sn(t, e.onExit) : il(t.child, !1)), De !== null && ws(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Us(t), t = t.sibling;
    else
      De !== null && ws(t);
  }
  function Yd(t) {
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
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  function Hs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, il(t.child, !1));
          }
          Hs(t);
        }
        t = t.sibling;
      }
  }
  function bi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, il(t.child, !1), Hs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bi(t), t = t.sibling;
    else Hs(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? il(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && qd(t), t = t.sibling;
  }
  function Rs(t, e, l, a, n, u, i) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var r = e.stateNode;
        if (u !== null && Se < u.length) {
          var b = u[Se], A = gf(r);
          (b.view || A.view) && (s = !0);
          var D;
          if (D = (t.flags & 4) === 0)
            if (A.clip) D = !0;
            else {
              D = b.rect;
              var p = A.rect;
              D = D.y !== p.y || D.x !== p.x || D.height !== p.height || D.width !== p.width;
            }
          D && (t.flags |= 4), A.abs ? A = !b.abs : (b = b.rect, A = A.rect, A = b.height !== A.height || b.width !== A.width), A && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Lh(
          r,
          Se === 0 ? l : l + "_" + Se,
          n
        ), s && (t.flags & 4) !== 0 || (ul === null && (ul = []), ul.push(
          r,
          Se === 0 ? a : a + "_" + Se,
          e.memoizedProps
        )), Se++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Rs(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Gd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = gl(l, a), u = yl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        Se = 0, n = Rs(
          a,
          s,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && sn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  var ee = !1, Nt = !1, cl = !1, Ls = !1, Zd = typeof WeakSet == "function" ? WeakSet : Set, le = null, sl = !1, tu = !1, xi = !1, Bs = !1;
  function x1(t, e, l) {
    if (t = t.containerInfo, of = vn, t = ko(t), Ec(t)) {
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
            var s = 0, r = -1, b = -1, A = 0, D = 0, p = t, T = null;
            e: for (; ; ) {
              for (var G; p !== a || u !== 0 && p.nodeType !== 3 || (r = s + u), p !== i || n !== 0 && p.nodeType !== 3 || (b = s + n), p.nodeType === 3 && (s += p.nodeValue.length), (G = p.firstChild) !== null; )
                T = p, p = G;
              for (; ; ) {
                if (p === t) break e;
                if (T === a && ++A === u && (r = s), T === i && ++D === n && (b = s), (G = p.nextSibling) !== null) break;
                p = T, T = p.parentNode;
              }
              p = G;
            }
            a = r === -1 || b === -1 ? null : { start: r, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (rf = { focusedElem: t, selectionRange: a }, vn = !1, l = (l & 335544064) === l, le = e, e = l ? 9270 : 1024; le !== null; ) {
      if (t = le, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Us(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Rd(t), Si(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Us(a), Si(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Rd(t), Si(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, le = a) : (l && Yd(t), Si(l));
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
            } catch (s) {
              Mt(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              vf(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vf(a);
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
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, le = a;
        break;
      }
      le = e.return;
    }
  }
  function Vd(t, e, l) {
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
              Mt(l, l.return, i);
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
              Mt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Cd(l), a & 512 && nl(l, l.return);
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
            xr(t, e);
          } catch (i) {
            Mt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Hd(l);
      case 26:
      case 5:
        fl(t, l), e === null && a & 4 && _s(l), a & 512 && nl(l, l.return);
        break;
      case 12:
        fl(t, l);
        break;
      case 31:
        fl(t, l), a & 4 && Kd(t, l);
        break;
      case 13:
        fl(t, l), a & 4 && Jd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = D1.bind(
          null,
          l
        ), hg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ee, !a) {
          var u = e !== null && e.memoizedState !== null || Nt;
          e = ee, n = Nt, ee = a, (Nt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Ie(
            t,
            l,
            a
          )) : fl(t, l), ee = e, Nt = n;
        }
        break;
      case 30:
        fl(t, l), a & 512 && nl(l, l.return);
        break;
      case 7:
        a & 512 && nl(l, l.return);
      default:
        fl(t, l);
    }
  }
  function Ys(t, e) {
    for (t = t.child; t !== null; )
      Xd(t, e), t = t.sibling;
  }
  function Xd(t, e) {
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
        } catch (r) {
          Mt(t, t.return, r);
        }
        qs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, zt = !0;
        } catch (r) {
          Mt(t, t.return, r);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Rh(s, !0) : Rh(t.stateNode, !1);
        } catch (r) {
          Mt(t, t.return, r);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Ys(t, e);
        break;
      default:
        Ys(t, e);
    }
  }
  function qs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Xd(l, a);
              break t;
            case 22:
              l.memoizedState === null && qs(l, a);
              break t;
            default:
              qs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Qd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Qd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Au(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Yt = null, je = !1;
  function $e(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Ne && typeof Ne.onCommitFiberUnmount == "function")
      try {
        Ne.onCommitFiberUnmount(zn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Nt || se(l, e), $e(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Nt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Nt || se(l, e), Pn(l);
        var a = Yt, n = je;
        Fl(l.type) && (Yt = l.stateNode, je = !1), $e(
          t,
          e,
          l
        ), $h(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Yt = a, je = n;
        break;
      case 5:
        Nt || se(l, e), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = Yt, n = je, Yt = null, $e(
          t,
          e,
          l
        ), Yt = a, je = n, Yt !== null)
          if (je)
            try {
              (Yt.nodeType === 9 ? Yt.body : Yt.nodeName === "HTML" ? Yt.ownerDocument.body : Yt).removeChild(l.stateNode), zt = !0;
            } catch (u) {
              Mt(
                l,
                e,
                u
              );
            }
          else
            try {
              Yt.removeChild(l.stateNode), zt = !0;
            } catch (u) {
              Mt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Yt !== null && (je ? (t = Yt, Hh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), bn(t)) : Hh(Yt, l.stateNode));
        break;
      case 4:
        a = Yt, n = je, Yt = l.stateNode.containerInfo, je = !0, $e(
          t,
          e,
          l
        ), Yt = a, je = n;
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
        Nt || (se(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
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
        se(l, e), $e(
          t,
          e,
          l
        );
        break;
      case 7:
        Nt || se(l, e), $e(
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
  function Kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        bn(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
    }
  }
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        bn(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
  }
  function S1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Zd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Zd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ji(t, e) {
    var l = S1(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = w1.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function pe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, s = e, r = s;
        t: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (Fl(r.type)) {
                Yt = r.stateNode, je = !1;
                break t;
              }
              break;
            case 5:
              Yt = r.stateNode, je = !1;
              break t;
            case 3:
            case 4:
              Yt = r.stateNode.containerInfo, je = !0;
              break t;
          }
          r = r.return;
        }
        if (Yt === null) throw Error(o(160));
        kd(i, s, u), Yt = null, je = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Wd(e, t, l), e = e.sibling;
  }
  var Fe = null;
  function Wd(t, e, l) {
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
        pe(e, t, l), ve(t), n & 512 && (Nt || a === null || se(a, a.return)), n & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Fe, pe(e, t, l), ve(t), n & 512 && (Nt || a === null || se(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = Dh(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[An] || a[ne] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), fe(a, e, l), a[ne] = t, Pt(a), e = a;
                        break t;
                      case "link":
                        if (u = l0(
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
                        a = n.createElement(e), fe(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = l0(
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
                        a = n.createElement(e), fe(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[ne] = t, Pt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || Tf(u, t.type, t.stateNode);
            else
              t.stateNode = e0(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Nt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || Tf(u, t.type, t.stateNode) : e0(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ms(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        pe(e, t, l), ve(t), n & 512 && (Nt || a === null || se(a, a.return)), a !== null && n & 4 && Ms(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = cl, cl = !1, pe(e, t, l), cl = u, ve(t), n & 512 && (Nt || a === null || se(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ha(e, ""), zt = !0;
          } catch (A) {
            Mt(t, t.return, A);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ms(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Ls = !0);
        break;
      case 6:
        if (pe(e, t, l), ve(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, zt = !0;
          } catch (A) {
            Mt(t, t.return, A);
          }
        }
        break;
      case 3:
        if (zt = !1, Li = null, u = Fe, Fe = fu(e.containerInfo), pe(e, t, l), Fe = u, ve(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(e.containerInfo);
          } catch (A) {
            Mt(t, t.return, A);
          }
        Ls && (Ls = !1, $d(t)), zt = !1;
        break;
      case 4:
        n = cl, cl = ee, a = yo(), u = Fe, Fe = fu(
          t.stateNode.containerInfo
        ), pe(e, t, l), ve(t), Fe = u, zt && tu && (xi = !0), zt = a, cl = n;
        break;
      case 12:
        pe(e, t, l), ve(t);
        break;
      case 31:
        pe(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 13:
        pe(e, t, l), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ti = Ae()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var s = ee, r = Nt, b = cl;
        ee = s || u, cl = b || u, Nt = r || i, pe(e, t, l), Nt = r, cl = b, ee = s, ve(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || ee || Nt || (e = i || Nt, l = ee, a = Nt, ee = u || ee, Nt = e, Ql(t, 2), ee = l, Nt = a), !u && cl || Ys(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, ji(t, l))));
        break;
      case 19:
        pe(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 30:
        n & 512 && (Nt || a === null || se(a, a.return)), n = yo(), u = tu, i = (l & 335544064) === l, s = t.memoizedProps, tu = i && yl(
          s.default,
          s.update
        ) !== "none", pe(e, t, l), ve(t), i && a !== null && zt && (t.flags |= 4), tu = u, zt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Nt || a === null || se(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        pe(e, t, l), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Ud(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Ns(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (As(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, r = Os(t);
            yi(
              t,
              r,
              s,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (Ha(b, ""), l.flags &= -33);
            var A = Os(t);
            yi(
              t,
              A,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var D = l.stateNode.containerInfo, p = Os(t);
            Cs(
              t,
              p,
              D,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (T) {
        Mt(t, t.return, T);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function $d(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        $d(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, vn = !0, e.reset(), vn = !1), t = t.sibling;
      }
  }
  function tn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Fd(e, t), e = e.sibling;
    else Gd(e);
  }
  function Fd(t, e) {
    var l = t.alternate;
    if (l === null) Ds(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Bs = sl = !1, Ld(), tn(e, t), !sl && !xi) {
            if (t = ul, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Bh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Bs = !0;
          }
          ul = null;
          break;
        case 5:
          tn(e, t);
          break;
        case 4:
          a = sl, sl = !1, tn(e, t), sl && (xi = !0), sl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ds(t, !1) : tn(e, t));
          break;
        case 30:
          a = sl, n = Ld(), sl = !1, tn(e, t), sl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = gl(u, i), i = gl(l.memoizedProps, i);
          var s = yl(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, Se = 0, e = Rs(
            t,
            l,
            e,
            i,
            s,
            u,
            !0
          ), Se !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (sn(
            t,
            t.memoizedProps.onUpdate
          ), ul = n) : n !== null && (n.push.apply(n, ul), ul = n), sl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          tn(e, t);
      }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Vd(t, e.alternate, e), e = e.sibling;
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
          se(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Dd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && $h(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          se(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Ql(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          se(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Nt || n.parentNode.removeChild(n), Ql(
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
          se(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          se(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ie(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ie(
            n,
            u,
            l
          ), In(4, u);
          break;
        case 1:
          if (Ie(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (A) {
              Mt(a, a.return, A);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var r = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  br(b[n], r);
            } catch (A) {
              Mt(a, a.return, A);
            }
          }
          s && i & 64 && Cd(u), nl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Hd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || wd(u), Ie(
            n,
            u,
            l
          ), s && a === null && i & 4 && _s(u), nl(u, u.return);
          break;
        case 6:
          wd(u);
          break;
        case 26:
          r = u.stateNode, u.memoizedState !== null || r === null || ee || Tf(
            fu(r.ownerDocument),
            u.type,
            r
          ), Ie(
            n,
            u,
            l
          ), s && a === null && i & 4 && _s(u), nl(u, u.return);
          break;
        case 12:
          Ie(
            n,
            u,
            l
          );
          break;
        case 31:
          Ie(
            n,
            u,
            l
          ), s && i & 4 && Kd(n, u);
          break;
        case 13:
          Ie(
            n,
            u,
            l
          ), s && i & 4 && Jd(n, u);
          break;
        case 22:
          u.memoizedState === null && Ie(
            n,
            u,
            l
          ), nl(u, u.return);
          break;
        case 30:
          Ie(
            n,
            u,
            l
          ), nl(u, u.return);
          break;
        case 7:
          nl(u, u.return);
        default:
          Ie(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Gs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function Zs(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Id(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && qd(e);
  }
  function Id(t, e, l, a) {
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
        ), n && Bs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Yn(u)));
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
            var i = e.memoizedProps, s = i.id, r = i.onPostCommit;
            typeof r == "function" && r(
              s,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Mt(e, e.return, b);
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
        i = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && bi(s), i._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : eu(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && bi(e), i._visibility & 2 ? Xe(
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
        ))), u & 2048 && Gs(s, e);
        break;
      case 24:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && Zs(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (il(u.child, !0), il(e.child, !0))), Xe(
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
      var u = t, i = e, s = l, r = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          en(
            u,
            i,
            s,
            r,
            n
          ), In(8, i);
          break;
        case 23:
          break;
        case 22:
          var A = i.stateNode;
          i.memoizedState !== null ? A._visibility & 2 ? en(
            u,
            i,
            s,
            r,
            n
          ) : eu(
            u,
            i
          ) : (A._visibility |= 2, en(
            u,
            i,
            s,
            r,
            n
          )), n && b & 2048 && Gs(
            i.alternate,
            i
          );
          break;
        case 24:
          en(
            u,
            i,
            s,
            r,
            n
          ), n && b & 2048 && Zs(i.alternate, i);
          break;
        default:
          en(
            u,
            i,
            s,
            r,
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
            eu(l, a), n & 2048 && Gs(
              a.alternate,
              a
            );
            break;
          case 24:
            eu(l, a), n & 2048 && Zs(a.alternate, a);
            break;
          default:
            eu(l, a);
        }
        e = e.sibling;
      }
  }
  var ja = 8192;
  function za(t, e, l) {
    if (t.subtreeFlags & ja)
      for (t = t.child; t !== null; )
        Pd(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Pd(t, e, l) {
    switch (t.tag) {
      case 26:
        za(
          t,
          e,
          l
        ), t.flags & ja && (t.memoizedState !== null ? Ng(
          l,
          Fe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && i0(l, t)));
        break;
      case 5:
        za(
          t,
          e,
          l
        ), t.flags & ja && (t = t.stateNode, (e & 335544128) === e && i0(l, t));
        break;
      case 3:
      case 4:
        var a = Fe;
        Fe = fu(t.stateNode.containerInfo), za(
          t,
          e,
          l
        ), Fe = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ja, ja = 16777216, za(
          t,
          e,
          l
        ), ja = a) : za(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ja) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, De === null && (De = /* @__PURE__ */ new Map()), De.set(a, n);
        }
        za(
          t,
          e,
          l
        );
        break;
      default:
        za(
          t,
          e,
          l
        );
    }
  }
  function th(t) {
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
          le = a, lh(
            a,
            t
          );
        }
      th(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        eh(t), t = t.sibling;
  }
  function eh(t) {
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, zi(t)) : lu(t);
        break;
      default:
        lu(t);
    }
  }
  function zi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, lh(
            a,
            t
          );
        }
      th(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, e, e.return), zi(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, zi(e));
          break;
        default:
          zi(e);
      }
      t = t.sibling;
    }
  }
  function lh(t, e) {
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
          if (Qd(a), a === l) {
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
  var j1 = {
    getCacheForType: function(t) {
      var e = ue(Jt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue(Jt).controller.signal;
    }
  }, z1 = typeof WeakMap == "function" ? WeakMap : Map, Tt = 0, Ht = null, ot = null, ht = 0, _t = 0, we = null, kl = !1, ln = !1, Vs = !1, Tl = 0, Qt = 0, Kl = 0, Ea = 0, Ei = 0, Ue = 0, an = 0, au = null, ze = null, Xs = !1, Ti = 0, ah = 0, Ai = 1 / 0, Ni = null, Jl = null, Gt = 0, Pe = null, Ta = null, ol = 0, Qs = 0, ks = null, nh = null, nn = null, un = null, cn = null, nu = 0, _i = null;
  function He() {
    return (Tt & 2) !== 0 && ht !== 0 ? ht & -ht : J.T !== null ? lf() : io();
  }
  function uh() {
    if (Ue === 0)
      if ((ht & 536870912) === 0 || ft) {
        var t = ju;
        ju <<= 1, (ju & 3932160) === 0 && (ju = 262144), Ue = t;
      } else Ue = 536870912;
    return t = ie.current, t !== null && (t.flags |= 32), Ue;
  }
  function sn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Yh(
        gl(t.memoizedProps, l)
      )), un === null && (un = []), un.push(e.bind(null, a));
    }
  }
  function Ee(t, e, l) {
    (t === Ht && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (fn(t, 0), Wl(
      t,
      ht,
      Ue,
      !1
    )), Tn(t, l), ((Tt & 2) === 0 || t !== Ht) && (t === Ht && ((Tt & 2) === 0 && (Ea |= l), Qt === 4 && Wl(
      t,
      ht,
      Ue,
      !1
    )), rl(t));
  }
  function ih(t, e, l) {
    if ((Tt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? A1(t, e) : Js(t, e, !0), u = a;
    do {
      if (n === 0) {
        ln && !a && Wl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !E1(l)) {
          n = Js(t, e, !1), u = !1;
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
              var s = t;
              n = au;
              var r = s.current.memoizedState.isDehydrated;
              if (r && (fn(s, i).flags |= 256), i = Js(
                s,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Vs && !r) {
                  s.errorRecoveryDisabledLanes |= u, Ea |= u, n = 4;
                  break t;
                }
                u = ze, ze = n, u !== null && (ze === null ? ze = u : ze.push.apply(
                  ze,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          fn(t, 0), Wl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Wl(
                a,
                e,
                Ue,
                !kl
              );
              break t;
            case 2:
              ze = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = Ti + 300 - Ae(), 10 < n)) {
            if (Wl(
              a,
              e,
              Ue,
              !kl
            ), Eu(a, 0, !0) !== 0) break t;
            ol = e, a.timeoutHandle = mf(
              ch.bind(
                null,
                a,
                l,
                ze,
                Ni,
                Xs,
                e,
                Ue,
                Ea,
                an,
                kl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          ch(
            a,
            l,
            ze,
            Ni,
            Xs,
            e,
            Ue,
            Ea,
            an,
            kl,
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
  function ch(t, e, l, a, n, u, i, s, r, b, A, D, p, T) {
    t.timeoutHandle = -1;
    var G = e.subtreeFlags, K = (u & 335544064) === u;
    if (D = null, (K || G & 8192 || (G & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: el
    }, De = null, Pd(
      e,
      u,
      D
    ), K && (G = D, K = t.containerInfo, K = (K.nodeType === 9 ? K : K.ownerDocument).__reactViewTransition, K != null && (G.count++, G.waitingForViewTransition = !0, G = du.bind(G), K.finished.then(G, G))), G = (u & 62914560) === u ? Ti - Ae() : (u & 4194048) === u ? ah - Ae() : 0, G = _g(
      D,
      G
    ), G !== null)) {
      ol = u, t.cancelPendingCommit = G(
        gh.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          s,
          r,
          b,
          A,
          D,
          null,
          p,
          T
        )
      ), Wl(t, u, i, !b);
      return;
    }
    gh(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      s,
      r,
      b,
      A,
      D
    );
  }
  function E1(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Oe(u(), n)) return !1;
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
  function Wl(t, e, l, a) {
    e = eo(t, e), e &= ~Ei, e &= ~Ea, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - _e(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && ao(t, l, e);
  }
  function Mi() {
    return (Tt & 6) === 0 ? (uu(0), !1) : !0;
  }
  function Ks() {
    if (ot !== null) {
      if (_t === 0)
        var t = ot.return;
      else
        t = ot, bl = da = null, es(t), Ja = null, Zn = 0, t = ot;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      ot = null;
    }
  }
  function fn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, J1(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ol = 0, Ks(), Ht = t, ot = l = pl(t.current, null), ht = e, _t = 0, we = null, kl = !1, ln = En(t, e), Vs = !1, an = Ue = Ei = Ea = Kl = Qt = 0, ze = au = null, Xs = !1, Tl = eo(t, e), Lu(), l;
  }
  function sh(t, e) {
    ct = null, J.H = si, e === Ka || e === Ju ? (e = gr(), _t = 3) : e === Zc ? (e = gr(), _t = 4) : _t = e === ys ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, we = e, ot === null && (Qt = 1, fi(
      t,
      qe(e, t.current)
    ));
  }
  function fh() {
    var t = ie.current;
    return t === null ? !0 : (ht & 4194048) === ht ? me === null : (ht & 62914560) === ht || (ht & 536870912) !== 0 ? t === me : !1;
  }
  function oh() {
    var t = J.H;
    return J.H = si, t === null ? si : t;
  }
  function rh() {
    var t = J.A;
    return J.A = j1, t;
  }
  function Oi() {
    Qt = 4, kl || (ht & 4194048) !== ht && ie.current !== null || (ln = !0), (Kl & 134217727) === 0 && (Ea & 134217727) === 0 || Ht === null || Wl(
      Ht,
      ht,
      Ue,
      !1
    );
  }
  function Js(t, e, l) {
    var a = Tt;
    Tt |= 2;
    var n = oh(), u = rh();
    (Ht !== t || ht !== e) && (Ni = null, fn(t, e)), e = !1;
    var i = Qt;
    t: do
      try {
        if (_t !== 0 && ot !== null) {
          var s = ot, r = we;
          switch (_t) {
            case 8:
              Ks(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ie.current === null && (e = !0);
              var b = _t;
              if (_t = 0, we = null, on(t, s, r, b), l && ln) {
                i = 0;
                break t;
              }
              break;
            default:
              b = _t, _t = 0, we = null, on(t, s, r, b);
          }
        }
        T1(), i = Qt;
        break;
      } catch (A) {
        sh(t, A);
      }
    while (!0);
    return e && t.shellSuspendCounter++, bl = da = null, Tt = a, J.H = n, J.A = u, ot === null && (Ht = null, ht = 0, Lu()), i;
  }
  function T1() {
    for (; ot !== null; ) dh(ot);
  }
  function A1(t, e) {
    var l = Tt;
    Tt |= 2;
    var a = oh(), n = rh();
    Ht !== t || ht !== e ? (Ni = null, Ai = Ae() + 500, fn(t, e)) : ln = En(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && ot !== null) {
          e = ot;
          var u = we;
          e: switch (_t) {
            case 1:
              _t = 0, we = null, on(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (hr(u)) {
                _t = 0, we = null, hh(e);
                break;
              }
              e = function() {
                _t !== 2 && _t !== 9 || Ht !== t || (_t = 7), rl(t);
              }, u.then(e, e);
              break t;
            case 3:
              _t = 7;
              break t;
            case 4:
              _t = 5;
              break t;
            case 7:
              hr(u) ? (_t = 0, we = null, hh(e)) : (_t = 0, we = null, on(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (ot.tag) {
                case 26:
                  i = ot.memoizedState;
                case 5:
                case 27:
                  var s = ot;
                  if (i ? n0(i) : s.stateNode.complete) {
                    _t = 0, we = null;
                    var r = s.sibling;
                    if (r !== null) ot = r;
                    else {
                      var b = s.return;
                      b !== null ? (ot = b, Ci(b)) : ot = null;
                    }
                    break e;
                  }
              }
              _t = 0, we = null, on(t, e, u, 5);
              break;
            case 6:
              _t = 0, we = null, on(t, e, u, 6);
              break;
            case 8:
              Ks(), Qt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        N1();
        break;
      } catch (A) {
        sh(t, A);
      }
    while (!0);
    return bl = da = null, J.H = a, J.A = n, Tt = l, ot !== null ? 0 : (Ht = null, ht = 0, Lu(), Qt);
  }
  function N1() {
    for (; ot !== null && !X0(); )
      dh(ot);
  }
  function dh(t) {
    var e = _d(t.alternate, t, Tl);
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : ot = e;
  }
  function hh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ht
        );
        break;
      case 11:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ht
        );
        break;
      case 5:
        es(e);
        var a = e;
        a === te && (ft ? (Vu(a), a.tag === 5 && a.stateNode != null && (Rt = a.stateNode)) : (Vu(a), ft = !0));
      default:
        Od(l, e), e = ot = lr(e, Tl), e = _d(l, e, Tl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ci(t) : ot = e;
  }
  function on(t, e, l, a) {
    bl = da = null, es(e), Ja = null, Zn = 0;
    var n = e.return;
    try {
      if (m1(
        t,
        n,
        e,
        l,
        ht
      )) {
        Qt = 1, fi(
          t,
          qe(l, t.current)
        ), ot = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw ot = n, u;
      Qt = 1, fi(
        t,
        qe(l, t.current)
      ), ot = null;
      return;
    }
    e.flags & 32768 ? (ft || a === 1 ? t = !0 : ln || (ht & 536870912) !== 0 ? t = !1 : (kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ie.current, a !== null && a.tag === 13 && (a.flags |= 16384))), mh(e, t)) : Ci(e);
  }
  function Ci(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        mh(
          e,
          kl
        );
        return;
      }
      t = e.return;
      var l = v1(
        e.alternate,
        e,
        Tl
      );
      if (l !== null) {
        ot = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        ot = e;
        return;
      }
      ot = e = t;
    } while (e !== null);
    Qt === 0 && (Qt = 5);
  }
  function mh(t, e) {
    do {
      var l = b1(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, ot = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        ot = t;
        return;
      }
      ot = t = l;
    } while (t !== null);
    Qt = 6, ot = null;
  }
  function gh(t, e, l, a, n, u, i, s, r, b, A, D) {
    t.cancelPendingCommit = null;
    do
      Di();
    while (Gt !== 0);
    if ((Tt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Ht && (ot = Ht = null, ht = 0), Ta = e, Pe = t, ol = l, ks = n, nh = a, _1(
        t,
        e,
        l,
        i,
        s,
        r,
        D
      );
    }
  }
  function _1(t, e, l, a, n, u, i) {
    var s = e.lanes | e.childLanes;
    if (Qs = s, s |= Mc, tm(
      t,
      l,
      s,
      a,
      n,
      u
    ), un = null, (l & 335544064) === l ? (cn = l1(t), a = 10262) : (cn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, U1(xu, function() {
      return Is(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), pi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = J.T, J.T = null, n = at.p, at.p = 2, u = Tt, Tt |= 4;
      try {
        x1(t, e, l);
      } finally {
        Tt = u, at.p = n, J.T = a;
      }
    }
    Gt = 1, pi ? nn = tg(
      i,
      t.containerInfo,
      cn,
      Ws,
      $s,
      O1,
      Fs,
      Is,
      M1
    ) : (Ws(), $s(), Fs());
  }
  function M1(t) {
    if (Gt !== 0) {
      var e = Pe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function O1() {
    Gt === 3 && (Gt = 0, Fd(Ta, Pe), Gt = 4);
  }
  function Ws() {
    if (Gt === 1) {
      Gt = 0;
      var t = Pe, e = Ta, l = ol, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = J.T, J.T = null;
        var n = at.p;
        at.p = 2;
        var u = Tt;
        Tt |= 4;
        try {
          tu = xi = !1, Wd(e, t, l), l = rf;
          var i = ko(t.containerInfo), s = l.focusedElem, r = l.selectionRange;
          if (i !== s && s && s.ownerDocument && Qo(
            s.ownerDocument.documentElement,
            s
          )) {
            if (r !== null && Ec(s)) {
              var b = r.start, A = r.end;
              if (A === void 0 && (A = b), "selectionStart" in s)
                s.selectionStart = b, s.selectionEnd = Math.min(
                  A,
                  s.value.length
                );
              else {
                var D = s.ownerDocument || document, p = D && D.defaultView || window;
                if (p.getSelection) {
                  var T = p.getSelection(), G = s.textContent.length, K = Math.min(r.start, G), st = r.end === void 0 ? K : Math.min(r.end, G);
                  !T.extend && K > st && (i = st, st = K, K = i);
                  var v = Xo(
                    s,
                    K
                  ), g = Xo(
                    s,
                    st
                  );
                  if (v && g && (T.rangeCount !== 1 || T.anchorNode !== v.node || T.anchorOffset !== v.offset || T.focusNode !== g.node || T.focusOffset !== g.offset)) {
                    var z = D.createRange();
                    z.setStart(v.node, v.offset), T.removeAllRanges(), K > st ? (T.addRange(z), T.extend(g.node, g.offset)) : (z.setEnd(g.node, g.offset), T.addRange(z));
                  }
                }
              }
            }
            for (D = [], T = s; T = T.parentNode; )
              T.nodeType === 1 && D.push({
                element: T,
                left: T.scrollLeft,
                top: T.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < D.length; s++) {
              var C = D[s];
              C.element.scrollLeft = C.left, C.element.scrollTop = C.top;
            }
          }
          vn = !!of, rf = of = null;
        } finally {
          Tt = u, at.p = n, J.T = a;
        }
      }
      t.current = e, Gt = 2;
    }
  }
  function $s() {
    if (Gt === 2) {
      Gt = 0;
      var t = Pe, e = Ta, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var a = at.p;
        at.p = 2;
        var n = Tt;
        Tt |= 4;
        try {
          Vd(t, e.alternate, e);
        } finally {
          Tt = n, at.p = a, J.T = l;
        }
      }
      Gt = 3;
    }
  }
  function Fs() {
    if (Gt === 4 || Gt === 3) {
      Gt = 0;
      var t = nn;
      nn = null, Q0();
      var e = Pe, l = Ta, a = ol, n = nh, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Gt = 5 : (Gt = 0, Ta = Pe = null, yh(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Jl = null), ic(a), l = l.stateNode, Ne && typeof Ne.onCommitFiberRoot == "function")
        try {
          Ne.onCommitFiberRoot(
            zn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = J.T, u = at.p, at.p = 2, J.T = null;
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var r = n[s];
            i(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          J.T = l, at.p = u;
        }
      }
      if (n = un, i = cn, cn = null, n !== null && (un = null, i === null && (i = []), t !== null))
        for (r = 0; r < n.length; r++)
          l = (0, n[r])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (ol & 3) !== 0 && Di(), rl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === _i ? nu++ : (nu = 0, _i = e) : (nu = 0, _i = null), uu(0);
    }
  }
  function yh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Di() {
    return nn !== null && (nn.skipTransition(), nn = null), Ws(), $s(), Fs(), Is();
  }
  function Is() {
    if (Gt !== 5) return !1;
    var t = Pe, e = Qs;
    Qs = 0;
    var l = ic(ol), a = J.T, n = at.p;
    try {
      at.p = 32 > l ? 32 : l, J.T = null, l = ks, ks = null;
      var u = Pe, i = ol;
      if (Gt = 0, Ta = Pe = null, ol = 0, (Tt & 6) !== 0) throw Error(o(331));
      var s = Tt;
      if (Tt |= 4, eh(u.current), Id(
        u,
        u.current,
        i,
        l
      ), Tt = s, uu(0, !1), Ne && typeof Ne.onPostCommitFiberRoot == "function")
        try {
          Ne.onPostCommitFiberRoot(zn, u);
        } catch {
        }
      return !0;
    } finally {
      at.p = n, J.T = a, yh(t, e);
    }
  }
  function ph(t, e, l) {
    e = qe(l, e), e = gs(t.stateNode, e, 2), t = ql(t, e, 2), t !== null && (Tn(t, 2), rl(t));
  }
  function Mt(t, e, l) {
    if (t.tag === 3)
      ph(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          ph(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Jl === null || !Jl.has(a))) {
            t = qe(l, t), l = hd(2), a = ql(e, l, 2), a !== null && (md(
              l,
              a,
              e,
              t
            ), Tn(a, 2), rl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ps(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new z1();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Vs = !0, n.add(l), t = C1.bind(null, t, e, l), e.then(t, t));
  }
  function C1(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (ht & l) === l && ((Qt === 4 || Qt === 3 && (ht & 62914560) === ht && 300 > Ae() - Ti) && (Tt & 2) === 0 ? fn(t, 0) : Ei |= l, an === ht && (an = 0)), rl(t);
  }
  function vh(t, e) {
    e === 0 && (e = lo()), t = fa(t, e), t !== null && (Tn(t, e), rl(t));
  }
  function D1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), vh(t, l);
  }
  function w1(t, e) {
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
        throw Error(o(314));
    }
    a !== null && a.delete(e), vh(t, l);
  }
  function U1(t, e) {
    return lc(t, e);
  }
  var rn = null, dn = null, tf = !1, wi = !1, ef = !1, $l = 0;
  function rl(t) {
    t !== dn && t.next === null && (dn === null ? rn = dn = t : dn = dn.next = t), wi = !0, tf || (tf = !0, R1());
  }
  function uu(t, e) {
    if (!ef && wi) {
      ef = !0;
      do
        for (var l = !1, a = rn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - _e(42 | t) + 1) - 1, u &= n & ~(i & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, jh(a, u));
          } else
            u = ht, u = Eu(
              a,
              a === Ht ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || En(a, u) || (l = !0, jh(a, u));
          a = a.next;
        }
      while (l);
      ef = !1;
    }
  }
  function H1() {
    bh();
  }
  function bh() {
    wi = tf = !1;
    var t = 0;
    $l !== 0 && K1() && (t = $l);
    for (var e = Ae(), l = null, a = rn; a !== null; ) {
      var n = a.next, u = xh(a, e);
      u === 0 ? (a.next = null, l === null ? rn = n : l.next = n, n === null && (dn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (wi = !0)), a = n;
    }
    Gt !== 0 && Gt !== 5 || uu(t), $l !== 0 && ($l = 0);
  }
  function xh(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - _e(u), s = 1 << i, r = n[i];
      r === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[i] = P0(s, e)) : r <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Ht, l = ht, l = Eu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ac(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || En(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ac(a), ic(l)) {
        case 2:
        case 8:
          l = Pf;
          break;
        case 32:
          l = xu;
          break;
        case 268435456:
          l = to;
          break;
        default:
          l = xu;
      }
      return a = Sh.bind(null, t), l = lc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ac(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Sh(t, e) {
    if (Gt !== 0 && Gt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Di() && t.callbackNode !== l)
      return null;
    var a = ht;
    return a = Eu(
      t,
      t === Ht ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (ih(t, a, e), xh(t, Ae()), t.callbackNode != null && t.callbackNode === l ? Sh.bind(null, t) : null);
  }
  function jh(t, e) {
    if (Di()) return null;
    ih(t, e, !0);
  }
  function R1() {
    W1(function() {
      (Tt & 6) !== 0 ? lc(
        If,
        H1
      ) : bh();
    });
  }
  function lf() {
    if ($l === 0) {
      var t = ga;
      t === 0 && (t = Su, Su <<= 1, (Su & 261888) === 0 && (Su = 256)), $l = t;
    }
    return $l;
  }
  function zh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Mu(t);
  }
  function L1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = zh(
        (n[be] || null).action
      ), i = a.submitter;
      i && (e = (e = i[be] || null) ? zh(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var s = new wu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if ($l !== 0) {
                  var r = new FormData(n, i);
                  os(
                    l,
                    {
                      pending: !0,
                      data: r,
                      method: n.method,
                      action: u
                    },
                    null,
                    r
                  );
                }
              } else
                typeof u == "function" && (s.preventDefault(), r = new FormData(n, i), os(
                  l,
                  {
                    pending: !0,
                    data: r,
                    method: n.method,
                    action: u
                  },
                  u,
                  r
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var af = 0; af < _c.length; af++) {
    var nf = _c[af], B1 = nf.toLowerCase(), Y1 = nf[0].toUpperCase() + nf.slice(1);
    We(
      B1,
      "on" + Y1
    );
  }
  We(Wo, "onAnimationEnd"), We($o, "onAnimationIteration"), We(Fo, "onAnimationStart"), We("dblclick", "onDoubleClick"), We("focusin", "onFocus"), We("focusout", "onBlur"), We(Jm, "onTransitionRun"), We(Wm, "onTransitionStart"), We($m, "onTransitionCancel"), We(Io, "onTransitionEnd"), wa("onMouseEnter", ["mouseout", "mouseover"]), wa("onMouseLeave", ["mouseout", "mouseover"]), wa("onPointerEnter", ["pointerout", "pointerover"]), wa("onPointerLeave", ["pointerout", "pointerover"]), ia(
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
  ), q1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(iu)
  );
  function Eh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var s = a[i], r = s.instance, b = s.currentTarget;
            if (s = s.listener, r !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = b;
            try {
              u(n);
            } catch (A) {
              Ru(A);
            }
            n.currentTarget = null, u = r;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (s = a[i], r = s.instance, b = s.currentTarget, s = s.listener, r !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = b;
            try {
              u(n);
            } catch (A) {
              Ru(A);
            }
            n.currentTarget = null, u = r;
          }
      }
    }
  }
  function rt(t, e) {
    var l = e[so];
    l === void 0 && (l = e[so] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Th(e, t, 2, !1), l.add(a));
  }
  function uf(t, e, l) {
    var a = 0;
    e && (a |= 4), Th(
      l,
      t,
      a,
      e
    );
  }
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function cf(t) {
    if (!t[Ui]) {
      t[Ui] = !0, ro.forEach(function(l) {
        l !== "selectionchange" && (q1.has(l) || uf(l, !1, t), uf(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, uf("selectionchange", !1, e));
    }
  }
  function Th(t, e, l, a) {
    switch (m0(e)) {
      case 2:
        var n = Dg;
        break;
      case 8:
        n = wg;
        break;
      default:
        n = Nf;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !mc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function sf(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var r = i.tag;
              if ((r === 3 || r === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; s !== null; ) {
            if (i = ua(s), i === null) return;
            if (r = i.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = u = i;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    To(function() {
      var b = u, A = dc(l), D = [];
      t: {
        var p = Po.get(t);
        if (p !== void 0) {
          var T = wu, G = t;
          switch (t) {
            case "keypress":
              if (Cu(l) === 0) break t;
            case "keydown":
            case "keyup":
              T = Em;
              break;
            case "focusin":
              G = "focus", T = vc;
              break;
            case "focusout":
              G = "blur", T = vc;
              break;
            case "beforeblur":
            case "afterblur":
              T = vc;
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
              T = _o;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = dm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = Mm;
              break;
            case Wo:
            case $o:
            case Fo:
              T = gm;
              break;
            case Io:
              T = Cm;
              break;
            case "scroll":
            case "scrollend":
              T = om;
              break;
            case "wheel":
              T = wm;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = pm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Oo;
              break;
            case "submit":
              T = Nm;
              break;
            case "toggle":
            case "beforetoggle":
              T = Hm;
          }
          var K = (e & 4) !== 0, st = !K && (t === "scroll" || t === "scrollend"), v = K ? p !== null ? p + "Capture" : null : p;
          K = [];
          for (var g = b, z; g !== null; ) {
            var C = g;
            if (z = C.stateNode, C = C.tag, C !== 5 && C !== 26 && C !== 27 || z === null || v === null || (C = _n(g, v), C != null && K.push(
              cu(g, C, z)
            )), st) break;
            g = g.return;
          }
          0 < K.length && (p = new T(
            p,
            G,
            null,
            l,
            A
          ), D.push({ event: p, listeners: K }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (T = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", T && l !== rc && (G = l.relatedTarget || l.fromElement) && (ua(G) || G[Oa]))
            break t;
          (p || T) && (G = A.window === A ? A : (T = A.ownerDocument) ? T.defaultView || T.parentWindow : window, p ? (T = l.relatedTarget || l.toElement, p = b, T = T ? ua(T) : null, T !== null && (st = j(T), K = T.tag, T !== st || K !== 5 && K !== 27 && K !== 6) && (T = null)) : (p = null, T = b), p !== T && (K = _o, C = "onMouseLeave", v = "onMouseEnter", g = "mouse", (t === "pointerout" || t === "pointerover") && (K = Oo, C = "onPointerLeave", v = "onPointerEnter", g = "pointer"), st = p == null ? G : Nn(p), z = T == null ? G : Nn(T), G = new K(
            C,
            g + "leave",
            p,
            l,
            A
          ), G.target = st, G.relatedTarget = z, C = null, ua(A) === b && (K = new K(
            v,
            g + "enter",
            T,
            l,
            A
          ), K.target = z, K.relatedTarget = st, C = K), st = C, K = p && T ? it(
            p,
            T,
            G1
          ) : null, p !== null && Ah(
            D,
            G,
            p,
            K,
            !1
          ), T !== null && st !== null && Ah(
            D,
            st,
            T,
            K,
            !0
          )));
        }
        t: {
          if (p = b ? Nn(b) : window, T = p.nodeName && p.nodeName.toLowerCase(), T === "select" || T === "input" && p.type === "file")
            var k = Bo;
          else if (Ro(p))
            if (Yo)
              k = Qm;
            else {
              k = Vm;
              var mt = Zm;
            }
          else
            T = p.nodeName, !T || T.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? b && oc(b.elementType) && (k = Bo) : k = Xm;
          if (k && (k = k(t, b))) {
            Lo(
              D,
              k,
              l,
              A
            );
            break t;
          }
          mt && mt(t, p, b);
        }
        switch (mt = b ? Nn(b) : window, t) {
          case "focusin":
            (Ro(mt) || mt.contentEditable === "true") && (Ya = mt, Tc = b, Rn = null);
            break;
          case "focusout":
            Rn = Tc = Ya = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, Ko(D, l, A);
            break;
          case "selectionchange":
            if (Km) break;
          case "keydown":
          case "keyup":
            Ko(D, l, A);
        }
        var F;
        if (xc)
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
          Ba ? Uo(t, l) && (tt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (tt = "onCompositionStart");
        tt && (Co && l.locale !== "ko" && (Ba || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && Ba && (F = Ao()) : (Cl = A, gc = "value" in Cl ? Cl.value : Cl.textContent, Ba = !0)), mt = Hi(b, tt), 0 < mt.length && (tt = new Mo(
          tt,
          t,
          null,
          l,
          A
        ), D.push({ event: tt, listeners: mt }), F ? tt.data = F : (F = Ho(l), F !== null && (tt.data = F)))), (F = Lm ? Bm(t, l) : Ym(t, l)) && (tt = Hi(b, "onBeforeInput"), 0 < tt.length && (mt = new Mo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          A
        ), D.push({
          event: mt,
          listeners: tt
        }), mt.data = F)), L1(
          D,
          t,
          b,
          l,
          A
        );
      }
      Eh(D, e);
    });
  }
  function cu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Hi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = _n(t, l), n != null && a.unshift(
        cu(t, n, u)
      ), n = _n(t, e), n != null && a.push(
        cu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function G1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Ah(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var s = l, r = s.alternate, b = s.stateNode;
      if (s = s.tag, r !== null && r === a) break;
      s !== 5 && s !== 26 && s !== 27 || b === null || (r = b, n ? (b = _n(l, u), b != null && i.unshift(
        cu(l, b, r)
      )) : n || (b = _n(l, u), b != null && i.push(
        cu(l, b, r)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var Z1 = /\r\n?/g, V1 = /\u0000|\uFFFD/g;
  function Nh(t) {
    return (typeof t == "string" ? t : "" + t).replace(Z1, `
`).replace(V1, "");
  }
  function _h(t, e) {
    return e = Nh(e), Nh(t) === e;
  }
  function Ot(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ha(t, "" + a);
        else return;
        break;
      case "className":
        _u(t, "class", a);
        break;
      case "tabIndex":
        _u(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _u(t, l, a);
        break;
      case "style":
        zo(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          _u(t, "data", a);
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
        a = Mu(a), t.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ot(t, e, "name", n.name, n, null), Ot(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ot(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ot(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ot(t, e, "encType", n.encType, n, null), Ot(t, e, "method", n.method, n, null), Ot(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Mu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = el);
        return;
      case "onScroll":
        a != null && rt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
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
        l = Mu(a), t.setAttributeNS(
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
        rt("beforetoggle", t), rt("toggle", t), Nu(t, "popover", a);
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
          l = sm.get(l) || l, Nu(t, l, a);
        else return;
    }
    zt = !0;
  }
  function ff(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        zo(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ha(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && rt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = el);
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
        if (!ho.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[be] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            zt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Nu(t, l, a);
          }
        return;
    }
    zt = !0;
  }
  function fe(t, e, l) {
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
        rt("error", t), rt("load", t);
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
                  throw Error(o(137, e));
                default:
                  Ot(t, e, u, i, l, null);
              }
          }
        n && Ot(t, e, "srcSet", l.srcSet, l, null), a && Ot(t, e, "src", l.src, l, null);
        return;
      case "input":
        rt("invalid", t);
        var s = u = i = n = null, r = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var A = l[a];
            if (A != null)
              switch (a) {
                case "name":
                  n = A;
                  break;
                case "type":
                  i = A;
                  break;
                case "checked":
                  r = A;
                  break;
                case "defaultChecked":
                  b = A;
                  break;
                case "value":
                  u = A;
                  break;
                case "defaultValue":
                  s = A;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (A != null)
                    throw Error(o(137, e));
                  break;
                default:
                  Ot(t, e, a, A, l, null);
              }
          }
        bo(
          t,
          u,
          s,
          r,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        rt("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                i = s;
                break;
              case "multiple":
                a = s;
              default:
                Ot(t, e, n, s, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ua(t, !!a, e, !1) : l != null && Ua(t, !!a, l, !0);
        return;
      case "textarea":
        rt("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (s = l[i], s != null))
            switch (i) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                Ot(t, e, i, s, l, null);
            }
        So(t, a, n, u);
        return;
      case "option":
        for (r in l)
          if (l.hasOwnProperty(r) && (a = l[r], a != null))
            switch (r) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ot(t, e, r, a, l, null);
            }
        return;
      case "dialog":
        rt("beforetoggle", t), rt("toggle", t), rt("cancel", t), rt("close", t);
        break;
      case "iframe":
      case "object":
        rt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < iu.length; a++)
          rt(iu[a], t);
        break;
      case "image":
        rt("error", t), rt("load", t);
        break;
      case "details":
        rt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        rt("error", t), rt("load", t);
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
                throw Error(o(137, e));
              default:
                Ot(t, e, b, a, l, null);
            }
        return;
      default:
        if (oc(e)) {
          for (A in l)
            l.hasOwnProperty(A) && (a = l[A], a !== void 0 && ff(
              t,
              e,
              A,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Ot(t, e, s, a, l, null));
  }
  var X1 = {};
  function Q1(t, e, l, a) {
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
        var n = null, u = null, i = null, s = null, r = null, b = null, A = null;
        for (T in l) {
          var D = l[T];
          if (l.hasOwnProperty(T) && D != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = D;
              default:
                a.hasOwnProperty(T) || Ot(t, e, T, null, a, D);
            }
        }
        for (var p in a) {
          var T = a[p];
          if (D = l[p], a.hasOwnProperty(p) && (T != null || D != null))
            switch (p) {
              case "type":
                T !== D && (zt = !0), u = T;
                break;
              case "name":
                T !== D && (zt = !0), n = T;
                break;
              case "checked":
                T !== D && (zt = !0), b = T;
                break;
              case "defaultChecked":
                T !== D && (zt = !0), A = T;
                break;
              case "value":
                T !== D && (zt = !0), i = T;
                break;
              case "defaultValue":
                T !== D && (zt = !0), s = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(o(137, e));
                break;
              default:
                T !== D && Ot(
                  t,
                  e,
                  p,
                  T,
                  a,
                  D
                );
            }
        }
        sc(
          t,
          i,
          s,
          r,
          b,
          A,
          u,
          n
        );
        return;
      case "select":
        T = i = s = p = null;
        for (u in l)
          if (r = l[u], l.hasOwnProperty(u) && r != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                T = r;
              default:
                a.hasOwnProperty(u) || Ot(
                  t,
                  e,
                  u,
                  null,
                  a,
                  r
                );
            }
        for (n in a)
          if (u = a[n], r = l[n], a.hasOwnProperty(n) && (u != null || r != null))
            switch (n) {
              case "value":
                u !== r && (zt = !0), p = u;
                break;
              case "defaultValue":
                u !== r && (zt = !0), s = u;
                break;
              case "multiple":
                u !== r && (zt = !0), i = u;
              default:
                u !== r && Ot(
                  t,
                  e,
                  n,
                  u,
                  a,
                  r
                );
            }
        e = s, l = i, a = T, p != null ? Ua(t, !!l, p, !1) : !!a != !!l && (e != null ? Ua(t, !!l, e, !0) : Ua(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = p = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ot(t, e, s, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (zt = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (zt = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && Ot(t, e, i, n, a, u);
            }
        xo(t, p, T);
        return;
      case "option":
        for (var G in l)
          if (p = l[G], l.hasOwnProperty(G) && p != null && !a.hasOwnProperty(G))
            switch (G) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ot(
                  t,
                  e,
                  G,
                  null,
                  a,
                  p
                );
            }
        for (r in a)
          if (p = a[r], T = l[r], a.hasOwnProperty(r) && p !== T && (p != null || T != null))
            switch (r) {
              case "selected":
                p !== T && (zt = !0), t.selected = p && typeof p != "function" && typeof p != "symbol";
                break;
              default:
                Ot(
                  t,
                  e,
                  r,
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
          p = l[K], l.hasOwnProperty(K) && p != null && !a.hasOwnProperty(K) && Ot(t, e, K, null, a, p);
        for (b in a)
          if (p = a[b], T = l[b], a.hasOwnProperty(b) && p !== T && (p != null || T != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(o(137, e));
                break;
              default:
                Ot(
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
        if (oc(e)) {
          for (var st in l)
            p = l[st], l.hasOwnProperty(st) && p !== void 0 && !a.hasOwnProperty(st) && ff(
              t,
              e,
              st,
              void 0,
              a,
              p
            );
          for (A in a)
            p = a[A], T = l[A], !a.hasOwnProperty(A) || p === T || p === void 0 && T === void 0 || ff(
              t,
              e,
              A,
              p,
              a,
              T
            );
          return;
        }
    }
    for (var v in l)
      p = l[v], l.hasOwnProperty(v) && p != null && !a.hasOwnProperty(v) && Ot(t, e, v, null, a, p);
    for (D in a)
      p = a[D], T = l[D], !a.hasOwnProperty(D) || p === T || p == null && T == null || Ot(t, e, D, p, a, T);
  }
  function Mh(t) {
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
  function k1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, s = n.duration;
        if (u && s && Mh(i)) {
          for (i = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], b = r.startTime;
            if (b > s) break;
            var A = r.transferSize, D = r.initiatorType;
            A && Mh(D) && (r = r.responseEnd, i += A * (r < s ? 1 : (s - b) / (r - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var of = null, rf = null;
  function su(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Oh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ch(t, e) {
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
  function Dh(t, e, l, a) {
    return l = su(
      l
    ).createElement(t), l[ne] = a, l[be] = e, fe(l, t, e), Pt(l), l;
  }
  function df(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var hf = null;
  function K1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === hf ? !1 : (hf = t, !0) : (hf = null, !1);
  }
  var mf = typeof setTimeout == "function" ? setTimeout : void 0, J1 = typeof clearTimeout == "function" ? clearTimeout : void 0, wh = typeof Promise == "function" ? Promise : void 0, Uh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : mf, W1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof wh < "u" ? function(t) {
    return wh.resolve(null).then(t).catch($1);
  } : mf;
  function $1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Hh(t, e) {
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
          jf(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, jf(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, s = u.nodeName;
            u[An] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && jf(t.ownerDocument.body);
      l = n;
    } while (l);
    bn(e);
  }
  function Rh(t, e) {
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
  function Lh(t, e, l) {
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
  function Bh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function F1(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function gf(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return F1(e, l, t);
  }
  function I1(t) {
    return t.documentElement.clientHeight;
  }
  function P1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function tg(t, e, l, a, n, u, i, s, r) {
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var A = b.startViewTransition({
        update: function() {
          var p = b.defaultView, T = p.navigation && p.navigation.transition, G = b.fonts.status;
          a();
          var K = [];
          if (G === "loaded" && (I1(b), b.fonts.status === "loading" && K.push(b.fonts.ready)), G = K.length, t !== null)
            for (var st = t.suspenseyImages, v = 0, g = 0; g < st.length; g++) {
              var z = st[g];
              if (!z.complete) {
                var C = z.getBoundingClientRect();
                if (0 < C.bottom && 0 < C.right && C.top < p.innerHeight && C.left < p.innerWidth) {
                  if (v += u0(z), v > Bi) {
                    K.length = G;
                    break;
                  }
                  z = new Promise(
                    P1.bind(z)
                  ), K.push(z);
                }
              }
            }
          if (0 < K.length)
            return p = Promise.race([
              Promise.all(K),
              new Promise(function(k) {
                return setTimeout(k, 500);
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
      b.__reactViewTransition = A;
      var D = [];
      return A.ready.then(
        function() {
          for (var p = b.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < p.length; T++) {
            var G = p[T], K = G.effect, st = K.pseudoElement;
            if (st != null && st.startsWith("::view-transition")) {
              D.push(G), G = K.getKeyframes();
              for (var v = st = void 0, g = !0, z = 0; z < G.length; z++) {
                var C = G[z], k = C.width;
                if (st === void 0) st = k;
                else if (st !== k) {
                  g = !1;
                  break;
                }
                if (k = C.height, v === void 0) v = k;
                else if (v !== k) {
                  g = !1;
                  break;
                }
                delete C.width, delete C.height, C.transform === "none" && delete C.transform;
              }
              g && st !== void 0 && v !== void 0 && (K.setKeyframes(G), g = getComputedStyle(
                K.target,
                K.pseudoElement
              ), g.width !== st || g.height !== v) && (g = G[0], g.width = st, g.height = v, g = G[G.length - 1], g.width = st, g.height = v, K.setKeyframes(G));
            }
          }
          i();
        },
        function(p) {
          b.__reactViewTransition === A && (b.__reactViewTransition = null);
          try {
            if (typeof p == "object" && p !== null)
              switch (p.name) {
                case "InvalidStateError":
                  (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null);
              }
            p !== null && r(p);
          } finally {
            a(), n(), i();
          }
        }
      ), A.finished.finally(function() {
        for (var p = 0; p < D.length; p++)
          D[p].cancel();
        b.__reactViewTransition === A && (b.__reactViewTransition = null), s();
      }), A;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Aa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Aa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : et({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Aa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Aa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Yh(t) {
    return {
      name: t,
      group: new Aa("group", t),
      imagePair: new Aa("image-pair", t),
      old: new Aa("old", t),
      new: new Aa("new", t)
    };
  }
  function Re(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Re.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Gh(u, t, e, l) === -1) {
        var i = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(r) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, r) : e.handleEvent(r);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          eg,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function eg(t, e, l, a) {
    return I(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Re.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Gh(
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
        lg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function lg(t, e, l, a) {
    return I(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function hn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function qh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Gh(t, e, l, a) {
    if (t.length === 0) return -1;
    a = qh(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && qh(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Re.prototype.dispatchEvent = function(t) {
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
  }, Re.prototype.focus = function(t) {
    x(
      this._fragmentFiber.child,
      !0,
      Zh,
      t,
      void 0,
      void 0
    );
  };
  function Zh(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), mg(t, e));
  }
  Re.prototype.focusLast = function(t) {
    var e = [];
    x(
      this._fragmentFiber.child,
      !0,
      yf,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Zh(e[l], t); l--) ;
  };
  function yf(t, e) {
    return e.push(t), !1;
  }
  Re.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = I(t), t = su(t).activeElement, t !== null && x(
      this._fragmentFiber.child,
      !1,
      ag,
      t,
      void 0,
      void 0
    ));
  };
  function ag(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), x(
      this._fragmentFiber.child,
      !1,
      ng,
      t,
      void 0,
      void 0
    );
  };
  function ng(t, e) {
    return t.tag === 6 || (t = I(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), x(
        this._fragmentFiber.child,
        !1,
        ug,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < tl.length; l++) {
        var a = tl[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : tl[e++] = a;
      }
      tl.length = e;
    }
  };
  function ug(t, e) {
    return t.tag === 6 || (t = I(t), e.unobserve(t)), !1;
  }
  var tl = [], pf = !1;
  function ig(t, e, l) {
    tl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), pf || (pf = !0, gg(function() {
      pf = !1;
      var a = tl;
      tl = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Re.prototype.getClientRects = function() {
    var t = [];
    return x(
      this._fragmentFiber.child,
      !1,
      cg,
      t,
      void 0,
      void 0
    ), t;
  };
  function cg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = I(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Re.prototype.getRootNode = function(t) {
    var e = B(
      this._fragmentFiber
    );
    return e === null ? this : I(e).getRootNode(t);
  }, Re.prototype.compareDocumentPosition = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      yf,
      l,
      void 0,
      void 0
    );
    var a = I(e);
    if (l.length === 0) {
      if (l = a, lt(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = St(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = I(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = I(l[0]), n = I(l[l.length - 1]);
    var u = lt(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), r = i & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || r || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || sg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function sg(t, e, l, a, n) {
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
      wt
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Et,
      u,
      l
    ), u = ut, ut = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = it(
      a,
      u,
      wt
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Ct,
      u,
      a
    ), u = ut, At = ut = null, e = u !== null)), e) : !1;
  }
  function Vh(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Re.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    x(
      this._fragmentFiber.child,
      !1,
      yf,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = St(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = I(a), Vh(t, l);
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
      n.tag === 6 ? (n = I(n), Vh(n, l)) : I(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function fg(t, e) {
    return t = I(t), Xh(t, e), !1;
  }
  function Xh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Qh(t, e) {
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
      for (var i = 0, s = 0; s < tl.length; s++) {
        var r = tl[s];
        (r.fragmentInstance !== e || r.observer !== u || r.instance !== t) && (tl[i++] = r);
      }
      tl.length = i, u.observe(t);
    }), Xh(t, e));
  }
  function og(t, e) {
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
      typeof u.rootMargin == "string" ? ig(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function vf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vf(l), Au(l);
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
  function rg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[An])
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
  function dg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function kh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function bf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function xf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function hg(t, e) {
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
  var Sf = null;
  function Kh(t) {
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
  function Jh(t) {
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
  function mg(t, e) {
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
  function gg(t) {
    Uh(function() {
      Uh(function(e) {
        return t(e);
      });
    });
  }
  function Wh(t, e, l) {
    switch (e = su(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function $h(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ot(t, e, a, null, X1, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === el && (t.onclick = null), Au(t);
  }
  function jf(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Au(t);
  }
  var ke = /* @__PURE__ */ new Map(), Fh = /* @__PURE__ */ new Set();
  function fu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Al = at.d;
  at.d = {
    f: yg,
    r: pg,
    D: vg,
    C: bg,
    L: xg,
    m: Sg,
    X: zg,
    S: jg,
    M: Eg
  };
  function yg() {
    var t = Al.f(), e = Mi();
    return t || e;
  }
  function pg(t) {
    var e = Ca(t);
    e !== null && e.tag === 5 && e.type === "form" ? Pr(e) : Al.r(t);
  }
  var mn = typeof document > "u" ? null : document;
  function Ih(t, e, l) {
    var a = mn;
    if (a && typeof e == "string" && e) {
      var n = Be(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Fh.has(n) || (Fh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), fe(e, "link", t), Pt(e), a.head.appendChild(e)));
    }
  }
  function vg(t) {
    Al.D(t), Ih("dns-prefetch", t, null);
  }
  function bg(t, e) {
    Al.C(t, e), Ih("preconnect", t, e);
  }
  function xg(t, e, l) {
    Al.L(t, e, l);
    var a = mn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Be(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Be(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Be(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Be(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = gn(t);
          break;
        case "script":
          u = yn(t);
      }
      if (!(ke.has(u) || (t = et(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), ke.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(ou(u)) || e === "script" && a.querySelector(ru(u))))) {
        var i = a.createElement("link");
        fe(i, "link", t), e === "style" && (i[Tu] = !0, i.onload = i.onerror = function() {
          oo(i);
        }), Pt(i), a.head.appendChild(i);
      }
    }
  }
  function Sg(t, e) {
    Al.m(t, e);
    var l = mn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Be(a) + '"][href="' + Be(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = yn(t);
      }
      if (!ke.has(u) && (t = et({ rel: "modulepreload", href: t }, e), ke.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ru(u)))
              return;
        }
        a = l.createElement("link"), fe(a, "link", t), Pt(a), l.head.appendChild(a);
      }
    }
  }
  function jg(t, e, l) {
    Al.S(t, e, l);
    var a = mn;
    if (a && t) {
      var n = Da(a).hoistableStyles, u = gn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = a.querySelector(
          ou(u)
        ))
          s.loading = 5;
        else {
          t = et(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = ke.get(u)) && zf(t, l);
          var r = i = a.createElement("link");
          Pt(r), fe(r, "link", t), r._p = new Promise(function(b, A) {
            r.onload = b, r.onerror = A;
          }), r.addEventListener("load", function() {
            s.loading |= 1;
          }), r.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Ri(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: s
        }, n.set(u, i);
      }
    }
  }
  function zg(t, e) {
    Al.X(t, e);
    var l = mn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ru(n)), u || (t = et({ src: t, async: !0 }, e), (e = ke.get(n)) && Ef(t, e), u = l.createElement("script"), Pt(u), fe(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Eg(t, e) {
    Al.M(t, e);
    var l = mn;
    if (l && t) {
      var a = Da(l).hoistableScripts, n = yn(t), u = a.get(n);
      u || (u = l.querySelector(ru(n)), u || (t = et({ src: t, async: !0, type: "module" }, e), (e = ke.get(n)) && Ef(t, e), u = l.createElement("script"), Pt(u), fe(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ph(t, e, l, a) {
    var n = (n = pt.current) ? fu(n) : null;
    if (!n) throw Error(o(446));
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
            ou(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = ke.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ke.set(t, u)), Tg(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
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
        throw Error(o(444, t));
    }
  }
  function gn(t) {
    return 'href="' + Be(t) + '"';
  }
  function ou(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function t0(t) {
    return et({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Tg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Tu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Tu] = !0, e.onload = e.onerror = oo.bind(null, e), fe(e, "link", l), Pt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function yn(t) {
    return '[src="' + Be(t) + '"]';
  }
  function ru(t) {
    return "script[async]" + t;
  }
  function e0(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Be(l.href) + '"]'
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
          ), Pt(a), fe(a, "style", n), Ri(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var u = t.querySelector(
            ou(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Pt(u), u;
          a = t0(l), (n = ke.get(n)) && zf(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var i = u;
          return i._p = new Promise(function(s, r) {
            i.onload = s, i.onerror = r;
          }), fe(u, "link", a), e.state.loading |= 4, Ri(u, l.precedence, t), e.instance = u;
        case "script":
          return u = yn(l.src), (n = t.querySelector(
            ru(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = ke.get(u)) && (a = et({}, l), Ef(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), fe(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Ri(a, l.precedence, t));
    return e.instance;
  }
  function Ri(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var s = a[i];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function zf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ef(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Li = null;
  function l0(t, e, l) {
    if (Li === null) {
      var a = /* @__PURE__ */ new Map(), n = Li = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Li, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[An] || u[ne] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var s = a.get(i);
        s ? s.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Tf(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ag(t, e, l) {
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
  function a0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function n0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function u0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function i0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += u0(e), t.suspenseyImages.push(e)), t = Mg.bind(t), e.decode().then(t, t));
  }
  function Ng(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), u = e.querySelector(
          ou(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = du.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = t0(a), (n = ke.get(n)) && zf(a, n), u = u.createElement("link"), Pt(u);
        var i = u;
        i._p = new Promise(function(s, r) {
          i.onload = s, i.onerror = r;
        }), fe(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = du.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Bi = 0;
  function _g(t, e) {
    return t.stylesheets && t.count === 0 && qi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && qi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bi === 0 && (Bi = 62500 * k1());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Bi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function c0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) qi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function du() {
    this.count--, c0(this);
  }
  function Mg() {
    this.imgCount--, c0(this);
  }
  var Yi = null;
  function qi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yi = /* @__PURE__ */ new Map(), e.forEach(Og, t), Yi = null, du.call(t));
  }
  function Og(t, e) {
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
    $$typeof: X,
    Provider: null,
    Consumer: null,
    _currentValue: Je,
    _currentValue2: Je,
    _threadCount: 0
  };
  function Cg(t, e, l, a, n, u, i, s, r) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = nc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = nc(0), this.hiddenUpdates = nc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function s0(t, e, l, a, n, u, i, s, r, b, A, D) {
    return t = new Cg(
      t,
      e,
      l,
      i,
      r,
      b,
      A,
      D,
      s
    ), e = 1, u === !0 && (e |= 24), u = xe(3, null, null, e), t.current = u, u.stateNode = t, e = Yc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Vc(u), t;
  }
  function f0(t) {
    return t ? (t = Za, t) : Za;
  }
  function o0(t, e, l, a, n, u) {
    n = f0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = ql(t, a, e), l !== null && (Ee(l, t, e), Vn(l, t, e));
  }
  function r0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Af(t, e) {
    r0(t, e), (t = t.alternate) && r0(t, e);
  }
  function d0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fa(t, 67108864);
      e !== null && Ee(e, t, 67108864), Af(t, 67108864);
    }
  }
  function h0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = He();
      e = uc(e);
      var l = fa(t, e);
      l !== null && Ee(l, t, e), Af(t, e);
    }
  }
  var vn = !0;
  function Dg(t, e, l, a) {
    var n = J.T;
    J.T = null;
    var u = at.p;
    try {
      at.p = 2, Nf(t, e, l, a);
    } finally {
      at.p = u, J.T = n;
    }
  }
  function wg(t, e, l, a) {
    var n = J.T;
    J.T = null;
    var u = at.p;
    try {
      at.p = 8, Nf(t, e, l, a);
    } finally {
      at.p = u, J.T = n;
    }
  }
  function Nf(t, e, l, a) {
    if (vn) {
      var n = _f(a);
      if (n === null)
        sf(
          t,
          e,
          a,
          Gi,
          l
        ), g0(t, a);
      else if (Hg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (g0(t, a), e & 4 && -1 < Ug.indexOf(t)) {
        for (; n !== null; ) {
          var u = Ca(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = na(u.pendingLanes);
                  if (i !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                      var r = 1 << 31 - _e(i);
                      s.entanglements[1] |= r, i &= ~r;
                    }
                    rl(u), (Tt & 6) === 0 && (Ai = Ae() + 500, uu(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = fa(u, 2), s !== null && Ee(s, u, 2), Mi(), Af(u, 2);
            }
          if (u = _f(a), u === null && sf(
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
        sf(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function _f(t) {
    return t = dc(t), Mf(t);
  }
  var Gi = null;
  function Mf(t) {
    if (Gi = null, t = ua(t), t !== null) {
      var e = j(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = H(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = N(e), t !== null) return t;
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
  function m0(t) {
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
        switch (k0()) {
          case If:
            return 2;
          case Pf:
            return 8;
          case xu:
          case K0:
            return 32;
          case to:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Of = !1, Il = null, Pl = null, ta = null, hu = /* @__PURE__ */ new Map(), mu = /* @__PURE__ */ new Map(), ea = [], Ug = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function g0(t, e) {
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
    }, e !== null && (e = Ca(e), e !== null && d0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Hg(t, e, l, a, n) {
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
  function y0(t) {
    var e = ua(t.target);
    if (e !== null) {
      var l = j(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = H(l), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              h0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = N(l), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              h0(l);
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
  function Zi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = _f(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        rc = a, l.target.dispatchEvent(a), rc = null;
      } else
        return e = Ca(l), e !== null && d0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function p0(t, e, l) {
    Zi(t) && l.delete(e);
  }
  function Rg() {
    Of = !1, Il !== null && Zi(Il) && (Il = null), Pl !== null && Zi(Pl) && (Pl = null), ta !== null && Zi(ta) && (ta = null), hu.forEach(p0), mu.forEach(p0);
  }
  function Vi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Of || (Of = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Rg
    )));
  }
  var Xi = null;
  function v0(t) {
    Xi !== t && (Xi = t, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Xi === t && (Xi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Mf(a || l) === null)
              continue;
            break;
          }
          var u = Ca(l);
          u !== null && (t.splice(e, 3), e -= 3, os(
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
    function e(r) {
      return Vi(r, t);
    }
    Il !== null && Vi(Il, t), Pl !== null && Vi(Pl, t), ta !== null && Vi(ta, t), hu.forEach(e), mu.forEach(e);
    for (var l = 0; l < ea.length; l++) {
      var a = ea[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (l = ea[0], l.blockedOn === null); )
      y0(l), l.blockedOn === null && ea.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[be] || null;
        if (typeof u == "function")
          i || v0(l);
        else if (i) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[be] || null)
              s = i.formAction;
            else if (Mf(n) !== null) continue;
          } else s = i.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), v0(l);
        }
      }
  }
  function b0() {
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
  function Cf(t) {
    this._internalRoot = t;
  }
  Qi.prototype.render = Cf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = He();
    o0(l, a, t, e, null, null);
  }, Qi.prototype.unmount = Cf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      o0(t.current, 2, null, t, null, null), Mi(), e[Oa] = null;
    }
  };
  function Qi(t) {
    this._internalRoot = t;
  }
  Qi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = io();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ea.length && e !== 0 && e < ea[l].priority; l++) ;
      ea.splice(l, 0, t), l === 0 && y0(t);
    }
  };
  var x0 = m.version;
  if (x0 !== "19.3.1")
    throw Error(
      o(
        527,
        x0,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = q(e), t = t !== null ? w(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Lg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ki = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ki.isDisabled && ki.supportsFiber)
      try {
        zn = ki.inject(
          Lg
        ), Ne = ki;
      } catch {
      }
  }
  return pu.createRoot = function(t, e) {
    if (!h(t)) throw Error(o(299));
    var l = !1, a = "", n = fd, u = od, i = rd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = s0(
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
      b0
    ), t[Oa] = e.current, cf(t), new Cf(e);
  }, pu.hydrateRoot = function(t, e, l) {
    if (!h(t)) throw Error(o(299));
    var a = !1, n = "", u = fd, i = od, s = rd, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), e = s0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      r,
      u,
      i,
      s,
      b0
    ), e.context = f0(null), l = e.current, a = He(), a = uc(a), n = Yl(a), n.callback = null, ql(l, n, a), l = a, e.current.lanes = l, Tn(e, l), rl(e), t[Oa] = e.current, cf(t), new Qi(e);
  }, pu.version = "19.3.1", pu;
}
var O0;
function $g() {
  if (O0) return Uf.exports;
  O0 = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (m) {
        console.error(m);
      }
  }
  return f(), Uf.exports = Wg(), Uf.exports;
}
var Fg = $g();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ig = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), R0 = (...f) => f.filter((m, S, o) => !!m && m.trim() !== "" && o.indexOf(m) === S).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Pg = {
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
const ty = qt.forwardRef(
  ({
    color: f = "currentColor",
    size: m = 24,
    strokeWidth: S = 2,
    absoluteStrokeWidth: o,
    className: h = "",
    children: j,
    iconNode: H,
    ...N
  }, _) => qt.createElement(
    "svg",
    {
      ref: _,
      ...Pg,
      width: m,
      height: m,
      stroke: f,
      strokeWidth: o ? Number(S) * 24 / Number(m) : S,
      className: R0("lucide", h),
      ...N
    },
    [
      ...H.map(([q, w]) => qt.createElement(q, w)),
      ...Array.isArray(j) ? j : [j]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nl = (f, m) => {
  const S = qt.forwardRef(
    ({ className: o, ...h }, j) => qt.createElement(ty, {
      ref: j,
      iconNode: m,
      className: R0(`lucide-${Ig(f)}`, o),
      ...h
    })
  );
  return S.displayName = `${f}`, S;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ey = Nl("Activity", [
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
const ly = Nl("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = Nl("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ny = Nl("GitBranch", [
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
const uy = Nl("Pencil", [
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
const iy = Nl("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cy = Nl("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L0 = Nl("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sy = Nl("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), Xf = (f, m) => {
  var o, h;
  const S = (o = f == null ? void 0 : f.states) == null ? void 0 : o[m];
  return !S || ["unavailable", "unknown"].includes(S.state) ? "–" : S.state + ((h = S.attributes) != null && h.unit_of_measurement ? " " + S.attributes.unit_of_measurement : "");
};
function fy({ data: f, unit: m }) {
  const S = f.map((w) => ({ t: Date.parse(w.last_changed || w.last_updated || ""), v: Number(w.state) })).filter((w) => Number.isFinite(w.t) && Number.isFinite(w.v));
  if (S.length < 2) return /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let o = Math.min(...S.map((w) => w.v)), h = Math.max(...S.map((w) => w.v));
  o === h && (o -= 1, h += 1);
  const j = S[0].t, H = S[S.length - 1].t, N = (w) => 34 + (w - j) / Math.max(1, H - j) * 462, _ = (w) => 162 - (w - o) / (h - o) * 139, q = S.map((w) => `${N(w.t)},${_(w.v)}`).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ c.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((w) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("line", { x1: "34", y1: 23 + w * 46.3, x2: "496", y2: 23 + w * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ c.jsx("text", { x: "29", y: 27 + w * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (h - (h - o) * w / 3).toFixed(1) })
    ] }, w)),
    /* @__PURE__ */ c.jsx("polygon", { points: `34,162 ${q} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ c.jsx("polyline", { points: q, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(j).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(H).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: m })
  ] }) });
}
function oy({ sensor: f, hass: m, onClose: S }) {
  var lt, St, xt, I;
  const [o, h] = Zt.useState(24), [j, H] = Zt.useState([]), [N, _] = Zt.useState(!1), [q, w] = Zt.useState(""), x = (lt = m == null ? void 0 : m.states) == null ? void 0 : lt[f.entityId], B = ((St = x == null ? void 0 : x.attributes) == null ? void 0 : St.unit_of_measurement) || "";
  return Zt.useEffect(() => {
    let ut = !1;
    return (async () => {
      if (H([]), w(""), !f.entityId) {
        w("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(m != null && m.callApi)) {
        w("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      _(!0);
      try {
        const Et = /* @__PURE__ */ new Date(), Ct = new Date(Et.getTime() - o * 36e5), wt = "history/period/" + encodeURIComponent(Ct.toISOString()) + "?filter_entity_id=" + encodeURIComponent(f.entityId) + "&end_time=" + encodeURIComponent(Et.toISOString()) + "&minimal_response&no_attributes", it = await m.callApi("GET", wt);
        ut || H(Array.isArray(it == null ? void 0 : it[0]) ? it[0] : []);
      } catch (Et) {
        ut || w("Historie konnte nicht geladen werden: " + (Et instanceof Error ? Et.message : "HA Recorder prüfen"));
      } finally {
        ut || _(!1);
      }
    })(), () => {
      ut = !0;
    };
  }, [f.entityId, o, m == null ? void 0 : m.callApi]), /* @__PURE__ */ c.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ut) => {
    ut.target === ut.currentTarget && S();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + f.label, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ c.jsx("h3", { children: f.label || ((xt = x == null ? void 0 : x.attributes) == null ? void 0 : xt.friendly_name) || f.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: S, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(L0, { size: 19 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Xf(m, f.entityId) })
      ] }),
      /* @__PURE__ */ c.jsx(ay, { size: 33 })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(ey, { size: 14 }),
        " ",
        ((I = x == null ? void 0 : x.attributes) == null ? void 0 : I.friendly_name) || f.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(ly, { size: 14 }),
        " ",
        x != null && x.last_changed ? new Date(x.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        /* @__PURE__ */ c.jsx(cy, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ c.jsx("div", { children: [6, 24, 168].map((ut) => /* @__PURE__ */ c.jsx("button", { type: "button", className: o === ut ? "active" : "", onClick: () => h(ut), children: ut === 168 ? "7 Tage" : ut + " h" }, ut)) })
    ] }),
    N ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : q ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: q }) : /* @__PURE__ */ c.jsx(fy, { data: j, unit: B }),
    /* @__PURE__ */ c.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
function ry({ device: f }) {
  const m = (f.houseAddons || []).filter((S) => S.enabled !== !1);
  return /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 360 236", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + f.name, children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-roof-" + f.id, x1: "0", x2: ".8", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#526d78" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#263d4c" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-brick-" + f.id, x1: "0", x2: "1", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#c47759" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#894d43" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-window-" + f.id, x1: "0", x2: ".4", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#f9d99d" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#a8704b" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("path", { d: "M22 177L233 91L351 155L142 227Z", fill: "#213744", stroke: "#41616b", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M38 129L222 62L222 157L38 219Z", fill: "url(#house-brick-" + f.id + ")", stroke: "#b37c68", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M222 62L334 105L334 191L222 157Z", fill: "#8f544b", stroke: "#b77866" }),
    /* @__PURE__ */ c.jsx("path", { d: "M27 130L141 37L231 57L222 71L45 143Z", fill: "url(#house-roof-" + f.id + ")", stroke: "#849ba1", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M141 37L244 53L349 107L231 57Z", fill: "#3c5965", stroke: "#7f99a1", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M222 62L276 38L349 107L334 110Z", fill: "#2b4353", stroke: "#8497a0", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M52 131L225 66M73 113L199 61M92 98L173 55", stroke: "#82949c", opacity: ".27", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M246 57L337 105M232 66L322 113M269 67L326 95", stroke: "#b4c7cc", opacity: ".17", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M95 103L95 73L114 61L134 76L134 88Z", fill: "#2e4655", stroke: "#8095a0" }),
    /* @__PURE__ */ c.jsx("path", { d: "M91 75L113 56L140 73L134 78L113 65L95 81Z", fill: "#516b76", stroke: "#849ba1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M103 80L116 75L116 93L103 98Z", fill: "url(#house-window-" + f.id + ")", stroke: "#263b47", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M120 74L129 78L129 90L120 93Z", fill: "#d9a77b", stroke: "#263b47", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M167 83L167 54L186 45L212 61L212 70Z", fill: "#334d5b", stroke: "#8495a0" }),
    /* @__PURE__ */ c.jsx("path", { d: "M162 56L185 40L218 61L213 65L186 49L168 60Z", fill: "#607984", stroke: "#8ba0a7" }),
    /* @__PURE__ */ c.jsx("path", { d: "M177 61L189 56L189 76L177 81ZM194 59L204 64L204 74L194 78Z", fill: "url(#house-window-" + f.id + ")", stroke: "#243944", strokeWidth: "2" }),
    [[54, 153], [92, 138], [153, 117], [193, 103]].map(([S, o], h) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M" + S + " " + o + "l21 -8v31l-21 8Z", fill: "url(#house-window-" + f.id + ")", stroke: "#263b46", strokeWidth: "3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M" + (S + 10) + " " + (o - 4) + "v31", stroke: "#385462", strokeWidth: "1.5" })
    ] }, h)),
    /* @__PURE__ */ c.jsx("path", { d: "M136 123L149 118V168L136 173Z", fill: "#243845", stroke: "#ba856c", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "145", cy: "145", r: "1.6", fill: "#f3c98d" }),
    /* @__PURE__ */ c.jsx("path", { d: "M238 112L254 118V149L238 143Z M291 131L309 138V163L291 156Z", fill: "url(#house-window-" + f.id + ")", stroke: "#263b46", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M269 145L287 153V180L269 172Z", fill: "url(#house-window-" + f.id + ")", stroke: "#263b46", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M258 79L270 84V100L258 95Z", fill: "#d8a574", stroke: "#233d4c", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M36 220L223 158L334 192", fill: "none", stroke: "#e6b486", strokeOpacity: ".33", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M27 162L77 145L112 155L61 174Z", fill: "#7ea7ab", fillOpacity: ".42", stroke: "#9ebdc2", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M28 163V199M61 174V215M112 155V187M77 145L78 205", stroke: "#667d83", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M44 156L79 167M62 149L96 161", stroke: "#93b4b8", strokeOpacity: ".65" }),
    m.map((S) => /* @__PURE__ */ c.jsx(dy, { a: S }, S.id)),
    /* @__PURE__ */ c.jsx("path", { d: "M142 227L351 155", fill: "none", stroke: "#6b988c", strokeWidth: "1", opacity: ".38" })
  ] });
}
function dy({ a: f }) {
  const m = 36 + f.x * 2.9, S = 38 + f.y * 1.65;
  if (f.kind === "pv") {
    const o = f.cols || 4, h = f.rows || 2, j = 10, H = 13;
    return /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + S + ") skewY(-21)", "aria-label": f.label, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-2", y: "-2", width: o * j + 4, height: h * H + 4, rx: "1", fill: "#172c3c", stroke: "#9cc5d4", strokeWidth: ".8" }),
      Array.from({ length: h * o }, (N, _) => /* @__PURE__ */ c.jsx("rect", { x: _ % o * j + 0.7, y: Math.floor(_ / o) * H + 0.7, width: j - 1.6, height: H - 1.6, fill: "#315c77", stroke: "#6995b0", strokeWidth: ".55" }, _))
    ] });
  }
  return f.kind === "wallbox" ? /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + S + ")", "aria-label": f.label, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-6", y: "-10", width: "13", height: "22", rx: "3", fill: "#253b47", stroke: "#b7c3c5", strokeWidth: "1.4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "0", cy: "-2", r: "3", fill: "#65c6aa" }),
    /* @__PURE__ */ c.jsx("path", { d: "M7 1q8 4 3 15", fill: "none", stroke: "#6f9ca8", strokeWidth: "2" })
  ] }) : f.kind === "klima" ? /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + S + ")", "aria-label": f.label, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-14 -7h28v21h-28Z", fill: "#9ba9ad", stroke: "#d4dfe0", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("circle", { r: "8", cx: "0", cy: "3", fill: "#364b59", stroke: "#667d88", strokeWidth: "2" }),
    Array.from({ length: 4 }, (o, h) => /* @__PURE__ */ c.jsx("path", { d: "M0 -3Q9 -5 5 3L0 3Z", fill: "#a8bdc2", transform: "rotate(" + h * 90 + " 0 3)" }, h))
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + S + ")", "aria-label": f.label, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-9", y: "-15", width: "20", height: "30", rx: "4", fill: "#8298a7", stroke: "#cfdddf", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-6", y: "-12", width: "14", height: "24", rx: "4", fill: "#b46d52", fillOpacity: ".65" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-6 2h14M-6 -4h14", stroke: "#e8b48a", strokeWidth: "1" })
  ] });
}
function Wi({ device: f }) {
  const { width: m, height: S, type: o } = f, h = m / 2, j = Math.min(S * 0.45, 85);
  if (o === "schichtspeicher" || o === "warmwasserspeicher") return null;
  if (o === "wohnhaus") return /* @__PURE__ */ c.jsx(ry, { device: f });
  if (o === "gebaude")
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "2", width: m - 4, height: S - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ c.jsxs("g", { transform: `scale(${m / 360} ${S / 290})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ c.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ c.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: f.name }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (o === "pv_anlage" || o === "solarthermie")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${j - 38})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ c.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ c.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (o === "windkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j - 7})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-6 2L-10 48H10L6 2Z", fill: "#899ba9" }),
      /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: "22", height: "9", rx: "4", fill: "#a5b4be" }),
      /* @__PURE__ */ c.jsxs("g", { fill: "#c6d6df", stroke: "#718fa5", children: [
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L-5 -43Q3 -57 7 -39L4 0Z" }),
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L-37 18Q-53 16 -38 7L0 -4Z" }),
        /* @__PURE__ */ c.jsx("path", { d: "M0 0L33 27Q44 41 30 33L-3 4Z" })
      ] }),
      /* @__PURE__ */ c.jsx("circle", { r: "7", fill: "#e1e9ed" })
    ] });
  if (o === "wasserkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (N, _) => /* @__PURE__ */ c.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${_ * 45} 18 21)` }, _)),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (o === "batteriespeicher" || o === "wechselrichter" || o === "stromzaehler" || o === "wallbox")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 35},${j - 35})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ c.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ c.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ c.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (o === "waermepumpe")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${j - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ c.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ c.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (N, _) => /* @__PURE__ */ c.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${_ * 72} 35 42)` }, _)),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const N = o === "holzvergaser" ? "#e58b52" : o === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 43},${j - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ c.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ c.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: N }),
      /* @__PURE__ */ c.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(o) ? /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j - 5}) scale(${o === "pumpe" ? 0.7 : 0.78})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-51 -8H-27V12H-51M51 -8H27V12H51", fill: "#7e98a9" }),
    /* @__PURE__ */ c.jsx("circle", { r: "31", fill: "#17283c", fillOpacity: ".75", stroke: "#b8d5ea", strokeOpacity: ".44", strokeWidth: "1.8" }),
    /* @__PURE__ */ c.jsx("circle", { r: "23", fill: "#40596c", fillOpacity: ".7", stroke: "#c6e2f1", strokeOpacity: ".25", strokeWidth: "1.5" }),
    o === "pumpe" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-13 -13L17 0L-13 13Z", fill: "#e1eff8", fillOpacity: ".9" }),
      /* @__PURE__ */ c.jsx("circle", { r: "6", fill: "#39556c" })
    ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-20 -17L20 17M20 -17L-20 17", stroke: "#d0dce5", strokeWidth: "5" }),
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#405769" })
    ] }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: "-8", cy: "-9", rx: "12", ry: "6", fill: "#ffffff", fillOpacity: ".12" })
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j - 3})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
const hy = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], my = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], gy = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], yy = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], py = (f) => f.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), _a = [
  ["heat", hy],
  ["hydraulic", my],
  ["electric", gy],
  ["general", yy]
].flatMap(([f, m]) => m.map((S) => ({
  id: S === "Gruppe" ? "gebaude" : py(S),
  label: S,
  kind: f,
  inPort: f === "heat" || f === "hydraulic" ? "thermal" : f === "electric" ? "electric" : void 0,
  outPort: f === "heat" || f === "hydraulic" ? "thermal" : f === "electric" ? "electric" : void 0
}))), B0 = { version: 1, name: "Meine Energieanlage", devices: [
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
function vy(f) {
  if (!f || typeof f != "object") throw Error("Ungültiges Objekt");
  const m = f;
  if (m.version !== 1 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.pipes) || m.devices.length > 1e3 || m.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const S = /* @__PURE__ */ new Set();
  for (const o of m.devices) {
    if (!o || typeof o.id != "string" || S.has(o.id) || !_a.some((h) => h.id === o.type) || typeof o.name != "string" || typeof o.x != "number" || typeof o.y != "number" || !Number.isFinite(o.x) || !Number.isFinite(o.y)) throw Error("Ungültiges Gerät");
    S.add(o.id);
  }
  for (const o of m.pipes) if (!o || !S.has(o.source) || !S.has(o.target) || o.source === o.target || !["thermal", "electric"].includes(o.kind) || o.lineType !== void 0 && !["supply", "return", "electric"].includes(o.lineType) || o.bendX !== void 0 && (!Number.isFinite(o.bendX) || typeof o.bendX != "number")) throw Error("Ungültige Leitung");
  return m;
}
const Jf = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function by(f) {
  const m = _a.find((h) => h.id === f);
  if (!m) return [];
  const S = m.kind === "electric", o = m.kind === "heat" || m.kind === "hydraulic";
  return S ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : o ? f === "schichtspeicher" || f === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function Y0(f, m = 120, S = 100, o) {
  const h = _a.find((_) => _.id === f);
  if (!h) throw Error("Unbekannter Komponententyp");
  const j = f === "schichtspeicher" || f === "warmwasserspeicher", H = f === "gebaude", N = f === "wohnhaus";
  return {
    id: Jf(),
    type: f,
    name: o || h.label,
    x: m,
    y: S,
    width: N ? 440 : H ? 360 : j ? 118 : f === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(f) ? 106 : 140,
    height: N ? 315 : H ? 290 : j ? 190 : f === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(f) ? 77 : 130,
    ports: by(f),
    temperatures: j ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: N ? [] : void 0,
    volumeLiters: j ? 1e3 : void 0
  };
}
function $i(f, m, S) {
  var o;
  return (o = f.devices.find((h) => h.id === m)) == null ? void 0 : o.ports.find((h) => h.id === S);
}
function Ma(f, m) {
  const S = Math.max(0, Math.min(100, m.height)) / 100;
  return m.side === "top" ? { x: f.x + f.width * S, y: f.y } : m.side === "bottom" ? { x: f.x + f.width * S, y: f.y + f.height } : { x: f.x + (m.side === "left" ? 0 : f.width), y: f.y + f.height * S };
}
function q0(f, m) {
  return f.medium !== m.medium ? !1 : f.medium === "thermal" ? f.role === "neutral" || m.role === "neutral" ? !0 : f.role === m.role : !0;
}
function C0(f, m, S, o, h) {
  if (m === o) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const j = $i(f, m, S), H = $i(f, o, h);
  if (!j || !H || !q0(j, H)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const N = f.devices.find((B) => B.id === m), _ = f.devices.find((B) => B.id === o), q = Ma(N, j), w = Ma(_, H), x = (q.x + w.x) / 2;
  return {
    id: Jf(),
    fromId: m,
    fromPort: S,
    toId: o,
    toPort: h,
    medium: j.medium,
    role: j.medium === "electric" ? "neutral" : j.role === "neutral" ? H.role : j.role,
    width: 4,
    waypoints: [{ x, y: q.y }, { x, y: w.y }],
    sensors: []
  };
}
function xy(f) {
  return { ...f, sensors: [...f.sensors, { id: Jf(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Sy(f) {
  const m = f.devices.map((h) => {
    var H;
    const j = Y0(h.type, h.x, h.y, h.name);
    return j.id = h.id, j.entityId = (H = h.bindings) == null ? void 0 : H.primary, h.id === "central" && (j.volumeLiters = 1500), (h.id === "house" || h.id === "eduard") && (j.volumeLiters = 1e3), j;
  }), S = { schema: 2, name: f.name, devices: m, lines: [] }, o = (h) => m.find((j) => j.id === h);
  for (const h of f.pipes) {
    const j = o(h.source), H = o(h.target);
    if (!j || !H) continue;
    const N = h.kind === "electric" ? "electric" : "thermal", _ = j.ports.find((x) => x.medium === N && x.role !== "return" && x.side === "right") || j.ports.find((x) => x.medium === N && x.role !== "return") || j.ports[0], q = H.ports.find((x) => x.medium === N && x.role === (_ == null ? void 0 : _.role) && x.side === "left") || H.ports.find((x) => x.medium === N && x.role === (_ == null ? void 0 : _.role)) || H.ports.find((x) => x.medium === N) || H.ports[0];
    if (!_ || !q) continue;
    const w = {
      id: h.id,
      fromId: j.id,
      fromPort: _.id,
      toId: H.id,
      toPort: q.id,
      medium: N,
      role: N === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    S.lines.push(w);
  }
  return S;
}
const Qf = { schema: 2, name: "Meine Anlage", devices: [], lines: [] }, Ke = (f) => typeof f == "number" && Number.isFinite(f);
function vu(f) {
  if (!f || typeof f != "object") throw Error("Ungültige Anlagenkonfiguration");
  const m = f;
  if (m.schema !== 2 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.lines) || m.devices.length > 400 || m.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const S = /* @__PURE__ */ new Set();
  for (const h of m.devices) {
    if (!h || typeof h.id != "string" || S.has(h.id) || !_a.some((N) => N.id === h.type) || typeof h.name != "string" || !Ke(h.x) || !Ke(h.y) || !Ke(h.width) || !Ke(h.height) || h.width < 60 || h.height < 60 || h.width > 1e3 || h.height > 1e3 || !Array.isArray(h.ports) || !Array.isArray(h.temperatures) || h.ports.length > 30 || h.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (S.add(h.id), h.parentId !== void 0 && typeof h.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (h.views !== void 0 && (!Array.isArray(h.views) || h.views.some((N) => !["overview", "electric", "heat"].includes(N)))) throw Error("Ungültige Seitenzuordnung");
    if (h.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(h.display)) throw Error("Ungültige Sensor-Darstellung");
    if (h.showStatus !== void 0 && typeof h.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (h.houseAddons !== void 0) {
      if (h.type !== "wohnhaus" || !Array.isArray(h.houseAddons) || h.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const N = /* @__PURE__ */ new Set();
      for (const _ of h.houseAddons) {
        if (!_ || typeof _.id != "string" || N.has(_.id) || !["pv", "wallbox", "klima", "speicher"].includes(_.kind) || typeof _.label != "string" || !Ke(_.x) || !Ke(_.y) || _.x < 0 || _.x > 100 || _.y < 0 || _.y > 100 || _.cols !== void 0 && (!Number.isInteger(_.cols) || _.cols < 1 || _.cols > 12) || _.rows !== void 0 && (!Number.isInteger(_.rows) || _.rows < 1 || _.rows > 8) || _.entityId !== void 0 && typeof _.entityId != "string" || _.enabled !== void 0 && typeof _.enabled != "boolean") throw Error("Ungültiges Gebäudeelement");
        N.add(_.id);
      }
    }
    const j = /* @__PURE__ */ new Set();
    for (const N of h.ports) {
      if (!N || typeof N.id != "string" || j.has(N.id) || !Ke(N.height) || N.height < 0 || N.height > 100 || !["left", "right", "top", "bottom"].includes(N.side) || !["thermal", "electric"].includes(N.medium) || !["supply", "return", "neutral"].includes(N.role) || typeof N.label != "string") throw Error("Ungültiger Anschluss");
      j.add(N.id);
    }
    const H = /* @__PURE__ */ new Set();
    for (const N of h.temperatures) {
      if (!N || typeof N.id != "string" || H.has(N.id) || !Ke(N.height) || N.height < 0 || N.height > 100 || typeof N.entityId != "string" || typeof N.label != "string" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display)) throw Error("Ungültiger Temperatursensor");
      H.add(N.id);
    }
  }
  for (const h of m.devices)
    if (h.parentId) {
      const j = m.devices.find((H) => H.id === h.parentId);
      if (!j || j.type !== "gebaude" || j.id === h.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const o = /* @__PURE__ */ new Set();
  for (const h of m.lines) {
    const j = $i(m, h == null ? void 0 : h.fromId, h == null ? void 0 : h.fromPort), H = $i(m, h == null ? void 0 : h.toId, h == null ? void 0 : h.toPort);
    if (!h || typeof h.id != "string" || o.has(h.id) || h.fromId === h.toId || !j || !H || !q0(j, H) || !["thermal", "electric"].includes(h.medium) || h.medium !== j.medium || !["supply", "return", "neutral"].includes(h.role) || !Ke(h.width) || h.width < 1 || h.width > 24 || !Array.isArray(h.waypoints) || h.waypoints.length > 40 || !Array.isArray(h.sensors) || h.sensors.length > 20) throw Error("Ungültige Leitung");
    o.add(h.id);
    for (const N of h.waypoints) if (!Ke(N == null ? void 0 : N.x) || !Ke(N == null ? void 0 : N.y)) throw Error("Ungültiger Wegpunkt");
    for (const N of h.sensors) if (!N || typeof N.id != "string" || !Ke(N.position) || N.position < 0 || N.position > 1 || typeof N.entityId != "string" || typeof N.label != "string" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display)) throw Error("Ungültiger Leitungssensor");
  }
  return m;
}
function jy(f, m) {
  const S = f.devices.find((q) => q.id === m.fromId), o = f.devices.find((q) => q.id === m.toId), h = S == null ? void 0 : S.ports.find((q) => q.id === m.fromPort), j = o == null ? void 0 : o.ports.find((q) => q.id === m.toPort);
  if (!S || !o || !h || !j) return [];
  const H = Ma(S, h), N = Ma(o, j);
  if (m.waypoints.length) return [H, ...m.waypoints, N];
  const _ = (H.x + N.x) / 2;
  return [H, { x: _, y: H.y }, { x: _, y: N.y }, N];
}
function zy(f, m) {
  if (!f.length) return { x: 0, y: 0 };
  const S = f.slice(1).map((j, H) => Math.hypot(j.x - f[H].x, j.y - f[H].y)), o = S.reduce((j, H) => j + H, 0);
  if (o < 1e-3) return f[0];
  let h = o * Math.max(0, Math.min(1, m));
  for (let j = 0; j < S.length; j++) {
    if (h <= S[j]) {
      const H = S[j] ? h / S[j] : 0;
      return { x: f[j].x + (f[j + 1].x - f[j].x) * H, y: f[j].y + (f[j + 1].y - f[j].y) * H };
    }
    h -= S[j];
  }
  return f[f.length - 1];
}
function Sn(f, m) {
  var h;
  const S = m ? (h = f == null ? void 0 : f[m]) == null ? void 0 : h.state : void 0;
  if (!S || S === "unknown" || S === "unavailable") return null;
  const o = Number(S);
  return Number.isFinite(o) ? o : null;
}
function aa(f) {
  return f < 25 ? "#367ac9" : f < 35 ? "#56a2de" : f < 45 ? "#52b7c8" : f < 55 ? "#d6c36b" : f < 65 ? "#e4aa59" : f < 75 ? "#e98652" : "#ce534b";
}
function Wf({ entityId: f, label: m, display: S = "value", hass: o, onOpen: h, insideTank: j = !1 }) {
  var lt, St, xt;
  const [H, N] = Zt.useState([]);
  if (Zt.useEffect(() => {
    const I = o == null ? void 0 : o.callApi;
    if (S !== "chart" || !f || !I) return;
    let ut = !1;
    return (async () => {
      try {
        const Et = /* @__PURE__ */ new Date(), Ct = new Date(Et.getTime() - 6 * 36e5), wt = "history/period/" + encodeURIComponent(Ct.toISOString()) + "?filter_entity_id=" + encodeURIComponent(f) + "&end_time=" + encodeURIComponent(Et.toISOString()) + "&minimal_response&no_attributes", it = await I("GET", wt), et = ((it == null ? void 0 : it[0]) || []).map((Z) => Number(Z.state)).filter(Number.isFinite);
        ut || N(et.filter((Z, jt) => jt % Math.max(1, Math.floor(et.length / 30)) === 0).slice(-32));
      } catch {
        ut || N([]);
      }
    })(), () => {
      ut = !0;
    };
  }, [S, f, o == null ? void 0 : o.callApi]), S === "hidden") return null;
  const _ = (lt = o == null ? void 0 : o.states) == null ? void 0 : lt[f], q = _ && !["unknown", "unavailable"].includes(_.state) ? _.state + (((St = _.attributes) == null ? void 0 : St.unit_of_measurement) || "") : "–", w = Sn(o == null ? void 0 : o.states, f), x = w === null ? "#9fb5c7" : aa(w), B = m || ((xt = _ == null ? void 0 : _.attributes) == null ? void 0 : xt.friendly_name) || f;
  if (S === "dot") return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("circle", { r: j ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ c.jsx("circle", { r: j ? 3 : 5, fill: x })
  ] });
  if (S === "chart") {
    const I = H.length ? Math.min(...H) : 0, ut = H.length ? Math.max(...H) : 1, At = H.map((Et, Ct) => `${-39 + (H.length === 1 ? 0 : Ct / (H.length - 1)) * 78},${-1 - (Et - I) / (ut - I || 1) * 20}`).join(" ");
    return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (Et) => {
      Et.stopPropagation(), h == null || h();
    }, role: h ? "button" : void 0, "aria-label": B, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      At && /* @__PURE__ */ c.jsx("polyline", { points: At, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ c.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: q })
    ] });
  }
  return j ? /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ c.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: q })
  ] }) : /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: x }),
    /* @__PURE__ */ c.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: q }),
    /* @__PURE__ */ c.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: B.length > 14 ? B.slice(0, 13) + "…" : B })
  ] });
}
const Ki = 1100, Ji = 710, Na = (f, m, S) => Math.max(m, Math.min(S, f));
function Ey({ device: f, index: m, states: S, hass: o, onOpenSensor: h }) {
  const j = "es-gradient-" + m, H = f.temperatures.map((q) => ({ height: q.height, value: Sn(S, q.entityId), id: q.id, label: q.label })).sort((q, w) => q.height - w.height), N = H.filter((q) => q.value !== null), _ = f.height - 35;
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsx("linearGradient", { id: j, x1: "0", x2: "0", y1: "0", y2: "1", children: N.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : N.length === 1 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: aa(N[0].value) }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: aa(N[0].value) })
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        N[0].height > 0 && /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: aa(N[0].value) }),
        N.map((q) => /* @__PURE__ */ c.jsx("stop", { offset: q.height + "%", stopColor: aa(q.value) }, q.id)),
        N[N.length - 1].height < 100 && /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: aa(N[N.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-steel-" + m, children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ c.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("rect", { x: f.width * 0.27, y: "12", width: f.width * 0.46, height: _, rx: "9", fill: "url(#es-steel-" + m + ")" }),
    /* @__PURE__ */ c.jsx("rect", { x: f.width * 0.32, y: "16", width: f.width * 0.36, height: _ - 8, rx: "4", fill: "url(#" + j + ")" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: f.width * 0.5, cy: "15", rx: f.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: f.width * 0.5, cy: 12 + _, rx: f.width * 0.23, ry: "7", fill: "#425b73" }),
    H.map((q) => {
      var w, x;
      return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${f.width * 0.5},${16 + q.height / 100 * (_ - 8)})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: `M-${f.width * 0.2} 0H${f.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ c.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ c.jsx(Wf, { entityId: ((w = f.temperatures.find((B) => B.id === q.id)) == null ? void 0 : w.entityId) || "", label: q.label, display: ((x = f.temperatures.find((B) => B.id === q.id)) == null ? void 0 : x.display) || "value", hass: o, insideTank: !0, onOpen: () => {
          var B;
          return h == null ? void 0 : h({ entityId: ((B = f.temperatures.find((lt) => lt.id === q.id)) == null ? void 0 : B.entityId) || "", label: f.name + " · " + q.label });
        } }) })
      ] }, q.id);
    })
  ] });
}
function Ty({ device: f, states: m, index: S, hass: o, onOpenSensor: h }) {
  var _, q, w, x, B;
  const j = f.type === "schichtspeicher" || f.type === "warmwasserspeicher", H = f.type === "gebaude" || f.type === "wohnhaus", N = Sn(m, f.entityId || "");
  if (H && f.type === "gebaude") return /* @__PURE__ */ c.jsx(Wi, { device: f });
  if (H && f.type === "wohnhaus") return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("svg", { x: "0", y: "0", width: f.width, height: Math.max(1, f.height - 29), viewBox: "0 0 360 236", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ c.jsx(Wi, { device: { ...f, width: 360, height: 236 } }) }),
    /* @__PURE__ */ c.jsx("text", { x: f.width / 2, y: f.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: f.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(f.type)) {
    const lt = f.entityId ? (_ = m == null ? void 0 : m[f.entityId]) == null ? void 0 : _.state : void 0, St = lt && !["unknown", "unavailable"].includes(lt) ? lt : "–", xt = N === null ? St || "–" : N.toFixed(1) + "°C";
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "12", width: f.width - 4, height: f.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ c.jsx("path", { d: `M18 15 H${f.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: f.height * 0.44, r: "4", fill: N === null ? "#9db4c5" : aa(N) }),
      /* @__PURE__ */ c.jsx("text", { x: f.width * 0.57, y: f.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: xt }),
      /* @__PURE__ */ c.jsx("text", { x: f.width / 2, y: f.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: f.name.length > 18 ? f.name.slice(0, 17) + "…" : f.name })
    ] });
  }
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("rect", { width: f.width, height: f.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    j ? /* @__PURE__ */ c.jsx(Ey, { device: f, states: m, index: S, hass: o, onOpenSensor: h }) : /* @__PURE__ */ c.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: f.width,
        height: Math.max(1, f.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ c.jsx(Wi, { device: { ...f, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ c.jsx("text", { x: f.width / 2, y: f.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: f.name.length > 21 ? f.name.slice(0, 20) + "…" : f.name }),
    f.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(f.type) && /* @__PURE__ */ c.jsxs("g", { transform: `translate(${f.width - 13},13)`, children: [
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ c.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((w = (q = o == null ? void 0 : o.states) == null ? void 0 : q[f.entityId || ""]) == null ? void 0 : w.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((B = (x = o == null ? void 0 : o.states) == null ? void 0 : x[f.entityId || ""]) == null ? void 0 : B.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    f.entityId && /* @__PURE__ */ c.jsx("g", { transform: `translate(${f.width / 2},${f.height - 9})`, children: /* @__PURE__ */ c.jsx(Wf, { entityId: f.entityId, label: f.name, display: f.display, hass: o, onOpen: () => h == null ? void 0 : h({ entityId: f.entityId || "", label: f.name }) }) })
  ] });
}
function G0({
  plant: f,
  states: m,
  hass: S,
  onOpenSensor: o,
  onOpenDevice: h,
  editing: j = !1,
  selectedDevice: H,
  selectedLine: N,
  onPickDevice: _,
  onPickPort: q,
  onConnectPorts: w,
  portEditing: x = !1,
  onMovePort: B,
  onPickLine: lt,
  onPickLineSensor: St,
  onMoveDevice: xt,
  onAssignParent: I,
  onResizeDevice: ut,
  onMoveWaypoint: At,
  onAddWaypoint: Et
}) {
  const Ct = qt.useRef(null), wt = qt.useRef(null), [it, et] = qt.useState(null);
  function Z(V) {
    var U;
    const X = (U = Ct.current) == null ? void 0 : U.getScreenCTM();
    if (!X || !Ct.current) return null;
    const O = Ct.current.createSVGPoint();
    O.x = V.clientX, O.y = V.clientY;
    const M = O.matrixTransform(X.inverse());
    return { x: M.x, y: M.y };
  }
  function jt(V, X, O, M) {
    var gt;
    if (!j) return;
    V.stopPropagation();
    const U = Z(V);
    if (!U) return;
    const Y = f.devices.find((Kt) => Kt.id === X), Q = f.lines.find((Kt) => Kt.id === X);
    O === "device" && (_ == null || _(X)), wt.current = {
      type: O,
      id: X,
      index: M,
      start: U,
      origin: O === "waypoint" ? (Q == null ? void 0 : Q.waypoints[M || 0]) || U : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (gt = Ct.current) == null || gt.setPointerCapture(V.pointerId);
  }
  function Ut(V, X, O) {
    var Y;
    if (!j) return;
    V.stopPropagation();
    const M = Z(V);
    if (!M) return;
    const U = x && H === X.id;
    wt.current = { type: U ? "port-adjust" : "port", id: X.id, portId: O.id, start: M, origin: M }, U || et({ from: Ma(X, O), to: M }), (Y = Ct.current) == null || Y.setPointerCapture(V.pointerId);
  }
  function Bt(V, X) {
    const O = Z(V);
    let M = !1;
    if (O && X.portId)
      for (const U of f.devices) {
        for (const Y of U.ports) {
          const Q = Ma(U, Y);
          if (U.id !== X.id && Math.hypot(O.x - Q.x, O.y - Q.y) < 19) {
            w == null || w(X.id, X.portId, U.id, Y.id), M = !0;
            break;
          }
        }
        if (M) break;
      }
    !M && X.portId && Math.hypot(((O == null ? void 0 : O.x) || 0) - X.start.x, ((O == null ? void 0 : O.y) || 0) - X.start.y) < 14 && (q == null || q(X.id, X.portId)), et(null);
  }
  function ae(V) {
    const X = wt.current, O = Z(V);
    if (!X || !O) return;
    if (X.type === "port") {
      et((Y) => Y ? { ...Y, to: O } : null);
      return;
    }
    if (X.type === "port-adjust" && X.portId) {
      const Y = f.devices.find((de) => de.id === X.id);
      if (!Y) return;
      const Q = [
        { side: "left", v: Math.abs(O.x - Y.x) },
        { side: "right", v: Math.abs(O.x - (Y.x + Y.width)) },
        { side: "top", v: Math.abs(O.y - Y.y) },
        { side: "bottom", v: Math.abs(O.y - (Y.y + Y.height)) }
      ];
      Q.sort((de, y) => de.v - y.v);
      const gt = Q[0].side, Kt = gt === "left" || gt === "right" ? (O.y - Y.y) / Y.height : (O.x - Y.x) / Y.width;
      B == null || B(Y.id, X.portId, gt, Math.round(Na(Kt * 100, 0, 100)));
      return;
    }
    const M = O.x - X.start.x, U = O.y - X.start.y;
    X.type === "device" && (xt == null || xt(X.id, Na(X.origin.x + M, 0, Ki - 60), Na(X.origin.y + U, 0, Ji - 60))), X.type === "resize" && (ut == null || ut(X.id, Na((X.width || 120) + M, 65, 420), Na((X.height || 130) + U, 70, 440))), X.type === "waypoint" && X.index !== void 0 && (At == null || At(X.id, X.index, { x: Na(X.origin.x + M, 0, Ki), y: Na(X.origin.y + U, 0, Ji) }));
  }
  function re(V) {
    var X, O;
    if (((X = wt.current) == null ? void 0 : X.type) === "port" && Bt(V, wt.current), ((O = wt.current) == null ? void 0 : O.type) === "device") {
      const M = f.devices.find((U) => {
        var Y;
        return U.id === ((Y = wt.current) == null ? void 0 : Y.id);
      });
      if (M && M.type !== "gebaude") {
        const U = M.x + M.width / 2, Y = M.y + M.height / 2, Q = [...f.devices].reverse().find((gt) => gt.type === "gebaude" && U > gt.x + 12 && U < gt.x + gt.width - 12 && Y > gt.y + 30 && Y < gt.y + gt.height - 12);
        I == null || I(M.id, Q == null ? void 0 : Q.id);
      }
    }
    wt.current = null, V.currentTarget.hasPointerCapture(V.pointerId) && V.currentTarget.releasePointerCapture(V.pointerId);
  }
  return /* @__PURE__ */ c.jsxs(
    "svg",
    {
      ref: Ct,
      viewBox: `0 0 ${Ki} ${Ji}`,
      className: "es-studio-svg" + (j ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: ae,
      onPointerUp: re,
      onPointerCancel: re,
      children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ c.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }) }),
        j && /* @__PURE__ */ c.jsx("rect", { width: Ki, height: Ji, fill: "url(#es-studio-grid)" }),
        f.lines.map((V) => {
          const X = jy(f, V);
          if (X.length < 2) return null;
          const O = X.map((U) => `${U.x},${U.y}`).join(" "), M = V.medium === "electric" ? "#dfbf75" : V.role === "return" ? "#4f93ca" : "#dd6855";
          return /* @__PURE__ */ c.jsxs("g", { className: j ? "es-studio-line-edit" : "", children: [
            j && /* @__PURE__ */ c.jsx("polyline", { points: O, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, V.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (U) => {
              U.stopPropagation(), lt == null || lt(V.id);
            }, onDoubleClick: (U) => {
              if (!Et) return;
              const Y = Z(U);
              Y && Et(V.id, Y);
            } }),
            /* @__PURE__ */ c.jsx("polyline", { points: O, fill: "none", stroke: M, strokeWidth: V.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            V.sensors.map((U) => {
              const Y = zy(X, U.position);
              return Sn(m, U.entityId), /* @__PURE__ */ c.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (Q) => {
                j && (Q.stopPropagation(), lt == null || lt(V.id), St == null || St(V.id, U.id));
              }, className: j ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ c.jsx(Wf, { entityId: U.entityId, label: U.label, display: U.display, hass: S, onOpen: () => o == null ? void 0 : o({ entityId: U.entityId, label: U.label, display: U.display }) }) }, U.id);
            }),
            j && N === V.id && V.waypoints.map((U, Y) => /* @__PURE__ */ c.jsx("rect", { x: U.x - 7, y: U.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (Q) => jt(Q, V.id, "waypoint", Y) }, Y))
          ] }, V.id);
        }),
        it && /* @__PURE__ */ c.jsx("path", { d: `M${it.from.x} ${it.from.y} L${it.to.x} ${it.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...f.devices].sort((V, X) => (V.type === "gebaude" ? -1 : 0) - (X.type === "gebaude" ? -1 : 0)).map((V, X) => /* @__PURE__ */ c.jsxs("g", { transform: `translate(${V.x},${V.y})`, className: j ? "es-studio-object-edit" : "es-studio-object-view", onClick: (O) => {
          j || (O.stopPropagation(), h == null || h(V.id));
        }, children: [
          /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: V.width + 6, height: V.height + 6, rx: "14", fill: "none", stroke: H === V.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ c.jsx(Ty, { device: V, states: m, index: X, hass: S, onOpenSensor: j ? void 0 : o }),
          j && /* @__PURE__ */ c.jsx("rect", { x: "0", y: "0", width: V.width, height: V.type === "gebaude" ? 87 : (V.type === "wohnhaus", V.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (O) => jt(O, V.id, "device") }),
          j && V.ports.map((O) => {
            const M = Ma(V, O);
            return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${M.x - V.x},${M.y - V.y})`, className: "es-studio-port", style: { cursor: x && H === V.id ? "move" : "crosshair" }, onPointerDown: (U) => Ut(U, V, O), children: [
              /* @__PURE__ */ c.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ c.jsx("circle", { r: "6", fill: O.medium === "electric" ? "#e1ba72" : O.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, O.id);
          }),
          j && H === V.id && /* @__PURE__ */ c.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (O) => jt(O, V.id, "resize"), children: [
            /* @__PURE__ */ c.jsx("rect", { x: V.width - 14, y: V.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ c.jsx("path", { d: `M${V.width - 9} ${V.height + 2}l11 -11 M${V.width - 2} ${V.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, V.id))
      ]
    }
  );
}
function Ay({ plant: f, device: m, hass: S, onClose: o, onSensor: h }) {
  const j = ["schichtspeicher", "warmwasserspeicher"].includes(m.type), H = f.lines.filter((_) => _.fromId === m.id || _.toId === m.id), N = [...m.temperatures].filter((_) => Sn(S == null ? void 0 : S.states, _.entityId) !== null).sort((_, q) => _.height - q.height);
  return /* @__PURE__ */ c.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ c.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ c.jsx("h2", { children: m.name }),
        /* @__PURE__ */ c.jsx("span", { children: m.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: o, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(L0, { size: 20 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-object-preview", children: j ? /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: N.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : N.map((_) => /* @__PURE__ */ c.jsx("stop", { offset: _.height + "%", stopColor: aa(Sn(S == null ? void 0 : S.states, _.entityId)) }, _.id)) }) }),
        /* @__PURE__ */ c.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ c.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": m.name, children: /* @__PURE__ */ c.jsx(Wi, { device: { ...m, width: 140, height: 130 } }) }) }),
      j && m.volumeLiters !== void 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ c.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ c.jsxs("strong", { children: [
          m.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      m.entityId && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: m.entityId, label: m.name }), children: [
        /* @__PURE__ */ c.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Xf(S, m.entityId) }),
        /* @__PURE__ */ c.jsx("span", { children: "›" })
      ] }),
      m.temperatures.length > 0 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(iy, { size: 16 }),
          " Temperaturen"
        ] }),
        m.temperatures.map((_) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: _.entityId, label: m.name + " · " + _.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: _.label }),
          /* @__PURE__ */ c.jsx("strong", { children: Xf(S, _.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, _.id))
      ] }),
      /* @__PURE__ */ c.jsxs("h3", { children: [
        /* @__PURE__ */ c.jsx(ny, { size: 16 }),
        " Verbindungen (",
        H.length,
        ")"
      ] }),
      H.length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      H.map((_) => {
        const q = f.devices.find((w) => w.id === (_.fromId === m.id ? _.toId : _.fromId));
        return /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: _.medium === "electric" ? "Strom" : _.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ c.jsx("strong", { children: (q == null ? void 0 : q.name) || "Verbindung" })
        ] }, _.id);
      }),
      /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Bf = () => {
  var f;
  return ((f = crypto.randomUUID) == null ? void 0 : f.call(crypto)) || Math.random().toString(36).slice(2);
}, Yf = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, qf = (f, m) => ["wohnhaus", "gebaude"].includes(f) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(f) ? "display" : m, Gf = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, Zf = { pv: "PV-Modulfeld", wallbox: "Wallbox", klima: "Klima-Außengerät", speicher: "Pufferspeicher" }, Vf = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, D0 = (f) => f === "schichtspeicher" || f === "warmwasserspeicher";
function w0({ value: f, min: m, max: S, onCommit: o }) {
  const [h, j] = Zt.useState(String(Math.round(f)));
  Zt.useEffect(() => j(String(Math.round(f))), [f]);
  const H = () => {
    const N = Number(h);
    Number.isFinite(N) ? o(Math.max(m, Math.min(S, N))) : j(String(Math.round(f)));
  };
  return /* @__PURE__ */ c.jsx(
    "input",
    {
      type: "number",
      min: m,
      max: S,
      value: h,
      onChange: (N) => j(N.target.value),
      onBlur: H,
      onKeyDown: (N) => {
        N.key === "Enter" && N.currentTarget.blur();
      }
    }
  );
}
function Ny({ plant: f, states: m, onSave: S, onClose: o, forceSave: h = !1 }) {
  var Te;
  const [j, H] = qt.useState(() => structuredClone(f)), [N, _] = qt.useState(null), [q, w] = qt.useState(null), [x, B] = qt.useState(null), [lt, St] = qt.useState("all"), [xt, I] = qt.useState(""), [ut, At] = qt.useState(!1), [Et, Ct] = qt.useState(!1), [wt, it] = qt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [et, Z] = qt.useState(!0), [jt, Ut] = qt.useState(!0), [Bt, ae] = qt.useState(!1), [re, V] = qt.useState(!1), X = qt.useMemo(() => Object.entries(m || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [m]), O = qt.useMemo(() => _a.filter((d) => (lt === "all" || qf(d.id, d.kind) === lt) && d.label.toLowerCase().includes(xt.toLowerCase())), [lt, xt]), M = j.devices.find((d) => d.id === N), U = j.lines.find((d) => d.id === q), Y = (d) => {
    H((E) => d(E)), At(!0);
  }, Q = (d) => {
    N && Y((E) => ({ ...E, devices: E.devices.map((R) => R.id === N ? { ...R, ...d } : R) }));
  }, gt = (d) => {
    q && Y((E) => ({ ...E, lines: E.lines.map((R) => R.id === q ? { ...R, ...d } : R) }));
  }, Kt = (d, E) => {
    if (!M) return;
    const R = M.ports.map((P) => P.id === d ? { ...P, ...E } : P);
    Q({ ports: R });
  }, de = (d, E) => {
    M && Q({ temperatures: M.temperatures.map((R) => R.id === d ? { ...R, ...E } : R) });
  }, y = (d) => {
    const E = j.devices.length, R = j.devices.find((Vt) => Vt.id === N && Vt.type === "gebaude"), P = d !== "gebaude" && d !== "wohnhaus" ? R : void 0, pt = Y0(d, P ? P.x + 70 : 55 + E % 5 * 170, P ? P.y + 95 : 65 + Math.floor(E / 5) % 3 * 160);
    P && (pt.parentId = P.id), Y((Vt) => ({ ...Vt, devices: [...Vt.devices, pt] })), _(pt.id), w(null), Ut(!0), it("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, L = (d, E) => {
    if (!x) {
      B({ device: d, port: E }), it("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const R = C0(j, x.device, x.port, d, E);
      Y((P) => ({ ...P, lines: [...P.lines, R] })), w(R.id), _(null), it("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (R) {
      it(R instanceof Error ? R.message : "Verbindung nicht möglich");
    }
    B(null);
  }, $ = async () => {
    Ct(!0);
    try {
      await S(vu(j)), At(!1), o();
    } catch (d) {
      it("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      Ct(!1);
    }
  }, W = () => {
    M ? (Y((d) => ({ ...d, lines: d.lines.filter((E) => E.fromId !== M.id && E.toId !== M.id), devices: d.devices.filter((E) => E.id !== M.id).map((E) => E.parentId === M.id ? { ...E, parentId: void 0 } : E) })), _(null)) : U && (Y((d) => ({ ...d, lines: d.lines.filter((E) => E.id !== U.id) })), w(null));
  }, yt = () => {
    const d = new Blob([JSON.stringify(j, null, 2)], { type: "application/json" }), E = URL.createObjectURL(d), R = document.createElement("a");
    R.href = E, R.download = "energy-studio-anlage.json", R.click(), setTimeout(() => URL.revokeObjectURL(E), 2e3);
  }, vt = async (d) => {
    var R;
    const E = (R = d.currentTarget.files) == null ? void 0 : R[0];
    if (E) {
      try {
        const P = vu(JSON.parse(await E.text()));
        H(P), At(!0), _(null), w(null), B(null), it("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (P) {
        it(P instanceof Error ? P.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, dt = (d, E) => {
    U && gt({ sensors: U.sensors.map((R) => R.id === d ? { ...R, ...E } : R) });
  }, J = () => {
    var E;
    if (!M) return;
    const d = ((E = _a.find((R) => R.id === M.type)) == null ? void 0 : E.kind) === "electric" ? "electric" : "thermal";
    Q({ ports: [...M.ports, { id: Bf(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, at = (d) => {
    M && (Q({ ports: M.ports.filter((E) => E.id !== d) }), Y((E) => ({ ...E, lines: E.lines.filter((R) => !(R.fromId === M.id && R.fromPort === d) && !(R.toId === M.id && R.toPort === d)) })));
  }, Je = (d, E, R, P) => {
    try {
      const pt = C0(j, d, E, R, P);
      Y((Vt) => ({ ...Vt, lines: [...Vt.lines, pt] })), w(pt.id), _(null), B(null), Ut(!0), it("Verbindung erstellt");
    } catch (pt) {
      it(pt instanceof Error ? pt.message : "Verbindung nicht möglich");
    }
  }, jn = (d) => {
    w(d), _(null), Ut(!0);
  }, _l = (d) => {
    _(d), w(null), Ut(!0);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ c.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: "studio-toolbar-count", children: [
        j.devices.length,
        " Objekte · ",
        j.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Komponenten", onClick: () => Z((d) => !d), type: "button", children: "＋" }),
      /* @__PURE__ */ c.jsx("button", { title: "Eigenschaften", onClick: () => Ut((d) => !d), type: "button", children: "⚙" }),
      /* @__PURE__ */ c.jsx("button", { title: "Anlage als JSON sichern", onClick: yt, type: "button", children: "↓" }),
      /* @__PURE__ */ c.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          vt(d);
        } })
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (H({ schema: 2, name: j.name, devices: [], lines: [] }), At(!0), _(null), w(null), B(null), it("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-save", type: "button", onClick: $, disabled: !ut && !h || Et, children: Et ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-close", type: "button", onClick: o, children: "Schließen" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "studio-panels", children: [
      et && /* @__PURE__ */ c.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ c.jsx("span", { className: "studio-palette-count", children: O.length })
        ] }),
        /* @__PURE__ */ c.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: xt, onChange: (d) => I(d.target.value) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-category-nav", children: Object.entries(Yf).map(([d, E]) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: lt === d ? "active" : "", onClick: () => St(d), children: [
          d === "all" ? "▦" : Gf[d],
          " ",
          /* @__PURE__ */ c.jsx("span", { children: E })
        ] }, d)) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-catalog", children: (lt === "all" && !xt ? Object.keys(Yf).filter((d) => d !== "all") : ["results"]).map((d) => /* @__PURE__ */ c.jsxs("section", { className: "studio-catalog-section", children: [
          d !== "results" && /* @__PURE__ */ c.jsxs("h4", { children: [
            Gf[d],
            " ",
            Yf[d]
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-catalog-items", children: O.filter((E) => d === "results" || qf(E.id, E.kind) === d).map((E) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => y(E.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-symbol", children: Gf[qf(E.id, E.kind)] }),
            /* @__PURE__ */ c.jsx("span", { children: E.label }),
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, E.id)) })
        ] }, d)) })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ c.jsx("strong", { children: j.name }),
          /* @__PURE__ */ c.jsx("span", { children: x ? "● Zielanschluss wählen" : "Ziehen · Verbinden · Skalieren" }),
          x && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            B(null), it("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ c.jsx(
          G0,
          {
            plant: j,
            states: m,
            editing: !0,
            selectedDevice: N,
            selectedLine: q,
            onPickDevice: _l,
            onPickLine: jn,
            onPickPort: L,
            onConnectPorts: Je,
            portEditing: re && !!N,
            onMovePort: (d, E, R, P) => Y((pt) => ({ ...pt, devices: pt.devices.map((Vt) => Vt.id === d ? { ...Vt, ports: Vt.ports.map((Le) => Le.id === E ? { ...Le, side: R, height: P } : Le) } : Vt) })),
            onPickLineSensor: (d, E) => {
              w(d), Ut(!0);
            },
            onMoveDevice: (d, E, R) => Y((P) => {
              const pt = P.devices.find((he) => he.id === d);
              if (!pt) return P;
              const Vt = E - pt.x, Le = R - pt.y;
              return { ...P, devices: P.devices.map((he) => he.id === d ? { ...he, x: E, y: R } : pt.type === "gebaude" && he.parentId === d ? { ...he, x: he.x + Vt, y: he.y + Le } : he) };
            }),
            onAssignParent: (d, E) => Y((R) => ({ ...R, devices: R.devices.map((P) => P.id === d ? { ...P, parentId: E } : P) })),
            onResizeDevice: (d, E, R) => Y((P) => ({ ...P, devices: P.devices.map((pt) => pt.id === d ? { ...pt, width: E, height: R } : pt) })),
            onMoveWaypoint: (d, E, R) => Y((P) => ({ ...P, lines: P.lines.map((pt) => pt.id === d ? { ...pt, waypoints: pt.waypoints.map((Vt, Le) => Le === E ? R : Vt) } : pt) })),
            onAddWaypoint: (d, E) => Y((R) => ({ ...R, lines: R.lines.map((P) => P.id === d ? { ...P, waypoints: [...P.waypoints, E] } : P) }))
          }
        ) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-message", children: wt })
      ] }),
      jt && /* @__PURE__ */ c.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ c.jsx("h3", { children: "Eigenschaften" }),
        M ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsx("p", { className: "studio-kind", children: (Te = _a.find((d) => d.id === M.type)) == null ? void 0 : Te.label }),
          M.type !== "gebaude" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ c.jsxs("select", { value: M.parentId || "", onChange: (d) => Q({ parentId: d.target.value || void 0 }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Ohne Gruppe" }),
              j.devices.filter((d) => d.type === "gebaude").map((d) => /* @__PURE__ */ c.jsx("option", { value: d.id, children: d.name }, d.id))
            ] })
          ] }),
          M.type === "gebaude" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ c.jsxs("small", { children: [
              j.devices.filter((d) => d.parentId === M.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => Z(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          M.type === "wohnhaus" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "⌂ Gebäudeausstattung" }),
            /* @__PURE__ */ c.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ c.jsx("div", { className: "studio-addon-actions", children: Object.keys(Zf).map((d) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => Q({ houseAddons: [...M.houseAddons || [], { id: Bf(), kind: d, label: Zf[d] + " " + ((M.houseAddons || []).filter((E) => E.kind === d).length + 1), x: d === "pv" ? 25 : d === "wallbox" ? 80 : d === "klima" ? 65 : 40, y: d === "pv" ? 14 : 70, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              Zf[d]
            ] }, d)) }),
            (M.houseAddons || []).map((d) => /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ c.jsxs("summary", { children: [
                d.enabled === !1 ? "○" : "●",
                " ",
                d.label
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, label: E.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ c.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, enabled: E.target.checked } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, x: Math.min(100, Math.max(0, Number(E.target.value) || 0)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, y: Math.min(100, Math.max(0, Number(E.target.value) || 0)) } : R) }) })
                ] })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, cols: Math.min(12, Math.max(1, Number(E.target.value) || 1)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, rows: Math.min(8, Math.max(1, Number(E.target.value) || 1)) } : R) }) })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (E) => Q({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, entityId: E.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: () => Q({ houseAddons: M.houseAddons.filter((E) => E.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ c.jsx("input", { value: M.name, onChange: (d) => Q({ name: d.target.value }) })
          ] }),
          M.entityId && /* @__PURE__ */ c.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ c.jsx("select", { value: M.display || "value", onChange: (d) => Q({ display: d.target.value }), children: Object.entries(Vf).map(([d, E]) => /* @__PURE__ */ c.jsx("option", { value: d, children: E }, d)) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ c.jsx(w0, { value: M.width, min: 65, max: 800, onCommit: (d) => Q({ width: d }) }, M.id + "-w")
            ] }),
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ c.jsx(w0, { value: M.height, min: 70, max: 650, onCommit: (d) => Q({ height: d }) }, M.id + "-h")
            ] })
          ] }),
          D0(M.type) && /* @__PURE__ */ c.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", value: M.volumeLiters || 0, onChange: (d) => Q({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(M.type) && /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: M.showStatus !== !1, onChange: (d) => Q({ showStatus: d.target.checked }) })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: M.entityId || "", onChange: (d) => Q({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: "studio-section-toggle" + (re ? " active" : ""), onClick: () => V((d) => !d), children: [
            "◎ Anschlüsse (",
            M.ports.length,
            ") ",
            re ? "· Ziehen aktiv" : "⌄"
          ] }),
          re && /* @__PURE__ */ c.jsxs("div", { className: "studio-collapsible", children: [
            M.ports.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => at(d.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => Kt(d.id, { label: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ c.jsxs("select", { value: d.role, disabled: d.medium === "electric", onChange: (E) => Kt(d.id, { role: E.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ c.jsxs("select", { value: d.side, onChange: (E) => Kt(d.id, { side: E.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ c.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ c.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ c.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position ",
                d.height,
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (E) => Kt(d.id, { height: Number(E.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: J, children: "＋ Anschluss" })
          ] }),
          D0(M.type) && /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              M.temperatures.length,
              ")"
            ] }),
            M.temperatures.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => Q({ temperatures: M.temperatures.filter((E) => E.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => de(d.id, { label: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: d.entityId, onChange: (E) => de(d.id, { entityId: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: d.display || "value", onChange: (E) => de(d.id, { display: E.target.value }), children: Object.entries(Vf).map(([E, R]) => /* @__PURE__ */ c.jsx("option", { value: E, children: R }, E)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (E) => de(d.id, { height: Number(E.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => Q({ temperatures: [...M.temperatures, { id: Bf(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: W, children: "✕ Löschen" })
        ] }) : U ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            U.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          U.medium === "thermal" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ c.jsxs("select", { value: U.role, onChange: (d) => gt({ role: d.target.value }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Dicke der Leitung: ",
            U.width,
            "px",
            /* @__PURE__ */ c.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: U.width, onChange: (d) => gt({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            const d = j.devices.find((R) => R.id === U.fromId), E = j.devices.find((R) => R.id === U.toId);
            gt({ waypoints: [...U.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((E == null ? void 0 : E.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((E == null ? void 0 : E.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          U.waypoints.map((d, E) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              E + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ waypoints: U.waypoints.filter((R, P) => P !== E) }), children: "×" })
          ] }, E)),
          /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "◎ Sensoren (",
              U.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt(xy(U)), children: "＋ Sensor an Leitung" }),
            U.sensors.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => gt({ sensors: U.sensors.filter((E) => E.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => dt(d.id, { label: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (E) => dt(d.id, { entityId: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: d.display || "value", onChange: (E) => dt(d.id, { display: E.target.value }), children: Object.entries(Vf).map(([E, R]) => /* @__PURE__ */ c.jsx("option", { value: E, children: R }, E)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (E) => dt(d.id, { position: Number(E.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: W, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ c.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ c.jsx("datalist", { id: "studio-entities", children: X.map(([d, E]) => {
          var R;
          return /* @__PURE__ */ c.jsx("option", { value: d, label: ((R = E.attributes) == null ? void 0 : R.friendly_name) || d }, d);
        }) }),
        Bt && /* @__PURE__ */ c.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ c.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ c.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => ae((d) => !d), children: Bt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const Z0 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}", _y = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}';
function kf(f) {
  return "energy-studio-project-v2:" + (f.project_id || "main");
}
function My(f) {
  try {
    if (f.plant) {
      const m = vy(f.plant);
      return m.devices.length === 7 && m.pipes.length === 5 && m.devices.every((o) => {
        var j;
        const h = B0.devices.find((H) => H.id === o.id);
        return h && h.type === o.type && h.name === o.name && h.x === o.x && h.y === o.y && !((j = o.bindings) != null && j.primary);
      }) ? structuredClone(Qf) : Sy(m);
    }
  } catch {
  }
  return structuredClone(Qf);
}
function U0(f) {
  try {
    const m = localStorage.getItem(kf(f));
    if (m) {
      const S = vu(JSON.parse(m));
      return S.devices.length === 7 && S.lines.length === 5 && S.devices.every((h) => {
        const j = B0.devices.find((H) => H.id === h.id);
        return j && j.name === h.name && j.x === h.x && j.y === h.y && !h.entityId && !h.parentId && h.temperatures.every((H) => !H.entityId);
      }) ? structuredClone(Qf) : S;
    }
  } catch (m) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", m);
  }
  return My(f);
}
function H0(f, m) {
  var o, h;
  if (!m) return "–";
  const S = (o = f == null ? void 0 : f.states) == null ? void 0 : o[m];
  return !S || ["unknown", "unavailable"].includes(S.state) ? "–" : S.state + ((h = S.attributes) != null && h.unit_of_measurement ? " " + S.attributes.unit_of_measurement : "");
}
function Oy({ config: f, hass: m }) {
  var et;
  const [S, o] = Zt.useState(null), [h, j] = Zt.useState(null), H = Zt.useRef(null), [N, _] = Zt.useState(() => U0(f)), [q, w] = Zt.useState(!1), [x, B] = Zt.useState(""), [lt, St] = Zt.useState("loading"), [xt, I] = Zt.useState(!1), ut = Zt.useRef(0), At = Zt.useRef(null), Et = f.project_id || "main";
  Zt.useEffect(() => {
    let Z = !0;
    const jt = U0(f);
    _(jt), St("loading"), I(!1), ut.current = 0;
    const Ut = m == null ? void 0 : m.callWS;
    if (!Ut) {
      St("local");
      return;
    }
    return Ut({ type: "energy_studio/get_plant", project_id: Et }).then((Bt) => {
      Z && (ut.current = Bt.revision, Bt.plant && _(vu(Bt.plant)), I(!Bt.plant && jt.devices.length > 0), St("connected"), !Bt.plant && jt.devices.length > 0 ? B("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : B(""));
    }).catch(() => {
      Z && (St("local"), B("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      Z = !1;
    };
  }, [Et, m == null ? void 0 : m.callWS]), Zt.useEffect(() => {
    const Z = At.current;
    Z && (q && !Z.open && Z.showModal(), !q && Z.open && Z.close());
  }, [q]), Zt.useEffect(() => {
    const Z = H.current;
    Z && (h && !Z.open && Z.showModal(), !h && Z.open && Z.close());
  }, [h]);
  const Ct = N, wt = async (Z) => {
    const jt = vu(Z), Ut = m == null ? void 0 : m.callWS;
    if (Ut && lt === "connected") {
      const Bt = await Ut({
        type: "energy_studio/save_plant",
        project_id: Et,
        plant: jt,
        revision: ut.current
      });
      ut.current = Bt.revision, _(jt), I(!1);
      try {
        localStorage.setItem(kf(f), JSON.stringify(jt));
      } catch {
      }
      B("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(kf(f), JSON.stringify(jt)), _(jt), B("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, it = ((et = m == null ? void 0 : m.user) == null ? void 0 : et.is_admin) !== !1;
  return Zt.createElement("ha-card", null, /* @__PURE__ */ c.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ c.jsx(sy, { size: 19 }),
        f.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ c.jsx("b", { children: "●" }),
          " ",
          m ? "Home Assistant" : "Vorschau"
        ] }),
        it && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => w(!0), children: [
          /* @__PURE__ */ c.jsx(uy, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ c.jsx("span", { className: "es-storage-state es-storage-" + lt, children: lt === "connected" ? "● HA verbunden" : lt === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    N.devices.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ c.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ c.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => w(!0), children: "Anlage erstellen" })
    ] }),
    N.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ c.jsx(G0, { plant: Ct, states: m == null ? void 0 : m.states, hass: m, onOpenSensor: o, onOpenDevice: j }) }),
    N.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-mobile", children: N.devices.map((Z) => /* @__PURE__ */ c.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ c.jsx("span", { children: Z.name }),
      /* @__PURE__ */ c.jsx("small", { children: Z.entityId ? H0(m, Z.entityId) : Z.temperatures.find((jt) => jt.entityId) ? H0(m, Z.temperatures.find((jt) => jt.entityId).entityId) : "–" })
    ] }, Z.id)) }),
    x && /* @__PURE__ */ c.jsx("div", { className: "es-hint", children: x }),
    /* @__PURE__ */ c.jsx("dialog", { ref: H, className: "es-object-dialog", onClose: () => j(null), onClick: (Z) => {
      Z.target === Z.currentTarget && j(null);
    }, children: h && N.devices.find((Z) => Z.id === h) && /* @__PURE__ */ c.jsx(
      Ay,
      {
        plant: N,
        device: N.devices.find((Z) => Z.id === h),
        hass: m,
        onClose: () => j(null),
        onSensor: (Z) => {
          j(null), o(Z);
        }
      }
    ) }),
    S && /* @__PURE__ */ c.jsx(oy, { sensor: S, hass: m, onClose: () => o(null) }),
    /* @__PURE__ */ c.jsx("dialog", { ref: At, className: "es-modal-dialog", onClose: () => w(!1), children: q && /* @__PURE__ */ c.jsx(Ny, { plant: N, states: m == null ? void 0 : m.states, forceSave: xt, onSave: wt, onClose: () => w(!1) }, Et) })
  ] }));
}
class Cy extends HTMLElement {
  constructor() {
    super();
    xn(this, "root");
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    xn(this, "homeAssistant");
    xn(this, "container");
    const S = this.attachShadow({ mode: "open" }), o = document.createElement("style");
    o.textContent = Z0 + `
` + _y, S.append(o), this.container = document.createElement("div"), S.append(this.container), this.root = Fg.createRoot(this.container);
  }
  setConfig(S) {
    if (!S || S.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...S }, this.render();
  }
  set hass(S) {
    this.homeAssistant = S, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ c.jsx(Oy, { config: this.config, hass: this.homeAssistant }));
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
class Dy extends HTMLElement {
  constructor() {
    super(...arguments);
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(S) {
    this.config = { ...S }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(S) {
    this.config = { ...this.config, ...S }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const S = document.createElement("style");
    S.textContent = Z0, this.append(S);
    const o = document.createElement("div");
    o.className = "es-editor";
    const h = document.createElement("strong");
    h.textContent = "Energy Studio – Kartenoptionen", o.append(h);
    const j = (N, _, q, w) => {
      const x = document.createElement("label");
      x.textContent = N, o.append(x);
      const B = document.createElement("input");
      B.value = _, B.addEventListener("change", () => w(B.value)), o.append(B);
    };
    j("Titel", this.config.title || "Energy Studio", void 0, (N) => this.update({ title: N })), j("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (N) => this.update({ project_id: N }));
    const H = document.createElement("small");
    H.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", o.append(H), this.append(o);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", Cy);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", Dy);
window.customCards = window.customCards || [];
window.customCards.some((f) => f.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.7");
