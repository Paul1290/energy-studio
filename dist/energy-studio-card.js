var Wg = Object.defineProperty;
var $g = (s, f, p) => f in s ? Wg(s, f, { enumerable: !0, configurable: !0, writable: !0, value: p }) : s[f] = p;
var jn = (s, f, p) => $g(s, typeof f != "symbol" ? f + "" : f, p);
function Fg(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Lo = { exports: {} }, vi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var A0;
function Ig() {
  if (A0) return vi;
  A0 = 1;
  var s = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function p(r, h, b) {
    var M = null;
    if (b !== void 0 && (M = "" + b), h.key !== void 0 && (M = "" + h.key), "key" in h) {
      b = {};
      for (var E in h)
        E !== "key" && (b[E] = h[E]);
    } else b = h;
    return h = b.ref, {
      $$typeof: s,
      type: r,
      key: M,
      ref: h !== void 0 ? h : null,
      props: b
    };
  }
  return vi.Fragment = f, vi.jsx = p, vi.jsxs = p, vi;
}
var Bo = { exports: {} }, nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N0;
function Pg() {
  if (N0) return nt;
  N0 = 1;
  var s = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), b = Symbol.for("react.consumer"), M = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), q = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), B = Symbol.for("react.view_transition"), et = Symbol.iterator;
  function jt(y) {
    return y === null || typeof y != "object" ? null : (y = et && y[et] || y["@@iterator"], typeof y == "function" ? y : null);
  }
  var ht = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, I = Object.assign, ot = {};
  function Et(y, L, $) {
    this.props = y, this.context = L, this.refs = ot, this.updater = $ || ht;
  }
  Et.prototype.isReactComponent = {}, Et.prototype.setState = function(y, L) {
    if (typeof y != "object" && typeof y != "function" && y != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, y, L, "setState");
  }, Et.prototype.forceUpdate = function(y) {
    this.updater.enqueueForceUpdate(this, y, "forceUpdate");
  };
  function Tt() {
  }
  Tt.prototype = Et.prototype;
  function Ot(y, L, $) {
    this.props = y, this.context = L, this.refs = ot, this.updater = $ || ht;
  }
  var _t = Ot.prototype = new Tt();
  _t.constructor = Ot, I(_t, Et.prototype), _t.isPureReactComponent = !0;
  var ut = Array.isArray;
  function lt() {
  }
  var it = { H: null, A: null, T: null, S: null }, Kt = Object.prototype.hasOwnProperty;
  function W(y, L, $) {
    var J = $.ref;
    return {
      $$typeof: s,
      type: y,
      key: L,
      ref: J !== void 0 ? J : null,
      props: $
    };
  }
  function At(y, L) {
    return W(y.type, L, y.props);
  }
  function Zt(y) {
    return typeof y == "object" && y !== null && y.$$typeof === s;
  }
  function Bt(y) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + y.replace(/[=:]/g, function($) {
      return L[$];
    });
  }
  var Z = /\/+/g;
  function V(y, L) {
    return typeof y == "object" && y !== null && y.key != null ? Bt("" + y.key) : L.toString(36);
  }
  function C(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (typeof y.status == "string" ? y.then(lt, lt) : (y.status = "pending", y.then(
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
  function O(y, L, $, J, bt) {
    var xt = typeof y;
    (xt === "undefined" || xt === "boolean") && (y = null);
    var mt = !1;
    if (y === null) mt = !0;
    else
      switch (xt) {
        case "bigint":
        case "string":
        case "number":
          mt = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case s:
            case f:
              mt = !0;
              break;
            case w:
              return mt = y._init, O(
                mt(y._payload),
                L,
                $,
                J,
                bt
              );
          }
      }
    if (mt)
      return bt = bt(y), mt = J === "" ? "." + V(y, 0) : J, ut(bt) ? ($ = "", mt != null && ($ = mt.replace(Z, "$&/") + "/"), O(bt, L, $, "", function(We) {
        return We;
      })) : bt != null && (Zt(bt) && (bt = At(
        bt,
        $ + (bt.key == null || y && y.key === bt.key ? "" : ("" + bt.key).replace(
          Z,
          "$&/"
        ) + "/") + mt
      )), L.push(bt)), 1;
    mt = 0;
    var K = J === "" ? "." : J + ":";
    if (ut(y))
      for (var at = 0; at < y.length; at++)
        J = y[at], xt = K + V(J, at), mt += O(
          J,
          L,
          $,
          xt,
          bt
        );
    else if (at = jt(y), typeof at == "function")
      for (y = at.call(y), at = 0; !(J = y.next()).done; )
        J = J.value, xt = K + V(J, at++), mt += O(
          J,
          L,
          $,
          xt,
          bt
        );
    else if (xt === "object") {
      if (typeof y.then == "function")
        return O(
          C(y),
          L,
          $,
          J,
          bt
        );
      throw L = String(y), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(y).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return mt;
  }
  function H(y, L, $) {
    if (y == null) return y;
    var J = [], bt = 0;
    return O(y, J, "", "", function(xt) {
      return L.call($, xt, bt++);
    }), J;
  }
  function Y(y) {
    if (y._status === -1) {
      var L = y._result, $ = L();
      $.then(
        function(J) {
          (y._status === 0 || y._status === -1) && (y._status = 1, y._result = J, $.status === void 0 && ($.status = "fulfilled", $.value = J));
        },
        function(J) {
          (y._status === 0 || y._status === -1) && (y._status = 2, y._result = J, $.status === void 0 && ($.status = "rejected", $.reason = J));
        }
      ), y._status === -1 && (y._status = 0, y._result = $);
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var X = typeof reportError == "function" ? reportError : function(y) {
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
  function yt(y) {
    var L = it.T, $ = {};
    $.types = L !== null ? L.types : null, it.T = $;
    try {
      var J = y(), bt = it.S;
      bt !== null && bt($, J), typeof J == "object" && J !== null && typeof J.then == "function" && J.then(lt, X);
    } catch (xt) {
      X(xt);
    } finally {
      L !== null && $.types !== null && (L.types = $.types), it.T = L;
    }
  }
  function Wt(y) {
    var L = it.T;
    if (L !== null) {
      var $ = L.types;
      $ === null ? L.types = [y] : $.indexOf(y) === -1 && $.push(y);
    } else yt(Wt.bind(null, y));
  }
  var de = {
    map: H,
    forEach: function(y, L, $) {
      H(
        y,
        function() {
          L.apply(this, arguments);
        },
        $
      );
    },
    count: function(y) {
      var L = 0;
      return H(y, function() {
        L++;
      }), L;
    },
    toArray: function(y) {
      return H(y, function(L) {
        return L;
      }) || [];
    },
    only: function(y) {
      if (!Zt(y))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return y;
    }
  };
  return nt.Activity = x, nt.Children = de, nt.Component = Et, nt.Fragment = p, nt.Profiler = h, nt.PureComponent = Ot, nt.StrictMode = r, nt.Suspense = N, nt.ViewTransition = B, nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = it, nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(y) {
      return it.H.useMemoCache(y);
    }
  }, nt.addTransitionType = Wt, nt.cache = function(y) {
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
    var J = I({}, y.props), bt = y.key;
    if (L != null)
      for (xt in L.key !== void 0 && (bt = "" + L.key), L)
        !Kt.call(L, xt) || xt === "key" || xt === "__self" || xt === "__source" || xt === "ref" && L.ref === void 0 || (J[xt] = L[xt]);
    var xt = arguments.length - 2;
    if (xt === 1) J.children = $;
    else if (1 < xt) {
      for (var mt = Array(xt), K = 0; K < xt; K++)
        mt[K] = arguments[K + 2];
      J.children = mt;
    }
    return W(y.type, bt, J);
  }, nt.createContext = function(y) {
    return y = {
      $$typeof: M,
      _currentValue: y,
      _currentValue2: y,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, y.Provider = y, y.Consumer = {
      $$typeof: b,
      _context: y
    }, y;
  }, nt.createElement = function(y, L, $) {
    var J, bt = {}, xt = null;
    if (L != null)
      for (J in L.key !== void 0 && (xt = "" + L.key), L)
        Kt.call(L, J) && J !== "key" && J !== "__self" && J !== "__source" && (bt[J] = L[J]);
    var mt = arguments.length - 2;
    if (mt === 1) bt.children = $;
    else if (1 < mt) {
      for (var K = Array(mt), at = 0; at < mt; at++)
        K[at] = arguments[at + 2];
      bt.children = K;
    }
    if (y && y.defaultProps)
      for (J in mt = y.defaultProps, mt)
        bt[J] === void 0 && (bt[J] = mt[J]);
    return W(y, xt, bt);
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(y) {
    return { $$typeof: E, render: y };
  }, nt.isValidElement = Zt, nt.lazy = function(y) {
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
  }, nt.startTransition = yt, nt.unstable_useCacheRefresh = function() {
    return it.H.useCacheRefresh();
  }, nt.use = function(y) {
    return it.H.use(y);
  }, nt.useActionState = function(y, L, $) {
    return it.H.useActionState(y, L, $);
  }, nt.useCallback = function(y, L) {
    return it.H.useCallback(y, L);
  }, nt.useContext = function(y) {
    return it.H.useContext(y);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(y, L) {
    return it.H.useDeferredValue(y, L);
  }, nt.useEffect = function(y, L) {
    return it.H.useEffect(y, L);
  }, nt.useEffectEvent = function(y) {
    return it.H.useEffectEvent(y);
  }, nt.useId = function() {
    return it.H.useId();
  }, nt.useImperativeHandle = function(y, L, $) {
    return it.H.useImperativeHandle(y, L, $);
  }, nt.useInsertionEffect = function(y, L) {
    return it.H.useInsertionEffect(y, L);
  }, nt.useLayoutEffect = function(y, L) {
    return it.H.useLayoutEffect(y, L);
  }, nt.useMemo = function(y, L) {
    return it.H.useMemo(y, L);
  }, nt.useOptimistic = function(y, L) {
    return it.H.useOptimistic(y, L);
  }, nt.useReducer = function(y, L, $) {
    return it.H.useReducer(y, L, $);
  }, nt.useRef = function(y) {
    return it.H.useRef(y);
  }, nt.useState = function(y) {
    return it.H.useState(y);
  }, nt.useSyncExternalStore = function(y, L, $) {
    return it.H.useSyncExternalStore(
      y,
      L,
      $
    );
  }, nt.useTransition = function() {
    return it.H.useTransition();
  }, nt.version = "19.3.1", nt;
}
var _0;
function Io() {
  return _0 || (_0 = 1, Bo.exports = Pg()), Bo.exports;
}
var M0;
function tp() {
  return M0 || (M0 = 1, Lo.exports = Ig()), Lo.exports;
}
var c = tp(), Yt = Io();
const Gt = /* @__PURE__ */ Fg(Yt);
var qo = { exports: {} }, xi = {}, Yo = { exports: {} }, Go = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var O0;
function ep() {
  return O0 || (O0 = 1, (function(s) {
    function f(C, O) {
      var H = C.length;
      C.push(O);
      t: for (; 0 < H; ) {
        var Y = H - 1 >>> 1, X = C[Y];
        if (0 < h(X, O))
          C[Y] = O, C[H] = X, H = Y;
        else break t;
      }
    }
    function p(C) {
      return C.length === 0 ? null : C[0];
    }
    function r(C) {
      if (C.length === 0) return null;
      var O = C[0], H = C.pop();
      if (H !== O) {
        C[0] = H;
        t: for (var Y = 0, X = C.length, yt = X >>> 1; Y < yt; ) {
          var Wt = 2 * (Y + 1) - 1, de = C[Wt], y = Wt + 1, L = C[y];
          if (0 > h(de, H))
            y < X && 0 > h(L, de) ? (C[Y] = L, C[y] = H, Y = y) : (C[Y] = de, C[Wt] = H, Y = Wt);
          else if (y < X && 0 > h(L, H))
            C[Y] = L, C[y] = H, Y = y;
          else break t;
        }
      }
      return O;
    }
    function h(C, O) {
      var H = C.sortIndex - O.sortIndex;
      return H !== 0 ? H : C.id - O.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var b = performance;
      s.unstable_now = function() {
        return b.now();
      };
    } else {
      var M = Date, E = M.now();
      s.unstable_now = function() {
        return M.now() - E;
      };
    }
    var N = [], q = [], w = 1, x = null, B = 3, et = !1, jt = !1, ht = !1, I = !1, ot = typeof setTimeout == "function" ? setTimeout : null, Et = typeof clearTimeout == "function" ? clearTimeout : null, Tt = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(C) {
      for (var O = p(q); O !== null; ) {
        if (O.callback === null) r(q);
        else if (O.startTime <= C)
          r(q), O.sortIndex = O.expirationTime, f(N, O);
        else break;
        O = p(q);
      }
    }
    function _t(C) {
      if (ht = !1, Ot(C), !jt)
        if (p(N) !== null)
          jt = !0, ut || (ut = !0, Zt());
        else {
          var O = p(q);
          O !== null && V(_t, O.startTime - C);
        }
    }
    var ut = !1, lt = -1, it = 5, Kt = -1;
    function W() {
      return I ? !0 : !(s.unstable_now() - Kt < it);
    }
    function At() {
      if (I = !1, ut) {
        var C = s.unstable_now();
        Kt = C;
        var O = !0;
        try {
          t: {
            jt = !1, ht && (ht = !1, Et(lt), lt = -1), et = !0;
            var H = B;
            try {
              e: {
                for (Ot(C), x = p(N); x !== null && !(x.expirationTime > C && W()); ) {
                  var Y = x.callback;
                  if (typeof Y == "function") {
                    x.callback = null, B = x.priorityLevel;
                    var X = Y(
                      x.expirationTime <= C
                    );
                    if (C = s.unstable_now(), typeof X == "function") {
                      x.callback = X, Ot(C), O = !0;
                      break e;
                    }
                    x === p(N) && r(N), Ot(C);
                  } else r(N);
                  x = p(N);
                }
                if (x !== null) O = !0;
                else {
                  var yt = p(q);
                  yt !== null && V(
                    _t,
                    yt.startTime - C
                  ), O = !1;
                }
              }
              break t;
            } finally {
              x = null, B = H, et = !1;
            }
            O = void 0;
          }
        } finally {
          O ? Zt() : ut = !1;
        }
      }
    }
    var Zt;
    if (typeof Tt == "function")
      Zt = function() {
        Tt(At);
      };
    else if (typeof MessageChannel < "u") {
      var Bt = new MessageChannel(), Z = Bt.port2;
      Bt.port1.onmessage = At, Zt = function() {
        Z.postMessage(null);
      };
    } else
      Zt = function() {
        ot(At, 0);
      };
    function V(C, O) {
      lt = ot(function() {
        C(s.unstable_now());
      }, O);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, s.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : it = 0 < C ? Math.floor(1e3 / C) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, s.unstable_next = function(C) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var O = 3;
          break;
        default:
          O = B;
      }
      var H = B;
      B = O;
      try {
        return C();
      } finally {
        B = H;
      }
    }, s.unstable_requestPaint = function() {
      I = !0;
    }, s.unstable_runWithPriority = function(C, O) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var H = B;
      B = C;
      try {
        return O();
      } finally {
        B = H;
      }
    }, s.unstable_scheduleCallback = function(C, O, H) {
      var Y = s.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? Y + H : Y) : H = Y, C) {
        case 1:
          var X = -1;
          break;
        case 2:
          X = 250;
          break;
        case 5:
          X = 1073741823;
          break;
        case 4:
          X = 1e4;
          break;
        default:
          X = 5e3;
      }
      return X = H + X, C = {
        id: w++,
        callback: O,
        priorityLevel: C,
        startTime: H,
        expirationTime: X,
        sortIndex: -1
      }, H > Y ? (C.sortIndex = H, f(q, C), p(N) === null && C === p(q) && (ht ? (Et(lt), lt = -1) : ht = !0, V(_t, H - Y))) : (C.sortIndex = X, f(N, C), jt || et || (jt = !0, ut || (ut = !0, Zt()))), C;
    }, s.unstable_shouldYield = W, s.unstable_wrapCallback = function(C) {
      var O = B;
      return function() {
        var H = B;
        B = O;
        try {
          return C.apply(this, arguments);
        } finally {
          B = H;
        }
      };
    };
  })(Go)), Go;
}
var w0;
function lp() {
  return w0 || (w0 = 1, Yo.exports = ep()), Yo.exports;
}
var Zo = { exports: {} }, fe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var C0;
function ap() {
  if (C0) return fe;
  C0 = 1;
  var s = Io();
  function f(w) {
    var x = "https://react.dev/errors/" + w;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        x += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + w + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p() {
  }
  var r = {
    d: {
      f: p,
      r: function() {
        throw Error(f(522));
      },
      D: p,
      C: p,
      L: p,
      m: p,
      X: p,
      S: p,
      M: p
    },
    p: 0,
    findDOMNode: null
  }, h = Symbol.for("react.portal"), b = Symbol.for("react.recoverable"), M = Symbol.for("react.optimistic_key");
  function E(w, x, B) {
    var et = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: et == null ? null : et === M ? M : "" + et,
      children: w,
      containerInfo: x,
      implementation: B
    };
  }
  var N = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(w, x) {
    if (w === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.browser = function(w) {
    return { $$typeof: b, _reason: w };
  }, fe.createPortal = function(w, x) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(f(299));
    return E(w, x, null, B);
  }, fe.flushSync = function(w) {
    var x = N.T, B = r.p;
    try {
      if (N.T = null, r.p = 2, w) return w();
    } finally {
      N.T = x, r.p = B, r.d.f();
    }
  }, fe.preconnect = function(w, x) {
    typeof w == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, r.d.C(w, x));
  }, fe.prefetchDNS = function(w) {
    typeof w == "string" && r.d.D(w);
  }, fe.preinit = function(w, x) {
    if (typeof w == "string" && x && typeof x.as == "string") {
      var B = x.as, et = q(B, x.crossOrigin), jt = typeof x.integrity == "string" ? x.integrity : void 0, ht = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      B === "style" ? r.d.S(
        w,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: et,
          integrity: jt,
          fetchPriority: ht
        }
      ) : B === "script" && r.d.X(w, {
        crossOrigin: et,
        integrity: jt,
        fetchPriority: ht,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, fe.preinitModule = function(w, x) {
    if (typeof w == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var B = q(
            x.as,
            x.crossOrigin
          );
          r.d.M(w, {
            crossOrigin: B,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && r.d.M(w);
  }, fe.preload = function(w, x) {
    if (typeof w == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var B = x.as, et = q(B, x.crossOrigin);
      r.d.L(w, B, {
        crossOrigin: et,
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
  }, fe.preloadModule = function(w, x) {
    if (typeof w == "string")
      if (x) {
        var B = q(x.as, x.crossOrigin);
        r.d.m(w, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: B,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else r.d.m(w);
  }, fe.requestFormReset = function(w) {
    r.d.r(w);
  }, fe.unstable_batchedUpdates = function(w, x) {
    return w(x);
  }, fe.useFormState = function(w, x, B) {
    return N.H.useFormState(w, x, B);
  }, fe.useFormStatus = function() {
    return N.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var D0;
function np() {
  if (D0) return Zo.exports;
  D0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), Zo.exports = ap(), Zo.exports;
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
var U0;
function ip() {
  if (U0) return xi;
  U0 = 1;
  var s = lp(), f = Io(), p = np();
  function r(t) {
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
  function b(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function M(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function E(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function N(t) {
    if (b(t) !== t)
      throw Error(r(188));
  }
  function q(t) {
    var e = t.alternate;
    if (!e) {
      if (e = b(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return N(n), t;
          if (i === a) return N(n), e;
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var u = !1, o = n.child; o; ) {
          if (o === l) {
            u = !0, l = n, a = i;
            break;
          }
          if (o === a) {
            u = !0, a = n, l = i;
            break;
          }
          o = o.sibling;
        }
        if (!u) {
          for (o = i.child; o; ) {
            if (o === l) {
              u = !0, l = i, a = n;
              break;
            }
            if (o === a) {
              u = !0, a = i, l = n;
              break;
            }
            o = o.sibling;
          }
          if (!u) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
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
  function x(t, e, l, a, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && x(
        t.child,
        e,
        l,
        a,
        n,
        i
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
  function et(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function jt(t) {
    var e = [null, null], l = B(t);
    return l === null || ht(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function ht(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ht(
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
  var ot = null, Et = null;
  function Tt(t, e, l) {
    return t === l ? !0 : t === e ? (ot = t, !0) : !1;
  }
  function Ot(t, e, l) {
    return t === l ? (Et = t, !1) : t === e ? (Et !== null && (ot = t), !0) : !1;
  }
  function _t(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ut(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var i = e; i; i = l(i)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var lt = Object.assign, it = Symbol.for("react.element"), Kt = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), At = Symbol.for("react.fragment"), Zt = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), Z = Symbol.for("react.consumer"), V = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), H = Symbol.for("react.suspense_list"), Y = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), yt = Symbol.for("react.activity"), Wt = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), y = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function J(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var bt = Symbol.for("react.client.reference");
  function xt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case At:
        return "Fragment";
      case Bt:
        return "Profiler";
      case Zt:
        return "StrictMode";
      case O:
        return "Suspense";
      case H:
        return "SuspenseList";
      case yt:
        return "Activity";
      case y:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case W:
          return "Portal";
        case V:
          return t.displayName || "Context";
        case Z:
          return (t._context.displayName || "Context") + ".Consumer";
        case C:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Y:
          return e = t.displayName || null, e !== null ? e : xt(t.type) || "Memo";
        case X:
          e = t._payload, t = t._init;
          try {
            return xt(t(e));
          } catch {
          }
      }
    return null;
  }
  var mt = Array.isArray, K = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, We = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Tn = [], Ml = -1;
  function Ae(t) {
    return { current: t };
  }
  function m(t) {
    0 > Ml || (t.current = Tn[Ml], Tn[Ml] = null, Ml--);
  }
  function T(t, e) {
    Ml++, Tn[Ml] = t.current, t.current = e;
  }
  var R = Ae(null), P = Ae(null), vt = Ae(null), Xt = Ae(null);
  function Be(t, e) {
    switch (T(vt, e), T(P, t), T(R, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Hh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Hh(e), t = Rh(e, t);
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
    m(R), T(R, t);
  }
  function he() {
    m(R), m(P), m(vt);
  }
  function lc(t) {
    var e = t.memoizedState;
    e !== null && (vn._currentValue = e.memoizedState, T(Xt, t)), e = R.current;
    var l = Rh(e, t.type);
    e !== l && (T(P, t), T(R, l));
  }
  function ji(t) {
    P.current === t && (m(R), m(P)), Xt.current === t && (m(Xt), vn._currentValue = We);
  }
  var ac, er;
  function Ol(t) {
    if (ac === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ac = e && e[1] || "", er = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ac + t + er;
  }
  var nc = !1;
  function ic(t, e) {
    if (!t || nc) return "";
    nc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (G) {
                  var v = G;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (G) {
                  v = G;
                }
                U = !1;
                try {
                  var A = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new t();
                } finally {
                  U && (A !== void 0 ? Object.defineProperty(t.prototype, "props", A) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (G) {
                v = G;
              }
              (U = t()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (G) {
            if (G && v && typeof G.stack == "string")
              return [G.stack, v.stack];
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
      var i = a.DetermineComponentFrameRoot(), u = i[0], o = i[1];
      if (u && o) {
        var d = u.split(`
`), j = o.split(`
`);
        for (n = a = 0; a < d.length && !d[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < j.length && !j[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === d.length || n === j.length)
          for (a = d.length - 1, n = j.length - 1; 1 <= a && 0 <= n && d[a] !== j[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (d[a] !== j[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || d[a] !== j[n]) {
                  var _ = `
` + d[a].replace(" at new ", " at ");
                  return t.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", t.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Ol(l) : "";
  }
  function P0(t, e) {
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
        return ic(t.type, !1);
      case 11:
        return ic(t.type.render, !1);
      case 1:
        return ic(t.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function lr(t) {
    try {
      var e = "", l = null;
      do
        e += P0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var uc = Object.prototype.hasOwnProperty, cc = s.unstable_scheduleCallback, sc = s.unstable_cancelCallback, t1 = s.unstable_shouldYield, e1 = s.unstable_requestPaint, Ne = s.unstable_now, l1 = s.unstable_getCurrentPriorityLevel, ar = s.unstable_ImmediatePriority, nr = s.unstable_UserBlockingPriority, zi = s.unstable_NormalPriority, a1 = s.unstable_LowPriority, ir = s.unstable_IdlePriority, n1 = s.log, i1 = s.unstable_setDisableYieldValue, An = null, _e = null;
  function wl(t) {
    if (typeof n1 == "function" && i1(t), _e && typeof _e.setStrictMode == "function")
      try {
        _e.setStrictMode(An, t);
      } catch {
      }
  }
  var Me = Math.clz32 ? Math.clz32 : s1, u1 = Math.log, c1 = Math.LN2;
  function s1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (u1(t) / c1 | 0) | 0;
  }
  var Ei = 256, Ti = 262144, Ai = 4194304;
  function ua(t) {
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
  function Ni(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var o = a & 134217727;
    return o !== 0 ? (a = o & ~i, a !== 0 ? n = ua(a) : (u &= o, u !== 0 ? n = ua(u) : l || (l = o & ~t, l !== 0 && (n = ua(l))))) : (o = a & ~i, o !== 0 ? n = ua(o) : u !== 0 ? n = ua(u) : l || (l = a & ~t, l !== 0 && (n = ua(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Nn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ur(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Me(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function o1(t, e) {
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
  function cr() {
    var t = Ai;
    return Ai <<= 1, (Ai & 62914560) === 0 && (Ai = 4194304), t;
  }
  function oc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function _n(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function r1(t, e, l, a, n, i) {
    var u = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var o = t.entanglements, d = t.expirationTimes, j = t.hiddenUpdates;
    for (l = u & ~l; 0 < l; ) {
      var _ = 31 - Me(l), U = 1 << _;
      o[_] = 0, d[_] = -1;
      var v = j[_];
      if (v !== null)
        for (j[_] = null, _ = 0; _ < v.length; _++) {
          var A = v[_];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~U;
    }
    a !== 0 && sr(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function sr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Me(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function or(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Me(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function rr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : rc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function rc(t) {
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
  function fc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function fr() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : v0(t.type));
  }
  function dr(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var ml = Math.random().toString(36).slice(2), ie = "__reactFiber$" + ml, xe = "__reactProps$" + ml, Ca = "__reactContainer$" + ml, hr = "__reactEvents$" + ml, f1 = "__reactListeners$" + ml, d1 = "__reactHandles$" + ml, mr = "__reactResources$" + ml, Mn = "__reactMarker$" + ml, _i = "__reactLoad$" + ml;
  function Mi(t) {
    delete t[ie], delete t[xe], delete t[f1], delete t[d1];
  }
  function ca(t) {
    var e;
    if (e = t[ie]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ca] || l[ie]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Ph(t); t !== null; ) {
            if (l = t[ie]) return l;
            t = Ph(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Da(t) {
    if (t = t[ie] || t[Ca]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function On(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Ua(t) {
    var e = t[mr];
    return e || (e = t[mr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Mn] = !0;
  }
  function gr(t) {
    t[_i] = void 0;
  }
  var pr = /* @__PURE__ */ new Set(), yr = {};
  function sa(t, e) {
    Ha(t, e), Ha(t + "Capture", e);
  }
  function Ha(t, e) {
    for (yr[t] = e, t = 0; t < e.length; t++)
      pr.add(e[t]);
  }
  var h1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), br = {}, vr = {};
  function m1(t) {
    return uc.call(vr, t) ? !0 : uc.call(br, t) ? !1 : h1.test(t) ? vr[t] = !0 : (br[t] = !0, !1);
  }
  var zt = !1;
  function xr() {
    var t = zt;
    return zt = !1, t;
  }
  function Oi(t, e, l) {
    if (m1(e))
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
  function wi(t, e, l) {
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
  function gl(t, e, l, a) {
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
  function Sr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function g1(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(u) {
          l = "" + u, i.call(this, u);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(u) {
          l = "" + u;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function dc(t) {
    if (!t._valueTracker) {
      var e = Sr(t) ? "checked" : "value";
      t._valueTracker = g1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function jr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Sr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var p1 = /[\n"\\]/g;
  function qe(t) {
    return t.replace(
      p1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function hc(t, e, l, a, n, i, u, o) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Oe(e)) : t.value !== "" + Oe(e) && (t.value = "" + Oe(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? mc(t, Oe(t.value)) : mc(t, Oe(e)) : l != null ? mc(t, Oe(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.name = "" + Oe(o) : t.removeAttribute("name");
  }
  function zr(t, e, l, a, n, i, u, o) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        dc(t);
        return;
      }
      l = l != null ? "" + Oe(l) : "", e = e != null ? "" + Oe(e) : l, o || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = o ? t.checked : !!a, t.defaultChecked = !!a, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), dc(t);
  }
  function mc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ra(t, e, l, a) {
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
  function Er(t, e, l) {
    if (e != null && (e = "" + Oe(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Oe(l) : "";
  }
  function Tr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (mt(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Oe(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), dc(t);
  }
  function La(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var y1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ar(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || y1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Nr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", zt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Ar(t, n, a), zt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Ar(t, i, e[i]);
  }
  function gc(t) {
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
  var b1 = /* @__PURE__ */ new Map([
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
  ]), v1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ci(t) {
    return v1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function al() {
  }
  var pc = null;
  function yc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ba = null, qa = null;
  function _r(t) {
    var e = Da(t);
    if (e && (t = e.stateNode)) {
      var l = t[xe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (hc(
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
                var n = a[xe] || null;
                if (!n) throw Error(r(90));
                hc(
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
              a = l[e], a.form === t.form && jr(a);
          }
          break t;
        case "textarea":
          Er(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ra(t, !!l.multiple, e, !1);
      }
    }
  }
  var bc = !1;
  function Mr(t, e, l) {
    if (bc) return t(e, l);
    bc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (bc = !1, (Ba !== null || qa !== null) && (Cu(), Ba && (e = Ba, t = qa, qa = Ba = null, _r(e), t)))
        for (e = 0; e < t.length; e++) _r(t[e]);
    }
  }
  function wn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[xe] || null;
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
  var pl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vc = !1;
  if (pl)
    try {
      var Cn = {};
      Object.defineProperty(Cn, "passive", {
        get: function() {
          vc = !0;
        }
      }), window.addEventListener("test", Cn, Cn), window.removeEventListener("test", Cn, Cn);
    } catch {
      vc = !1;
    }
  var Cl = null, xc = null, Di = null;
  function Or() {
    if (Di) return Di;
    var t, e = xc, l = e.length, a, n = "value" in Cl ? Cl.value : Cl.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var u = l - t;
    for (a = 1; a <= u && e[l - a] === n[i - a]; a++) ;
    return Di = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Ui(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Hi() {
    return !0;
  }
  function wr() {
    return !1;
  }
  function ge(t) {
    function e(l, a, n, i, u) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var o in t)
        t.hasOwnProperty(o) && (l = t[o], this[o] = l ? l(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Hi : wr, this.isPropagationStopped = wr, this;
    }
    return lt(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Hi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Hi);
      },
      persist: function() {
      },
      isPersistent: Hi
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
  }, Ri = ge(Dl), Dn = lt({}, Dl, { view: 0, detail: 0 }), x1 = ge(Dn), Sc, jc, Un, Li = lt({}, Dn, {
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
    getModifierState: Ec,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Un && (Un && t.type === "mousemove" ? (Sc = t.screenX - Un.screenX, jc = t.screenY - Un.screenY) : jc = Sc = 0, Un = t), Sc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : jc;
    }
  }), Cr = ge(Li), S1 = lt({}, Li, { dataTransfer: 0 }), j1 = ge(S1), z1 = lt({}, Dn, { relatedTarget: 0 }), zc = ge(z1), E1 = lt({}, Dl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), T1 = ge(E1), A1 = lt({}, Dl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), N1 = ge(A1), _1 = lt({}, Dl, { data: 0 }), Dr = ge(_1), M1 = {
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
  }, O1 = {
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
  }, w1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function C1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = w1[t]) ? !!e[t] : !1;
  }
  function Ec() {
    return C1;
  }
  var D1 = lt({}, Dn, {
    key: function(t) {
      if (t.key) {
        var e = M1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ui(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? O1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ec,
    charCode: function(t) {
      return t.type === "keypress" ? Ui(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ui(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), U1 = ge(D1), H1 = lt({}, Li, {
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
  }), Ur = ge(H1), R1 = lt({}, Dl, { submitter: 0 }), L1 = ge(R1), B1 = lt({}, Dn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ec
  }), q1 = ge(B1), Y1 = lt({}, Dl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G1 = ge(Y1), Z1 = lt({}, Li, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), V1 = ge(Z1), X1 = lt({}, Dl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Q1 = ge(X1), k1 = [9, 13, 27, 32], Tc = pl && "CompositionEvent" in window, Hn = null;
  pl && "documentMode" in document && (Hn = document.documentMode);
  var K1 = pl && "TextEvent" in window && !Hn, Hr = pl && (!Tc || Hn && 8 < Hn && 11 >= Hn), Rr = " ", Lr = !1;
  function Br(t, e) {
    switch (t) {
      case "keyup":
        return k1.indexOf(e.keyCode) !== -1;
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
  function qr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ya = !1;
  function J1(t, e) {
    switch (t) {
      case "compositionend":
        return qr(e);
      case "keypress":
        return e.which !== 32 ? null : (Lr = !0, Rr);
      case "textInput":
        return t = e.data, t === Rr && Lr ? null : t;
      default:
        return null;
    }
  }
  function W1(t, e) {
    if (Ya)
      return t === "compositionend" || !Tc && Br(t, e) ? (t = Or(), Di = xc = Cl = null, Ya = !1, t) : null;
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
        return Hr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var $1 = {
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
  function Yr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!$1[t.type] : e === "textarea";
  }
  function Gr(t, e, l, a) {
    Ba ? qa ? qa.push(a) : qa = [a] : Ba = a, e = Bu(e, "onChange"), 0 < e.length && (l = new Ri(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Rn = null, Ln = null;
  function F1(t) {
    Mh(t, 0);
  }
  function Bi(t) {
    var e = On(t);
    if (jr(e)) return t;
  }
  function Zr(t, e) {
    if (t === "change") return e;
  }
  var Vr = !1;
  if (pl) {
    var Ac;
    if (pl) {
      var Nc = "oninput" in document;
      if (!Nc) {
        var Xr = document.createElement("div");
        Xr.setAttribute("oninput", "return;"), Nc = typeof Xr.oninput == "function";
      }
      Ac = Nc;
    } else Ac = !1;
    Vr = Ac && (!document.documentMode || 9 < document.documentMode);
  }
  function Qr() {
    Rn && (Rn.detachEvent("onpropertychange", kr), Ln = Rn = null);
  }
  function kr(t) {
    if (t.propertyName === "value" && Bi(Ln)) {
      var e = [];
      Gr(
        e,
        Ln,
        t,
        yc(t)
      ), Mr(F1, e);
    }
  }
  function I1(t, e, l) {
    t === "focusin" ? (Qr(), Rn = e, Ln = l, Rn.attachEvent("onpropertychange", kr)) : t === "focusout" && Qr();
  }
  function P1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Bi(Ln);
  }
  function tm(t, e) {
    if (t === "click") return Bi(e);
  }
  function em(t, e) {
    if (t === "input" || t === "change")
      return Bi(e);
  }
  function lm(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var we = typeof Object.is == "function" ? Object.is : lm;
  function Bn(t, e) {
    if (we(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!uc.call(e, n) || !we(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function _c(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Kr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Jr(t, e) {
    var l = Kr(t);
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
      l = Kr(l);
    }
  }
  function Wr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Wr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function $r(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = _c(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = _c(t.document);
    }
    return e;
  }
  function Mc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var am = pl && "documentMode" in document && 11 >= document.documentMode, Ga = null, Oc = null, qn = null, wc = !1;
  function Fr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    wc || Ga == null || Ga !== _c(a) || (a = Ga, "selectionStart" in a && Mc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), qn && Bn(qn, a) || (qn = a, a = Bu(Oc, "onSelect"), 0 < a.length && (e = new Ri(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ga)));
  }
  function oa(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Za = {
    animationend: oa("Animation", "AnimationEnd"),
    animationiteration: oa("Animation", "AnimationIteration"),
    animationstart: oa("Animation", "AnimationStart"),
    transitionrun: oa("Transition", "TransitionRun"),
    transitionstart: oa("Transition", "TransitionStart"),
    transitioncancel: oa("Transition", "TransitionCancel"),
    transitionend: oa("Transition", "TransitionEnd")
  }, Cc = {}, Ir = {};
  pl && (Ir = document.createElement("div").style, "AnimationEvent" in window || (delete Za.animationend.animation, delete Za.animationiteration.animation, delete Za.animationstart.animation), "TransitionEvent" in window || delete Za.transitionend.transition);
  function ra(t) {
    if (Cc[t]) return Cc[t];
    if (!Za[t]) return t;
    var e = Za[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ir)
        return Cc[t] = e[l];
    return t;
  }
  var Pr = ra("animationend"), tf = ra("animationiteration"), ef = ra("animationstart"), nm = ra("transitionrun"), im = ra("transitionstart"), um = ra("transitioncancel"), lf = ra("transitionend"), af = /* @__PURE__ */ new Map(), Dc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Dc.push("scrollEnd");
  function $e(t, e) {
    af.set(t, e), sa(e, [t]);
  }
  var cm = 0;
  function yl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = tl.identifierPrefix;
    var l = cm++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function nf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = on;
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
  function bl(t, e) {
    return t = nf(t), e = nf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var qi = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ye = [], Va = 0, Uc = 0;
  function Yi() {
    for (var t = Va, e = Uc = Va = 0; e < t; ) {
      var l = Ye[e];
      Ye[e++] = null;
      var a = Ye[e];
      Ye[e++] = null;
      var n = Ye[e];
      Ye[e++] = null;
      var i = Ye[e];
      if (Ye[e++] = null, a !== null && n !== null) {
        var u = a.pending;
        u === null ? n.next = n : (n.next = u.next, u.next = n), a.pending = n;
      }
      i !== 0 && uf(l, n, i);
    }
  }
  function Gi(t, e, l, a) {
    Ye[Va++] = t, Ye[Va++] = e, Ye[Va++] = l, Ye[Va++] = a, Uc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Hc(t, e, l, a) {
    return Gi(t, e, l, a), Zi(t);
  }
  function fa(t, e) {
    return Gi(t, null, null, e), Zi(t);
  }
  function uf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Me(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function Zi(t) {
    if (50 < ci)
      throw ci = 0, wu = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Xa = {};
  function sm(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Se(t, e, l, a) {
    return new sm(t, e, l, a);
  }
  function Rc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function vl(t, e) {
    var l = t.alternate;
    return l === null ? (l = Se(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function cf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Vi(t, e, l, a, n, i) {
    var u = 0;
    if (a = t, typeof a == "function") Rc(a) && (u = 1);
    else if (typeof a == "string")
      u = Rg(
        t,
        l,
        R.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case yt:
          return t = Se(31, l, e, n), t.elementType = yt, t.lanes = i, t;
        case At:
          return da(l.children, n, i, e);
        case Zt:
          u = 8, n |= 24;
          break;
        case Bt:
          return t = Se(12, l, e, n | 2), t.elementType = Bt, t.lanes = i, t;
        case O:
          return t = Se(13, l, e, n), t.elementType = O, t.lanes = i, t;
        case H:
          return t = Se(19, l, e, n), t.elementType = H, t.lanes = i, t;
        case Wt:
        case y:
          return t = n | 32, t = Se(30, l, e, t), t.elementType = y, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case V:
                u = 10;
                break t;
              case Z:
                u = 9;
                break t;
              case C:
                u = 11;
                break t;
              case Y:
                u = 14;
                break t;
              case X:
                u = 16, a = null;
                break t;
            }
          u = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = Se(u, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function da(t, e, l, a) {
    return t = Se(7, t, a, e), t.lanes = l, t;
  }
  function Lc(t, e, l) {
    return t = Se(6, t, null, e), t.lanes = l, t;
  }
  function sf(t) {
    var e = Se(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Bc(t, e, l) {
    return e = Se(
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
  var of = /* @__PURE__ */ new WeakMap();
  function Ge(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = of.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: lr(e)
      }, of.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: lr(e)
    };
  }
  var Qa = [], ka = 0, Xi = null, Yn = 0, Ze = [], Ve = 0, Ul = null, nl = 1, il = "";
  function xl(t, e) {
    Qa[ka++] = Yn, Qa[ka++] = Xi, Xi = t, Yn = e;
  }
  function rf(t, e, l) {
    Ze[Ve++] = nl, Ze[Ve++] = il, Ze[Ve++] = Ul, Ul = t;
    var a = nl;
    t = il;
    var n = 32 - Me(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Me(e) + n;
    if (30 < i) {
      var u = n - n % 5;
      i = (a & (1 << u) - 1).toString(32), a >>= u, n -= u, nl = 1 << 32 - Me(e) + n | l << n | a, il = i + t;
    } else
      nl = 1 << i | l << n | a, il = t;
  }
  function Qi(t) {
    t.return !== null && (xl(t, 1), rf(t, 1, 0));
  }
  function qc(t) {
    for (; t === Xi; )
      Xi = Qa[--ka], Qa[ka] = null, Yn = Qa[--ka], Qa[ka] = null;
    for (; t === Ul; )
      Ul = Ze[--Ve], Ze[Ve] = null, il = Ze[--Ve], Ze[Ve] = null, nl = Ze[--Ve], Ze[Ve] = null;
  }
  function ff(t, e) {
    Ze[Ve++] = nl, Ze[Ve++] = il, Ze[Ve++] = Ul, nl = e.id, il = e.overflow, Ul = t;
  }
  var le = null, Rt = null, rt = !1, Hl = null, Xe = !1, Yc = Error(r(519));
  function Rl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gn(Ge(e, t)), Yc;
  }
  function df(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ie] = t, e[xe] = a, l) {
      case "dialog":
        dt("cancel", e), dt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        dt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < oi.length; l++)
          dt(oi[l], e);
        break;
      case "source":
        dt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        dt("error", e), dt("load", e);
        break;
      case "details":
        dt("toggle", e);
        break;
      case "input":
        dt("invalid", e), zr(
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
        dt("invalid", e);
        break;
      case "textarea":
        dt("invalid", e), Tr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Dh(e.textContent, l) ? (a.popover != null && (dt("beforetoggle", e), dt("toggle", e)), a.onScroll != null && dt("scroll", e), a.onScrollEnd != null && dt("scrollend", e), a.onClick != null && (e.onclick = al), e = !0) : e = !1, e || Rl(t, !0);
  }
  function ki(t) {
    for (le = t.return; le; )
      switch (le.tag) {
        case 5:
        case 31:
        case 13:
          Xe = !1;
          return;
        case 27:
        case 3:
          Xe = !0;
          return;
        default:
          le = le.return;
      }
  }
  function Ka(t) {
    if (t !== le) return !1;
    if (!rt) return ki(t), rt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || yo(t.type, t.memoizedProps)), l = !l), l && Rt && Rl(t), ki(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Rt = Ih(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Rt = Ih(t);
    } else
      e === 27 ? (e = Rt, Il(t.type) ? (t = Ao, Ao = null, Rt = t) : Rt = e) : Rt = le ? ke(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ha() {
    Rt = le = null, rt = !1;
  }
  function Gc() {
    var t = Hl;
    return t !== null && (Ee === null ? Ee = t : Ee.push.apply(
      Ee,
      t
    ), Hl = null), t;
  }
  function Gn(t) {
    Hl === null ? Hl = [t] : Hl.push(t);
  }
  var Zc = Ae(null), ma = null, Sl = null;
  function Ll(t, e, l) {
    T(Zc, e._currentValue), e._currentValue = l;
  }
  function jl(t) {
    t._currentValue = Zc.current, m(Zc);
  }
  function Ki(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Vc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var u = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var o = i;
          i = n;
          for (var d = 0; d < e.length; d++)
            if (o.context === e[d]) {
              i.lanes |= l, o = i.alternate, o !== null && (o.lanes |= l), Ki(
                i.return,
                l,
                t
              ), a || (u = null);
              break t;
            }
          i = o.next;
        }
      } else if (n.tag === 18) {
        if (u = n.return, u === null) throw Error(r(341));
        u.lanes |= l, i = u.alternate, i !== null && (i.lanes |= l), Ki(u, l, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, u = n.alternate, u !== null && (u.lanes |= l), Ki(
          n.return,
          l,
          t
        ), u = n.child, u = u !== null ? u.sibling : null) : u = n.child;
      if (u !== null) u.return = n;
      else
        for (u = n; u !== null; ) {
          if (u === t) {
            u = null;
            break;
          }
          if (n = u.sibling, n !== null) {
            n.return = u.return, u = n;
            break;
          }
          u = u.return;
        }
      n = u;
    }
  }
  function ga(t, e, l, a) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var u = n.alternate;
        if (u === null) throw Error(r(387));
        if (u = u.memoizedProps, u !== null) {
          var o = n.type;
          we(n.pendingProps.value, u.value) || (t !== null ? t.push(o) : t = [o]);
        }
      } else if (n === Xt.current) {
        if (u = n.alternate, u === null) throw Error(r(387));
        u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(vn) : t = [vn]);
      }
      n = n.return;
    }
    return t !== null && Vc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ji(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!we(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function pa(t) {
    ma = t, Sl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ue(t) {
    return hf(ma, t);
  }
  function Wi(t, e) {
    return ma === null && pa(t), hf(t, e);
  }
  function hf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Sl === null) {
      if (t === null) throw Error(r(308));
      Sl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Sl = Sl.next = e;
    return l;
  }
  var om = typeof AbortController < "u" ? AbortController : function() {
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
  }, rm = s.unstable_scheduleCallback, fm = s.unstable_NormalPriority, $t = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Xc() {
    return {
      controller: new om(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Zn(t) {
    t.refCount--, t.refCount === 0 && rm(fm, function() {
      t.controller.abort();
    });
  }
  function mf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Vn = null;
  function dm(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Xn = null, Qc = 0, ya = 0, Ja = null;
  function hm(t, e) {
    if (Xn === null) {
      var l = Xn = [];
      Qc = 0, ya = co(), Ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Qc++, e.then(gf, gf), e;
  }
  function gf() {
    if (--Qc === 0 && (Vn = null, Xn !== null)) {
      Ja !== null && (Ja.status = "fulfilled");
      var t = Xn;
      Xn = null, ya = 0, Ja = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function mm(t, e) {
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
  var pf = K.S;
  K.S = function(t, e) {
    if (sh = Ne(), typeof e == "object" && e !== null && typeof e.then == "function" && hm(t, e), Vn !== null)
      for (var l = hn; l !== null; )
        mf(l, Vn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = hn; a !== null; )
        mf(a, l), a = a.next;
      if (ya !== 0) {
        a = Vn, a === null && (a = Vn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    pf !== null && pf(t, e);
  };
  var ba = Ae(null);
  function kc() {
    var t = ba.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function $i(t, e) {
    e === null ? T(ba, ba.current) : T(ba, e.pool);
  }
  function yf() {
    var t = kc();
    return t === null ? null : { parent: $t._currentValue, pool: t };
  }
  var Wa = Error(r(460)), Kc = Error(r(474)), Fi = Error(r(542)), Ii = { then: function() {
  } };
  function bf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function vf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(al, al), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Sf(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(al, al);
        else {
          if (t = Ht, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Sf(t), t;
        }
        throw xa = e, Wa;
    }
  }
  function va(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (xa = l, Wa) : l;
    }
  }
  var xa = null;
  function xf() {
    if (xa === null) throw Error(r(459));
    var t = xa;
    return xa = null, t;
  }
  function Sf(t) {
    if (t === Wa || t === Fi)
      throw Error(r(483));
  }
  var $a = null, Qn = 0;
  function Pi(t) {
    var e = Qn;
    return Qn += 1, $a === null && ($a = []), vf($a, t, e);
  }
  function Bl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function tu(t, e) {
    throw e.$$typeof === it ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function jf(t) {
    function e(S, g) {
      if (t) {
        var z = S.deletions;
        z === null ? (S.deletions = [g], S.flags |= 16) : z.push(g);
      }
    }
    function l(S, g) {
      if (!t) return null;
      for (; g !== null; )
        e(S, g), g = g.sibling;
      return null;
    }
    function a(S) {
      for (var g = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? g.set(S.index, S) : g.set(S.key, S), S = S.sibling;
      return g;
    }
    function n(S, g) {
      return S = vl(S, g), S.index = 0, S.sibling = null, S;
    }
    function i(S, g, z) {
      return S.index = z, t ? (z = S.alternate, z !== null ? (z = z.index, z < g ? (S.flags |= 2, g) : z) : (S.flags |= 134217730, g)) : (S.flags |= 1048576, g);
    }
    function u(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function o(S, g, z, D) {
      return g === null || g.tag !== 6 ? (g = Lc(z, S.mode, D), g.return = S, g) : (g = n(g, z), g.return = S, g);
    }
    function d(S, g, z, D) {
      var Q = z.type;
      return Q === At ? (S = _(
        S,
        g,
        z.props.children,
        D,
        z.key
      ), Bl(S, z), S) : g !== null && (g.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === X && va(Q) === g.type) ? (g = n(g, z.props), Bl(g, z), g.return = S, g) : (g = Vi(
        z.type,
        z.key,
        z.props,
        null,
        S.mode,
        D
      ), Bl(g, z), g.return = S, g);
    }
    function j(S, g, z, D) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== z.containerInfo || g.stateNode.implementation !== z.implementation ? (g = Bc(z, S.mode, D), g.return = S, g) : (g = n(g, z.children || []), g.return = S, g);
    }
    function _(S, g, z, D, Q) {
      return g === null || g.tag !== 7 ? (g = da(
        z,
        S.mode,
        D,
        Q
      ), g.return = S, g) : (g = n(g, z), g.return = S, g);
    }
    function U(S, g, z) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Lc(
          "" + g,
          S.mode,
          z
        ), g.return = S, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Kt:
            return z = Vi(
              g.type,
              g.key,
              g.props,
              null,
              S.mode,
              z
            ), Bl(z, g), z.return = S, z;
          case W:
            return g = Bc(
              g,
              S.mode,
              z
            ), g.return = S, g;
          case X:
            return g = va(g), U(S, g, z);
        }
        if (mt(g) || J(g))
          return g = da(
            g,
            S.mode,
            z,
            null
          ), g.return = S, g;
        if (typeof g.then == "function")
          return U(S, Pi(g), z);
        if (g.$$typeof === V)
          return U(
            S,
            Wi(S, g),
            z
          );
        tu(S, g);
      }
      return null;
    }
    function v(S, g, z, D) {
      var Q = g !== null ? g.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return Q !== null ? null : o(S, g, "" + z, D);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Kt:
            return z.key === Q ? d(S, g, z, D) : null;
          case W:
            return z.key === Q ? j(S, g, z, D) : null;
          case X:
            return z = va(z), v(S, g, z, D);
        }
        if (mt(z) || J(z))
          return Q !== null ? null : _(S, g, z, D, null);
        if (typeof z.then == "function")
          return v(
            S,
            g,
            Pi(z),
            D
          );
        if (z.$$typeof === V)
          return v(
            S,
            g,
            Wi(S, z),
            D
          );
        tu(S, z);
      }
      return null;
    }
    function A(S, g, z, D, Q) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return S = S.get(z) || null, o(g, S, "" + D, Q);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Kt:
            return S = S.get(
              D.key === null ? z : D.key
            ) || null, d(g, S, D, Q);
          case W:
            return S = S.get(
              D.key === null ? z : D.key
            ) || null, j(g, S, D, Q);
          case X:
            return D = va(D), A(
              S,
              g,
              z,
              D,
              Q
            );
        }
        if (mt(D) || J(D))
          return S = S.get(z) || null, _(g, S, D, Q, null);
        if (typeof D.then == "function")
          return A(
            S,
            g,
            z,
            Pi(D),
            Q
          );
        if (D.$$typeof === V)
          return A(
            S,
            g,
            z,
            Wi(g, D),
            Q
          );
        tu(g, D);
      }
      return null;
    }
    function G(S, g, z, D) {
      for (var Q = null, pt = null, F = g, tt = g = 0, Pt = null; F !== null && tt < z.length; tt++) {
        F.index > tt ? (Pt = F, F = null) : Pt = F.sibling;
        var St = v(
          S,
          F,
          z[tt],
          D
        );
        if (St === null) {
          F === null && (F = Pt);
          break;
        }
        t && F && St.alternate === null && e(S, F), g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St, F = Pt;
      }
      if (tt === z.length)
        return l(S, F), rt && xl(S, tt), Q;
      if (F === null) {
        for (; tt < z.length; tt++)
          F = U(S, z[tt], D), F !== null && (g = i(
            F,
            g,
            tt
          ), pt === null ? Q = F : pt.sibling = F, pt = F);
        return rt && xl(S, tt), Q;
      }
      for (F = a(F); tt < z.length; tt++)
        Pt = A(
          F,
          S,
          tt,
          z[tt],
          D
        ), Pt !== null && (t && (St = Pt.alternate, St !== null && F.delete(St.key === null ? tt : St.key)), g = i(
          Pt,
          g,
          tt
        ), pt === null ? Q = Pt : pt.sibling = Pt, pt = Pt);
      return t && F.forEach(function(aa) {
        return e(S, aa);
      }), rt && xl(S, tt), Q;
    }
    function k(S, g, z, D) {
      if (z == null) throw Error(r(151));
      for (var Q = null, pt = null, F = g, tt = g = 0, Pt = null, St = z.next(); F !== null && !St.done; tt++, St = z.next()) {
        F.index > tt ? (Pt = F, F = null) : Pt = F.sibling;
        var aa = v(S, F, St.value, D);
        if (aa === null) {
          F === null && (F = Pt);
          break;
        }
        t && F && aa.alternate === null && e(S, F), g = i(aa, g, tt), pt === null ? Q = aa : pt.sibling = aa, pt = aa, F = Pt;
      }
      if (St.done)
        return l(S, F), rt && xl(S, tt), Q;
      if (F === null) {
        for (; !St.done; tt++, St = z.next())
          St = U(S, St.value, D), St !== null && (g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St);
        return rt && xl(S, tt), Q;
      }
      for (F = a(F); !St.done; tt++, St = z.next())
        St = A(F, S, tt, St.value, D), St !== null && (t && (Pt = St.alternate, Pt !== null && F.delete(
          Pt.key === null ? tt : Pt.key
        )), g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St);
      return t && F.forEach(function(Jg) {
        return e(S, Jg);
      }), rt && xl(S, tt), Q;
    }
    function st(S, g, z, D) {
      if (typeof z == "object" && z !== null && z.type === At && z.key === null && z.props.ref === void 0 && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Kt:
            t: {
              for (var Q = z.key; g !== null; ) {
                if (g.key === Q) {
                  if (Q = z.type, Q === At) {
                    if (g.tag === 7) {
                      l(
                        S,
                        g.sibling
                      ), D = n(
                        g,
                        z.props.children
                      ), Bl(D, z), D.return = S, S = D;
                      break t;
                    }
                  } else if (g.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === X && va(Q) === g.type) {
                    l(
                      S,
                      g.sibling
                    ), D = n(g, z.props), Bl(D, z), D.return = S, S = D;
                    break t;
                  }
                  l(S, g);
                  break;
                } else e(S, g);
                g = g.sibling;
              }
              z.type === At ? (D = da(
                z.props.children,
                S.mode,
                D,
                z.key
              ), Bl(D, z), D.return = S, S = D) : (D = Vi(
                z.type,
                z.key,
                z.props,
                null,
                S.mode,
                D
              ), Bl(D, z), D.return = S, S = D);
            }
            return u(S);
          case W:
            t: {
              for (Q = z.key; g !== null; ) {
                if (g.key === Q)
                  if (g.tag === 4 && g.stateNode.containerInfo === z.containerInfo && g.stateNode.implementation === z.implementation) {
                    l(
                      S,
                      g.sibling
                    ), D = n(g, z.children || []), D.return = S, S = D;
                    break t;
                  } else {
                    l(S, g);
                    break;
                  }
                else e(S, g);
                g = g.sibling;
              }
              D = Bc(z, S.mode, D), D.return = S, S = D;
            }
            return u(S);
          case X:
            return z = va(z), st(
              S,
              g,
              z,
              D
            );
        }
        if (mt(z))
          return G(
            S,
            g,
            z,
            D
          );
        if (J(z)) {
          if (Q = J(z), typeof Q != "function") throw Error(r(150));
          return z = Q.call(z), k(
            S,
            g,
            z,
            D
          );
        }
        if (typeof z.then == "function")
          return st(
            S,
            g,
            Pi(z),
            D
          );
        if (z.$$typeof === V)
          return st(
            S,
            g,
            Wi(S, z),
            D
          );
        tu(S, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, g !== null && g.tag === 6 ? (l(S, g.sibling), D = n(g, z), D.return = S, S = D) : (l(S, g), D = Lc(z, S.mode, D), D.return = S, S = D), u(S)) : l(S, g);
    }
    return function(S, g, z, D) {
      try {
        Qn = 0;
        var Q = st(
          S,
          g,
          z,
          D
        );
        return $a = null, Q;
      } catch (F) {
        if (F === Wa || F === Fi) throw F;
        var pt = Se(29, F, null, S.mode);
        return pt.lanes = D, pt.return = S, pt;
      } finally {
      }
    };
  }
  var Sa = jf(!0), zf = jf(!1), ql = !1;
  function Jc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wc(t, e) {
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
  function Gl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Nt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Zi(t), uf(t, null, l), e;
    }
    return Gi(t, a, e, l), Zi(t);
  }
  function kn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, or(t, l);
    }
  }
  function $c(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var u = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = u : i = i.next = u, l = l.next;
        } while (l !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Fc = !1;
  function Kn() {
    if (Fc) {
      var t = Ja;
      if (t !== null) throw t;
    }
  }
  function Jn(t, e, l, a) {
    Fc = !1;
    var n = t.updateQueue;
    ql = !1;
    var i = n.firstBaseUpdate, u = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var d = o, j = d.next;
      d.next = null, u === null ? i = j : u.next = j, u = d;
      var _ = t.alternate;
      _ !== null && (_ = _.updateQueue, o = _.lastBaseUpdate, o !== u && (o === null ? _.firstBaseUpdate = j : o.next = j, _.lastBaseUpdate = d));
    }
    if (i !== null) {
      var U = n.baseState;
      u = 0, _ = j = d = null, o = i;
      do {
        var v = o.lane & -536870913, A = v !== o.lane;
        if (A ? (gt & v) === v : (a & v) === v) {
          v !== 0 && v === ya && (Fc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          t: {
            var G = t, k = o;
            v = e;
            var st = l;
            switch (k.tag) {
              case 1:
                if (G = k.payload, typeof G == "function") {
                  U = G.call(st, U, v);
                  break t;
                }
                U = G;
                break t;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = k.payload, v = typeof G == "function" ? G.call(st, U, v) : G, v == null) break t;
                U = lt({}, U, v);
                break t;
              case 2:
                ql = !0;
            }
          }
          v = o.callback, v !== null && (t.flags |= 64, A && (t.flags |= 8192), A = n.callbacks, A === null ? n.callbacks = [v] : A.push(v));
        } else
          A = {
            lane: v,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, _ === null ? (j = _ = A, d = U) : _ = _.next = A, u |= v;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          A = o, o = A.next, A.next = null, n.lastBaseUpdate = A, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (d = U), n.baseState = d, n.firstBaseUpdate = j, n.lastBaseUpdate = _, i === null && (n.shared.lanes = 0), Jl |= u, t.lanes = u, t.memoizedState = U;
    }
  }
  function Ef(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Tf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Ef(l[t], e);
  }
  var Zl = Ae(null), eu = Ae(0);
  function Af(t, e) {
    t = Nl, T(eu, t), T(Zl, e), Nl = t | e.baseLanes;
  }
  function Ic() {
    T(eu, Nl), T(Zl, Zl.current);
  }
  function Pc() {
    Nl = eu.current, m(Zl), m(eu);
  }
  var ce = Ae(null), me = null;
  function Vl(t) {
    var e = t.alternate;
    T(se, se.current & 1), T(ce, t), me === null && (e === null || Zl.current !== null || e.memoizedState !== null) && (me = t);
  }
  function ts(t) {
    T(se, se.current), T(ce, t), me === null && (me = t);
  }
  function Nf(t) {
    t.tag === 22 ? (T(se, se.current), T(ce, t), me === null && (me = t)) : Xl();
  }
  function Xl() {
    T(se, se.current), T(ce, ce.current);
  }
  function Ce(t) {
    m(ce), me === t && (me = null), m(se);
  }
  var se = Ae(0);
  function Wn(t, e) {
    T(ce, ce.current), T(se, e);
  }
  function es(t) {
    m(se), m(ce), me === t && (me = null);
  }
  function lu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Eo(l) || To(l)))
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
  var zl = 0, ct = null, Ut = null, Ft = null, au = !1, Fa = !1, ja = !1, nu = 0, $n = 0, Ia = null, gm = 0;
  function Qt() {
    throw Error(r(321));
  }
  function ls(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!we(t[l], e[l])) return !1;
    return !0;
  }
  function as(t, e, l, a, n, i) {
    return zl = i, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, K.H = t === null || t.memoizedState === null ? rd : fd, ja = !1, i = l(a, n), ja = !1, Fa && (i = Mf(
      e,
      l,
      a,
      n
    )), _f(t), i;
  }
  function _f(t) {
    K.H = fu;
    var e = Ut !== null && Ut.next !== null;
    if (zl = 0, Ft = Ut = ct = null, au = !1, $n = 0, Ia = null, e) throw Error(r(300));
    t === null || It || (t = t.dependencies, t !== null && Ji(t) && (It = !0));
  }
  function Mf(t, e, l, a) {
    ct = t;
    var n = 0;
    do {
      if (Fa && (Ia = null), $n = 0, Fa = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Ft = Ut = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      K.H = zm, i = e(l, a);
    } while (Fa);
    return i;
  }
  function pm() {
    var t = K.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Fn(e) : e, t = t.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function ns() {
    var t = nu !== 0;
    return nu = 0, t;
  }
  function is(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function us(t) {
    if (au) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      au = !1;
    }
    zl = 0, Ft = Ut = ct = null, Fa = !1, $n = nu = 0, Ia = null;
  }
  function pe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ft === null ? ct.memoizedState = Ft = t : Ft = Ft.next = t, Ft;
  }
  function Jt() {
    if (Ut === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ut.next;
    var e = Ft === null ? ct.memoizedState : Ft.next;
    if (e !== null)
      Ft = e, Ut = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(r(467)) : Error(r(310));
      Ut = t, t = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, Ft === null ? ct.memoizedState = Ft = t : Ft = Ft.next = t;
    }
    return Ft;
  }
  function iu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Fn(t) {
    var e = $n;
    return $n += 1, Ia === null && (Ia = []), t = vf(Ia, t, e), e = ct, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, K.H = e === null || e.memoizedState === null ? rd : fd), t;
  }
  function uu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Fn(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === V) return ue(t);
    }
    throw Error(r(438, String(t)));
  }
  function cs(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = iu(), ct.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = de;
    return e.index++, l;
  }
  function El(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function cu(t) {
    var e = Jt();
    return ss(e, Ut, t);
  }
  function ss(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var u = n.next;
        n.next = i.next, i.next = u;
      }
      e.baseQueue = n = i, a.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var o = u = null, d = null, j = e, _ = !1;
      do {
        var U = j.lane & -536870913;
        if (U !== j.lane ? (gt & U) === U : (zl & U) === U) {
          var v = j.revertLane;
          if (v === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), U === ya && (_ = !0);
          else if ((zl & v) === v) {
            j = j.next, v === ya && (_ = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, d === null ? (o = d = U, u = i) : d = d.next = U, ct.lanes |= v, Jl |= v;
          U = j.action, ja && l(i, U), i = j.hasEagerState ? j.eagerState : l(i, U);
        } else
          v = {
            lane: U,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, d === null ? (o = d = v, u = i) : d = d.next = v, ct.lanes |= U, Jl |= U;
        j = j.next;
      } while (j !== null && j !== e);
      if (d === null ? u = i : d.next = o, !we(i, t.memoizedState) && (It = !0, _ && (l = Ja, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = u, t.baseQueue = d, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function os(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var u = n = n.next;
      do
        i = t(i, u.action), u = u.next;
      while (u !== n);
      we(i, e.memoizedState) || (It = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Of(t, e, l) {
    var a = ct, n = Jt(), i = rt;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var u = !we(
      (Ut || n).memoizedState,
      l
    );
    if (u && (n.memoizedState = l, It = !0), n = n.queue, ds(Df.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, Pa(
      t ? 9 : 8,
      { destroy: void 0 },
      Cf.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Ht === null) throw Error(r(349));
      i || (zl & 127) !== 0 || wf(a, e, l);
    }
    return l;
  }
  function wf(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ct.updateQueue, e === null ? (e = iu(), ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Cf(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Uf(e) && Hf(t);
  }
  function Df(t, e, l) {
    return l(function() {
      Uf(e) && Hf(t);
    });
  }
  function Uf(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !we(t, l);
    } catch {
      return !0;
    }
  }
  function Hf(t) {
    var e = fa(t, 2);
    e !== null && Te(e, t, 2);
  }
  function rs(t) {
    var e = pe();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ja) {
        wl(!0);
        try {
          l();
        } finally {
          wl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: El,
      lastRenderedState: t
    }, e;
  }
  function Rf(t, e, l, a) {
    return t.baseState = l, ss(
      t,
      Ut,
      typeof a == "function" ? a : El
    );
  }
  function ym(t, e, l, a, n) {
    if (ru(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(u) {
          i.listeners.push(u);
        }
      };
      K.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Lf(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Lf(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = K.T, u = {};
      u.types = i !== null ? i.types : null, K.T = u;
      try {
        var o = l(n, a), d = K.S;
        d !== null && d(u, o), Bf(t, e, o);
      } catch (j) {
        fs(t, e, j);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), K.T = i;
      }
    } else
      try {
        i = l(n, a), Bf(t, e, i);
      } catch (j) {
        fs(t, e, j);
      }
  }
  function Bf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        qf(t, e, a);
      },
      function(a) {
        return fs(t, e, a);
      }
    ) : qf(t, e, l);
  }
  function qf(t, e, l) {
    e.status = "fulfilled", e.value = l, Yf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Lf(t, l)));
  }
  function fs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Yf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Yf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Gf(t, e) {
    return e;
  }
  function Zf(t, e) {
    if (rt) {
      var l = Ht.formState;
      if (l !== null) {
        t: {
          var a = ct;
          if (rt) {
            if (Rt) {
              e: {
                for (var n = Rt, i = Xe; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = ke(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Rt = ke(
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
    return l = pe(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Gf,
      lastRenderedState: e
    }, l.queue = a, l = cd.bind(
      null,
      ct,
      a
    ), a.dispatch = l, a = rs(!1), i = ys.bind(
      null,
      ct,
      !1,
      a.queue
    ), a = pe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = ym.bind(
      null,
      ct,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Vf(t) {
    var e = Jt();
    return Xf(e, Ut, t);
  }
  function Xf(t, e, l) {
    if (e = ss(
      t,
      e,
      Gf
    )[0], t = cu(El)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Fn(e);
      } catch (u) {
        throw u === Wa ? Fi : u;
      }
    else a = e;
    e = Jt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (ct.flags |= 2048, Pa(
      9,
      { destroy: void 0 },
      bm.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function bm(t, e) {
    t.action = e;
  }
  function Qf(t) {
    var e = Jt(), l = Ut;
    if (l !== null)
      return Xf(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Pa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ct.updateQueue, e === null && (e = iu(), ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function kf() {
    return Jt().memoizedState;
  }
  function su(t, e, l, a) {
    var n = pe();
    ct.flags |= t, n.memoizedState = Pa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ou(t, e, l, a) {
    var n = Jt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ut !== null && a !== null && ls(a, Ut.memoizedState.deps) ? n.memoizedState = Pa(e, i, l, a) : (ct.flags |= t, n.memoizedState = Pa(
      1 | e,
      i,
      l,
      a
    ));
  }
  function Kf(t, e) {
    su(8390656, 8, t, e);
  }
  function ds(t, e) {
    ou(2048, 8, t, e);
  }
  function vm(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = iu(), ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Jf(t) {
    var e = Jt().memoizedState;
    return vm({ ref: e, nextImpl: t }), function() {
      if ((Nt & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Wf(t, e) {
    return ou(4, 2, t, e);
  }
  function $f(t, e) {
    return ou(4, 4, t, e);
  }
  function Ff(t, e) {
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
  function If(t, e, l) {
    l = l != null ? l.concat([t]) : null, ou(4, 4, Ff.bind(null, e, t), l);
  }
  function hs() {
  }
  function Pf(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ls(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function td(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ls(e, a[1]))
      return a[0];
    if (a = t(), ja) {
      wl(!0);
      try {
        t();
      } finally {
        wl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ms(t, e, l) {
    return l === void 0 || (zl & 1073741824) !== 0 && (gt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = rh(), ct.lanes |= t, Jl |= t, l);
  }
  function ed(t, e, l, a) {
    return we(l, e) ? l : Zl.current !== null ? (t = ms(t, l, a), we(t, e) || (It = !0), t) : (zl & 106) === 0 || (zl & 1073741824) !== 0 && (gt & 261930) === 0 ? (It = !0, t.memoizedState = l) : (t = rh(), ct.lanes |= t, Jl |= t, e);
  }
  function ld(t, e, l, a, n) {
    var i = at.p;
    at.p = i !== 0 && 8 > i ? i : 8;
    var u = K.T, o = {};
    o.types = u !== null ? u.types : null, K.T = o, ys(t, !1, e, l);
    try {
      var d = n(), j = K.S;
      if (j !== null && j(o, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var _ = mm(
          d,
          a
        );
        In(
          t,
          e,
          _,
          Re(t)
        );
      } else
        In(
          t,
          e,
          a,
          Re(t)
        );
    } catch (U) {
      In(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: U },
        Re()
      );
    } finally {
      at.p = i, u !== null && o.types !== null && (u.types = o.types), K.T = u;
    }
  }
  function xm() {
  }
  function gs(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = ad(t).queue;
    ld(
      t,
      n,
      e,
      We,
      l === null ? xm : function() {
        return nd(t), l(a);
      }
    );
  }
  function ad(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: We,
      baseState: We,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: El,
        lastRenderedState: We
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
        lastRenderedReducer: El,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function nd(t) {
    var e = ad(t);
    e.next === null && (e = t.alternate.memoizedState), In(
      t,
      e.next.queue,
      {},
      Re()
    );
  }
  function ps() {
    return ue(vn);
  }
  function id() {
    return Jt().memoizedState;
  }
  function ud() {
    return Jt().memoizedState;
  }
  function Sm(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = Yl(l);
          var a = Gl(e, t, l);
          a !== null && (Te(a, e, l), kn(a, e, l)), e = { cache: Xc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function jm(t, e, l) {
    var a = Re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ru(t) ? sd(e, l) : (l = Hc(t, e, l, a), l !== null && (Te(l, t, a), od(l, e, a)));
  }
  function cd(t, e, l) {
    var a = Re();
    In(t, e, l, a);
  }
  function In(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ru(t)) sd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, o = i(u, l);
          if (n.hasEagerState = !0, n.eagerState = o, we(o, u))
            return Gi(t, e, n, 0), Ht === null && Yi(), !1;
        } catch {
        } finally {
        }
      if (l = Hc(t, e, n, a), l !== null)
        return Te(l, t, a), od(l, e, a), !0;
    }
    return !1;
  }
  function ys(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: co(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ru(t)) {
      if (e) throw Error(r(479));
    } else
      e = Hc(
        t,
        l,
        a,
        2
      ), e !== null && Te(e, t, 2);
  }
  function ru(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function sd(t, e) {
    Fa = au = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function od(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, or(t, l);
    }
  }
  var fu = {
    readContext: ue,
    use: uu,
    useCallback: Qt,
    useContext: Qt,
    useEffect: Qt,
    useImperativeHandle: Qt,
    useLayoutEffect: Qt,
    useInsertionEffect: Qt,
    useMemo: Qt,
    useReducer: Qt,
    useRef: Qt,
    useState: Qt,
    useDebugValue: Qt,
    useDeferredValue: Qt,
    useTransition: Qt,
    useSyncExternalStore: Qt,
    useId: Qt,
    useHostTransitionStatus: Qt,
    useFormState: Qt,
    useActionState: Qt,
    useOptimistic: Qt,
    useMemoCache: Qt,
    useCacheRefresh: Qt,
    useEffectEvent: Qt
  }, rd = {
    readContext: ue,
    use: uu,
    useCallback: function(t, e) {
      return pe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Kf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, su(
        4194308,
        4,
        Ff.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return su(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      su(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = pe();
      e = e === void 0 ? null : e;
      var a = t();
      if (ja) {
        wl(!0);
        try {
          t();
        } finally {
          wl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = pe();
      if (l !== void 0) {
        var n = l(e);
        if (ja) {
          wl(!0);
          try {
            l(e);
          } finally {
            wl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = jm.bind(
        null,
        ct,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = pe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rs(t);
      var e = t.queue, l = cd.bind(null, ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = pe();
      return ms(l, t, e);
    },
    useTransition: function() {
      var t = rs(!1);
      return t = ld.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), pe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ct, n = pe();
      if (rt) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Ht === null)
          throw Error(r(349));
        (gt & 127) !== 0 || wf(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, Kf(Df.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, Pa(
        9,
        { destroy: void 0 },
        Cf.bind(
          null,
          a,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = pe(), e = Ht.identifierPrefix;
      if (rt) {
        var l = il, a = nl;
        l = (a & ~(1 << 32 - Me(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = nu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = gm++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: ps,
    useFormState: Zf,
    useActionState: Zf,
    useOptimistic: function(t) {
      var e = pe();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = ys.bind(
        null,
        ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: cs,
    useCacheRefresh: function() {
      return pe().memoizedState = Sm.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = pe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Nt & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, fd = {
    readContext: ue,
    use: uu,
    useCallback: Pf,
    useContext: ue,
    useEffect: ds,
    useImperativeHandle: If,
    useInsertionEffect: Wf,
    useLayoutEffect: $f,
    useMemo: td,
    useReducer: cu,
    useRef: kf,
    useState: function() {
      return cu(El);
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return ed(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cu(El)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Fn(t),
        e
      ];
    },
    useSyncExternalStore: Of,
    useId: id,
    useHostTransitionStatus: ps,
    useFormState: Vf,
    useActionState: Vf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Rf(l, Ut, t, e);
    },
    useMemoCache: cs,
    useCacheRefresh: ud,
    useEffectEvent: Jf
  }, zm = {
    readContext: ue,
    use: uu,
    useCallback: Pf,
    useContext: ue,
    useEffect: ds,
    useImperativeHandle: If,
    useInsertionEffect: Wf,
    useLayoutEffect: $f,
    useMemo: td,
    useReducer: os,
    useRef: kf,
    useState: function() {
      return os(El);
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Ut === null ? ms(l, t, e) : ed(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = os(El)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Fn(t),
        e
      ];
    },
    useSyncExternalStore: Of,
    useId: id,
    useHostTransitionStatus: ps,
    useFormState: Qf,
    useActionState: Qf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Ut !== null ? Rf(l, Ut, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: cs,
    useCacheRefresh: ud,
    useEffectEvent: Jf
  };
  function bs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : lt({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var vs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (Te(e, t, a), kn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (Te(e, t, a), kn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = Gl(t, a, l), e !== null && (Te(e, t, l), kn(e, t, l));
    }
  };
  function dd(t, e, l, a, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, u) : e.prototype && e.prototype.isPureReactComponent ? !Bn(l, a) || !Bn(n, i) : !0;
  }
  function hd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && vs.enqueueReplaceState(e, e.state, null);
  }
  function za(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = lt({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function md(t) {
    qi(t);
  }
  function gd(t) {
    console.error(t);
  }
  function pd(t) {
    qi(t);
  }
  function du(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function yd(t, e, l) {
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
  function xs(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      du(t, e);
    }, l;
  }
  function bd(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function vd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        yd(e, l, a);
      };
    }
    var u = l.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      yd(e, l, a), typeof n != "function" && (Wl === null ? Wl = /* @__PURE__ */ new Set([this]) : Wl.add(this));
      var o = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function Em(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ga(
        e,
        l,
        n,
        !0
      ), l = ce.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Du() : l.alternate === null && kt === 0 && (kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Ii ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), no(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Ii ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), no(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return no(t, a, n), Du(), !1;
    }
    if (rt)
      return e = ce.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Yc && (t = Error(r(422), { cause: a }), Gn(Ge(t, l)))) : (a !== Yc && (e = Error(r(423), {
        cause: a
      }), Gn(
        Ge(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ge(a, l), n = xs(
        t.stateNode,
        a,
        n
      ), $c(t, n), kt !== 4 && (kt = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Ge(i, l), ui === null ? ui = [i] : ui.push(i), kt !== 4 && (kt = 2), e === null) return !0;
    a = Ge(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = xs(l.stateNode, a, t), $c(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Wl === null || !Wl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = bd(n), vd(
              n,
              t,
              l,
              a
            ), $c(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ss = Error(r(461)), It = !1;
  function te(t, e, l, a) {
    e.child = t === null ? zf(e, null, l, a) : Sa(
      e,
      t.child,
      l,
      a
    );
  }
  function xd(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var u = {};
      for (var o in a)
        o !== "ref" && (u[o] = a[o]);
    } else u = a;
    return pa(e), a = as(
      t,
      e,
      l,
      u,
      i,
      n
    ), o = ns(), t !== null && !It ? (is(t, e, n), Tl(t, e, n)) : (rt && o && Qi(e), e.flags |= 1, te(t, e, a, n), e.child);
  }
  function Sd(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Rc(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, jd(
        t,
        e,
        i,
        a,
        n
      )) : (t = Vi(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Ms(t, n)) {
      var u = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Bn, l(u, a) && t.ref === e.ref)
        return Tl(t, e, n);
    }
    return e.flags |= 1, t = vl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function jd(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Bn(i, a) && t.ref === e.ref)
        if (It = !1, e.pendingProps = a = i, Ms(t, n))
          (t.flags & 131072) !== 0 && (It = !0);
        else
          return e.lanes = t.lanes, Tl(t, e, n);
    }
    return js(
      t,
      e,
      l,
      a,
      n
    );
  }
  function zd(t, e, l, a) {
    var n = a.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, e.child = null;
        return Ed(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && $i(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Af(e, i) : Ic(), Nf(e);
      else
        return a = e.lanes = 536870912, Ed(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? ($i(e, i.cachePool), Af(e, i), Xl(), e.memoizedState = null) : (t !== null && $i(e, null), Ic(), Xl());
    return te(t, e, n, l), e.child;
  }
  function Pn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Ed(t, e, l, a, n) {
    var i = kc();
    return i = i === null ? null : { parent: $t._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && $i(e, null), Ic(), Nf(e), t !== null && ga(t, e, a, !0), e.childLanes = n, null;
  }
  function hu(t, e) {
    return e = mu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Td(t, e, l) {
    return Sa(e, t.child, null, l), t = hu(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function Tm(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (rt) {
        if (a.mode === "hidden")
          return t = hu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Pn(null, t);
        if (ts(e), (t = Rt) ? (t = Fh(
          t,
          Xe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: nl, overflow: il } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = sf(t), l.return = e, e.child = l, le = e, Rt = null)) : t = null, t === null) throw Rl(e);
        return e.lanes = 536870912, null;
      }
      return hu(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if (ts(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Td(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (It || ga(t, e, l, !1), n = (l & t.childLanes) !== 0, It || n) {
        if (Zl.current === null) {
          if (a = Ht, a !== null && (u = rr(a, l), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, fa(t, u), Te(a, t, u), Ss;
          Du();
        }
        e = Td(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Rt = ke(u.nextSibling), le = e, rt = !0, Hl = null, Xe = !1, t !== null && ff(e, t), e = hu(e, a), e.flags |= 134221824;
      return e;
    }
    return t = vl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function tn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function js(t, e, l, a, n) {
    return pa(e), l = as(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ns(), t !== null && !It ? (is(t, e, n), Tl(t, e, n)) : (rt && a && Qi(e), e.flags |= 1, te(t, e, l, n), e.child);
  }
  function Ad(t, e, l, a, n, i) {
    return pa(e), e.updateQueue = null, l = Mf(
      e,
      a,
      l,
      n
    ), _f(t), a = ns(), t !== null && !It ? (is(t, e, i), Tl(t, e, i)) : (rt && a && Qi(e), e.flags |= 1, te(t, e, l, i), e.child);
  }
  function Nd(t, e, l, a, n) {
    if (pa(e), e.stateNode === null) {
      var i = Xa, u = l.contextType;
      typeof u == "object" && u !== null && (i = ue(u)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = vs, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, Jc(e), u = l.contextType, i.context = typeof u == "object" && u !== null ? ue(u) : Xa, i.state = e.memoizedState, u = l.getDerivedStateFromProps, typeof u == "function" && (bs(
        e,
        l,
        u,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && vs.enqueueReplaceState(i, i.state, null), Jn(e, a, i, n), Kn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var o = e.memoizedProps, d = za(l, o);
      i.props = d;
      var j = i.context, _ = l.contextType;
      u = Xa, typeof _ == "object" && _ !== null && (u = ue(_));
      var U = l.getDerivedStateFromProps;
      _ = typeof U == "function" || typeof i.getSnapshotBeforeUpdate == "function", o = e.pendingProps !== o, _ || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o || j !== u) && hd(
        e,
        i,
        a,
        u
      ), ql = !1;
      var v = e.memoizedState;
      i.state = v, Jn(e, a, i, n), Kn(), j = e.memoizedState, o || v !== j || ql ? (typeof U == "function" && (bs(
        e,
        l,
        U,
        a
      ), j = e.memoizedState), (d = ql || dd(
        e,
        l,
        d,
        a,
        v,
        j,
        u
      )) ? (_ || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = j), i.props = a, i.state = j, i.context = u, a = d) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, Wc(t, e), u = e.memoizedProps, _ = za(l, u), i.props = _, U = e.pendingProps, v = i.context, j = l.contextType, d = Xa, typeof j == "object" && j !== null && (d = ue(j)), o = l.getDerivedStateFromProps, (j = typeof o == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== U || v !== d) && hd(
        e,
        i,
        a,
        d
      ), ql = !1, v = e.memoizedState, i.state = v, Jn(e, a, i, n), Kn();
      var A = e.memoizedState;
      u !== U || v !== A || ql || t !== null && t.dependencies !== null && Ji(t.dependencies) ? (typeof o == "function" && (bs(
        e,
        l,
        o,
        a
      ), A = e.memoizedState), (_ = ql || dd(
        e,
        l,
        _,
        a,
        v,
        A,
        d
      ) || t !== null && t.dependencies !== null && Ji(t.dependencies)) ? (j || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, A, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        A,
        d
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = A), i.props = a, i.state = A, i.context = d, a = _) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, tn(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = Sa(
      e,
      t.child,
      null,
      n
    ), e.child = Sa(
      e,
      null,
      l,
      n
    )) : te(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = Tl(
      t,
      e,
      n
    ), t;
  }
  function _d(t, e, l, a) {
    return ha(), e.flags |= 256, te(t, e, l, a), e.child;
  }
  var zs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Es(t) {
    return { baseLanes: t, cachePool: yf() };
  }
  function Ts(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= He), t;
  }
  function Md(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (rt) {
        if (n ? Vl(e) : Xl(), (t = Rt) ? (t = Fh(
          t,
          Xe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ul !== null ? { id: nl, overflow: il } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = sf(t), l.return = e, e.child = l, le = e, Rt = null)) : t = null, t === null) throw Rl(e);
        return To(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Xl(), n = e.mode, i = mu(
        { mode: "hidden", children: i },
        n
      ), a = da(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = Es(l), a.childLanes = Ts(
        t,
        u,
        l
      ), e.memoizedState = zs, Pn(null, a)) : (Vl(e), As(e, i));
    }
    var o = t.memoizedState;
    if (o !== null) {
      var d = o.dehydrated;
      if (d !== null)
        return Am(
          t,
          e,
          i,
          u,
          a,
          d,
          o,
          l
        );
    }
    return n ? (Xl(), n = a.fallback, i = e.mode, o = t.child, d = o.sibling, a = vl(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 1206910976, d !== null ? n = vl(d, n) : (n = da(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Pn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Es(l) : (i = n.cachePool, i !== null ? (o = $t._currentValue, i = i.parent !== o ? { parent: o, pool: o } : i) : i = yf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Ts(
      t,
      u,
      l
    ), e.memoizedState = zs, Pn(t.child, a)) : (Vl(e), l = t.child, t = l.sibling, l = vl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function As(t, e) {
    return e = mu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function mu(t, e) {
    return t = Se(22, t, null, e), t.lanes = 0, t;
  }
  function gu(t, e, l) {
    return Sa(e, t.child, null, l), t = As(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Am(t, e, l, a, n, i, u, o) {
    if (l)
      return e.flags & 256 ? (Vl(e), e.flags &= -257, gu(
        t,
        e,
        o
      )) : e.memoizedState !== null ? (Xl(), e.child = t.child, e.flags |= 128, null) : (Xl(), i = n.fallback, u = e.mode, n = mu(
        { mode: "visible", children: n.children },
        u
      ), i = da(
        i,
        u,
        o,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, Sa(e, t.child, null, o), n = e.child, n.memoizedState = Es(o), n.childLanes = Ts(
        t,
        a,
        o
      ), e.memoizedState = zs, Pn(null, n));
    if (Vl(e), To(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var d = a.dgst;
      return a = d, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Gn({ value: n, source: null, stack: null })), gu(
        t,
        e,
        o
      );
    }
    if (It || ga(t, e, o, !1), a = (o & t.childLanes) !== 0, It || a) {
      if (Zl.current !== null)
        return gu(
          t,
          e,
          o
        );
      if (a = Ht, a !== null && (n = rr(
        a,
        o
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, fa(t, n), Te(a, t, n), Ss;
      return Eo(i) || Du(), gu(
        t,
        e,
        o
      );
    }
    return Eo(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Rt = ke(i.nextSibling), le = e, rt = !0, Hl = null, Xe = !1, t !== null && ff(e, t), e = As(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Od(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Ki(t.return, e, l);
  }
  function wd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && lu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function pu(t, e, l, a, n, i) {
    var u = t.memoizedState;
    u === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = a, u.tail = l, u.tailMode = n, u.treeForkCount = i);
  }
  function Ns(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function _s(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var u = se.current;
    if (e.flags & 128)
      return Wn(e, u), null;
    var o = (u & 2) !== 0;
    if (o ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, Wn(e, u), n === "backwards" && t !== null ? (Ns(t), te(t, e, a, l), Ns(t)) : te(t, e, a, l), a = rt ? Yn : 0, !o && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Od(t, l, e);
        else if (t.tag === 19)
          Od(t, l, e);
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
        l = wd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Ns(e)), pu(
          e,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && lu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        pu(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        pu(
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
        l = wd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), pu(
          e,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return e.child;
  }
  function Cd(t, e, l) {
    var a = e.pendingProps;
    return Ll(e, e.type, a.value), te(t, e, a.children, l), e.child;
  }
  function Tl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Jl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ga(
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
      for (t = e.child, l = vl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = vl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Ms(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ji(t)));
  }
  function Nm(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), Ll(e, $t, t.memoizedState.cache), ha();
        break;
      case 27:
      case 5:
        lc(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ll(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, ts(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Vl(e), e.flags |= 128, null;
          a = ga(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Md(t, e, l) : (Vl(e), t = Tl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Vl(e);
        break;
      case 19:
        if (e.flags & 128)
          return _s(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (ga(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return _s(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Wn(e, se.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ll(e, $t, t.memoizedState.cache);
    }
    return Tl(t, e, l);
  }
  function Dd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        It = !0;
      else {
        if (!Ms(t, l) && (e.flags & 128) === 0)
          return It = !1, Nm(
            t,
            e,
            l
          );
        It = (t.flags & 131072) !== 0;
      }
    else
      It = !1, rt && (e.flags & 1048576) !== 0 && rf(e, Yn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = va(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (a = za(t, a), e.tag = 1, e = Nd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = js(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === C) {
                e.tag = 11, e = xd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Y) {
                e.tag = 14, e = Sd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === V) {
                e.tag = 10, e.type = t, e = Cd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = xt(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return js(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = za(
          a,
          e.pendingProps
        ), Nd(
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
          var i = e.memoizedState;
          n = i.element, Wc(t, e), Jn(e, a, null, l);
          var u = e.memoizedState;
          if (a = u.cache, Ll(e, $t, a), a !== i.cache && Vc(
            e,
            [$t],
            l,
            !0
          ), Kn(), a = u.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = _d(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ge(
                Error(r(424)),
                e
              ), Gn(n), e = _d(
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
              for (Rt = ke(t.firstChild), le = e, rt = !0, Hl = null, Xe = !0, l = zf(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ha(), a === n) {
              e = Tl(
                t,
                e,
                l
              );
              break t;
            }
            te(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return tn(t, e), t === null ? (l = n0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : rt || (e.stateNode = Lh(
          e.type,
          e.pendingProps,
          vt.current,
          e
        )) : e.memoizedState = n0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return lc(e), t === null && rt && (a = e.stateNode = t0(
          e.type,
          e.pendingProps,
          vt.current
        ), le = e, Xe = !0, n = Rt, Il(e.type) ? (Ao = n, Rt = ke(a.firstChild)) : Rt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), tn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && rt && ((n = a = Rt) && (a = Sg(
          a,
          e.type,
          e.pendingProps,
          Xe
        ), a !== null ? (e.stateNode = a, le = e, Rt = ke(a.firstChild), Xe = !1, n = !0) : n = !1), n || Rl(e)), lc(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, a = i.children, yo(n, i) ? a = null : u !== null && yo(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = as(
          t,
          e,
          pm,
          null,
          null,
          l
        ), vn._currentValue = n), tn(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && rt && ((t = l = Rt) && (l = jg(
          l,
          e.pendingProps,
          Xe
        ), l !== null ? (e.stateNode = l, le = e, Rt = null, t = !0) : t = !1), t || Rl(e)), null;
      case 13:
        return Md(t, e, l);
      case 4:
        return Be(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Sa(
          e,
          null,
          a,
          l
        ) : te(t, e, a, l), e.child;
      case 11:
        return xd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, tn(t, e), te(t, e, a, l), e.child;
      case 8:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Cd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, pa(e), n = ue(n), a = a(n), e.flags |= 1, te(t, e, a, l), e.child;
      case 14:
        return Sd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return jd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return _s(t, e, l);
      case 31:
        return Tm(t, e, l);
      case 22:
        return zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return pa(e), a = ue($t), t === null ? (n = kc(), n === null && (n = Ht, i = Xc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, Jc(e), Ll(e, $t, n)) : ((t.lanes & l) !== 0 && (Wc(t, e), Jn(e, null, null, l), Kn()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ll(e, $t, a)) : (a = i.cache, Ll(e, $t, a), a !== n.cache && Vc(
          e,
          [$t],
          l,
          !0
        ))), te(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : rt && Qi(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : tn(t, e), te(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Al(t) {
    t.flags |= 4;
  }
  function Os(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? s0(e, a) : s0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (mh()) t.flags |= 8192;
        else
          throw xa = Ii, Kc;
    } else t.flags &= -16777217;
  }
  function Ud(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !o0(e))
      if (mh()) t.flags |= 8192;
      else
        throw xa = Ii, Kc;
  }
  function yu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? cr() : 536870912, t.lanes |= e, un |= e);
  }
  function ti(t, e) {
    if (!rt)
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
  function _m(t, e, l) {
    var a = e.pendingProps;
    switch (qc(e), e.tag) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), jl($t), he(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ka(e) ? Al(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gc())), Lt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Al(e), i !== null ? (Lt(e), Ud(e, i)) : (Lt(e), Os(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (Al(e), Lt(e), Ud(e, i)) : (Lt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Al(e), Lt(e), Os(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (ji(e), l = vt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Al(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          t = R.current, Ka(e) ? df(e) : (t = t0(n, a, l), e.stateNode = t, Al(e));
        }
        return Lt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ji(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Al(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = R.current, Ka(e))
            df(e);
          else {
            var u = fi(
              vt.current
            );
            switch (i) {
              case 1:
                i = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = u.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? u.createElement("select", {
                      is: a.is
                    }) : u.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? u.createElement(n, { is: a.is }) : u.createElement(n);
                }
            }
            i[ie] = e, i[xe] = a;
            t: for (u = e.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                i.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === e) break t;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === e)
                  break t;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            e.stateNode = i;
            t: switch (re(i, n, a), n) {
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
            a && Al(e);
          }
        }
        return Lt(e), e.subtreeFlags &= -33554433, Os(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Al(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = vt.current, Ka(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = le, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ie] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Dh(t.nodeValue, l)), t || Rl(e, !0);
          } else
            t = fi(t).createTextNode(
              a
            ), t[ie] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ka(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ie] = e;
            } else
              ha(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), t = !1;
          } else
            l = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Lt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ka(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ie] = e;
            } else
              ha(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), n = !1;
          } else
            n = Gc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), yu(e, e.updateQueue), Lt(e), null);
      case 4:
        return he(), t === null && fo(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return jl(e.type), Lt(e), null;
      case 19:
        if (es(e), a = e.memoizedState, a === null) return Lt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) ti(a, !1);
          else {
            if (kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = lu(t), i !== null) {
                  for (e.flags |= 128, ti(a, !1), t = i.updateQueue, e.updateQueue = t, yu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    cf(l, t), l = l.sibling;
                  return Wn(
                    e,
                    se.current & 1 | 2
                  ), rt && xl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ne() > Mu && (e.flags |= 128, n = !0, ti(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = lu(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, yu(e, t), ti(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !rt)
                return Lt(e), null;
            } else
              2 * Ne() - a.renderingStartTime > Mu && l !== 536870912 && (e.flags |= 128, n = !0, ti(a, !1), e.lanes = 4194304);
          a.isBackwards ? (i.sibling = e.child, e.child = i) : (t = a.last, t !== null ? t.sibling = i : e.child = i, a.last = i);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ne(), t.sibling = null, i = se.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || rt ? Wn(e, i) : (l = i, T(ce, e), T(se, l), me === null && (me = e)), rt && xl(e, a.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return Ce(e), Pc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), l = e.updateQueue, l !== null && yu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && m(ba), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), jl($t), Lt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Lt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function Mm(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return jl($t), he(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ji(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(r(340));
          ha();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          ha();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return es(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return he(), null;
      case 10:
        return jl(e.type), null;
      case 22:
      case 23:
        return Ce(e), Pc(), t !== null && m(ba), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return jl($t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Hd(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        jl($t), he();
        break;
      case 26:
      case 27:
      case 5:
        ji(e);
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
        es(e);
        break;
      case 10:
        jl(e.type);
        break;
      case 22:
      case 23:
        Ce(e), Pc(), t !== null && m(ba);
        break;
      case 24:
        jl($t);
    }
  }
  function ei(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var i = l.create, u = l.inst;
            a = i(), u.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      Ct(e, e.return, o);
    }
  }
  function Ql(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var u = a.inst, o = u.destroy;
            if (o !== void 0) {
              u.destroy = void 0, n = e;
              var d = l, j = o;
              try {
                j();
              } catch (_) {
                Ct(
                  n,
                  d,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (_) {
      Ct(e, e.return, _);
    }
  }
  function Rd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Tf(e, l);
      } catch (a) {
        Ct(t, t.return, a);
      }
    }
  }
  function Ld(t, e, l) {
    l.props = za(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ct(t, e, a);
    }
  }
  function ul(t, e) {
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
            var n = t.stateNode, i = yl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Xh(i)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Le(t);
              x(
                t.child,
                !1,
                vg,
                u,
                void 0,
                void 0
              ), t.stateNode = u;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (o) {
      Ct(t, e, o);
    }
  }
  function oe(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ct(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ct(t, e, n);
        }
      else l.current = null;
  }
  function bu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        $h(
          t.stateNode,
          e[l]
        );
  }
  function Bd(t) {
    for (var e = t.return; e !== null && (Cs(e) && $h(t.stateNode, e.stateNode), !ws(e)); )
      e = e.return;
  }
  function li(t) {
    for (var e = t.return; e !== null && (Cs(e) && xg(t.stateNode, e.stateNode), !ws(e)); )
      e = e.return;
  }
  function ws(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Cs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ds(t) {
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
      Ct(t, t.return, n);
    }
  }
  function Us(t, e, l) {
    try {
      var a = t.stateNode;
      eg(a, t.type, l, e), a[xe] = e;
    } catch (n) {
      Ct(t, t.return, n);
    }
  }
  function qd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Il(t.type) || t.tag === 4;
  }
  function Hs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || qd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Il(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = al)), bu(t, a), zt = !0;
    else if (n !== 4 && (n === 27 && (bu(t, a), a = null, Il(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Rs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Rs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function vu(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), bu(t, a), zt = !0;
    else if (n !== 4 && (n === 27 && (bu(t, a), a = null, Il(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (vu(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        vu(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Yd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      re(e, a, l), e[ie] = t, e[xe] = l;
    } catch (i) {
      Ct(t, t.return, i);
    }
  }
  var xu = !1, De = null;
  function Gd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (xu = !0);
  }
  var cl = null;
  function Zd() {
    var t = cl;
    return cl = null, t;
  }
  var je = 0;
  function en(t, e, l, a, n) {
    return je = 0, Vd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Vd(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (a !== null) {
          var o = xo(u);
          a.push(o), o.view && (i = !0);
        } else
          i || xo(u).view && (i = !0);
        xu = !0, Zh(
          u,
          je === 0 ? e : e + "_" + je,
          l
        ), je++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Vd(
        t.child,
        e,
        l,
        a,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function sl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Vh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || sl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Su(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Su(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = bl(e.default, e.share), e !== "none" && (en(
            t,
            l,
            e,
            null,
            !1
          ) || sl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ls(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = yl(a, l), i = bl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? en(t, n, i, null, !1) ? (Su(t), l.paired || e || rn(t, a.onEnter)) : sl(t.child, !1) : Su(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ls(t, e), t = t.sibling;
    else Su(t);
  }
  function Bs(t) {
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
                  var i = bl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (en(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, rn(t, l.onShare)) : sl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Bs(t);
          }
          t = t.sibling;
        }
    }
  }
  function qs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = yl(e, t.stateNode), a = De !== null ? De.get(l) : void 0, n = bl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (en(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, De.delete(l), rn(t, e.onShare)) : rn(t, e.onExit) : sl(t.child, !1)), De !== null && Bs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        qs(t), t = t.sibling;
    else
      De !== null && Bs(t);
  }
  function Xd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = yl(e, t.stateNode);
        e = bl(e.default, e.update), t.flags &= -5, e !== "none" && en(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Xd(t);
      t = t.sibling;
    }
  }
  function Ys(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, sl(t.child, !1));
          }
          Ys(t);
        }
        t = t.sibling;
      }
  }
  function ju(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, sl(t.child, !1), Ys(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ju(t), t = t.sibling;
    else Ys(t);
  }
  function Qd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? sl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Qd(t), t = t.sibling;
  }
  function Gs(t, e, l, a, n, i, u) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (i !== null && je < i.length) {
          var j = i[je], _ = xo(d);
          (j.view || _.view) && (o = !0);
          var U;
          if (U = (t.flags & 4) === 0)
            if (_.clip) U = !0;
            else {
              U = j.rect;
              var v = _.rect;
              U = U.y !== v.y || U.x !== v.x || U.height !== v.height || U.width !== v.width;
            }
          U && (t.flags |= 4), _.abs ? _ = !j.abs : (j = j.rect, _ = _.rect, _ = j.height !== _.height || j.width !== _.width), _ && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Zh(
          d,
          je === 0 ? l : l + "_" + je,
          n
        ), o && (t.flags & 4) !== 0 || (cl === null && (cl = []), cl.push(
          d,
          je === 0 ? a : a + "_" + je,
          e.memoizedProps
        )), je++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Gs(
        t,
        e.child,
        l,
        a,
        n,
        i,
        u
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function kd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = yl(l, a), i = bl(l.default, l.update), u;
        u = t.memoizedState, t.memoizedState = null, a = t;
        var o = t.child;
        je = 0, n = Gs(
          a,
          o,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && rn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && kd(t);
      t = t.sibling;
    }
  }
  var ae = !1, Mt = !1, ol = !1, Zs = !1, Kd = typeof WeakSet == "function" ? WeakSet : Set, ne = null, rl = !1, ai = !1, zu = !1, Vs = !1;
  function Om(t, e, l) {
    if (t = t.containerInfo, go = xn, t = $r(t), Mc(t)) {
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
            var i = n.anchorOffset, u = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, u.nodeType;
            } catch {
              a = null;
              break t;
            }
            var o = 0, d = -1, j = -1, _ = 0, U = 0, v = t, A = null;
            e: for (; ; ) {
              for (var G; v !== a || i !== 0 && v.nodeType !== 3 || (d = o + i), v !== u || n !== 0 && v.nodeType !== 3 || (j = o + n), v.nodeType === 3 && (o += v.nodeValue.length), (G = v.firstChild) !== null; )
                A = v, v = G;
              for (; ; ) {
                if (v === t) break e;
                if (A === a && ++_ === i && (d = o), A === u && ++U === n && (j = o), (G = v.nextSibling) !== null) break;
                v = A, A = v.parentNode;
              }
              v = G;
            }
            a = d === -1 || j === -1 ? null : { start: d, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (po = { focusedElem: t, selectionRange: a }, xn = !1, l = (l & 335544064) === l, ne = e, e = l ? 9270 : 1024; ne !== null; ) {
      if (t = ne, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && qs(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Gd(t), Eu(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && qs(a), Eu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Gd(t), Eu(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ne = a) : (l && Xd(t), Eu(l));
      }
    }
    De = null;
  }
  function Eu(t) {
    for (; ne !== null; ) {
      var e = ne, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = e.stateNode;
            try {
              var u = za(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                u,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (o) {
              Ct(e, e.return, o);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              zo(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zo(a);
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
          l && a !== null && (l = yl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = bl(n.default, n.update), n !== "none" && en(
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
        a.return = e.return, ne = a;
        break;
      }
      ne = e.return;
    }
  }
  function Jd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        fl(t, l), a & 4 && ei(5, l);
        break;
      case 1:
        if (fl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Ct(l, l.return, u);
            }
          else {
            var n = za(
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
            } catch (u) {
              Ct(
                l,
                l.return,
                u
              );
            }
          }
        a & 64 && Rd(l), a & 512 && ul(l, l.return);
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
            Tf(t, e);
          } catch (u) {
            Ct(l, l.return, u);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Yd(l);
      case 26:
      case 5:
        fl(t, l), e === null && a & 4 && Ds(l), a & 512 && ul(l, l.return);
        break;
      case 12:
        fl(t, l);
        break;
      case 31:
        fl(t, l), a & 4 && Id(t, l);
        break;
      case 13:
        fl(t, l), a & 4 && Pd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Zm.bind(
          null,
          l
        ), zg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ae, !a) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ae, n = Mt, ae = a, (Mt = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Pe(
            t,
            l,
            a
          )) : fl(t, l), ae = e, Mt = n;
        }
        break;
      case 30:
        fl(t, l), a & 512 && ul(l, l.return);
        break;
      case 7:
        a & 512 && ul(l, l.return);
      default:
        fl(t, l);
    }
  }
  function Xs(t, e) {
    for (t = t.child; t !== null; )
      Wd(t, e), t = t.sibling;
  }
  function Wd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, u = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
          }
        } catch (d) {
          Ct(t, t.return, d);
        }
        Qs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, zt = !0;
        } catch (d) {
          Ct(t, t.return, d);
        }
        break;
      case 18:
        try {
          var o = t.stateNode;
          e ? Gh(o, !0) : Gh(t.stateNode, !1);
        } catch (d) {
          Ct(t, t.return, d);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Xs(t, e);
        break;
      default:
        Xs(t, e);
    }
  }
  function Qs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Wd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Qs(l, a);
              break t;
            default:
              Qs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function $d(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, $d(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Mi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var qt = null, ze = !1;
  function Fe(t, e, l) {
    for (l = l.child; l !== null; )
      Fd(t, e, l), l = l.sibling;
  }
  function Fd(t, e, l) {
    if (_e && typeof _e.onCommitFiberUnmount == "function")
      try {
        _e.onCommitFiberUnmount(An, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || oe(l, e), Fe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || oe(l, e), li(l);
        var a = qt, n = ze;
        Il(l.type) && (qt = l.stateNode, ze = !1), Fe(
          t,
          e,
          l
        ), e0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qt = a, ze = n;
        break;
      case 5:
        Mt || oe(l, e), li(l);
      case 6:
        if (l.tag === 6 && li(l), a = qt, n = ze, qt = null, Fe(
          t,
          e,
          l
        ), qt = a, ze = n, qt !== null)
          if (ze)
            try {
              (qt.nodeType === 9 ? qt.body : qt.nodeName === "HTML" ? qt.ownerDocument.body : qt).removeChild(l.stateNode), zt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
          else
            try {
              qt.removeChild(l.stateNode), zt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        qt !== null && (ze ? (t = qt, Yh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Sn(t)) : Yh(qt, l.stateNode));
        break;
      case 4:
        a = qt, n = ze, qt = l.stateNode.containerInfo, ze = !0, Fe(
          t,
          e,
          l
        ), qt = a, ze = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ql(2, l, e), Mt || Ql(4, l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (oe(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Ld(
          l,
          e,
          a
        )), Fe(
          t,
          e,
          l
        );
        break;
      case 21:
        Fe(
          t,
          e,
          l
        );
        break;
      case 22:
        Mt = (a = Mt) || l.memoizedState !== null, Fe(
          t,
          e,
          l
        ), Mt = a;
        break;
      case 30:
        oe(l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || oe(l, e), Fe(
          t,
          e,
          l
        );
        break;
      default:
        Fe(
          t,
          e,
          l
        );
    }
  }
  function Id(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Sn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
    }
  }
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Sn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
  }
  function wm(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Kd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Kd()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Tu(t, e) {
    var l = wm(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Vm.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ye(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], u = t, o = e, d = o;
        t: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (Il(d.type)) {
                qt = d.stateNode, ze = !1;
                break t;
              }
              break;
            case 5:
              qt = d.stateNode, ze = !1;
              break t;
            case 3:
            case 4:
              qt = d.stateNode.containerInfo, ze = !0;
              break t;
          }
          d = d.return;
        }
        if (qt === null) throw Error(r(160));
        Fd(u, o, i), qt = null, ze = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        th(e, t, l), e = e.sibling;
  }
  var Ie = null;
  function th(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var u = a[i];
            u.ref.impl = u.nextImpl;
          }
        ye(e, t, l), be(t), n & 4 && (Ql(3, t, t.return), ei(3, t), Ql(5, t, t.return));
        break;
      case 1:
        ye(e, t, l), be(t), n & 512 && (Mt || a === null || oe(a, a.return)), n & 64 && ae && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Ie, ye(e, t, l), be(t), n & 512 && (Mt || a === null || oe(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ae)
                  t.stateNode = Lh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Mn] || a[ie] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), re(a, e, l), a[ie] = t, ee(a), e = a;
                        break t;
                      case "link":
                        if (i = c0(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (a = i[u], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), re(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = c0(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (a = i[u], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), re(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[ie] = t, ee(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ae || Oo(i, t.type, t.stateNode);
            else
              t.stateNode = u0(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : n.count--, l === null ? ae || Oo(i, t.type, t.stateNode) : u0(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Us(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ye(e, t, l), be(t), n & 512 && (Mt || a === null || oe(a, a.return)), a !== null && n & 4 && Us(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = ol, ol = !1, ye(e, t, l), ol = i, be(t), n & 512 && (Mt || a === null || oe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            La(e, ""), zt = !0;
          } catch (_) {
            Ct(t, t.return, _);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Us(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Zs = !0);
        break;
      case 6:
        if (ye(e, t, l), be(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, zt = !0;
          } catch (_) {
            Ct(t, t.return, _);
          }
        }
        break;
      case 3:
        if (zt = !1, Yu = null, i = Ie, Ie = di(e.containerInfo), ye(e, t, l), Ie = i, be(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Sn(e.containerInfo);
          } catch (_) {
            Ct(t, t.return, _);
          }
        Zs && (Zs = !1, eh(t)), zt = !1;
        break;
      case 4:
        n = ol, ol = ae, a = xr(), i = Ie, Ie = di(
          t.stateNode.containerInfo
        ), ye(e, t, l), be(t), Ie = i, zt && ai && (zu = !0), zt = a, ol = n;
        break;
      case 12:
        ye(e, t, l), be(t);
        break;
      case 31:
        ye(e, t, l), be(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 13:
        ye(e, t, l), be(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (_u = Ne()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = a !== null && a.memoizedState !== null;
        var o = ae, d = Mt, j = ol;
        ae = o || i, ol = j || i, Mt = d || u, ye(e, t, l), Mt = d, ol = j, ae = o, be(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || u || ae || Mt || (e = u || Mt, l = ae, a = Mt, ae = i || ae, Mt = e, kl(t, 2), ae = l, Mt = a), !i && ol || Xs(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Tu(t, l))));
        break;
      case 19:
        ye(e, t, l), be(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Tu(t, e)));
        break;
      case 30:
        n & 512 && (Mt || a === null || oe(a, a.return)), n = xr(), i = ai, u = (l & 335544064) === l, o = t.memoizedProps, ai = u && bl(
          o.default,
          o.update
        ) !== "none", ye(e, t, l), be(t), u && a !== null && zt && (t.flags |= 4), ai = i, zt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Mt || a === null || oe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ye(e, t, l), be(t);
    }
  }
  function be(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (qd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Cs(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (ws(n)) break;
          n = n.return;
        }
        var u = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var o = l.stateNode, d = Hs(t);
            vu(
              t,
              d,
              o,
              u
            );
            break;
          case 5:
            var j = l.stateNode;
            l.flags & 32 && (La(j, ""), l.flags &= -33);
            var _ = Hs(t);
            vu(
              t,
              _,
              j,
              u
            );
            break;
          case 3:
          case 4:
            var U = l.stateNode.containerInfo, v = Hs(t);
            Rs(
              t,
              v,
              U,
              u
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (A) {
        Ct(t, t.return, A);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function eh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        eh(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, xn = !0, e.reset(), xn = !1), t = t.sibling;
      }
  }
  function ln(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        lh(e, t), e = e.sibling;
    else kd(e);
  }
  function lh(t, e) {
    var l = t.alternate;
    if (l === null) Ls(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Vs = rl = !1, Zd(), ln(e, t), !rl && !zu) {
            if (t = cl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Vh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Vs = !0;
          }
          cl = null;
          break;
        case 5:
          ln(e, t);
          break;
        case 4:
          a = rl, rl = !1, ln(e, t), rl && (zu = !0), rl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ls(t, !1) : ln(e, t));
          break;
        case 30:
          a = rl, n = Zd(), rl = !1, ln(e, t), rl && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = yl(i, u), u = yl(l.memoizedProps, u);
          var o = bl(i.default, i.update);
          o === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, je = 0, e = Gs(
            t,
            l,
            e,
            u,
            o,
            i,
            !0
          ), je !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (rn(
            t,
            t.memoizedProps.onUpdate
          ), cl = n) : n !== null && (n.push.apply(n, cl), cl = n), rl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          ln(e, t);
      }
  }
  function fl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Jd(t, e.alternate, e), e = e.sibling;
  }
  function kl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ql(4, l, l.return), kl(
            l,
            a
          );
          break;
        case 1:
          oe(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Ld(
            l,
            l.return,
            n
          ), kl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && e0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          oe(l, l.return), l.tag !== 5 && l.tag !== 27 || li(l), kl(
            l,
            a
          );
          break;
        case 6:
          li(l);
          break;
        case 26:
          oe(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Mt || n.parentNode.removeChild(n), kl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && kl(
            l,
            a
          );
          break;
        case 30:
          oe(l, l.return), kl(
            l,
            a
          );
          break;
        case 7:
          oe(l, l.return);
        default:
          kl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Pe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, i = e, u = i.flags, o = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Pe(
            n,
            i,
            l
          ), ei(4, i);
          break;
        case 1:
          if (Pe(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (_) {
              Ct(a, a.return, _);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var d = a.stateNode;
            try {
              var j = n.shared.hiddenCallbacks;
              if (j !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < j.length; n++)
                  Ef(j[n], d);
            } catch (_) {
              Ct(a, a.return, _);
            }
          }
          o && u & 64 && Rd(i), ul(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Yd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Bd(i), Pe(
            n,
            i,
            l
          ), o && a === null && u & 4 && Ds(i), ul(i, i.return);
          break;
        case 6:
          Bd(i);
          break;
        case 26:
          d = i.stateNode, i.memoizedState !== null || d === null || ae || Oo(
            di(d.ownerDocument),
            i.type,
            d
          ), Pe(
            n,
            i,
            l
          ), o && a === null && u & 4 && Ds(i), ul(i, i.return);
          break;
        case 12:
          Pe(
            n,
            i,
            l
          );
          break;
        case 31:
          Pe(
            n,
            i,
            l
          ), o && u & 4 && Id(n, i);
          break;
        case 13:
          Pe(
            n,
            i,
            l
          ), o && u & 4 && Pd(n, i);
          break;
        case 22:
          i.memoizedState === null && Pe(
            n,
            i,
            l
          ), ul(i, i.return);
          break;
        case 30:
          Pe(
            n,
            i,
            l
          ), ul(i, i.return);
          break;
        case 7:
          ul(i, i.return);
        default:
          Pe(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function ks(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Zn(l));
  }
  function Ks(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Zn(t));
  }
  function Qe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        ah(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Qd(e);
  }
  function ah(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && ju(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Qe(
          t,
          e,
          l,
          a
        ), i & 2048 && ei(9, e);
        break;
      case 1:
        Qe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Qe(
          t,
          e,
          l,
          a
        ), n && Vs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Zn(i)));
        break;
      case 12:
        if (i & 2048) {
          Qe(
            t,
            e,
            l,
            a
          ), i = e.stateNode;
          try {
            var u = e.memoizedProps, o = u.id, d = u.onPostCommit;
            typeof d == "function" && d(
              o,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Ct(e, e.return, j);
          }
        } else
          Qe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Qe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Qe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, o = e.alternate, e.memoizedState !== null ? (n && o !== null && o.memoizedState === null && ju(o), u._visibility & 2 ? Qe(
          t,
          e,
          l,
          a
        ) : ni(
          t,
          e
        )) : (n && o !== null && o.memoizedState !== null && ju(e), u._visibility & 2 ? Qe(
          t,
          e,
          l,
          a
        ) : (u._visibility |= 2, an(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && ks(o, e);
        break;
      case 24:
        Qe(
          t,
          e,
          l,
          a
        ), i & 2048 && Ks(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (sl(i.child, !0), sl(e.child, !0))), Qe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Qe(
          t,
          e,
          l,
          a
        );
    }
  }
  function an(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, o = l, d = a, j = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          an(
            i,
            u,
            o,
            d,
            n
          ), ei(8, u);
          break;
        case 23:
          break;
        case 22:
          var _ = u.stateNode;
          u.memoizedState !== null ? _._visibility & 2 ? an(
            i,
            u,
            o,
            d,
            n
          ) : ni(
            i,
            u
          ) : (_._visibility |= 2, an(
            i,
            u,
            o,
            d,
            n
          )), n && j & 2048 && ks(
            u.alternate,
            u
          );
          break;
        case 24:
          an(
            i,
            u,
            o,
            d,
            n
          ), n && j & 2048 && Ks(u.alternate, u);
          break;
        default:
          an(
            i,
            u,
            o,
            d,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ni(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            ni(l, a), n & 2048 && ks(
              a.alternate,
              a
            );
            break;
          case 24:
            ni(l, a), n & 2048 && Ks(a.alternate, a);
            break;
          default:
            ni(l, a);
        }
        e = e.sibling;
      }
  }
  var Ea = 8192;
  function Ta(t, e, l) {
    if (t.subtreeFlags & Ea)
      for (t = t.child; t !== null; )
        nh(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function nh(t, e, l) {
    switch (t.tag) {
      case 26:
        Ta(
          t,
          e,
          l
        ), t.flags & Ea && (t.memoizedState !== null ? Lg(
          l,
          Ie,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && f0(l, t)));
        break;
      case 5:
        Ta(
          t,
          e,
          l
        ), t.flags & Ea && (t = t.stateNode, (e & 335544128) === e && f0(l, t));
        break;
      case 3:
      case 4:
        var a = Ie;
        Ie = di(t.stateNode.containerInfo), Ta(
          t,
          e,
          l
        ), Ie = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ea, Ea = 16777216, Ta(
          t,
          e,
          l
        ), Ea = a) : Ta(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ea) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, De === null && (De = /* @__PURE__ */ new Map()), De.set(a, n);
        }
        Ta(
          t,
          e,
          l
        );
        break;
      default:
        Ta(
          t,
          e,
          l
        );
    }
  }
  function ih(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ii(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, ch(
            a,
            t
          );
        }
      ih(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        uh(t), t = t.sibling;
  }
  function uh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ii(t), t.flags & 2048 && Ql(9, t, t.return);
        break;
      case 3:
        ii(t);
        break;
      case 12:
        ii(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Au(t)) : ii(t);
        break;
      default:
        ii(t);
    }
  }
  function Au(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, ch(
            a,
            t
          );
        }
      ih(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, e, e.return), Au(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Au(e));
          break;
        default:
          Au(e);
      }
      t = t.sibling;
    }
  }
  function ch(t, e) {
    for (; ne !== null; ) {
      var l = ne;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Zn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, ne = a;
      else
        t: for (l = t; ne !== null; ) {
          a = ne;
          var n = a.sibling, i = a.return;
          if ($d(a), a === l) {
            ne = null;
            break t;
          }
          if (n !== null) {
            n.return = i, ne = n;
            break t;
          }
          ne = i;
        }
    }
  }
  var Cm = {
    getCacheForType: function(t) {
      var e = ue($t), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue($t).controller.signal;
    }
  }, Dm = typeof WeakMap == "function" ? WeakMap : Map, Nt = 0, Ht = null, ft = null, gt = 0, wt = 0, Ue = null, Kl = !1, nn = !1, Js = !1, Nl = 0, kt = 0, Jl = 0, Aa = 0, Nu = 0, He = 0, un = 0, ui = null, Ee = null, Ws = !1, _u = 0, sh = 0, Mu = 1 / 0, Ou = null, Wl = null, Vt = 0, tl = null, Na = null, dl = 0, $s = 0, Fs = null, oh = null, cn = null, sn = null, on = null, ci = 0, wu = null;
  function Re() {
    return (Nt & 2) !== 0 && gt !== 0 ? gt & -gt : K.T !== null ? co() : fr();
  }
  function rh() {
    if (He === 0)
      if ((gt & 536870912) === 0 || rt) {
        var t = Ti;
        Ti <<= 1, (Ti & 3932160) === 0 && (Ti = 262144), He = t;
      } else He = 536870912;
    return t = ce.current, t !== null && (t.flags |= 32), He;
  }
  function rn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Xh(
        yl(t.memoizedProps, l)
      )), sn === null && (sn = []), sn.push(e.bind(null, a));
    }
  }
  function Te(t, e, l) {
    (t === Ht && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null) && (fn(t, 0), $l(
      t,
      gt,
      He,
      !1
    )), _n(t, l), ((Nt & 2) === 0 || t !== Ht) && (t === Ht && ((Nt & 2) === 0 && (Aa |= l), kt === 4 && $l(
      t,
      gt,
      He,
      !1
    )), hl(t));
  }
  function fh(t, e, l) {
    if ((Nt & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Nn(t, e), n = a ? Rm(t, e) : Ps(t, e, !0), i = a;
    do {
      if (n === 0) {
        nn && !a && $l(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Um(l)) {
          n = Ps(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var u = 0;
          else
            u = t.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
          if (u !== 0) {
            e = u;
            t: {
              var o = t;
              n = ui;
              var d = o.current.memoizedState.isDehydrated;
              if (d && (fn(o, u).flags |= 256), u = Ps(
                o,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (Js && !d) {
                  o.errorRecoveryDisabledLanes |= i, Aa |= i, n = 4;
                  break t;
                }
                i = Ee, Ee = n, i !== null && (Ee === null ? Ee = i : Ee.push.apply(
                  Ee,
                  i
                ));
              }
              n = u;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          fn(t, 0), $l(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = n, i) {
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
          if ((e & 62914560) === e && (n = _u + 300 - Ne(), 10 < n)) {
            if ($l(
              a,
              e,
              He,
              !Kl
            ), Ni(a, 0, !0) !== 0) break t;
            dl = e, a.timeoutHandle = vo(
              dh.bind(
                null,
                a,
                l,
                Ee,
                Ou,
                Ws,
                e,
                He,
                Aa,
                un,
                Kl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          dh(
            a,
            l,
            Ee,
            Ou,
            Ws,
            e,
            He,
            Aa,
            un,
            Kl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    hl(t);
  }
  function dh(t, e, l, a, n, i, u, o, d, j, _, U, v, A) {
    t.timeoutHandle = -1;
    var G = e.subtreeFlags, k = (i & 335544064) === i;
    if (U = null, (k || G & 8192 || (G & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: al
    }, De = null, nh(
      e,
      i,
      U
    ), k && (G = U, k = t.containerInfo, k = (k.nodeType === 9 ? k : k.ownerDocument).__reactViewTransition, k != null && (G.count++, G.waitingForViewTransition = !0, G = gi.bind(G), k.finished.then(G, G))), G = (i & 62914560) === i ? _u - Ne() : (i & 4194048) === i ? sh - Ne() : 0, G = Bg(
      U,
      G
    ), G !== null)) {
      dl = i, t.cancelPendingCommit = G(
        xh.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          u,
          o,
          d,
          j,
          _,
          U,
          null,
          v,
          A
        )
      ), $l(t, i, u, !j);
      return;
    }
    xh(
      t,
      e,
      i,
      l,
      a,
      n,
      u,
      o,
      d,
      j,
      _,
      U
    );
  }
  function Um(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!we(i(), n)) return !1;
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
    e = ur(t, e), e &= ~Nu, e &= ~Aa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Me(n), u = 1 << i;
      a[i] = -1, n &= ~u;
    }
    l !== 0 && sr(t, l, e);
  }
  function Cu() {
    return (Nt & 6) === 0 ? (si(0), !1) : !0;
  }
  function Is() {
    if (ft !== null) {
      if (wt === 0)
        var t = ft.return;
      else
        t = ft, Sl = ma = null, us(t), $a = null, Qn = 0, t = ft;
      for (; t !== null; )
        Hd(t.alternate, t), t = t.return;
      ft = null;
    }
  }
  function fn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, ng(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), dl = 0, Is(), Ht = t, ft = l = vl(t.current, null), gt = e, wt = 0, Ue = null, Kl = !1, nn = Nn(t, e), Js = !1, un = He = Nu = Aa = Jl = kt = 0, Ee = ui = null, Ws = !1, Nl = ur(t, e), Yi(), l;
  }
  function hh(t, e) {
    ct = null, K.H = fu, e === Wa || e === Fi ? (e = xf(), wt = 3) : e === Kc ? (e = xf(), wt = 4) : wt = e === Ss ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ue = e, ft === null && (kt = 1, du(
      t,
      Ge(e, t.current)
    ));
  }
  function mh() {
    var t = ce.current;
    return t === null ? !0 : (gt & 4194048) === gt ? me === null : (gt & 62914560) === gt || (gt & 536870912) !== 0 ? t === me : !1;
  }
  function gh() {
    var t = K.H;
    return K.H = fu, t === null ? fu : t;
  }
  function ph() {
    var t = K.A;
    return K.A = Cm, t;
  }
  function Du() {
    kt = 4, Kl || (gt & 4194048) !== gt && ce.current !== null || (nn = !0), (Jl & 134217727) === 0 && (Aa & 134217727) === 0 || Ht === null || $l(
      Ht,
      gt,
      He,
      !1
    );
  }
  function Ps(t, e, l) {
    var a = Nt;
    Nt |= 2;
    var n = gh(), i = ph();
    (Ht !== t || gt !== e) && (Ou = null, fn(t, e)), e = !1;
    var u = kt;
    t: do
      try {
        if (wt !== 0 && ft !== null) {
          var o = ft, d = Ue;
          switch (wt) {
            case 8:
              Is(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ce.current === null && (e = !0);
              var j = wt;
              if (wt = 0, Ue = null, dn(t, o, d, j), l && nn) {
                u = 0;
                break t;
              }
              break;
            default:
              j = wt, wt = 0, Ue = null, dn(t, o, d, j);
          }
        }
        Hm(), u = kt;
        break;
      } catch (_) {
        hh(t, _);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Sl = ma = null, Nt = a, K.H = n, K.A = i, ft === null && (Ht = null, gt = 0, Yi()), u;
  }
  function Hm() {
    for (; ft !== null; ) yh(ft);
  }
  function Rm(t, e) {
    var l = Nt;
    Nt |= 2;
    var a = gh(), n = ph();
    Ht !== t || gt !== e ? (Ou = null, Mu = Ne() + 500, fn(t, e)) : nn = Nn(
      t,
      e
    );
    t: do
      try {
        if (wt !== 0 && ft !== null) {
          e = ft;
          var i = Ue;
          e: switch (wt) {
            case 1:
              wt = 0, Ue = null, dn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (bf(i)) {
                wt = 0, Ue = null, bh(e);
                break;
              }
              e = function() {
                wt !== 2 && wt !== 9 || Ht !== t || (wt = 7), hl(t);
              }, i.then(e, e);
              break t;
            case 3:
              wt = 7;
              break t;
            case 4:
              wt = 5;
              break t;
            case 7:
              bf(i) ? (wt = 0, Ue = null, bh(e)) : (wt = 0, Ue = null, dn(t, e, i, 7));
              break;
            case 5:
              var u = null;
              switch (ft.tag) {
                case 26:
                  u = ft.memoizedState;
                case 5:
                case 27:
                  var o = ft;
                  if (u ? o0(u) : o.stateNode.complete) {
                    wt = 0, Ue = null;
                    var d = o.sibling;
                    if (d !== null) ft = d;
                    else {
                      var j = o.return;
                      j !== null ? (ft = j, Uu(j)) : ft = null;
                    }
                    break e;
                  }
              }
              wt = 0, Ue = null, dn(t, e, i, 5);
              break;
            case 6:
              wt = 0, Ue = null, dn(t, e, i, 6);
              break;
            case 8:
              Is(), kt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Lm();
        break;
      } catch (_) {
        hh(t, _);
      }
    while (!0);
    return Sl = ma = null, K.H = a, K.A = n, Nt = l, ft !== null ? 0 : (Ht = null, gt = 0, Yi(), kt);
  }
  function Lm() {
    for (; ft !== null && !t1(); )
      yh(ft);
  }
  function yh(t) {
    var e = Dd(t.alternate, t, Nl);
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : ft = e;
  }
  function bh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ad(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          gt
        );
        break;
      case 11:
        e = Ad(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          gt
        );
        break;
      case 5:
        us(e);
        var a = e;
        a === le && (rt ? (ki(a), a.tag === 5 && a.stateNode != null && (Rt = a.stateNode)) : (ki(a), rt = !0));
      default:
        Hd(l, e), e = ft = cf(e, Nl), e = Dd(l, e, Nl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Uu(t) : ft = e;
  }
  function dn(t, e, l, a) {
    Sl = ma = null, us(e), $a = null, Qn = 0;
    var n = e.return;
    try {
      if (Em(
        t,
        n,
        e,
        l,
        gt
      )) {
        kt = 1, du(
          t,
          Ge(l, t.current)
        ), ft = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw ft = n, i;
      kt = 1, du(
        t,
        Ge(l, t.current)
      ), ft = null;
      return;
    }
    e.flags & 32768 ? (rt || a === 1 ? t = !0 : nn || (gt & 536870912) !== 0 ? t = !1 : (Kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), vh(e, t)) : Uu(e);
  }
  function Uu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        vh(
          e,
          Kl
        );
        return;
      }
      t = e.return;
      var l = _m(
        e.alternate,
        e,
        Nl
      );
      if (l !== null) {
        ft = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        ft = e;
        return;
      }
      ft = e = t;
    } while (e !== null);
    kt === 0 && (kt = 5);
  }
  function vh(t, e) {
    do {
      var l = Mm(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, ft = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        ft = t;
        return;
      }
      ft = t = l;
    } while (t !== null);
    kt = 6, ft = null;
  }
  function xh(t, e, l, a, n, i, u, o, d, j, _, U) {
    t.cancelPendingCommit = null;
    do
      Hu();
    while (Vt !== 0);
    if ((Nt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Ht && (ft = Ht = null, gt = 0), Na = e, tl = t, dl = l, Fs = n, oh = a, Bm(
        t,
        e,
        l,
        u,
        o,
        d,
        U
      );
    }
  }
  function Bm(t, e, l, a, n, i, u) {
    var o = e.lanes | e.childLanes;
    if ($s = o, o |= Uc, r1(
      t,
      l,
      o,
      a,
      n,
      i
    ), sn = null, (l & 335544064) === l ? (on = dm(t), a = 10262) : (on = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Xm(zi, function() {
      return ao(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), xu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = K.T, K.T = null, n = at.p, at.p = 2, i = Nt, Nt |= 4;
      try {
        Om(t, e, l);
      } finally {
        Nt = i, at.p = n, K.T = a;
      }
    }
    Vt = 1, xu ? cn = rg(
      u,
      t.containerInfo,
      on,
      to,
      eo,
      Ym,
      lo,
      ao,
      qm
    ) : (to(), eo(), lo());
  }
  function qm(t) {
    if (Vt !== 0) {
      var e = tl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Ym() {
    Vt === 3 && (Vt = 0, lh(Na, tl), Vt = 4);
  }
  function to() {
    if (Vt === 1) {
      Vt = 0;
      var t = tl, e = Na, l = dl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = K.T, K.T = null;
        var n = at.p;
        at.p = 2;
        var i = Nt;
        Nt |= 4;
        try {
          ai = zu = !1, th(e, t, l), l = po;
          var u = $r(t.containerInfo), o = l.focusedElem, d = l.selectionRange;
          if (u !== o && o && o.ownerDocument && Wr(
            o.ownerDocument.documentElement,
            o
          )) {
            if (d !== null && Mc(o)) {
              var j = d.start, _ = d.end;
              if (_ === void 0 && (_ = j), "selectionStart" in o)
                o.selectionStart = j, o.selectionEnd = Math.min(
                  _,
                  o.value.length
                );
              else {
                var U = o.ownerDocument || document, v = U && U.defaultView || window;
                if (v.getSelection) {
                  var A = v.getSelection(), G = o.textContent.length, k = Math.min(d.start, G), st = d.end === void 0 ? k : Math.min(d.end, G);
                  !A.extend && k > st && (u = st, st = k, k = u);
                  var S = Jr(
                    o,
                    k
                  ), g = Jr(
                    o,
                    st
                  );
                  if (S && g && (A.rangeCount !== 1 || A.anchorNode !== S.node || A.anchorOffset !== S.offset || A.focusNode !== g.node || A.focusOffset !== g.offset)) {
                    var z = U.createRange();
                    z.setStart(S.node, S.offset), A.removeAllRanges(), k > st ? (A.addRange(z), A.extend(g.node, g.offset)) : (z.setEnd(g.node, g.offset), A.addRange(z));
                  }
                }
              }
            }
            for (U = [], A = o; A = A.parentNode; )
              A.nodeType === 1 && U.push({
                element: A,
                left: A.scrollLeft,
                top: A.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < U.length; o++) {
              var D = U[o];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          xn = !!go, po = go = null;
        } finally {
          Nt = i, at.p = n, K.T = a;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function eo() {
    if (Vt === 2) {
      Vt = 0;
      var t = tl, e = Na, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = K.T, K.T = null;
        var a = at.p;
        at.p = 2;
        var n = Nt;
        Nt |= 4;
        try {
          Jd(t, e.alternate, e);
        } finally {
          Nt = n, at.p = a, K.T = l;
        }
      }
      Vt = 3;
    }
  }
  function lo() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = cn;
      cn = null, e1();
      var e = tl, l = Na, a = dl, n = oh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Vt = 5 : (Vt = 0, Na = tl = null, Sh(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Wl = null), fc(a), l = l.stateNode, _e && typeof _e.onCommitFiberRoot == "function")
        try {
          _e.onCommitFiberRoot(
            An,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = K.T, i = at.p, at.p = 2, K.T = null;
        try {
          for (var u = e.onRecoverableError, o = 0; o < n.length; o++) {
            var d = n[o];
            u(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          K.T = l, at.p = i;
        }
      }
      if (n = sn, u = on, on = null, n !== null && (sn = null, u === null && (u = []), t !== null))
        for (d = 0; d < n.length; d++)
          l = (0, n[d])(
            u
          ), l !== void 0 && t.finished.finally(l);
      (dl & 3) !== 0 && Hu(), hl(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === wu ? ci++ : (ci = 0, wu = e) : (ci = 0, wu = null), si(0);
    }
  }
  function Sh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Zn(e)));
  }
  function Hu() {
    return cn !== null && (cn.skipTransition(), cn = null), to(), eo(), lo(), ao();
  }
  function ao() {
    if (Vt !== 5) return !1;
    var t = tl, e = $s;
    $s = 0;
    var l = fc(dl), a = K.T, n = at.p;
    try {
      at.p = 32 > l ? 32 : l, K.T = null, l = Fs, Fs = null;
      var i = tl, u = dl;
      if (Vt = 0, Na = tl = null, dl = 0, (Nt & 6) !== 0) throw Error(r(331));
      var o = Nt;
      if (Nt |= 4, uh(i.current), ah(
        i,
        i.current,
        u,
        l
      ), Nt = o, si(0, !1), _e && typeof _e.onPostCommitFiberRoot == "function")
        try {
          _e.onPostCommitFiberRoot(An, i);
        } catch {
        }
      return !0;
    } finally {
      at.p = n, K.T = a, Sh(t, e);
    }
  }
  function jh(t, e, l) {
    e = Ge(l, e), e = xs(t.stateNode, e, 2), t = Gl(t, e, 2), t !== null && (_n(t, 2), hl(t));
  }
  function Ct(t, e, l) {
    if (t.tag === 3)
      jh(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          jh(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Wl === null || !Wl.has(a))) {
            t = Ge(l, t), l = bd(2), a = Gl(e, l, 2), a !== null && (vd(
              l,
              a,
              e,
              t
            ), _n(a, 2), hl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function no(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Dm();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Js = !0, n.add(l), t = Gm.bind(null, t, e, l), e.then(t, t));
  }
  function Gm(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (gt & l) === l && ((kt === 4 || kt === 3 && (gt & 62914560) === gt && 300 > Ne() - _u) && (Nt & 2) === 0 ? fn(t, 0) : Nu |= l, un === gt && (un = 0)), hl(t);
  }
  function zh(t, e) {
    e === 0 && (e = cr()), t = fa(t, e), t !== null && (_n(t, e), hl(t));
  }
  function Zm(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), zh(t, l);
  }
  function Vm(t, e) {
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
    a !== null && a.delete(e), zh(t, l);
  }
  function Xm(t, e) {
    return cc(t, e);
  }
  var hn = null, mn = null, io = !1, Ru = !1, uo = !1, Fl = 0;
  function hl(t) {
    t !== mn && t.next === null && (mn === null ? hn = mn = t : mn = mn.next = t), Ru = !0, io || (io = !0, km());
  }
  function si(t, e) {
    if (!uo && Ru) {
      uo = !0;
      do
        for (var l = !1, a = hn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = a.suspendedLanes, o = a.pingedLanes;
              i = (1 << 31 - Me(42 | t) + 1) - 1, i &= n & ~(u & ~o), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Nh(a, i));
          } else
            i = gt, i = Ni(
              a,
              a === Ht ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Nn(a, i) || (l = !0, Nh(a, i));
          a = a.next;
        }
      while (l);
      uo = !1;
    }
  }
  function Qm() {
    Eh();
  }
  function Eh() {
    Ru = io = !1;
    var t = 0;
    Fl !== 0 && ag() && (t = Fl);
    for (var e = Ne(), l = null, a = hn; a !== null; ) {
      var n = a.next, i = Th(a, e);
      i === 0 ? (a.next = null, l === null ? hn = n : l.next = n, n === null && (mn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (Ru = !0)), a = n;
    }
    Vt !== 0 && Vt !== 5 || si(t), Fl !== 0 && (Fl = 0);
  }
  function Th(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - Me(i), o = 1 << u, d = n[u];
      d === -1 ? ((o & l) === 0 || (o & a) !== 0) && (n[u] = o1(o, e)) : d <= e && (t.expiredLanes |= o), i &= ~o;
    }
    if (e = Ht, l = gt, l = Ni(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && sc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Nn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && sc(a), fc(l)) {
        case 2:
        case 8:
          l = nr;
          break;
        case 32:
          l = zi;
          break;
        case 268435456:
          l = ir;
          break;
        default:
          l = zi;
      }
      return a = Ah.bind(null, t), l = cc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && sc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Ah(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Hu() && t.callbackNode !== l)
      return null;
    var a = gt;
    return a = Ni(
      t,
      t === Ht ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (fh(t, a, e), Th(t, Ne()), t.callbackNode != null && t.callbackNode === l ? Ah.bind(null, t) : null);
  }
  function Nh(t, e) {
    if (Hu()) return null;
    fh(t, e, !0);
  }
  function km() {
    ig(function() {
      (Nt & 6) !== 0 ? cc(
        ar,
        Qm
      ) : Eh();
    });
  }
  function co() {
    if (Fl === 0) {
      var t = ya;
      t === 0 && (t = Ei, Ei <<= 1, (Ei & 261888) === 0 && (Ei = 256)), Fl = t;
    }
    return Fl;
  }
  function _h(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ci(t);
  }
  function Km(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = _h(
        (n[xe] || null).action
      ), u = a.submitter;
      u && (e = (e = u[xe] || null) ? _h(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var o = new Ri(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Fl !== 0) {
                  var d = new FormData(n, u);
                  gs(
                    l,
                    {
                      pending: !0,
                      data: d,
                      method: n.method,
                      action: i
                    },
                    null,
                    d
                  );
                }
              } else
                typeof i == "function" && (o.preventDefault(), d = new FormData(n, u), gs(
                  l,
                  {
                    pending: !0,
                    data: d,
                    method: n.method,
                    action: i
                  },
                  i,
                  d
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var so = 0; so < Dc.length; so++) {
    var oo = Dc[so], Jm = oo.toLowerCase(), Wm = oo[0].toUpperCase() + oo.slice(1);
    $e(
      Jm,
      "on" + Wm
    );
  }
  $e(Pr, "onAnimationEnd"), $e(tf, "onAnimationIteration"), $e(ef, "onAnimationStart"), $e("dblclick", "onDoubleClick"), $e("focusin", "onFocus"), $e("focusout", "onBlur"), $e(nm, "onTransitionRun"), $e(im, "onTransitionStart"), $e(um, "onTransitionCancel"), $e(lf, "onTransitionEnd"), Ha("onMouseEnter", ["mouseout", "mouseover"]), Ha("onMouseLeave", ["mouseout", "mouseover"]), Ha("onPointerEnter", ["pointerout", "pointerover"]), Ha("onPointerLeave", ["pointerout", "pointerover"]), sa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), sa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), sa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), sa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), sa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), sa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var oi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), $m = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oi)
  );
  function Mh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var u = a.length - 1; 0 <= u; u--) {
            var o = a[u], d = o.instance, j = o.currentTarget;
            if (o = o.listener, d !== i && n.isPropagationStopped())
              break t;
            i = o, n.currentTarget = j;
            try {
              i(n);
            } catch (_) {
              qi(_);
            }
            n.currentTarget = null, i = d;
          }
        else
          for (u = 0; u < a.length; u++) {
            if (o = a[u], d = o.instance, j = o.currentTarget, o = o.listener, d !== i && n.isPropagationStopped())
              break t;
            i = o, n.currentTarget = j;
            try {
              i(n);
            } catch (_) {
              qi(_);
            }
            n.currentTarget = null, i = d;
          }
      }
    }
  }
  function dt(t, e) {
    var l = e[hr];
    l === void 0 && (l = e[hr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Oh(e, t, 2, !1), l.add(a));
  }
  function ro(t, e, l) {
    var a = 0;
    e && (a |= 4), Oh(
      l,
      t,
      a,
      e
    );
  }
  var Lu = "_reactListening" + Math.random().toString(36).slice(2);
  function fo(t) {
    if (!t[Lu]) {
      t[Lu] = !0, pr.forEach(function(l) {
        l !== "selectionchange" && ($m.has(l) || ro(l, !1, t), ro(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Lu] || (e[Lu] = !0, ro("selectionchange", !1, e));
    }
  }
  function Oh(t, e, l, a) {
    switch (v0(e)) {
      case 2:
        var n = Zg;
        break;
      case 8:
        n = Vg;
        break;
      default:
        n = Co;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !vc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function ho(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var u = a.tag;
        if (u === 3 || u === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (u === 4)
            for (u = a.return; u !== null; ) {
              var d = u.tag;
              if ((d === 3 || d === 4) && u.stateNode.containerInfo === n)
                return;
              u = u.return;
            }
          for (; o !== null; ) {
            if (u = ca(o), u === null) return;
            if (d = u.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              a = i = u;
              continue t;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    Mr(function() {
      var j = i, _ = yc(l), U = [];
      t: {
        var v = af.get(t);
        if (v !== void 0) {
          var A = Ri, G = t;
          switch (t) {
            case "keypress":
              if (Ui(l) === 0) break t;
            case "keydown":
            case "keyup":
              A = U1;
              break;
            case "focusin":
              G = "focus", A = zc;
              break;
            case "focusout":
              G = "blur", A = zc;
              break;
            case "beforeblur":
            case "afterblur":
              A = zc;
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
              A = Cr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = j1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = q1;
              break;
            case Pr:
            case tf:
            case ef:
              A = T1;
              break;
            case lf:
              A = G1;
              break;
            case "scroll":
            case "scrollend":
              A = x1;
              break;
            case "wheel":
              A = V1;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = N1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = Ur;
              break;
            case "submit":
              A = L1;
              break;
            case "toggle":
            case "beforetoggle":
              A = Q1;
          }
          var k = (e & 4) !== 0, st = !k && (t === "scroll" || t === "scrollend"), S = k ? v !== null ? v + "Capture" : null : v;
          k = [];
          for (var g = j, z; g !== null; ) {
            var D = g;
            if (z = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || z === null || S === null || (D = wn(g, S), D != null && k.push(
              ri(g, D, z)
            )), st) break;
            g = g.return;
          }
          0 < k.length && (v = new A(
            v,
            G,
            null,
            l,
            _
          ), U.push({ event: v, listeners: k }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (A = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout", A && l !== pc && (G = l.relatedTarget || l.fromElement) && (ca(G) || G[Ca]))
            break t;
          (v || A) && (G = _.window === _ ? _ : (A = _.ownerDocument) ? A.defaultView || A.parentWindow : window, v ? (A = l.relatedTarget || l.toElement, v = j, A = A ? ca(A) : null, A !== null && (st = b(A), k = A.tag, A !== st || k !== 5 && k !== 27 && k !== 6) && (A = null)) : (v = null, A = j), v !== A && (k = Cr, D = "onMouseLeave", S = "onMouseEnter", g = "mouse", (t === "pointerout" || t === "pointerover") && (k = Ur, D = "onPointerLeave", S = "onPointerEnter", g = "pointer"), st = v == null ? G : On(v), z = A == null ? G : On(A), G = new k(
            D,
            g + "leave",
            v,
            l,
            _
          ), G.target = st, G.relatedTarget = z, D = null, ca(_) === j && (k = new k(
            S,
            g + "enter",
            A,
            l,
            _
          ), k.target = z, k.relatedTarget = st, D = k), st = D, k = v && A ? ut(
            v,
            A,
            Fm
          ) : null, v !== null && wh(
            U,
            G,
            v,
            k,
            !1
          ), A !== null && st !== null && wh(
            U,
            st,
            A,
            k,
            !0
          )));
        }
        t: {
          if (v = j ? On(j) : window, A = v.nodeName && v.nodeName.toLowerCase(), A === "select" || A === "input" && v.type === "file")
            var Q = Zr;
          else if (Yr(v))
            if (Vr)
              Q = em;
            else {
              Q = P1;
              var pt = I1;
            }
          else
            A = v.nodeName, !A || A.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? j && gc(j.elementType) && (Q = Zr) : Q = tm;
          if (Q && (Q = Q(t, j))) {
            Gr(
              U,
              Q,
              l,
              _
            );
            break t;
          }
          pt && pt(t, v, j);
        }
        switch (pt = j ? On(j) : window, t) {
          case "focusin":
            (Yr(pt) || pt.contentEditable === "true") && (Ga = pt, Oc = j, qn = null);
            break;
          case "focusout":
            qn = Oc = Ga = null;
            break;
          case "mousedown":
            wc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wc = !1, Fr(U, l, _);
            break;
          case "selectionchange":
            if (am) break;
          case "keydown":
          case "keyup":
            Fr(U, l, _);
        }
        var F;
        if (Tc)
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
          Ya ? Br(t, l) && (tt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (tt = "onCompositionStart");
        tt && (Hr && l.locale !== "ko" && (Ya || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && Ya && (F = Or()) : (Cl = _, xc = "value" in Cl ? Cl.value : Cl.textContent, Ya = !0)), pt = Bu(j, tt), 0 < pt.length && (tt = new Dr(
          tt,
          t,
          null,
          l,
          _
        ), U.push({ event: tt, listeners: pt }), F ? tt.data = F : (F = qr(l), F !== null && (tt.data = F)))), (F = K1 ? J1(t, l) : W1(t, l)) && (tt = Bu(j, "onBeforeInput"), 0 < tt.length && (pt = new Dr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), U.push({
          event: pt,
          listeners: tt
        }), pt.data = F)), Km(
          U,
          t,
          j,
          l,
          _
        );
      }
      Mh(U, e);
    });
  }
  function ri(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Bu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = wn(t, l), n != null && a.unshift(
        ri(t, n, i)
      ), n = wn(t, e), n != null && a.push(
        ri(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Fm(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function wh(t, e, l, a, n) {
    for (var i = e._reactName, u = []; l !== null && l !== a; ) {
      var o = l, d = o.alternate, j = o.stateNode;
      if (o = o.tag, d !== null && d === a) break;
      o !== 5 && o !== 26 && o !== 27 || j === null || (d = j, n ? (j = wn(l, i), j != null && u.unshift(
        ri(l, j, d)
      )) : n || (j = wn(l, i), j != null && u.push(
        ri(l, j, d)
      ))), l = l.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var Im = /\r\n?/g, Pm = /\u0000|\uFFFD/g;
  function Ch(t) {
    return (typeof t == "string" ? t : "" + t).replace(Im, `
`).replace(Pm, "");
  }
  function Dh(t, e) {
    return e = Ch(e), Ch(t) === e;
  }
  function Dt(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || La(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && La(t, "" + a);
        else return;
        break;
      case "className":
        wi(t, "class", a);
        break;
      case "tabIndex":
        wi(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wi(t, l, a);
        break;
      case "style":
        Nr(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          wi(t, "data", a);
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
        a = Ci(a), t.setAttribute(l, a);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Dt(t, e, "name", n.name, n, null), Dt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Dt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Dt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Dt(t, e, "encType", n.encType, n, null), Dt(t, e, "method", n.method, n, null), Dt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ci(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = al);
        return;
      case "onScroll":
        a != null && dt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && dt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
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
        l = Ci(a), t.setAttributeNS(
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
        dt("beforetoggle", t), dt("toggle", t), Oi(t, "popover", a);
        break;
      case "xlinkActuate":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        gl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        gl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        gl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        gl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Oi(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = b1.get(l) || l, Oi(t, l, a);
        else return;
    }
    zt = !0;
  }
  function mo(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        Nr(t, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") La(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          La(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && dt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && dt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = al);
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
        if (!yr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[xe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            zt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Oi(t, l, a);
          }
        return;
    }
    zt = !0;
  }
  function re(t, e, l) {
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
        dt("error", t), dt("load", t);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var u = l[i];
            if (u != null)
              switch (i) {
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
                  Dt(t, e, i, u, l, null);
              }
          }
        n && Dt(t, e, "srcSet", l.srcSet, l, null), a && Dt(t, e, "src", l.src, l, null);
        return;
      case "input":
        dt("invalid", t);
        var o = i = u = n = null, d = null, j = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  u = _;
                  break;
                case "checked":
                  d = _;
                  break;
                case "defaultChecked":
                  j = _;
                  break;
                case "value":
                  i = _;
                  break;
                case "defaultValue":
                  o = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Dt(t, e, a, _, l, null);
              }
          }
        zr(
          t,
          i,
          o,
          d,
          j,
          u,
          n,
          !1
        );
        return;
      case "select":
        dt("invalid", t), a = u = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (o = l[n], o != null))
            switch (n) {
              case "value":
                i = o;
                break;
              case "defaultValue":
                u = o;
                break;
              case "multiple":
                a = o;
              default:
                Dt(t, e, n, o, l, null);
            }
        e = i, l = u, t.multiple = !!a, e != null ? Ra(t, !!a, e, !1) : l != null && Ra(t, !!a, l, !0);
        return;
      case "textarea":
        dt("invalid", t), i = n = a = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (o = l[u], o != null))
            switch (u) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                i = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(r(91));
                break;
              default:
                Dt(t, e, u, o, l, null);
            }
        Tr(t, a, n, i);
        return;
      case "option":
        for (d in l)
          if (l.hasOwnProperty(d) && (a = l[d], a != null))
            switch (d) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Dt(t, e, d, a, l, null);
            }
        return;
      case "dialog":
        dt("beforetoggle", t), dt("toggle", t), dt("cancel", t), dt("close", t);
        break;
      case "iframe":
      case "object":
        dt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < oi.length; a++)
          dt(oi[a], t);
        break;
      case "image":
        dt("error", t), dt("load", t);
        break;
      case "details":
        dt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        dt("error", t), dt("load", t);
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
        for (j in l)
          if (l.hasOwnProperty(j) && (a = l[j], a != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Dt(t, e, j, a, l, null);
            }
        return;
      default:
        if (gc(e)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && mo(
              t,
              e,
              _,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && (a = l[o], a != null && Dt(t, e, o, a, l, null));
  }
  var tg = {};
  function eg(t, e, l, a) {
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
        var n = null, i = null, u = null, o = null, d = null, j = null, _ = null;
        for (A in l) {
          var U = l[A];
          if (l.hasOwnProperty(A) && U != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = U;
              default:
                a.hasOwnProperty(A) || Dt(t, e, A, null, a, U);
            }
        }
        for (var v in a) {
          var A = a[v];
          if (U = l[v], a.hasOwnProperty(v) && (A != null || U != null))
            switch (v) {
              case "type":
                A !== U && (zt = !0), i = A;
                break;
              case "name":
                A !== U && (zt = !0), n = A;
                break;
              case "checked":
                A !== U && (zt = !0), j = A;
                break;
              case "defaultChecked":
                A !== U && (zt = !0), _ = A;
                break;
              case "value":
                A !== U && (zt = !0), u = A;
                break;
              case "defaultValue":
                A !== U && (zt = !0), o = A;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null)
                  throw Error(r(137, e));
                break;
              default:
                A !== U && Dt(
                  t,
                  e,
                  v,
                  A,
                  a,
                  U
                );
            }
        }
        hc(
          t,
          u,
          o,
          d,
          j,
          _,
          i,
          n
        );
        return;
      case "select":
        A = u = o = v = null;
        for (i in l)
          if (d = l[i], l.hasOwnProperty(i) && d != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                A = d;
              default:
                a.hasOwnProperty(i) || Dt(
                  t,
                  e,
                  i,
                  null,
                  a,
                  d
                );
            }
        for (n in a)
          if (i = a[n], d = l[n], a.hasOwnProperty(n) && (i != null || d != null))
            switch (n) {
              case "value":
                i !== d && (zt = !0), v = i;
                break;
              case "defaultValue":
                i !== d && (zt = !0), o = i;
                break;
              case "multiple":
                i !== d && (zt = !0), u = i;
              default:
                i !== d && Dt(
                  t,
                  e,
                  n,
                  i,
                  a,
                  d
                );
            }
        e = o, l = u, a = A, v != null ? Ra(t, !!l, v, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        A = v = null;
        for (o in l)
          if (n = l[o], l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, o, null, a, n);
            }
        for (u in a)
          if (n = a[u], i = l[u], a.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (zt = !0), v = n;
                break;
              case "defaultValue":
                n !== i && (zt = !0), A = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Dt(t, e, u, n, a, i);
            }
        Er(t, v, A);
        return;
      case "option":
        for (var G in l)
          if (v = l[G], l.hasOwnProperty(G) && v != null && !a.hasOwnProperty(G))
            switch (G) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Dt(
                  t,
                  e,
                  G,
                  null,
                  a,
                  v
                );
            }
        for (d in a)
          if (v = a[d], A = l[d], a.hasOwnProperty(d) && v !== A && (v != null || A != null))
            switch (d) {
              case "selected":
                v !== A && (zt = !0), t.selected = v && typeof v != "function" && typeof v != "symbol";
                break;
              default:
                Dt(
                  t,
                  e,
                  d,
                  v,
                  a,
                  A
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
        for (var k in l)
          v = l[k], l.hasOwnProperty(k) && v != null && !a.hasOwnProperty(k) && Dt(t, e, k, null, a, v);
        for (j in a)
          if (v = a[j], A = l[j], a.hasOwnProperty(j) && v !== A && (v != null || A != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(r(137, e));
                break;
              default:
                Dt(
                  t,
                  e,
                  j,
                  v,
                  a,
                  A
                );
            }
        return;
      default:
        if (gc(e)) {
          for (var st in l)
            v = l[st], l.hasOwnProperty(st) && v !== void 0 && !a.hasOwnProperty(st) && mo(
              t,
              e,
              st,
              void 0,
              a,
              v
            );
          for (_ in a)
            v = a[_], A = l[_], !a.hasOwnProperty(_) || v === A || v === void 0 && A === void 0 || mo(
              t,
              e,
              _,
              v,
              a,
              A
            );
          return;
        }
    }
    for (var S in l)
      v = l[S], l.hasOwnProperty(S) && v != null && !a.hasOwnProperty(S) && Dt(t, e, S, null, a, v);
    for (U in a)
      v = a[U], A = l[U], !a.hasOwnProperty(U) || v === A || v == null && A == null || Dt(t, e, U, v, a, A);
  }
  function Uh(t) {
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
  function lg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, u = n.initiatorType, o = n.duration;
        if (i && o && Uh(u)) {
          for (u = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var d = l[a], j = d.startTime;
            if (j > o) break;
            var _ = d.transferSize, U = d.initiatorType;
            _ && Uh(U) && (d = d.responseEnd, u += _ * (d < o ? 1 : (o - j) / (d - j)));
          }
          if (--a, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var go = null, po = null;
  function fi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Hh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rh(t, e) {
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
  function Lh(t, e, l, a) {
    return l = fi(
      l
    ).createElement(t), l[ie] = a, l[xe] = e, re(l, t, e), ee(l), l;
  }
  function yo(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var bo = null;
  function ag() {
    var t = window.event;
    return t && t.type === "popstate" ? t === bo ? !1 : (bo = t, !0) : (bo = null, !1);
  }
  var vo = typeof setTimeout == "function" ? setTimeout : void 0, ng = typeof clearTimeout == "function" ? clearTimeout : void 0, Bh = typeof Promise == "function" ? Promise : void 0, qh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vo, ig = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bh < "u" ? function(t) {
    return Bh.resolve(null).then(t).catch(ug);
  } : vo;
  function ug(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Il(t) {
    return t === "head";
  }
  function Yh(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Sn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          No(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, No(l);
          for (var i = l.firstChild; i; ) {
            var u = i.nextSibling, o = i.nodeName;
            i[Mn] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = u;
          }
        } else
          l === "body" && No(t.ownerDocument.body);
      l = n;
    } while (l);
    Sn(e);
  }
  function Gh(t, e) {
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
  function Zh(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Vh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function cg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function xo(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return cg(e, l, t);
  }
  function sg(t) {
    return t.documentElement.clientHeight;
  }
  function og(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function rg(t, e, l, a, n, i, u, o, d) {
    var j = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var _ = j.startViewTransition({
        update: function() {
          var v = j.defaultView, A = v.navigation && v.navigation.transition, G = j.fonts.status;
          a();
          var k = [];
          if (G === "loaded" && (sg(j), j.fonts.status === "loading" && k.push(j.fonts.ready)), G = k.length, t !== null)
            for (var st = t.suspenseyImages, S = 0, g = 0; g < st.length; g++) {
              var z = st[g];
              if (!z.complete) {
                var D = z.getBoundingClientRect();
                if (0 < D.bottom && 0 < D.right && D.top < v.innerHeight && D.left < v.innerWidth) {
                  if (S += r0(z), S > Gu) {
                    k.length = G;
                    break;
                  }
                  z = new Promise(
                    og.bind(z)
                  ), k.push(z);
                }
              }
            }
          if (0 < k.length)
            return v = Promise.race([
              Promise.all(k),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(n, n), (A ? Promise.allSettled([A.finished, v]) : v).then(i, i);
          if (n(), A)
            return A.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      j.__reactViewTransition = _;
      var U = [];
      return _.ready.then(
        function() {
          for (var v = j.documentElement.getAnimations({
            subtree: !0
          }), A = 0; A < v.length; A++) {
            var G = v[A], k = G.effect, st = k.pseudoElement;
            if (st != null && st.startsWith("::view-transition")) {
              U.push(G), G = k.getKeyframes();
              for (var S = st = void 0, g = !0, z = 0; z < G.length; z++) {
                var D = G[z], Q = D.width;
                if (st === void 0) st = Q;
                else if (st !== Q) {
                  g = !1;
                  break;
                }
                if (Q = D.height, S === void 0) S = Q;
                else if (S !== Q) {
                  g = !1;
                  break;
                }
                delete D.width, delete D.height, D.transform === "none" && delete D.transform;
              }
              g && st !== void 0 && S !== void 0 && (k.setKeyframes(G), g = getComputedStyle(
                k.target,
                k.pseudoElement
              ), g.width !== st || g.height !== S) && (g = G[0], g.width = st, g.height = S, g = G[G.length - 1], g.width = st, g.height = S, k.setKeyframes(G));
            }
          }
          u();
        },
        function(v) {
          j.__reactViewTransition === _ && (j.__reactViewTransition = null);
          try {
            if (typeof v == "object" && v !== null)
              switch (v.name) {
                case "InvalidStateError":
                  (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null);
              }
            v !== null && d(v);
          } finally {
            a(), n(), u();
          }
        }
      ), _.finished.finally(function() {
        for (var v = 0; v < U.length; v++)
          U[v].cancel();
        j.__reactViewTransition === _ && (j.__reactViewTransition = null), o();
      }), _;
    } catch {
      return a(), n(), u(), null;
    }
  }
  function _a(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  _a.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : lt({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, _a.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, _a.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Xh(t) {
    return {
      name: t,
      group: new _a("group", t),
      imagePair: new _a("image-pair", t),
      old: new _a("old", t),
      new: new _a("new", t)
    };
  }
  function Le(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Le.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (kh(i, t, e, l) === -1) {
        var u = this, o = e;
        l != null && typeof l != "boolean" && l.once === !0 && (o = function(d) {
          u.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, d) : e.handleEvent(d);
        }), a !== null && (n = u.removeEventListener.bind(
          u,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = gn(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: o,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          fg,
          t,
          o,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function fg(t, e, l, a) {
    return I(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Le.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = kh(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = gn(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        dg,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function dg(t, e, l, a) {
    return I(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function gn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Qh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function kh(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Qh(a);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && Qh(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Le.prototype.dispatchEvent = function(t) {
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
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            gn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            gn(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Le.prototype.focus = function(t) {
    x(
      this._fragmentFiber.child,
      !0,
      Kh,
      t,
      void 0,
      void 0
    );
  };
  function Kh(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), Eg(t, e));
  }
  Le.prototype.focusLast = function(t) {
    var e = [];
    x(
      this._fragmentFiber.child,
      !0,
      So,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Kh(e[l], t); l--) ;
  };
  function So(t, e) {
    return e.push(t), !1;
  }
  Le.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = I(t), t = fi(t).activeElement, t !== null && x(
      this._fragmentFiber.child,
      !1,
      hg,
      t,
      void 0,
      void 0
    ));
  };
  function hg(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Le.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), x(
      this._fragmentFiber.child,
      !1,
      mg,
      t,
      void 0,
      void 0
    );
  };
  function mg(t, e) {
    return t.tag === 6 || (t = I(t), e.observe(t)), !1;
  }
  Le.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), x(
        this._fragmentFiber.child,
        !1,
        gg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < el.length; l++) {
        var a = el[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : el[e++] = a;
      }
      el.length = e;
    }
  };
  function gg(t, e) {
    return t.tag === 6 || (t = I(t), e.unobserve(t)), !1;
  }
  var el = [], jo = !1;
  function pg(t, e, l) {
    el.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), jo || (jo = !0, Tg(function() {
      jo = !1;
      var a = el;
      el = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Le.prototype.getClientRects = function() {
    var t = [];
    return x(
      this._fragmentFiber.child,
      !1,
      yg,
      t,
      void 0,
      void 0
    ), t;
  };
  function yg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = I(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Le.prototype.getRootNode = function(t) {
    var e = B(
      this._fragmentFiber
    );
    return e === null ? this : I(e).getRootNode(t);
  }, Le.prototype.compareDocumentPosition = function(t) {
    var e = B(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      So,
      l,
      void 0,
      void 0
    );
    var a = I(e);
    if (l.length === 0) {
      if (l = a, et(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = jt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = I(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = I(l[0]), n = I(l[l.length - 1]);
    var i = et(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), o = n.compareDocumentPosition(t), d = u & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = a && i && u & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || d || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || bg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function bg(t, e, l, a, n) {
    var i = ca(n);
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
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      t: {
        for (i = e, e = B(e); i !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = ut(
      l,
      i,
      _t
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Tt,
      i,
      l
    ), i = ot, ot = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = ut(
      a,
      i,
      _t
    ), e === null ? e = !1 : (x(
      e,
      !0,
      Ot,
      i,
      a
    ), i = ot, Et = ot = null, e = i !== null)), e) : !1;
  }
  function Jh(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Le.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    x(
      this._fragmentFiber.child,
      !1,
      So,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = jt(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = I(a), Jh(t, l);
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
      n.tag === 6 ? (n = I(n), Jh(n, l)) : I(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function vg(t, e) {
    return t = I(t), Wh(t, e), !1;
  }
  function Wh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function $h(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          gn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var u = 0, o = 0; o < el.length; o++) {
        var d = el[o];
        (d.fragmentInstance !== e || d.observer !== i || d.instance !== t) && (el[u++] = d);
      }
      el.length = u, i.observe(t);
    }), Wh(t, e));
  }
  function xg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          gn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? pg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function zo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zo(l), Mi(l);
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
  function Sg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Mn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = ke(t.nextSibling), t === null) break;
    }
    return null;
  }
  function jg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function Fh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function Eo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function To(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function zg(t, e) {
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
  function ke(t) {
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
  var Ao = null;
  function Ih(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return ke(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Ph(t) {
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
  function Eg(t, e) {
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
  function Tg(t) {
    qh(function() {
      qh(function(e) {
        return t(e);
      });
    });
  }
  function t0(t, e, l) {
    switch (e = fi(l), t) {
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
  function e0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Dt(t, e, a, null, tg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === al && (t.onclick = null), Mi(t);
  }
  function No(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Mi(t);
  }
  var Ke = /* @__PURE__ */ new Map(), l0 = /* @__PURE__ */ new Set();
  function di(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var _l = at.d;
  at.d = {
    f: Ag,
    r: Ng,
    D: _g,
    C: Mg,
    L: Og,
    m: wg,
    X: Dg,
    S: Cg,
    M: Ug
  };
  function Ag() {
    var t = _l.f(), e = Cu();
    return t || e;
  }
  function Ng(t) {
    var e = Da(t);
    e !== null && e.tag === 5 && e.type === "form" ? nd(e) : _l.r(t);
  }
  var pn = typeof document > "u" ? null : document;
  function a0(t, e, l) {
    var a = pn;
    if (a && typeof e == "string" && e) {
      var n = qe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), l0.has(n) || (l0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), re(e, "link", t), ee(e), a.head.appendChild(e)));
    }
  }
  function _g(t) {
    _l.D(t), a0("dns-prefetch", t, null);
  }
  function Mg(t, e) {
    _l.C(t, e), a0("preconnect", t, e);
  }
  function Og(t, e, l) {
    _l.L(t, e, l);
    var a = pn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + qe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + qe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + qe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + qe(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = yn(t);
          break;
        case "script":
          i = bn(t);
      }
      if (!(Ke.has(i) || (t = lt(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ke.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(hi(i)) || e === "script" && a.querySelector(mi(i))))) {
        var u = a.createElement("link");
        re(u, "link", t), e === "style" && (u[_i] = !0, u.onload = u.onerror = function() {
          gr(u);
        }), ee(u), a.head.appendChild(u);
      }
    }
  }
  function wg(t, e) {
    _l.m(t, e);
    var l = pn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + qe(a) + '"][href="' + qe(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = bn(t);
      }
      if (!Ke.has(i) && (t = lt({ rel: "modulepreload", href: t }, e), Ke.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(mi(i)))
              return;
        }
        a = l.createElement("link"), re(a, "link", t), ee(a), l.head.appendChild(a);
      }
    }
  }
  function Cg(t, e, l) {
    _l.S(t, e, l);
    var a = pn;
    if (a && t) {
      var n = Ua(a).hoistableStyles, i = yn(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var o = { loading: 0, preload: null };
        if (u = a.querySelector(
          hi(i)
        ))
          o.loading = 5;
        else {
          t = lt(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ke.get(i)) && _o(t, l);
          var d = u = a.createElement("link");
          ee(d), re(d, "link", t), d._p = new Promise(function(j, _) {
            d.onload = j, d.onerror = _;
          }), d.addEventListener("load", function() {
            o.loading |= 1;
          }), d.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, qu(u, e, a);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: o
        }, n.set(i, u);
      }
    }
  }
  function Dg(t, e) {
    _l.X(t, e);
    var l = pn;
    if (l && t) {
      var a = Ua(l).hoistableScripts, n = bn(t), i = a.get(n);
      i || (i = l.querySelector(mi(n)), i || (t = lt({ src: t, async: !0 }, e), (e = Ke.get(n)) && Mo(t, e), i = l.createElement("script"), ee(i), re(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function Ug(t, e) {
    _l.M(t, e);
    var l = pn;
    if (l && t) {
      var a = Ua(l).hoistableScripts, n = bn(t), i = a.get(n);
      i || (i = l.querySelector(mi(n)), i || (t = lt({ src: t, async: !0, type: "module" }, e), (e = Ke.get(n)) && Mo(t, e), i = l.createElement("script"), ee(i), re(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function n0(t, e, l, a) {
    var n = (n = vt.current) ? di(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = yn(l.href), e = Ua(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = yn(l.href);
          var i = Ua(
            n
          ).hoistableStyles, u = i.get(t);
          if (u || (n = n.ownerDocument || n, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, u), (i = n.querySelector(
            hi(t)
          )) ? i._p || (u.instance = i, u.state.loading = 5) : (i = Ke.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ke.set(t, i)), Hg(
            n,
            t,
            i,
            u.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return u;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = bn(l), e = Ua(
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
  function yn(t) {
    return 'href="' + qe(t) + '"';
  }
  function hi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function i0(t) {
    return lt({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Hg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[_i] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[_i] = !0, e.onload = e.onerror = gr.bind(null, e), re(e, "link", l), ee(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function bn(t) {
    return '[src="' + qe(t) + '"]';
  }
  function mi(t) {
    return "script[async]" + t;
  }
  function u0(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + qe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ee(a), a;
          var n = lt({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ee(a), re(a, "style", n), qu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = yn(l.href);
          var i = t.querySelector(
            hi(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ee(i), i;
          a = i0(l), (n = Ke.get(n)) && _o(a, n), i = (t.ownerDocument || t).createElement("link"), ee(i);
          var u = i;
          return u._p = new Promise(function(o, d) {
            u.onload = o, u.onerror = d;
          }), re(i, "link", a), e.state.loading |= 4, qu(i, l.precedence, t), e.instance = i;
        case "script":
          return i = bn(l.src), (n = t.querySelector(
            mi(i)
          )) ? (e.instance = n, ee(n), n) : (a = l, (n = Ke.get(i)) && (a = lt({}, l), Mo(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ee(n), re(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, qu(a, l.precedence, t));
    return e.instance;
  }
  function qu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, u = 0; u < a.length; u++) {
      var o = a[u];
      if (o.dataset.precedence === e) i = o;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function _o(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Mo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Yu = null;
  function c0(t, e, l) {
    if (Yu === null) {
      var a = /* @__PURE__ */ new Map(), n = Yu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Yu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Mn] || i[ie] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = i.getAttribute(e) || "";
        u = t + u;
        var o = a.get(u);
        o ? o.push(i) : a.set(u, [i]);
      }
    }
    return a;
  }
  function Oo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Rg(t, e, l) {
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
  function s0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function o0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function r0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function f0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += r0(e), t.suspenseyImages.push(e)), t = qg.bind(t), e.decode().then(t, t));
  }
  function Lg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = yn(a.href), i = e.querySelector(
          hi(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = gi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ee(i);
          return;
        }
        i = e.ownerDocument || e, a = i0(a), (n = Ke.get(n)) && _o(a, n), i = i.createElement("link"), ee(i);
        var u = i;
        u._p = new Promise(function(o, d) {
          u.onload = o, u.onerror = d;
        }), re(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = gi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Gu = 0;
  function Bg(t, e) {
    return t.stylesheets && t.count === 0 && Vu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Vu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Gu === 0 && (Gu = 62500 * lg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Gu ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function d0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Vu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function gi() {
    this.count--, d0(this);
  }
  function qg() {
    this.imgCount--, d0(this);
  }
  var Zu = null;
  function Vu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Zu = /* @__PURE__ */ new Map(), e.forEach(Yg, t), Zu = null, gi.call(t));
  }
  function Yg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Zu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Zu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var u = n[i];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (l.set(u.dataset.precedence, u), a = u);
        }
        a && l.set(null, a);
      }
      n = e.instance, u = n.getAttribute("data-precedence"), i = l.get(u) || a, i === a && l.set(null, n), l.set(u, n), this.count++, a = gi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var vn = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: We,
    _currentValue2: We,
    _threadCount: 0
  };
  function Gg(t, e, l, a, n, i, u, o, d) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = oc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = oc(0), this.hiddenUpdates = oc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function h0(t, e, l, a, n, i, u, o, d, j, _, U) {
    return t = new Gg(
      t,
      e,
      l,
      u,
      d,
      j,
      _,
      U,
      o
    ), e = 1, i === !0 && (e |= 24), i = Se(3, null, null, e), t.current = i, i.stateNode = t, e = Xc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Jc(i), t;
  }
  function m0(t) {
    return t ? (t = Xa, t) : Xa;
  }
  function g0(t, e, l, a, n, i) {
    n = m0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Gl(t, a, e), l !== null && (Te(l, t, e), kn(l, t, e));
  }
  function p0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function wo(t, e) {
    p0(t, e), (t = t.alternate) && p0(t, e);
  }
  function y0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fa(t, 67108864);
      e !== null && Te(e, t, 67108864), wo(t, 67108864);
    }
  }
  function b0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Re();
      e = rc(e);
      var l = fa(t, e);
      l !== null && Te(l, t, e), wo(t, e);
    }
  }
  var xn = !0;
  function Zg(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = at.p;
    try {
      at.p = 2, Co(t, e, l, a);
    } finally {
      at.p = i, K.T = n;
    }
  }
  function Vg(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = at.p;
    try {
      at.p = 8, Co(t, e, l, a);
    } finally {
      at.p = i, K.T = n;
    }
  }
  function Co(t, e, l, a) {
    if (xn) {
      var n = Do(a);
      if (n === null)
        ho(
          t,
          e,
          a,
          Xu,
          l
        ), x0(t, a);
      else if (Qg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (x0(t, a), e & 4 && -1 < Xg.indexOf(t)) {
        for (; n !== null; ) {
          var i = Da(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = ua(i.pendingLanes);
                  if (u !== 0) {
                    var o = i;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; u; ) {
                      var d = 1 << 31 - Me(u);
                      o.entanglements[1] |= d, u &= ~d;
                    }
                    hl(i), (Nt & 6) === 0 && (Mu = Ne() + 500, si(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = fa(i, 2), o !== null && Te(o, i, 2), Cu(), wo(i, 2);
            }
          if (i = Do(a), i === null && ho(
            t,
            e,
            a,
            Xu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        ho(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Do(t) {
    return t = yc(t), Uo(t);
  }
  var Xu = null;
  function Uo(t) {
    if (Xu = null, t = ca(t), t !== null) {
      var e = b(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = M(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = E(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Xu = t, null;
  }
  function v0(t) {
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
        switch (l1()) {
          case ar:
            return 2;
          case nr:
            return 8;
          case zi:
          case a1:
            return 32;
          case ir:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ho = !1, Pl = null, ta = null, ea = null, pi = /* @__PURE__ */ new Map(), yi = /* @__PURE__ */ new Map(), la = [], Xg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function x0(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Pl = null;
        break;
      case "dragenter":
      case "dragleave":
        ta = null;
        break;
      case "mouseover":
      case "mouseout":
        ea = null;
        break;
      case "pointerover":
      case "pointerout":
        pi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yi.delete(e.pointerId);
    }
  }
  function bi(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = Da(e), e !== null && y0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Qg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Pl = bi(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ta = bi(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ea = bi(
          ea,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return pi.set(
          i,
          bi(
            pi.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, yi.set(
          i,
          bi(
            yi.get(i) || null,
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
  function S0(t) {
    var e = ca(t.target);
    if (e !== null) {
      var l = b(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = M(l), e !== null) {
            t.blockedOn = e, dr(t.priority, function() {
              b0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = E(l), e !== null) {
            t.blockedOn = e, dr(t.priority, function() {
              b0(l);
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
  function Qu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Do(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        pc = a, l.target.dispatchEvent(a), pc = null;
      } else
        return e = Da(l), e !== null && y0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function j0(t, e, l) {
    Qu(t) && l.delete(e);
  }
  function kg() {
    Ho = !1, Pl !== null && Qu(Pl) && (Pl = null), ta !== null && Qu(ta) && (ta = null), ea !== null && Qu(ea) && (ea = null), pi.forEach(j0), yi.forEach(j0);
  }
  function ku(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ho || (Ho = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      kg
    )));
  }
  var Ku = null;
  function z0(t) {
    Ku !== t && (Ku = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Ku === t && (Ku = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Uo(a || l) === null)
              continue;
            break;
          }
          var i = Da(l);
          i !== null && (t.splice(e, 3), e -= 3, gs(
            i,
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
  function Sn(t) {
    function e(d) {
      return ku(d, t);
    }
    Pl !== null && ku(Pl, t), ta !== null && ku(ta, t), ea !== null && ku(ea, t), pi.forEach(e), yi.forEach(e);
    for (var l = 0; l < la.length; l++) {
      var a = la[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < la.length && (l = la[0], l.blockedOn === null); )
      S0(l), l.blockedOn === null && la.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], u = n[xe] || null;
        if (typeof i == "function")
          u || z0(l);
        else if (u) {
          var o = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[xe] || null)
              o = u.formAction;
            else if (Uo(n) !== null) continue;
          } else o = u.action;
          typeof o == "function" ? l[a + 1] = o : (l.splice(a, 3), a -= 3), z0(l);
        }
      }
  }
  function E0() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(u) {
            return n = u;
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
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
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
  function Ro(t) {
    this._internalRoot = t;
  }
  Ju.prototype.render = Ro.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Re();
    g0(l, a, t, e, null, null);
  }, Ju.prototype.unmount = Ro.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      g0(t.current, 2, null, t, null, null), Cu(), e[Ca] = null;
    }
  };
  function Ju(t) {
    this._internalRoot = t;
  }
  Ju.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = fr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < la.length && e !== 0 && e < la[l].priority; l++) ;
      la.splice(l, 0, t), l === 0 && S0(t);
    }
  };
  var T0 = f.version;
  if (T0 !== "19.3.1")
    throw Error(
      r(
        527,
        T0,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = q(e), t = t !== null ? w(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Kg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: K,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wu.isDisabled && Wu.supportsFiber)
      try {
        An = Wu.inject(
          Kg
        ), _e = Wu;
      } catch {
      }
  }
  return xi.createRoot = function(t, e) {
    if (!h(t)) throw Error(r(299));
    var l = !1, a = "", n = md, i = gd, u = pd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = h0(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      u,
      E0
    ), t[Ca] = e.current, fo(t), new Ro(e);
  }, xi.hydrateRoot = function(t, e, l) {
    if (!h(t)) throw Error(r(299));
    var a = !1, n = "", i = md, u = gd, o = pd, d = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (o = l.onRecoverableError), l.formState !== void 0 && (d = l.formState)), e = h0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      d,
      i,
      u,
      o,
      E0
    ), e.context = m0(null), l = e.current, a = Re(), a = rc(a), n = Yl(a), n.callback = null, Gl(l, n, a), l = a, e.current.lanes = l, _n(e, l), hl(e), t[Ca] = e.current, fo(t), new Ju(e);
  }, xi.version = "19.3.1", xi;
}
var H0;
function up() {
  if (H0) return qo.exports;
  H0 = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (f) {
        console.error(f);
      }
  }
  return s(), qo.exports = ip(), qo.exports;
}
var cp = up();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), X0 = (...s) => s.filter((f, p, r) => !!f && f.trim() !== "" && r.indexOf(f) === p).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var op = {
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
const rp = Yt.forwardRef(
  ({
    color: s = "currentColor",
    size: f = 24,
    strokeWidth: p = 2,
    absoluteStrokeWidth: r,
    className: h = "",
    children: b,
    iconNode: M,
    ...E
  }, N) => Yt.createElement(
    "svg",
    {
      ref: N,
      ...op,
      width: f,
      height: f,
      stroke: s,
      strokeWidth: r ? Number(p) * 24 / Number(f) : p,
      className: X0("lucide", h),
      ...E
    },
    [
      ...M.map(([q, w]) => Yt.createElement(q, w)),
      ...Array.isArray(b) ? b : [b]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ve = (s, f) => {
  const p = Yt.forwardRef(
    ({ className: r, ...h }, b) => Yt.createElement(rp, {
      ref: b,
      iconNode: f,
      className: X0(`lucide-${sp(s)}`, r),
      ...h
    })
  );
  return p.displayName = `${s}`, p;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fp = ve("Activity", [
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
const dp = ve("BatteryCharging", [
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
const hp = ve("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mp = ve("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gp = ve("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R0 = ve("GitBranch", [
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
const pp = ve("House", [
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
const yp = ve("LayoutGrid", [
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
const bp = ve("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vp = ve("Pencil", [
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
const xp = ve("Sun", [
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
const Q0 = ve("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sp = ve("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k0 = ve("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K0 = ve("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), Pu = (s, f) => {
  var r, h;
  const p = (r = s == null ? void 0 : s.states) == null ? void 0 : r[f];
  return !p || ["unavailable", "unknown"].includes(p.state) ? "–" : p.state + ((h = p.attributes) != null && h.unit_of_measurement ? " " + p.attributes.unit_of_measurement : "");
};
function jp({ data: s, unit: f }) {
  const p = s.map((w) => ({ t: Date.parse(w.last_changed || w.last_updated || ""), v: Number(w.state) })).filter((w) => Number.isFinite(w.t) && Number.isFinite(w.v));
  if (p.length < 2) return /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let r = Math.min(...p.map((w) => w.v)), h = Math.max(...p.map((w) => w.v));
  r === h && (r -= 1, h += 1);
  const b = p[0].t, M = p[p.length - 1].t, E = (w) => 34 + (w - b) / Math.max(1, M - b) * 462, N = (w) => 162 - (w - r) / (h - r) * 139, q = p.map((w) => `${E(w.t)},${N(w.v)}`).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ c.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((w) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("line", { x1: "34", y1: 23 + w * 46.3, x2: "496", y2: 23 + w * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ c.jsx("text", { x: "29", y: 27 + w * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (h - (h - r) * w / 3).toFixed(1) })
    ] }, w)),
    /* @__PURE__ */ c.jsx("polygon", { points: `34,162 ${q} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ c.jsx("polyline", { points: q, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(b).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(M).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: f })
  ] }) });
}
function zp({ sensor: s, hass: f, onClose: p }) {
  var et, jt, ht, I;
  const [r, h] = Gt.useState(24), [b, M] = Gt.useState([]), [E, N] = Gt.useState(!1), [q, w] = Gt.useState(""), x = (et = f == null ? void 0 : f.states) == null ? void 0 : et[s.entityId], B = ((jt = x == null ? void 0 : x.attributes) == null ? void 0 : jt.unit_of_measurement) || "";
  return Gt.useEffect(() => {
    let ot = !1;
    return (async () => {
      if (M([]), w(""), !s.entityId) {
        w("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(f != null && f.callApi)) {
        w("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      N(!0);
      try {
        const Tt = /* @__PURE__ */ new Date(), Ot = new Date(Tt.getTime() - r * 36e5), _t = "history/period/" + encodeURIComponent(Ot.toISOString()) + "?filter_entity_id=" + encodeURIComponent(s.entityId) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", ut = await f.callApi("GET", _t);
        ot || M(Array.isArray(ut == null ? void 0 : ut[0]) ? ut[0] : []);
      } catch (Tt) {
        ot || w("Historie konnte nicht geladen werden: " + (Tt instanceof Error ? Tt.message : "HA Recorder prüfen"));
      } finally {
        ot || N(!1);
      }
    })(), () => {
      ot = !0;
    };
  }, [s.entityId, r, f == null ? void 0 : f.callApi]), /* @__PURE__ */ c.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ot) => {
    ot.target === ot.currentTarget && p();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + s.label, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ c.jsx("h3", { children: s.label || ((ht = x == null ? void 0 : x.attributes) == null ? void 0 : ht.friendly_name) || s.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: p, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(k0, { size: 19 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Pu(f, s.entityId) })
      ] }),
      /* @__PURE__ */ c.jsx(gp, { size: 33 })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(fp, { size: 14 }),
        " ",
        ((I = x == null ? void 0 : x.attributes) == null ? void 0 : I.friendly_name) || s.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(mp, { size: 14 }),
        " ",
        x != null && x.last_changed ? new Date(x.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        /* @__PURE__ */ c.jsx(Sp, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ c.jsx("div", { children: [6, 24, 168].map((ot) => /* @__PURE__ */ c.jsx("button", { type: "button", className: r === ot ? "active" : "", onClick: () => h(ot), children: ot === 168 ? "7 Tage" : ot + " h" }, ot)) })
    ] }),
    E ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : q ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: q }) : /* @__PURE__ */ c.jsx(jp, { data: b, unit: B }),
    /* @__PURE__ */ c.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const na = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, zn = (s, f, p) => s + (f - s) * p, $u = (s, f) => {
  const p = { x: zn(na.tl.x, na.tr.x, s), y: zn(na.tl.y, na.tr.y, s) }, r = { x: zn(na.bl.x, na.br.x, s), y: zn(na.bl.y, na.br.y, s) };
  return { x: zn(p.x, r.x, f), y: zn(p.y, r.y, f) };
}, L0 = (s) => s.map((f) => f.x.toFixed(2) + "," + f.y.toFixed(2)).join(" "), B0 = (s) => Math.max(0, Math.min(1, s));
function ll({ x: s, y: f, w: p = 20, h: r = 28, side: h = !1, lit: b = !0 }) {
  const M = h ? [[s, f], [s + p, f - 8], [s + p, f + r - 8], [s, f + r]] : [[s, f], [s + p, f + 5], [s + p, f + r + 5], [s, f + r]];
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("polygon", { points: M.map((E) => E.join(",")).join(" "), fill: b ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsx("polygon", { points: M.map((E) => E.join(",")).join(" "), fill: "#f3bd75", opacity: b ? ".15" : "0" }),
    h ? /* @__PURE__ */ c.jsx("path", { d: `M${s + p / 2} ${f - 4}v${r}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ c.jsx("path", { d: `M${s + p / 2} ${f + 2}v${r}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: h ? `M${s + 2} ${f + r - 2}l${p - 4} -7` : `M${s + 2} ${f + r - 2}l${p - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Ep({ a: s }) {
  const f = s.cols || 4, p = s.rows || 2, r = B0(s.x / 100) * 0.7 + 0.08, h = B0(s.y / 100) * 0.55 + 0.09, b = Math.min(f * 0.044, 0.96 - r), M = Math.min(p * 0.1, 0.97 - h), E = (q, w, x, B) => [$u(q, w), $u(q + x, w), $u(q + x, w + B), $u(q, w + B)], N = E(r, h, b, M);
  return /* @__PURE__ */ c.jsxs("g", { "aria-label": s.label, children: [
    /* @__PURE__ */ c.jsx("polygon", { points: L0(N), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: f * p }, (q, w) => {
      const x = w % f, B = Math.floor(w / f), et = E(r + x * b / f, h + B * M / p, b / f, M / p);
      return /* @__PURE__ */ c.jsx("polygon", { points: L0(et), fill: (B + x) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, w);
    }),
    /* @__PURE__ */ c.jsx("path", { d: `M${N[0].x} ${N[0].y}L${N[1].x} ${N[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function Tp({ a: s }) {
  const f = 58 + Math.min(100, s.x) * 1.76, p = 174 + Math.min(100, s.y) * 0.45;
  return s.kind === "wallbox" ? /* @__PURE__ */ c.jsxs("g", { "aria-label": s.label, transform: `translate(${f},${p})`, children: [
    /* @__PURE__ */ c.jsx("ellipse", { cx: "0", cy: "5", rx: "9", ry: "3", fill: "#192b34", opacity: ".45" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-7", y: "-24", width: "14", height: "22", rx: "4", fill: "#263e4c", stroke: "#9eb1ac", strokeWidth: "1.4" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-4", y: "-20", width: "8", height: "8", rx: "2", fill: "#466a6e" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "0", cy: "-16", r: "2", fill: "#8bd6b4" }),
    /* @__PURE__ */ c.jsx("path", { d: "M7 -10q8 5 2 14", stroke: "#273a45", fill: "none", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : s.kind === "klima" ? /* @__PURE__ */ c.jsxs("g", { "aria-label": s.label, transform: `translate(${f},${p})`, children: [
    /* @__PURE__ */ c.jsx("ellipse", { cx: "2", cy: "5", rx: "17", ry: "5", fill: "#172832", opacity: ".32" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-15 -16l5 -3h29l-4 3Z", fill: "#a2b3b6" }),
    /* @__PURE__ */ c.jsx("path", { d: "M15 -16l4 -3v20l-4 4Z", fill: "#526f78" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-15", y: "-16", width: "30", height: "21", rx: "2", fill: "#829aa3", stroke: "#d0d5ca", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "0", cy: "-6", r: "8", fill: "#2c4553", stroke: "#536f7a", strokeWidth: "2" }),
    Array.from({ length: 4 }, (r, h) => /* @__PURE__ */ c.jsx("path", { d: "M0 -12Q6 -12 4 -6L0 -6Z", fill: "#9cb1b8", transform: `rotate(${h * 90} 0 -6)` }, h))
  ] }) : /* @__PURE__ */ c.jsxs("g", { "aria-label": s.label, transform: `translate(${f},${p})`, children: [
    /* @__PURE__ */ c.jsx("ellipse", { rx: "12", ry: "4", fill: "#192c33", opacity: ".4" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-10", y: "-28", width: "20", height: "29", rx: "6", fill: "#607985", stroke: "#c1c6be", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-7", y: "-24", width: "14", height: "22", rx: "4", fill: "#a66c5a", opacity: ".72" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-7 -9h14M-7 -17h14", stroke: "#e9b18a", strokeWidth: "1", opacity: ".6" })
  ] });
}
function Ap({ device: s }) {
  const f = (s.houseAddons || []).filter((b) => b.enabled !== !1), p = f.filter((b) => b.kind === "pv"), r = f.filter((b) => b.kind !== "pv"), h = "es-house-" + s.id.replace(/[^\w-]/g, "");
  return /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + s.name, children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsxs("linearGradient", { id: h + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: h + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ c.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: h + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + h + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ c.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + h + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ c.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (b, M) => /* @__PURE__ */ c.jsx("path", { d: `M36 ${142 + M * 5.7}L245 ${194 + M * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, M)),
    Array.from({ length: 8 }, (b, M) => /* @__PURE__ */ c.jsx("path", { d: `M245 ${191 + M * 7.1}L348 ${147 + M * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, M)),
    /* @__PURE__ */ c.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + h + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsx("polygon", { points: "96,46 145,31 348,142 299,97", fill: "#344c59", stroke: "#6e8694", strokeWidth: "1.3", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsx("path", { d: "M29 137L244 190", fill: "none", stroke: "#aec0c5", strokeOpacity: ".75", strokeWidth: "2.3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M96 46L299 97", fill: "none", stroke: "#acc0c6", strokeOpacity: ".7", strokeWidth: "1.4" }),
    /* @__PURE__ */ c.jsx("path", { d: "M82 61L287 110M63 87L267 141M46 111L252 167", fill: "none", stroke: "#9eb0ba", strokeOpacity: ".17", strokeWidth: ".8" }),
    /* @__PURE__ */ c.jsx("path", { d: "M244 188L299 97L348 143L348 215L245 250Z", fill: "#a76858", fillOpacity: ".08", stroke: "#b78473", strokeWidth: ".8" }),
    /* @__PURE__ */ c.jsx("path", { d: "M245 188L299 97L348 143", stroke: "#aab9bc", strokeWidth: "2.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsx("path", { d: "M251 187L299 107L344 146", stroke: "#283d4d", strokeWidth: "3.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M92 124L92 96L110 80L128 100L128 133Z", fill: "#324956", stroke: "#849ba2", strokeWidth: "1.1" }),
      /* @__PURE__ */ c.jsx("path", { d: "M86 99L109 76L132 96L127 101L109 84L92 105Z", fill: "#506c78", stroke: "#a8bbc0", strokeWidth: "1.1" }),
      /* @__PURE__ */ c.jsx(ll, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ c.jsx(ll, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ c.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ c.jsx(ll, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ c.jsx(ll, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ c.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ c.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ c.jsx(ll, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ c.jsx(ll, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ c.jsx(ll, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ c.jsx(ll, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ c.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ c.jsx(ll, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ c.jsx(ll, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ c.jsx(ll, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ c.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ c.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    p.map((b) => /* @__PURE__ */ c.jsx(Ep, { a: b }, b.id)),
    r.map((b) => /* @__PURE__ */ c.jsx(Tp, { a: b }, b.id)),
    /* @__PURE__ */ c.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ c.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function tc({ device: s }) {
  const { width: f, height: p, type: r } = s, h = f / 2, b = Math.min(p * 0.45, 85);
  if (r === "schichtspeicher" || r === "warmwasserspeicher") return null;
  if (r === "wohnhaus") return /* @__PURE__ */ c.jsx(Ap, { device: s });
  if (r === "gebaude")
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "2", width: f - 4, height: p - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ c.jsxs("g", { transform: `scale(${f / 360} ${p / 290})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ c.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ c.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: s.name }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (r === "pv_anlage" || r === "solarthermie")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${b - 38})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ c.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ c.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (r === "windkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${b - 7})`, children: [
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
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${b})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (E, N) => /* @__PURE__ */ c.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${N * 45} 18 21)` }, N)),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (r === "batteriespeicher" || r === "wechselrichter" || r === "stromzaehler" || r === "wallbox")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 35},${b - 35})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ c.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ c.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ c.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (r === "waermepumpe")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${b - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ c.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ c.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (E, N) => /* @__PURE__ */ c.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${N * 72} 35 42)` }, N)),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(r)) {
    const E = r === "holzvergaser" ? "#e58b52" : r === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 43},${b - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ c.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ c.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: E }),
      /* @__PURE__ */ c.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(r) ? /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${b - 5}) scale(${r === "pumpe" ? 0.7 : 0.78})`, children: [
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
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${b - 3})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
const Np = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], _p = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], Mp = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Op = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], wp = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Oa = [
  ["heat", Np],
  ["hydraulic", _p],
  ["electric", Mp],
  ["general", Op]
].flatMap(([s, f]) => f.map((p) => ({
  id: p === "Gruppe" ? "gebaude" : wp(p),
  label: p,
  kind: s,
  inPort: s === "heat" || s === "hydraulic" ? "thermal" : s === "electric" ? "electric" : void 0,
  outPort: s === "heat" || s === "hydraulic" ? "thermal" : s === "electric" ? "electric" : void 0
}))), J0 = { version: 1, name: "Meine Energieanlage", devices: [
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
function Cp(s) {
  if (!s || typeof s != "object") throw Error("Ungültiges Objekt");
  const f = s;
  if (f.version !== 1 || typeof f.name != "string" || !Array.isArray(f.devices) || !Array.isArray(f.pipes) || f.devices.length > 1e3 || f.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const p = /* @__PURE__ */ new Set();
  for (const r of f.devices) {
    if (!r || typeof r.id != "string" || p.has(r.id) || !Oa.some((h) => h.id === r.type) || typeof r.name != "string" || typeof r.x != "number" || typeof r.y != "number" || !Number.isFinite(r.x) || !Number.isFinite(r.y)) throw Error("Ungültiges Gerät");
    p.add(r.id);
  }
  for (const r of f.pipes) if (!r || !p.has(r.source) || !p.has(r.target) || r.source === r.target || !["thermal", "electric"].includes(r.kind) || r.lineType !== void 0 && !["supply", "return", "electric"].includes(r.lineType) || r.bendX !== void 0 && (!Number.isFinite(r.bendX) || typeof r.bendX != "number")) throw Error("Ungültige Leitung");
  return f;
}
const Po = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function Dp(s) {
  const f = Oa.find((h) => h.id === s);
  if (!f) return [];
  const p = f.kind === "electric", r = f.kind === "heat" || f.kind === "hydraulic";
  return p ? [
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
function W0(s, f = 120, p = 100, r) {
  const h = Oa.find((N) => N.id === s);
  if (!h) throw Error("Unbekannter Komponententyp");
  const b = s === "schichtspeicher" || s === "warmwasserspeicher", M = s === "gebaude", E = s === "wohnhaus";
  return {
    id: Po(),
    type: s,
    name: r || h.label,
    x: f,
    y: p,
    width: E ? 440 : M ? 360 : b ? 118 : s === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s) ? 106 : 140,
    height: E ? 315 : M ? 290 : b ? 190 : s === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s) ? 77 : 130,
    ports: Dp(s),
    temperatures: b ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: E ? [] : void 0,
    volumeLiters: b ? 1e3 : void 0
  };
}
function ec(s, f, p) {
  var r;
  return (r = s.devices.find((h) => h.id === f)) == null ? void 0 : r.ports.find((h) => h.id === p);
}
function wa(s, f) {
  const p = Math.max(0, Math.min(100, f.height)) / 100;
  return f.side === "top" ? { x: s.x + s.width * p, y: s.y } : f.side === "bottom" ? { x: s.x + s.width * p, y: s.y + s.height } : { x: s.x + (f.side === "left" ? 0 : s.width), y: s.y + s.height * p };
}
function $0(s, f) {
  return s.medium !== f.medium ? !1 : s.medium === "thermal" ? s.role === "neutral" || f.role === "neutral" ? !0 : s.role === f.role : !0;
}
function q0(s, f, p, r, h) {
  if (f === r) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const b = ec(s, f, p), M = ec(s, r, h);
  if (!b || !M || !$0(b, M)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const E = s.devices.find((B) => B.id === f), N = s.devices.find((B) => B.id === r), q = wa(E, b), w = wa(N, M), x = (q.x + w.x) / 2;
  return {
    id: Po(),
    fromId: f,
    fromPort: p,
    toId: r,
    toPort: h,
    medium: b.medium,
    role: b.medium === "electric" ? "neutral" : b.role === "neutral" ? M.role : b.role,
    width: 4,
    waypoints: [{ x, y: q.y }, { x, y: w.y }],
    sensors: []
  };
}
function Up(s) {
  return { ...s, sensors: [...s.sensors, { id: Po(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Hp(s) {
  const f = s.devices.map((h) => {
    var M;
    const b = W0(h.type, h.x, h.y, h.name);
    return b.id = h.id, b.entityId = (M = h.bindings) == null ? void 0 : M.primary, h.id === "central" && (b.volumeLiters = 1500), (h.id === "house" || h.id === "eduard") && (b.volumeLiters = 1e3), b;
  }), p = { schema: 2, name: s.name, devices: f, lines: [] }, r = (h) => f.find((b) => b.id === h);
  for (const h of s.pipes) {
    const b = r(h.source), M = r(h.target);
    if (!b || !M) continue;
    const E = h.kind === "electric" ? "electric" : "thermal", N = b.ports.find((x) => x.medium === E && x.role !== "return" && x.side === "right") || b.ports.find((x) => x.medium === E && x.role !== "return") || b.ports[0], q = M.ports.find((x) => x.medium === E && x.role === (N == null ? void 0 : N.role) && x.side === "left") || M.ports.find((x) => x.medium === E && x.role === (N == null ? void 0 : N.role)) || M.ports.find((x) => x.medium === E) || M.ports[0];
    if (!N || !q) continue;
    const w = {
      id: h.id,
      fromId: b.id,
      fromPort: N.id,
      toId: M.id,
      toPort: q.id,
      medium: E,
      role: E === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    p.lines.push(w);
  }
  return p;
}
const $o = { schema: 2, name: "Meine Anlage", devices: [], lines: [] }, Je = (s) => typeof s == "number" && Number.isFinite(s);
function Si(s) {
  if (!s || typeof s != "object") throw Error("Ungültige Anlagenkonfiguration");
  const f = s;
  if (f.schema !== 2 || typeof f.name != "string" || !Array.isArray(f.devices) || !Array.isArray(f.lines) || f.devices.length > 400 || f.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const p = /* @__PURE__ */ new Set();
  for (const h of f.devices) {
    if (!h || typeof h.id != "string" || p.has(h.id) || !Oa.some((E) => E.id === h.type) || typeof h.name != "string" || !Je(h.x) || !Je(h.y) || !Je(h.width) || !Je(h.height) || h.width < 60 || h.height < 60 || h.width > 1e3 || h.height > 1e3 || !Array.isArray(h.ports) || !Array.isArray(h.temperatures) || h.ports.length > 30 || h.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (p.add(h.id), h.parentId !== void 0 && typeof h.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (h.views !== void 0 && (!Array.isArray(h.views) || h.views.some((E) => !["overview", "electric", "heat"].includes(E)))) throw Error("Ungültige Seitenzuordnung");
    if (h.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(h.display)) throw Error("Ungültige Sensor-Darstellung");
    if (h.showStatus !== void 0 && typeof h.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (h.houseAddons !== void 0) {
      if (h.type !== "wohnhaus" || !Array.isArray(h.houseAddons) || h.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const E = /* @__PURE__ */ new Set();
      for (const N of h.houseAddons) {
        if (!N || typeof N.id != "string" || E.has(N.id) || !["pv", "wallbox", "klima", "speicher"].includes(N.kind) || typeof N.label != "string" || !Je(N.x) || !Je(N.y) || N.x < 0 || N.x > 100 || N.y < 0 || N.y > 100 || N.cols !== void 0 && (!Number.isInteger(N.cols) || N.cols < 1 || N.cols > 12) || N.rows !== void 0 && (!Number.isInteger(N.rows) || N.rows < 1 || N.rows > 8) || N.entityId !== void 0 && typeof N.entityId != "string" || N.enabled !== void 0 && typeof N.enabled != "boolean") throw Error("Ungültiges Gebäudeelement");
        E.add(N.id);
      }
    }
    const b = /* @__PURE__ */ new Set();
    for (const E of h.ports) {
      if (!E || typeof E.id != "string" || b.has(E.id) || !Je(E.height) || E.height < 0 || E.height > 100 || !["left", "right", "top", "bottom"].includes(E.side) || !["thermal", "electric"].includes(E.medium) || !["supply", "return", "neutral"].includes(E.role) || typeof E.label != "string") throw Error("Ungültiger Anschluss");
      b.add(E.id);
    }
    const M = /* @__PURE__ */ new Set();
    for (const E of h.temperatures) {
      if (!E || typeof E.id != "string" || M.has(E.id) || !Je(E.height) || E.height < 0 || E.height > 100 || typeof E.entityId != "string" || typeof E.label != "string" || E.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(E.display)) throw Error("Ungültiger Temperatursensor");
      M.add(E.id);
    }
  }
  for (const h of f.devices)
    if (h.parentId) {
      const b = f.devices.find((M) => M.id === h.parentId);
      if (!b || b.type !== "gebaude" || b.id === h.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const r = /* @__PURE__ */ new Set();
  for (const h of f.lines) {
    const b = ec(f, h == null ? void 0 : h.fromId, h == null ? void 0 : h.fromPort), M = ec(f, h == null ? void 0 : h.toId, h == null ? void 0 : h.toPort);
    if (!h || typeof h.id != "string" || r.has(h.id) || h.fromId === h.toId || !b || !M || !$0(b, M) || !["thermal", "electric"].includes(h.medium) || h.medium !== b.medium || !["supply", "return", "neutral"].includes(h.role) || !Je(h.width) || h.width < 1 || h.width > 24 || !Array.isArray(h.waypoints) || h.waypoints.length > 40 || !Array.isArray(h.sensors) || h.sensors.length > 20) throw Error("Ungültige Leitung");
    r.add(h.id);
    for (const E of h.waypoints) if (!Je(E == null ? void 0 : E.x) || !Je(E == null ? void 0 : E.y)) throw Error("Ungültiger Wegpunkt");
    for (const E of h.sensors) if (!E || typeof E.id != "string" || !Je(E.position) || E.position < 0 || E.position > 1 || typeof E.entityId != "string" || typeof E.label != "string" || E.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(E.display)) throw Error("Ungültiger Leitungssensor");
  }
  return f;
}
function Rp(s, f) {
  const p = s.devices.find((q) => q.id === f.fromId), r = s.devices.find((q) => q.id === f.toId), h = p == null ? void 0 : p.ports.find((q) => q.id === f.fromPort), b = r == null ? void 0 : r.ports.find((q) => q.id === f.toPort);
  if (!p || !r || !h || !b) return [];
  const M = wa(p, h), E = wa(r, b);
  if (f.waypoints.length) return [M, ...f.waypoints, E];
  const N = (M.x + E.x) / 2;
  return [M, { x: N, y: M.y }, { x: N, y: E.y }, E];
}
function Lp(s, f) {
  if (!s.length) return { x: 0, y: 0 };
  const p = s.slice(1).map((b, M) => Math.hypot(b.x - s[M].x, b.y - s[M].y)), r = p.reduce((b, M) => b + M, 0);
  if (r < 1e-3) return s[0];
  let h = r * Math.max(0, Math.min(1, f));
  for (let b = 0; b < p.length; b++) {
    if (h <= p[b]) {
      const M = p[b] ? h / p[b] : 0;
      return { x: s[b].x + (s[b + 1].x - s[b].x) * M, y: s[b].y + (s[b + 1].y - s[b].y) * M };
    }
    h -= p[b];
  }
  return s[s.length - 1];
}
function En(s, f) {
  var h;
  const p = f ? (h = s == null ? void 0 : s[f]) == null ? void 0 : h.state : void 0;
  if (!p || p === "unknown" || p === "unavailable") return null;
  const r = Number(p);
  return Number.isFinite(r) ? r : null;
}
function ia(s) {
  return s < 25 ? "#367ac9" : s < 35 ? "#56a2de" : s < 45 ? "#52b7c8" : s < 55 ? "#d6c36b" : s < 65 ? "#e4aa59" : s < 75 ? "#e98652" : "#ce534b";
}
function tr({ entityId: s, label: f, display: p = "value", hass: r, onOpen: h, insideTank: b = !1 }) {
  var et, jt, ht;
  const [M, E] = Gt.useState([]);
  if (Gt.useEffect(() => {
    const I = r == null ? void 0 : r.callApi;
    if (p !== "chart" || !s || !I) return;
    let ot = !1;
    return (async () => {
      try {
        const Tt = /* @__PURE__ */ new Date(), Ot = new Date(Tt.getTime() - 6 * 36e5), _t = "history/period/" + encodeURIComponent(Ot.toISOString()) + "?filter_entity_id=" + encodeURIComponent(s) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", ut = await I("GET", _t), lt = ((ut == null ? void 0 : ut[0]) || []).map((it) => Number(it.state)).filter(Number.isFinite);
        ot || E(lt.filter((it, Kt) => Kt % Math.max(1, Math.floor(lt.length / 30)) === 0).slice(-32));
      } catch {
        ot || E([]);
      }
    })(), () => {
      ot = !0;
    };
  }, [p, s, r == null ? void 0 : r.callApi]), p === "hidden") return null;
  const N = (et = r == null ? void 0 : r.states) == null ? void 0 : et[s], q = N && !["unknown", "unavailable"].includes(N.state) ? N.state + (((jt = N.attributes) == null ? void 0 : jt.unit_of_measurement) || "") : "–", w = En(r == null ? void 0 : r.states, s), x = w === null ? "#9fb5c7" : ia(w), B = f || ((ht = N == null ? void 0 : N.attributes) == null ? void 0 : ht.friendly_name) || s;
  if (p === "dot") return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("circle", { r: b ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ c.jsx("circle", { r: b ? 3 : 5, fill: x })
  ] });
  if (p === "chart") {
    const I = M.length ? Math.min(...M) : 0, ot = M.length ? Math.max(...M) : 1, Et = M.map((Tt, Ot) => `${-39 + (M.length === 1 ? 0 : Ot / (M.length - 1)) * 78},${-1 - (Tt - I) / (ot - I || 1) * 20}`).join(" ");
    return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (Tt) => {
      Tt.stopPropagation(), h == null || h();
    }, role: h ? "button" : void 0, "aria-label": B, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      Et && /* @__PURE__ */ c.jsx("polyline", { points: Et, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ c.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: q })
    ] });
  }
  return b ? /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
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
const Fu = 1100, Iu = 710, Ma = (s, f, p) => Math.max(f, Math.min(p, s));
function Bp({ device: s, index: f, states: p, hass: r, onOpenSensor: h }) {
  const b = "es-gradient-" + f, M = s.temperatures.map((q) => ({ height: q.height, value: En(p, q.entityId), id: q.id, label: q.label })).sort((q, w) => q.height - w.height), E = M.filter((q) => q.value !== null), N = s.height - 35;
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsx("linearGradient", { id: b, x1: "0", x2: "0", y1: "0", y2: "1", children: E.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : E.length === 1 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: ia(E[0].value) }),
        /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: ia(E[0].value) })
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        E[0].height > 0 && /* @__PURE__ */ c.jsx("stop", { offset: "0%", stopColor: ia(E[0].value) }),
        E.map((q) => /* @__PURE__ */ c.jsx("stop", { offset: q.height + "%", stopColor: ia(q.value) }, q.id)),
        E[E.length - 1].height < 100 && /* @__PURE__ */ c.jsx("stop", { offset: "100%", stopColor: ia(E[E.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-steel-" + f, children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ c.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("rect", { x: s.width * 0.27, y: "12", width: s.width * 0.46, height: N, rx: "9", fill: "url(#es-steel-" + f + ")" }),
    /* @__PURE__ */ c.jsx("rect", { x: s.width * 0.32, y: "16", width: s.width * 0.36, height: N - 8, rx: "4", fill: "url(#" + b + ")" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: s.width * 0.5, cy: "15", rx: s.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: s.width * 0.5, cy: 12 + N, rx: s.width * 0.23, ry: "7", fill: "#425b73" }),
    M.map((q) => {
      var w, x;
      return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${s.width * 0.5},${16 + q.height / 100 * (N - 8)})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: `M-${s.width * 0.2} 0H${s.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ c.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ c.jsx(tr, { entityId: ((w = s.temperatures.find((B) => B.id === q.id)) == null ? void 0 : w.entityId) || "", label: q.label, display: ((x = s.temperatures.find((B) => B.id === q.id)) == null ? void 0 : x.display) || "value", hass: r, insideTank: !0, onOpen: () => {
          var B;
          return h == null ? void 0 : h({ entityId: ((B = s.temperatures.find((et) => et.id === q.id)) == null ? void 0 : B.entityId) || "", label: s.name + " · " + q.label });
        } }) })
      ] }, q.id);
    })
  ] });
}
function qp({ device: s, states: f, index: p, hass: r, onOpenSensor: h }) {
  var N, q, w, x, B;
  const b = s.type === "schichtspeicher" || s.type === "warmwasserspeicher", M = s.type === "gebaude" || s.type === "wohnhaus", E = En(f, s.entityId || "");
  if (M && s.type === "gebaude") return /* @__PURE__ */ c.jsx(tc, { device: s });
  if (M && s.type === "wohnhaus") return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("svg", { x: "0", y: "0", width: s.width, height: Math.max(1, s.height - 29), viewBox: "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ c.jsx(tc, { device: { ...s, width: 370, height: 280 } }) }),
    /* @__PURE__ */ c.jsx("text", { x: s.width / 2, y: s.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: s.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(s.type)) {
    const et = s.entityId ? (N = f == null ? void 0 : f[s.entityId]) == null ? void 0 : N.state : void 0, jt = et && !["unknown", "unavailable"].includes(et) ? et : "–", ht = E === null ? jt || "–" : E.toFixed(1) + "°C";
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "12", width: s.width - 4, height: s.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ c.jsx("path", { d: `M18 15 H${s.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: s.height * 0.44, r: "4", fill: E === null ? "#9db4c5" : ia(E) }),
      /* @__PURE__ */ c.jsx("text", { x: s.width * 0.57, y: s.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: ht }),
      /* @__PURE__ */ c.jsx("text", { x: s.width / 2, y: s.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: s.name.length > 18 ? s.name.slice(0, 17) + "…" : s.name })
    ] });
  }
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("rect", { width: s.width, height: s.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    b ? /* @__PURE__ */ c.jsx(Bp, { device: s, states: f, index: p, hass: r, onOpenSensor: h }) : /* @__PURE__ */ c.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: s.width,
        height: Math.max(1, s.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ c.jsx(tc, { device: { ...s, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ c.jsx("text", { x: s.width / 2, y: s.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: s.name.length > 21 ? s.name.slice(0, 20) + "…" : s.name }),
    s.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(s.type) && /* @__PURE__ */ c.jsxs("g", { transform: `translate(${s.width - 13},13)`, children: [
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ c.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((w = (q = r == null ? void 0 : r.states) == null ? void 0 : q[s.entityId || ""]) == null ? void 0 : w.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((B = (x = r == null ? void 0 : r.states) == null ? void 0 : x[s.entityId || ""]) == null ? void 0 : B.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    s.entityId && /* @__PURE__ */ c.jsx("g", { transform: `translate(${s.width / 2},${s.height - 9})`, children: /* @__PURE__ */ c.jsx(tr, { entityId: s.entityId, label: s.name, display: s.display, hass: r, onOpen: () => h == null ? void 0 : h({ entityId: s.entityId || "", label: s.name }) }) })
  ] });
}
function F0({
  plant: s,
  states: f,
  hass: p,
  onOpenSensor: r,
  onOpenDevice: h,
  editing: b = !1,
  selectedDevice: M,
  selectedLine: E,
  onPickDevice: N,
  onPickPort: q,
  onConnectPorts: w,
  portEditing: x = !1,
  onMovePort: B,
  onPickLine: et,
  onPickLineSensor: jt,
  onMoveDevice: ht,
  onAssignParent: I,
  onResizeDevice: ot,
  onMoveWaypoint: Et,
  onAddWaypoint: Tt
}) {
  const Ot = Yt.useRef(null), _t = Yt.useRef(null), [ut, lt] = Yt.useState(null);
  function it(Z) {
    var H;
    const V = (H = Ot.current) == null ? void 0 : H.getScreenCTM();
    if (!V || !Ot.current) return null;
    const C = Ot.current.createSVGPoint();
    C.x = Z.clientX, C.y = Z.clientY;
    const O = C.matrixTransform(V.inverse());
    return { x: O.x, y: O.y };
  }
  function Kt(Z, V, C, O) {
    var yt;
    if (!b) return;
    Z.stopPropagation();
    const H = it(Z);
    if (!H) return;
    const Y = s.devices.find((Wt) => Wt.id === V), X = s.lines.find((Wt) => Wt.id === V);
    C === "device" && (N == null || N(V)), _t.current = {
      type: C,
      id: V,
      index: O,
      start: H,
      origin: C === "waypoint" ? (X == null ? void 0 : X.waypoints[O || 0]) || H : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (yt = Ot.current) == null || yt.setPointerCapture(Z.pointerId);
  }
  function W(Z, V, C) {
    var Y;
    if (!b) return;
    Z.stopPropagation();
    const O = it(Z);
    if (!O) return;
    const H = x && M === V.id;
    _t.current = { type: H ? "port-adjust" : "port", id: V.id, portId: C.id, start: O, origin: O }, H || lt({ from: wa(V, C), to: O }), (Y = Ot.current) == null || Y.setPointerCapture(Z.pointerId);
  }
  function At(Z, V) {
    const C = it(Z);
    let O = !1;
    if (C && V.portId)
      for (const H of s.devices) {
        for (const Y of H.ports) {
          const X = wa(H, Y);
          if (H.id !== V.id && Math.hypot(C.x - X.x, C.y - X.y) < 19) {
            w == null || w(V.id, V.portId, H.id, Y.id), O = !0;
            break;
          }
        }
        if (O) break;
      }
    !O && V.portId && Math.hypot(((C == null ? void 0 : C.x) || 0) - V.start.x, ((C == null ? void 0 : C.y) || 0) - V.start.y) < 14 && (q == null || q(V.id, V.portId)), lt(null);
  }
  function Zt(Z) {
    const V = _t.current, C = it(Z);
    if (!V || !C) return;
    if (V.type === "port") {
      lt((Y) => Y ? { ...Y, to: C } : null);
      return;
    }
    if (V.type === "port-adjust" && V.portId) {
      const Y = s.devices.find((de) => de.id === V.id);
      if (!Y) return;
      const X = [
        { side: "left", v: Math.abs(C.x - Y.x) },
        { side: "right", v: Math.abs(C.x - (Y.x + Y.width)) },
        { side: "top", v: Math.abs(C.y - Y.y) },
        { side: "bottom", v: Math.abs(C.y - (Y.y + Y.height)) }
      ];
      X.sort((de, y) => de.v - y.v);
      const yt = X[0].side, Wt = yt === "left" || yt === "right" ? (C.y - Y.y) / Y.height : (C.x - Y.x) / Y.width;
      B == null || B(Y.id, V.portId, yt, Math.round(Ma(Wt * 100, 0, 100)));
      return;
    }
    const O = C.x - V.start.x, H = C.y - V.start.y;
    V.type === "device" && (ht == null || ht(V.id, Ma(V.origin.x + O, 0, Fu - 60), Ma(V.origin.y + H, 0, Iu - 60))), V.type === "resize" && (ot == null || ot(V.id, Ma((V.width || 120) + O, 65, 420), Ma((V.height || 130) + H, 70, 440))), V.type === "waypoint" && V.index !== void 0 && (Et == null || Et(V.id, V.index, { x: Ma(V.origin.x + O, 0, Fu), y: Ma(V.origin.y + H, 0, Iu) }));
  }
  function Bt(Z) {
    var V, C;
    if (((V = _t.current) == null ? void 0 : V.type) === "port" && At(Z, _t.current), ((C = _t.current) == null ? void 0 : C.type) === "device") {
      const O = s.devices.find((H) => {
        var Y;
        return H.id === ((Y = _t.current) == null ? void 0 : Y.id);
      });
      if (O && O.type !== "gebaude") {
        const H = O.x + O.width / 2, Y = O.y + O.height / 2, X = [...s.devices].reverse().find((yt) => yt.type === "gebaude" && H > yt.x + 12 && H < yt.x + yt.width - 12 && Y > yt.y + 30 && Y < yt.y + yt.height - 12);
        I == null || I(O.id, X == null ? void 0 : X.id);
      }
    }
    _t.current = null, Z.currentTarget.hasPointerCapture(Z.pointerId) && Z.currentTarget.releasePointerCapture(Z.pointerId);
  }
  return /* @__PURE__ */ c.jsxs(
    "svg",
    {
      ref: Ot,
      viewBox: `0 0 ${Fu} ${Iu}`,
      className: "es-studio-svg" + (b ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: Zt,
      onPointerUp: Bt,
      onPointerCancel: Bt,
      children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ c.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }) }),
        b && /* @__PURE__ */ c.jsx("rect", { width: Fu, height: Iu, fill: "url(#es-studio-grid)" }),
        s.lines.map((Z) => {
          const V = Rp(s, Z);
          if (V.length < 2) return null;
          const C = V.map((H) => `${H.x},${H.y}`).join(" "), O = Z.medium === "electric" ? "#dfbf75" : Z.role === "return" ? "#4f93ca" : "#dd6855";
          return /* @__PURE__ */ c.jsxs("g", { className: b ? "es-studio-line-edit" : "", children: [
            b && /* @__PURE__ */ c.jsx("polyline", { points: C, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, Z.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (H) => {
              H.stopPropagation(), et == null || et(Z.id);
            }, onDoubleClick: (H) => {
              if (!Tt) return;
              const Y = it(H);
              Y && Tt(Z.id, Y);
            } }),
            /* @__PURE__ */ c.jsx("polyline", { points: C, fill: "none", stroke: O, strokeWidth: Z.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            Z.sensors.map((H) => {
              const Y = Lp(V, H.position);
              return En(f, H.entityId), /* @__PURE__ */ c.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (X) => {
                b && (X.stopPropagation(), et == null || et(Z.id), jt == null || jt(Z.id, H.id));
              }, className: b ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ c.jsx(tr, { entityId: H.entityId, label: H.label, display: H.display, hass: p, onOpen: () => r == null ? void 0 : r({ entityId: H.entityId, label: H.label, display: H.display }) }) }, H.id);
            }),
            b && E === Z.id && Z.waypoints.map((H, Y) => /* @__PURE__ */ c.jsx("rect", { x: H.x - 7, y: H.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (X) => Kt(X, Z.id, "waypoint", Y) }, Y))
          ] }, Z.id);
        }),
        ut && /* @__PURE__ */ c.jsx("path", { d: `M${ut.from.x} ${ut.from.y} L${ut.to.x} ${ut.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...s.devices].sort((Z, V) => (Z.type === "gebaude" ? -1 : 0) - (V.type === "gebaude" ? -1 : 0)).map((Z, V) => /* @__PURE__ */ c.jsxs("g", { transform: `translate(${Z.x},${Z.y})`, className: b ? "es-studio-object-edit" : "es-studio-object-view", onClick: (C) => {
          b || (C.stopPropagation(), h == null || h(Z.id));
        }, children: [
          /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: Z.width + 6, height: Z.height + 6, rx: "14", fill: "none", stroke: M === Z.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ c.jsx(qp, { device: Z, states: f, index: V, hass: p, onOpenSensor: b ? void 0 : r }),
          b && /* @__PURE__ */ c.jsx("rect", { x: "0", y: "0", width: Z.width, height: Z.type === "gebaude" ? 87 : (Z.type === "wohnhaus", Z.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (C) => Kt(C, Z.id, "device") }),
          b && Z.ports.map((C) => {
            const O = wa(Z, C);
            return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${O.x - Z.x},${O.y - Z.y})`, className: "es-studio-port", style: { cursor: x && M === Z.id ? "move" : "crosshair" }, onPointerDown: (H) => W(H, Z, C), children: [
              /* @__PURE__ */ c.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ c.jsx("circle", { r: "6", fill: C.medium === "electric" ? "#e1ba72" : C.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, C.id);
          }),
          b && M === Z.id && /* @__PURE__ */ c.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (C) => Kt(C, Z.id, "resize"), children: [
            /* @__PURE__ */ c.jsx("rect", { x: Z.width - 14, y: Z.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ c.jsx("path", { d: `M${Z.width - 9} ${Z.height + 2}l11 -11 M${Z.width - 2} ${Z.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, Z.id))
      ]
    }
  );
}
function Yp({ plant: s, device: f, hass: p, onClose: r, onSensor: h }) {
  const b = ["schichtspeicher", "warmwasserspeicher"].includes(f.type), M = s.lines.filter((N) => N.fromId === f.id || N.toId === f.id), E = [...f.temperatures].filter((N) => En(p == null ? void 0 : p.states, N.entityId) !== null).sort((N, q) => N.height - q.height);
  return /* @__PURE__ */ c.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ c.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ c.jsx("h2", { children: f.name }),
        /* @__PURE__ */ c.jsx("span", { children: f.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: r, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(k0, { size: 20 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-object-preview", children: b ? /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: E.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : E.map((N) => /* @__PURE__ */ c.jsx("stop", { offset: N.height + "%", stopColor: ia(En(p == null ? void 0 : p.states, N.entityId)) }, N.id)) }) }),
        /* @__PURE__ */ c.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ c.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": f.name, children: /* @__PURE__ */ c.jsx(tc, { device: { ...f, width: 140, height: 130 } }) }) }),
      f.type === "wohnhaus" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(R0, { size: 16 }),
          " Gebäudeausstattung (",
          (f.houseAddons || []).length,
          ")"
        ] }),
        (f.houseAddons || []).filter((N) => N.enabled !== !1).length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (f.houseAddons || []).filter((N) => N.enabled !== !1).map((N) => N.entityId ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: N.entityId, label: f.name + " · " + N.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: N.label }),
          /* @__PURE__ */ c.jsx("strong", { children: Pu(p, N.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, N.id) : /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: N.label }),
          /* @__PURE__ */ c.jsx("strong", { children: N.kind === "pv" ? (N.cols || 4) * (N.rows || 2) + " Module" : "–" })
        ] }, N.id))
      ] }),
      b && f.volumeLiters !== void 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ c.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ c.jsxs("strong", { children: [
          f.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      f.entityId && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: f.entityId, label: f.name }), children: [
        /* @__PURE__ */ c.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Pu(p, f.entityId) }),
        /* @__PURE__ */ c.jsx("span", { children: "›" })
      ] }),
      f.temperatures.length > 0 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(Q0, { size: 16 }),
          " Temperaturen"
        ] }),
        f.temperatures.map((N) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: N.entityId, label: f.name + " · " + N.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: N.label }),
          /* @__PURE__ */ c.jsx("strong", { children: Pu(p, N.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, N.id))
      ] }),
      /* @__PURE__ */ c.jsxs("h3", { children: [
        /* @__PURE__ */ c.jsx(R0, { size: 16 }),
        " Verbindungen (",
        M.length,
        ")"
      ] }),
      M.length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      M.map((N) => {
        const q = s.devices.find((w) => w.id === (N.fromId === f.id ? N.toId : N.fromId));
        return /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: N.medium === "electric" ? "Strom" : N.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ c.jsx("strong", { children: (q == null ? void 0 : q.name) || "Verbindung" })
        ] }, N.id);
      }),
      /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Vo = (s, f) => {
  var r;
  const p = s == null ? void 0 : s[f];
  return p && !["unknown", "unavailable"].includes(p.state) ? p.state + ((r = p.attributes) != null && r.unit_of_measurement ? " " + p.attributes.unit_of_measurement : "") : "—";
}, Gp = (s) => s === "wohnhaus" ? pp : ["pv_anlage", "wechselrichter"].includes(s) ? xp : ["batteriespeicher"].includes(s) ? dp : ["schichtspeicher", "warmwasserspeicher"].includes(s) ? Q0 : K0;
function Zp({ plant: s, states: f, onSelect: p, onClose: r }) {
  const h = s.devices.filter((M) => ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"].includes(M.type)), b = s.devices.filter((M) => M.type === "wohnhaus");
  return /* @__PURE__ */ c.jsxs("aside", { className: "es-flow-sidebar", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(yp, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: r, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ c.jsx(hp, { size: 17 }) })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    h.length === 0 && /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge im Editor ein Haus oder ein Energiegerät hinzu. Hier erscheinen deine Systeme." }),
    /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-list", children: h.map((M) => {
      const E = Gp(M.type), N = M.temperatures.find((q) => q.entityId);
      return /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => p(M.id), className: "es-flow-sidebar-item", children: [
        /* @__PURE__ */ c.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ c.jsx(E, { size: 16 }) }),
        /* @__PURE__ */ c.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
          M.name,
          /* @__PURE__ */ c.jsx("small", { children: M.type === "wohnhaus" ? "Gebäude" : M.type.replaceAll("_", " ") })
        ] }),
        /* @__PURE__ */ c.jsx("strong", { children: M.entityId ? Vo(f, M.entityId) : N ? Vo(f, N.entityId) : "›" })
      ] }, M.id);
    }) }),
    b.some((M) => (M.houseAddons || []).length > 0) && /* @__PURE__ */ c.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ c.jsx("h4", { children: "Dach & Gebäude" }),
      b.flatMap((M) => (M.houseAddons || []).filter((E) => E.enabled !== !1).map((E) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => p(M.id), children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          E.kind === "pv" ? "☀" : E.kind === "wallbox" ? "ϟ" : E.kind === "klima" ? "❄" : "◉",
          " ",
          E.label
        ] }),
        /* @__PURE__ */ c.jsx("b", { children: E.entityId ? Vo(f, E.entityId) : "›" })
      ] }, E.id)))
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const Xo = () => {
  var s;
  return ((s = crypto.randomUUID) == null ? void 0 : s.call(crypto)) || Math.random().toString(36).slice(2);
}, Qo = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, ko = (s, f) => ["wohnhaus", "gebaude"].includes(s) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(s) ? "display" : f, Ko = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, Jo = { pv: "PV-Modulfeld", wallbox: "Wallbox", klima: "Klima-Außengerät", speicher: "Pufferspeicher" }, Wo = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, Y0 = (s) => s === "schichtspeicher" || s === "warmwasserspeicher";
function G0({ value: s, min: f, max: p, onCommit: r }) {
  const [h, b] = Gt.useState(String(Math.round(s)));
  Gt.useEffect(() => b(String(Math.round(s))), [s]);
  const M = () => {
    const E = Number(h);
    Number.isFinite(E) ? r(Math.max(f, Math.min(p, E))) : b(String(Math.round(s)));
  };
  return /* @__PURE__ */ c.jsx(
    "input",
    {
      type: "number",
      min: f,
      max: p,
      value: h,
      onChange: (E) => b(E.target.value),
      onBlur: M,
      onKeyDown: (E) => {
        E.key === "Enter" && E.currentTarget.blur();
      }
    }
  );
}
function Vp({ plant: s, states: f, onSave: p, onClose: r, forceSave: h = !1 }) {
  var Ae;
  const [b, M] = Yt.useState(() => structuredClone(s)), [E, N] = Yt.useState(null), [q, w] = Yt.useState(null), [x, B] = Yt.useState(null), [et, jt] = Yt.useState("all"), [ht, I] = Yt.useState(""), [ot, Et] = Yt.useState(!1), [Tt, Ot] = Yt.useState(!1), [_t, ut] = Yt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [lt, it] = Yt.useState(!0), [Kt, W] = Yt.useState(!0), [At, Zt] = Yt.useState(!1), [Bt, Z] = Yt.useState(!1), V = Yt.useMemo(() => Object.entries(f || {}).filter(([m]) => m.startsWith("sensor.") || m.startsWith("binary_sensor.") || m.startsWith("switch.") || m.startsWith("number.")).slice(0, 2e3), [f]), C = Yt.useMemo(() => Oa.filter((m) => (et === "all" || ko(m.id, m.kind) === et) && m.label.toLowerCase().includes(ht.toLowerCase())), [et, ht]), O = b.devices.find((m) => m.id === E), H = b.lines.find((m) => m.id === q), Y = (m) => {
    M((T) => m(T)), Et(!0);
  }, X = (m) => {
    E && Y((T) => ({ ...T, devices: T.devices.map((R) => R.id === E ? { ...R, ...m } : R) }));
  }, yt = (m) => {
    q && Y((T) => ({ ...T, lines: T.lines.map((R) => R.id === q ? { ...R, ...m } : R) }));
  }, Wt = (m, T) => {
    if (!O) return;
    const R = O.ports.map((P) => P.id === m ? { ...P, ...T } : P);
    X({ ports: R });
  }, de = (m, T) => {
    O && X({ temperatures: O.temperatures.map((R) => R.id === m ? { ...R, ...T } : R) });
  }, y = (m) => {
    const T = b.devices.length, R = b.devices.find((Xt) => Xt.id === E && Xt.type === "gebaude"), P = m !== "gebaude" && m !== "wohnhaus" ? R : void 0, vt = W0(m, P ? P.x + 70 : 55 + T % 5 * 170, P ? P.y + 95 : 65 + Math.floor(T / 5) % 3 * 160);
    P && (vt.parentId = P.id), Y((Xt) => ({ ...Xt, devices: [...Xt.devices, vt] })), N(vt.id), w(null), W(!0), ut("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, L = (m, T) => {
    if (!x) {
      B({ device: m, port: T }), ut("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const R = q0(b, x.device, x.port, m, T);
      Y((P) => ({ ...P, lines: [...P.lines, R] })), w(R.id), N(null), ut("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (R) {
      ut(R instanceof Error ? R.message : "Verbindung nicht möglich");
    }
    B(null);
  }, $ = async () => {
    Ot(!0);
    try {
      await p(Si(b)), Et(!1), r();
    } catch (m) {
      ut("Speichern fehlgeschlagen: " + (m instanceof Error ? m.message : "Bitte erneut versuchen"));
    } finally {
      Ot(!1);
    }
  }, J = () => {
    O ? (Y((m) => ({ ...m, lines: m.lines.filter((T) => T.fromId !== O.id && T.toId !== O.id), devices: m.devices.filter((T) => T.id !== O.id).map((T) => T.parentId === O.id ? { ...T, parentId: void 0 } : T) })), N(null)) : H && (Y((m) => ({ ...m, lines: m.lines.filter((T) => T.id !== H.id) })), w(null));
  }, bt = () => {
    const m = new Blob([JSON.stringify(b, null, 2)], { type: "application/json" }), T = URL.createObjectURL(m), R = document.createElement("a");
    R.href = T, R.download = "energy-studio-anlage.json", R.click(), setTimeout(() => URL.revokeObjectURL(T), 2e3);
  }, xt = async (m) => {
    var R;
    const T = (R = m.currentTarget.files) == null ? void 0 : R[0];
    if (T) {
      try {
        const P = Si(JSON.parse(await T.text()));
        M(P), Et(!0), N(null), w(null), B(null), ut("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (P) {
        ut(P instanceof Error ? P.message : "Ungültige JSON-Datei");
      }
      m.currentTarget.value = "";
    }
  }, mt = (m, T) => {
    H && yt({ sensors: H.sensors.map((R) => R.id === m ? { ...R, ...T } : R) });
  }, K = () => {
    var T;
    if (!O) return;
    const m = ((T = Oa.find((R) => R.id === O.type)) == null ? void 0 : T.kind) === "electric" ? "electric" : "thermal";
    X({ ports: [...O.ports, { id: Xo(), label: "Neuer Anschluss", medium: m, role: "neutral", side: "right", height: 50 }] });
  }, at = (m) => {
    O && (X({ ports: O.ports.filter((T) => T.id !== m) }), Y((T) => ({ ...T, lines: T.lines.filter((R) => !(R.fromId === O.id && R.fromPort === m) && !(R.toId === O.id && R.toPort === m)) })));
  }, We = (m, T, R, P) => {
    try {
      const vt = q0(b, m, T, R, P);
      Y((Xt) => ({ ...Xt, lines: [...Xt.lines, vt] })), w(vt.id), N(null), B(null), W(!0), ut("Verbindung erstellt");
    } catch (vt) {
      ut(vt instanceof Error ? vt.message : "Verbindung nicht möglich");
    }
  }, Tn = (m) => {
    w(m), N(null), W(!0);
  }, Ml = (m) => {
    N(m), w(null), W(!0);
  };
  return /* @__PURE__ */ c.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ c.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ c.jsxs("span", { className: "studio-toolbar-count", children: [
        b.devices.length,
        " Objekte · ",
        b.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Komponenten", onClick: () => it((m) => !m), type: "button", children: "＋" }),
      /* @__PURE__ */ c.jsx("button", { title: "Eigenschaften", onClick: () => W((m) => !m), type: "button", children: "⚙" }),
      /* @__PURE__ */ c.jsx("button", { title: "Anlage als JSON sichern", onClick: bt, type: "button", children: "↓" }),
      /* @__PURE__ */ c.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (m) => {
          xt(m);
        } })
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (M({ schema: 2, name: b.name, devices: [], lines: [] }), Et(!0), N(null), w(null), B(null), ut("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-save", type: "button", onClick: $, disabled: !ot && !h || Tt, children: Tt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-close", type: "button", onClick: r, children: "Schließen" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "studio-panels", children: [
      lt && /* @__PURE__ */ c.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ c.jsx("span", { className: "studio-palette-count", children: C.length })
        ] }),
        /* @__PURE__ */ c.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: ht, onChange: (m) => I(m.target.value) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-category-nav", children: Object.entries(Qo).map(([m, T]) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: et === m ? "active" : "", onClick: () => jt(m), children: [
          m === "all" ? "▦" : Ko[m],
          " ",
          /* @__PURE__ */ c.jsx("span", { children: T })
        ] }, m)) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-catalog", children: (et === "all" && !ht ? Object.keys(Qo).filter((m) => m !== "all") : ["results"]).map((m) => /* @__PURE__ */ c.jsxs("section", { className: "studio-catalog-section", children: [
          m !== "results" && /* @__PURE__ */ c.jsxs("h4", { children: [
            Ko[m],
            " ",
            Qo[m]
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-catalog-items", children: C.filter((T) => m === "results" || ko(T.id, T.kind) === m).map((T) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => y(T.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-symbol", children: Ko[ko(T.id, T.kind)] }),
            /* @__PURE__ */ c.jsx("span", { children: T.label }),
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, T.id)) })
        ] }, m)) })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ c.jsx("strong", { children: b.name }),
          /* @__PURE__ */ c.jsx("span", { children: x ? "● Zielanschluss wählen" : "Ziehen · Verbinden · Skalieren" }),
          x && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            B(null), ut("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ c.jsx(
          F0,
          {
            plant: b,
            states: f,
            editing: !0,
            selectedDevice: E,
            selectedLine: q,
            onPickDevice: Ml,
            onPickLine: Tn,
            onPickPort: L,
            onConnectPorts: We,
            portEditing: Bt && !!E,
            onMovePort: (m, T, R, P) => Y((vt) => ({ ...vt, devices: vt.devices.map((Xt) => Xt.id === m ? { ...Xt, ports: Xt.ports.map((Be) => Be.id === T ? { ...Be, side: R, height: P } : Be) } : Xt) })),
            onPickLineSensor: (m, T) => {
              w(m), W(!0);
            },
            onMoveDevice: (m, T, R) => Y((P) => {
              const vt = P.devices.find((he) => he.id === m);
              if (!vt) return P;
              const Xt = T - vt.x, Be = R - vt.y;
              return { ...P, devices: P.devices.map((he) => he.id === m ? { ...he, x: T, y: R } : vt.type === "gebaude" && he.parentId === m ? { ...he, x: he.x + Xt, y: he.y + Be } : he) };
            }),
            onAssignParent: (m, T) => Y((R) => ({ ...R, devices: R.devices.map((P) => P.id === m ? { ...P, parentId: T } : P) })),
            onResizeDevice: (m, T, R) => Y((P) => ({ ...P, devices: P.devices.map((vt) => vt.id === m ? { ...vt, width: T, height: R } : vt) })),
            onMoveWaypoint: (m, T, R) => Y((P) => ({ ...P, lines: P.lines.map((vt) => vt.id === m ? { ...vt, waypoints: vt.waypoints.map((Xt, Be) => Be === T ? R : Xt) } : vt) })),
            onAddWaypoint: (m, T) => Y((R) => ({ ...R, lines: R.lines.map((P) => P.id === m ? { ...P, waypoints: [...P.waypoints, T] } : P) }))
          }
        ) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-message", children: _t })
      ] }),
      Kt && /* @__PURE__ */ c.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ c.jsx("h3", { children: "Eigenschaften" }),
        O ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsx("p", { className: "studio-kind", children: (Ae = Oa.find((m) => m.id === O.type)) == null ? void 0 : Ae.label }),
          O.type !== "gebaude" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ c.jsxs("select", { value: O.parentId || "", onChange: (m) => X({ parentId: m.target.value || void 0 }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "", children: "Ohne Gruppe" }),
              b.devices.filter((m) => m.type === "gebaude").map((m) => /* @__PURE__ */ c.jsx("option", { value: m.id, children: m.name }, m.id))
            ] })
          ] }),
          O.type === "gebaude" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ c.jsxs("small", { children: [
              b.devices.filter((m) => m.parentId === O.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => it(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          O.type === "wohnhaus" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "⌂ Gebäudeausstattung" }),
            /* @__PURE__ */ c.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ c.jsx("div", { className: "studio-addon-actions", children: Object.keys(Jo).map((m) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => X({ houseAddons: [...O.houseAddons || [], { id: Xo(), kind: m, label: Jo[m] + " " + ((O.houseAddons || []).filter((T) => T.kind === m).length + 1), x: m === "pv" ? 25 : m === "wallbox" ? 80 : m === "klima" ? 65 : 40, y: m === "pv" ? 14 : 70, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              Jo[m]
            ] }, m)) }),
            (O.houseAddons || []).map((m) => /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ c.jsxs("summary", { children: [
                m.enabled === !1 ? "○" : "●",
                " ",
                m.label
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: m.label, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, label: T.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ c.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: m.enabled !== !1, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, enabled: T.target.checked } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: m.x, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, x: Math.min(100, Math.max(0, Number(T.target.value) || 0)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: m.y, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, y: Math.min(100, Math.max(0, Number(T.target.value) || 0)) } : R) }) })
                ] })
              ] }),
              m.kind === "pv" && /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "12", value: m.cols || 4, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, cols: Math.min(12, Math.max(1, Number(T.target.value) || 1)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "8", value: m.rows || 2, onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, rows: Math.min(8, Math.max(1, Number(T.target.value) || 1)) } : R) }) })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: m.entityId || "", onChange: (T) => X({ houseAddons: O.houseAddons.map((R) => R.id === m.id ? { ...R, entityId: T.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: () => X({ houseAddons: O.houseAddons.filter((T) => T.id !== m.id) }), children: "Element entfernen" })
            ] }, m.id))
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ c.jsx("input", { value: O.name, onChange: (m) => X({ name: m.target.value }) })
          ] }),
          O.entityId && /* @__PURE__ */ c.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ c.jsx("select", { value: O.display || "value", onChange: (m) => X({ display: m.target.value }), children: Object.entries(Wo).map(([m, T]) => /* @__PURE__ */ c.jsx("option", { value: m, children: T }, m)) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ c.jsx(G0, { value: O.width, min: 65, max: 800, onCommit: (m) => X({ width: m }) }, O.id + "-w")
            ] }),
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ c.jsx(G0, { value: O.height, min: 70, max: 650, onCommit: (m) => X({ height: m }) }, O.id + "-h")
            ] })
          ] }),
          Y0(O.type) && /* @__PURE__ */ c.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", value: O.volumeLiters || 0, onChange: (m) => X({ volumeLiters: Number(m.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(O.type) && /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: O.showStatus !== !1, onChange: (m) => X({ showStatus: m.target.checked }) })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: O.entityId || "", onChange: (m) => X({ entityId: m.target.value }) })
          ] }),
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: "studio-section-toggle" + (Bt ? " active" : ""), onClick: () => Z((m) => !m), children: [
            "◎ Anschlüsse (",
            O.ports.length,
            ") ",
            Bt ? "· Ziehen aktiv" : "⌄"
          ] }),
          Bt && /* @__PURE__ */ c.jsxs("div", { className: "studio-collapsible", children: [
            O.ports.map((m) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: m.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => at(m.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: m.label, onChange: (T) => Wt(m.id, { label: T.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ c.jsxs("select", { value: m.role, disabled: m.medium === "electric", onChange: (T) => Wt(m.id, { role: T.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ c.jsxs("select", { value: m.side, onChange: (T) => Wt(m.id, { side: T.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ c.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ c.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ c.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position ",
                m.height,
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: m.height, onChange: (T) => Wt(m.id, { height: Number(T.target.value) }) })
              ] })
            ] }, m.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: K, children: "＋ Anschluss" })
          ] }),
          Y0(O.type) && /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              O.temperatures.length,
              ")"
            ] }),
            O.temperatures.map((m) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: m.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => X({ temperatures: O.temperatures.filter((T) => T.id !== m.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ c.jsx("input", { value: m.label, onChange: (T) => de(m.id, { label: T.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: m.entityId, onChange: (T) => de(m.id, { entityId: T.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: m.display || "value", onChange: (T) => de(m.id, { display: T.target.value }), children: Object.entries(Wo).map(([T, R]) => /* @__PURE__ */ c.jsx("option", { value: T, children: R }, T)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Messhöhe ",
                m.height,
                "% (0% oben)",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: m.height, onChange: (T) => de(m.id, { height: Number(T.target.value) }) })
              ] })
            ] }, m.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => X({ temperatures: [...O.temperatures, { id: Xo(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: J, children: "✕ Löschen" })
        ] }) : H ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            H.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          H.medium === "thermal" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ c.jsxs("select", { value: H.role, onChange: (m) => yt({ role: m.target.value }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Dicke der Leitung: ",
            H.width,
            "px",
            /* @__PURE__ */ c.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: H.width, onChange: (m) => yt({ width: Number(m.target.value) }) })
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            const m = b.devices.find((R) => R.id === H.fromId), T = b.devices.find((R) => R.id === H.toId);
            yt({ waypoints: [...H.waypoints, { x: (((m == null ? void 0 : m.x) || 0) + ((T == null ? void 0 : T.x) || 400)) / 2, y: (((m == null ? void 0 : m.y) || 0) + ((T == null ? void 0 : T.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          H.waypoints.map((m, T) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              T + 1,
              ": ",
              Math.round(m.x),
              " / ",
              Math.round(m.y)
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ waypoints: H.waypoints.filter((R, P) => P !== T) }), children: "×" })
          ] }, T)),
          /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "◎ Sensoren (",
              H.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt(Up(H)), children: "＋ Sensor an Leitung" }),
            H.sensors.map((m) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: m.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ sensors: H.sensors.filter((T) => T.id !== m.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: m.label, onChange: (T) => mt(m.id, { label: T.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", value: m.entityId, placeholder: "sensor.vorlauf", onChange: (T) => mt(m.id, { entityId: T.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: m.display || "value", onChange: (T) => mt(m.id, { display: T.target.value }), children: Object.entries(Wo).map(([T, R]) => /* @__PURE__ */ c.jsx("option", { value: T, children: R }, T)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(m.position * 100),
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(m.position * 100), onChange: (T) => mt(m.id, { position: Number(T.target.value) / 100 }) })
              ] })
            ] }, m.id))
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: J, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ c.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ c.jsx("datalist", { id: "studio-entities", children: V.map(([m, T]) => {
          var R;
          return /* @__PURE__ */ c.jsx("option", { value: m, label: ((R = T.attributes) == null ? void 0 : R.friendly_name) || m }, m);
        }) }),
        At && /* @__PURE__ */ c.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ c.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ c.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => Zt((m) => !m), children: At ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const I0 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}", Xp = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}';
function Fo(s) {
  return "energy-studio-project-v2:" + (s.project_id || "main");
}
function Qp(s) {
  try {
    if (s.plant) {
      const f = Cp(s.plant);
      return f.devices.length === 7 && f.pipes.length === 5 && f.devices.every((r) => {
        var b;
        const h = J0.devices.find((M) => M.id === r.id);
        return h && h.type === r.type && h.name === r.name && h.x === r.x && h.y === r.y && !((b = r.bindings) != null && b.primary);
      }) ? structuredClone($o) : Hp(f);
    }
  } catch {
  }
  return structuredClone($o);
}
function Z0(s) {
  try {
    const f = localStorage.getItem(Fo(s));
    if (f) {
      const p = Si(JSON.parse(f));
      return p.devices.length === 7 && p.lines.length === 5 && p.devices.every((h) => {
        const b = J0.devices.find((M) => M.id === h.id);
        return b && b.name === h.name && b.x === h.x && b.y === h.y && !h.entityId && !h.parentId && h.temperatures.every((M) => !M.entityId);
      }) ? structuredClone($o) : p;
    }
  } catch (f) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", f);
  }
  return Qp(s);
}
function V0(s, f) {
  var r, h;
  if (!f) return "–";
  const p = (r = s == null ? void 0 : s.states) == null ? void 0 : r[f];
  return !p || ["unknown", "unavailable"].includes(p.state) ? "–" : p.state + ((h = p.attributes) != null && h.unit_of_measurement ? " " + p.attributes.unit_of_measurement : "");
}
function kp({ config: s, hass: f }) {
  var Kt;
  const [p, r] = Gt.useState(null), [h, b] = Gt.useState(null), M = Gt.useRef(null), [E, N] = Gt.useState(() => Z0(s)), [q, w] = Gt.useState(!1), [x, B] = Gt.useState(!0), [et, jt] = Gt.useState(""), [ht, I] = Gt.useState("loading"), [ot, Et] = Gt.useState(!1), Tt = Gt.useRef(0), Ot = Gt.useRef(null), _t = s.project_id || "main";
  Gt.useEffect(() => {
    let W = !0;
    const At = Z0(s);
    N(At), I("loading"), Et(!1), Tt.current = 0;
    const Zt = f == null ? void 0 : f.callWS;
    if (!Zt) {
      I("local");
      return;
    }
    return Zt({ type: "energy_studio/get_plant", project_id: _t }).then((Bt) => {
      W && (Tt.current = Bt.revision, Bt.plant && N(Si(Bt.plant)), Et(!Bt.plant && At.devices.length > 0), I("connected"), !Bt.plant && At.devices.length > 0 ? jt("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : jt(""));
    }).catch(() => {
      W && (I("local"), jt("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      W = !1;
    };
  }, [_t, f == null ? void 0 : f.callWS]), Gt.useEffect(() => {
    const W = Ot.current;
    W && (q && !W.open && W.showModal(), !q && W.open && W.close());
  }, [q]), Gt.useEffect(() => {
    const W = M.current;
    W && (h && !W.open && W.showModal(), !h && W.open && W.close());
  }, [h]);
  const ut = E, lt = async (W) => {
    const At = Si(W), Zt = f == null ? void 0 : f.callWS;
    if (Zt && ht === "connected") {
      const Bt = await Zt({
        type: "energy_studio/save_plant",
        project_id: _t,
        plant: At,
        revision: Tt.current
      });
      Tt.current = Bt.revision, N(At), Et(!1);
      try {
        localStorage.setItem(Fo(s), JSON.stringify(At));
      } catch {
      }
      jt("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(Fo(s), JSON.stringify(At)), N(At), jt("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, it = ((Kt = f == null ? void 0 : f.user) == null ? void 0 : Kt.is_admin) !== !1;
  return Gt.createElement("ha-card", null, /* @__PURE__ */ c.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ c.jsx(K0, { size: 19 }),
        s.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ c.jsx("b", { children: "●" }),
          " ",
          f ? "Home Assistant" : "Vorschau"
        ] }),
        E.devices.length > 0 && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => B((W) => !W), title: x ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ c.jsx(bp, { size: 15 }),
          /* @__PURE__ */ c.jsx("span", { children: "Übersicht" })
        ] }),
        it && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => w(!0), children: [
          /* @__PURE__ */ c.jsx(vp, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ c.jsx("span", { className: "es-storage-state es-storage-" + ht, children: ht === "connected" ? "● HA verbunden" : ht === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    E.devices.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ c.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ c.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => w(!0), children: "Anlage erstellen" })
    ] }),
    E.devices.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-flow-layout", children: [
      x && /* @__PURE__ */ c.jsx(Zp, { plant: E, states: f == null ? void 0 : f.states, onSelect: b, onClose: () => B(!1) }),
      /* @__PURE__ */ c.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ c.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ c.jsx(F0, { plant: ut, states: f == null ? void 0 : f.states, hass: f, onOpenSensor: r, onOpenDevice: b }) }) })
    ] }),
    E.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-mobile", children: E.devices.map((W) => /* @__PURE__ */ c.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ c.jsx("span", { children: W.name }),
      /* @__PURE__ */ c.jsx("small", { children: W.entityId ? V0(f, W.entityId) : W.temperatures.find((At) => At.entityId) ? V0(f, W.temperatures.find((At) => At.entityId).entityId) : "–" })
    ] }, W.id)) }),
    et && /* @__PURE__ */ c.jsx("div", { className: "es-hint", children: et }),
    /* @__PURE__ */ c.jsx("dialog", { ref: M, className: "es-object-dialog", onClose: () => b(null), onClick: (W) => {
      W.target === W.currentTarget && b(null);
    }, children: h && E.devices.find((W) => W.id === h) && /* @__PURE__ */ c.jsx(
      Yp,
      {
        plant: E,
        device: E.devices.find((W) => W.id === h),
        hass: f,
        onClose: () => b(null),
        onSensor: (W) => {
          b(null), r(W);
        }
      }
    ) }),
    p && /* @__PURE__ */ c.jsx(zp, { sensor: p, hass: f, onClose: () => r(null) }),
    /* @__PURE__ */ c.jsx("dialog", { ref: Ot, className: "es-modal-dialog", onClose: () => w(!1), children: q && /* @__PURE__ */ c.jsx(Vp, { plant: E, states: f == null ? void 0 : f.states, forceSave: ot, onSave: lt, onClose: () => w(!1) }, _t) })
  ] }));
}
class Kp extends HTMLElement {
  constructor() {
    super();
    jn(this, "root");
    jn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    jn(this, "homeAssistant");
    jn(this, "container");
    const p = this.attachShadow({ mode: "open" }), r = document.createElement("style");
    r.textContent = I0 + `
` + Xp, p.append(r), this.container = document.createElement("div"), p.append(this.container), this.root = cp.createRoot(this.container);
  }
  setConfig(p) {
    if (!p || p.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...p }, this.render();
  }
  set hass(p) {
    this.homeAssistant = p, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ c.jsx(kp, { config: this.config, hass: this.homeAssistant }));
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
class Jp extends HTMLElement {
  constructor() {
    super(...arguments);
    jn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(p) {
    this.config = { ...p }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(p) {
    this.config = { ...this.config, ...p }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const p = document.createElement("style");
    p.textContent = I0, this.append(p);
    const r = document.createElement("div");
    r.className = "es-editor";
    const h = document.createElement("strong");
    h.textContent = "Energy Studio – Kartenoptionen", r.append(h);
    const b = (E, N, q, w) => {
      const x = document.createElement("label");
      x.textContent = E, r.append(x);
      const B = document.createElement("input");
      B.value = N, B.addEventListener("change", () => w(B.value)), r.append(B);
    };
    b("Titel", this.config.title || "Energy Studio", void 0, (E) => this.update({ title: E })), b("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (E) => this.update({ project_id: E }));
    const M = document.createElement("small");
    M.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", r.append(M), this.append(r);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", Kp);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", Jp);
window.customCards = window.customCards || [];
window.customCards.some((s) => s.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.8");
