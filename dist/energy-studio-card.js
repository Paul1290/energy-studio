var Fm = Object.defineProperty;
var Pm = (o, g, y) => g in o ? Fm(o, g, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[g] = y;
var Ln = (o, g, y) => Pm(o, typeof g != "symbol" ? g + "" : g, y);
function t0(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var Pc = { exports: {} }, Bi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ug;
function e0() {
  if (Ug) return Bi;
  Ug = 1;
  var o = Symbol.for("react.transitional.element"), g = Symbol.for("react.fragment");
  function y(r, h, m) {
    var w = null;
    if (m !== void 0 && (w = "" + m), h.key !== void 0 && (w = "" + h.key), "key" in h) {
      m = {};
      for (var j in h)
        j !== "key" && (m[j] = h[j]);
    } else m = h;
    return h = m.ref, {
      $$typeof: o,
      type: r,
      key: w,
      ref: h !== void 0 ? h : null,
      props: m
    };
  }
  return Bi.Fragment = g, Bi.jsx = y, Bi.jsxs = y, Bi;
}
var tr = { exports: {} }, st = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hg;
function l0() {
  if (Hg) return st;
  Hg = 1;
  var o = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), w = Symbol.for("react.context"), j = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), G = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), R = Symbol.for("react.view_transition"), Q = Symbol.iterator;
  function dt(f) {
    return f === null || typeof f != "object" ? null : (f = Q && f[Q] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var bt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, it = {};
  function yt(f, O, H) {
    this.props = f, this.context = O, this.refs = it, this.updater = H || bt;
  }
  yt.prototype.isReactComponent = {}, yt.prototype.setState = function(f, O) {
    if (typeof f != "object" && typeof f != "function" && f != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, f, O, "setState");
  }, yt.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function vt() {
  }
  vt.prototype = yt.prototype;
  function qt(f, O, H) {
    this.props = f, this.context = O, this.refs = it, this.updater = H || bt;
  }
  var Ht = qt.prototype = new vt();
  Ht.constructor = qt, P(Ht, yt.prototype), Ht.isPureReactComponent = !0;
  var Tt = Array.isArray;
  function ut() {
  }
  var ot = { H: null, A: null, T: null, S: null }, Lt = Object.prototype.hasOwnProperty;
  function W(f, O, H) {
    var D = H.ref;
    return {
      $$typeof: o,
      type: f,
      key: O,
      ref: D !== void 0 ? D : null,
      props: H
    };
  }
  function jt(f, O) {
    return W(f.type, O, f.props);
  }
  function ft(f) {
    return typeof f == "object" && f !== null && f.$$typeof === o;
  }
  function Wt(f) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(H) {
      return O[H];
    });
  }
  var ae = /\/+/g;
  function Vt(f, O) {
    return typeof f == "object" && f !== null && f.key != null ? Wt("" + f.key) : O.toString(36);
  }
  function Y(f) {
    switch (f.status) {
      case "fulfilled":
        return f.value;
      case "rejected":
        throw f.reason;
      default:
        switch (typeof f.status == "string" ? f.then(ut, ut) : (f.status = "pending", f.then(
          function(O) {
            f.status === "pending" && (f.status = "fulfilled", f.value = O);
          },
          function(O) {
            f.status === "pending" && (f.status = "rejected", f.reason = O);
          }
        )), f.status) {
          case "fulfilled":
            return f.value;
          case "rejected":
            throw f.reason;
        }
    }
    throw f;
  }
  function tt(f, O, H, D, X) {
    var $ = typeof f;
    ($ === "undefined" || $ === "boolean") && (f = null);
    var at = !1;
    if (f === null) at = !0;
    else
      switch ($) {
        case "bigint":
        case "string":
        case "number":
          at = !0;
          break;
        case "object":
          switch (f.$$typeof) {
            case o:
            case g:
              at = !0;
              break;
            case U:
              return at = f._init, tt(
                at(f._payload),
                O,
                H,
                D,
                X
              );
          }
      }
    if (at)
      return X = X(f), at = D === "" ? "." + Vt(f, 0) : D, Tt(X) ? (H = "", at != null && (H = at.replace(ae, "$&/") + "/"), tt(X, O, H, "", function(It) {
        return It;
      })) : X != null && (ft(X) && (X = jt(
        X,
        H + (X.key == null || f && f.key === X.key ? "" : ("" + X.key).replace(
          ae,
          "$&/"
        ) + "/") + at
      )), O.push(X)), 1;
    at = 0;
    var Z = D === "" ? "." : D + ":";
    if (Tt(f))
      for (var I = 0; I < f.length; I++)
        D = f[I], $ = Z + Vt(D, I), at += tt(
          D,
          O,
          H,
          $,
          X
        );
    else if (I = dt(f), typeof I == "function")
      for (f = I.call(f), I = 0; !(D = f.next()).done; )
        D = D.value, $ = Z + Vt(D, I++), at += tt(
          D,
          O,
          H,
          $,
          X
        );
    else if ($ === "object") {
      if (typeof f.then == "function")
        return tt(
          Y(f),
          O,
          H,
          D,
          X
        );
      throw O = String(f), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return at;
  }
  function et(f, O, H) {
    if (f == null) return f;
    var D = [], X = 0;
    return tt(f, D, "", "", function($) {
      return O.call(H, $, X++);
    }), D;
  }
  function St(f) {
    if (f._status === -1) {
      var O = f._result, H = O();
      H.then(
        function(D) {
          (f._status === 0 || f._status === -1) && (f._status = 1, f._result = D, H.status === void 0 && (H.status = "fulfilled", H.value = D));
        },
        function(D) {
          (f._status === 0 || f._status === -1) && (f._status = 2, f._result = D, H.status === void 0 && (H.status = "rejected", H.reason = D));
        }
      ), f._status === -1 && (f._status = 0, f._result = H);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var zt = typeof reportError == "function" ? reportError : function(f) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof f == "object" && f !== null && typeof f.message == "string" ? String(f.message) : String(f),
        error: f
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", f);
      return;
    }
    console.error(f);
  };
  function xe(f) {
    var O = ot.T, H = {};
    H.types = O !== null ? O.types : null, ot.T = H;
    try {
      var D = f(), X = ot.S;
      X !== null && X(H, D), typeof D == "object" && D !== null && typeof D.then == "function" && D.then(ut, zt);
    } catch ($) {
      zt($);
    } finally {
      O !== null && H.types !== null && (O.types = H.types), ot.T = O;
    }
  }
  function B(f) {
    var O = ot.T;
    if (O !== null) {
      var H = O.types;
      H === null ? O.types = [f] : H.indexOf(f) === -1 && H.push(f);
    } else xe(B.bind(null, f));
  }
  var b = {
    map: et,
    forEach: function(f, O, H) {
      et(
        f,
        function() {
          O.apply(this, arguments);
        },
        H
      );
    },
    count: function(f) {
      var O = 0;
      return et(f, function() {
        O++;
      }), O;
    },
    toArray: function(f) {
      return et(f, function(O) {
        return O;
      }) || [];
    },
    only: function(f) {
      if (!ft(f))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return f;
    }
  };
  return st.Activity = S, st.Children = b, st.Component = yt, st.Fragment = y, st.Profiler = h, st.PureComponent = qt, st.StrictMode = r, st.Suspense = N, st.ViewTransition = R, st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ot, st.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(f) {
      return ot.H.useMemoCache(f);
    }
  }, st.addTransitionType = B, st.cache = function(f) {
    return function() {
      return f.apply(null, arguments);
    };
  }, st.cacheSignal = function() {
    return null;
  }, st.cloneElement = function(f, O, H) {
    if (f == null)
      throw Error(
        "The argument must be a React element, but you passed " + f + "."
      );
    var D = P({}, f.props), X = f.key;
    if (O != null)
      for ($ in O.key !== void 0 && (X = "" + O.key), O)
        !Lt.call(O, $) || $ === "key" || $ === "__self" || $ === "__source" || $ === "ref" && O.ref === void 0 || (D[$] = O[$]);
    var $ = arguments.length - 2;
    if ($ === 1) D.children = H;
    else if (1 < $) {
      for (var at = Array($), Z = 0; Z < $; Z++)
        at[Z] = arguments[Z + 2];
      D.children = at;
    }
    return W(f.type, X, D);
  }, st.createContext = function(f) {
    return f = {
      $$typeof: w,
      _currentValue: f,
      _currentValue2: f,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, f.Provider = f, f.Consumer = {
      $$typeof: m,
      _context: f
    }, f;
  }, st.createElement = function(f, O, H) {
    var D, X = {}, $ = null;
    if (O != null)
      for (D in O.key !== void 0 && ($ = "" + O.key), O)
        Lt.call(O, D) && D !== "key" && D !== "__self" && D !== "__source" && (X[D] = O[D]);
    var at = arguments.length - 2;
    if (at === 1) X.children = H;
    else if (1 < at) {
      for (var Z = Array(at), I = 0; I < at; I++)
        Z[I] = arguments[I + 2];
      X.children = Z;
    }
    if (f && f.defaultProps)
      for (D in at = f.defaultProps, at)
        X[D] === void 0 && (X[D] = at[D]);
    return W(f, $, X);
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(f) {
    return { $$typeof: j, render: f };
  }, st.isValidElement = ft, st.lazy = function(f) {
    return {
      $$typeof: U,
      _payload: { _status: -1, _result: f },
      _init: St
    };
  }, st.memo = function(f, O) {
    return {
      $$typeof: G,
      type: f,
      compare: O === void 0 ? null : O
    };
  }, st.startTransition = xe, st.unstable_useCacheRefresh = function() {
    return ot.H.useCacheRefresh();
  }, st.use = function(f) {
    return ot.H.use(f);
  }, st.useActionState = function(f, O, H) {
    return ot.H.useActionState(f, O, H);
  }, st.useCallback = function(f, O) {
    return ot.H.useCallback(f, O);
  }, st.useContext = function(f) {
    return ot.H.useContext(f);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(f, O) {
    return ot.H.useDeferredValue(f, O);
  }, st.useEffect = function(f, O) {
    return ot.H.useEffect(f, O);
  }, st.useEffectEvent = function(f) {
    return ot.H.useEffectEvent(f);
  }, st.useId = function() {
    return ot.H.useId();
  }, st.useImperativeHandle = function(f, O, H) {
    return ot.H.useImperativeHandle(f, O, H);
  }, st.useInsertionEffect = function(f, O) {
    return ot.H.useInsertionEffect(f, O);
  }, st.useLayoutEffect = function(f, O) {
    return ot.H.useLayoutEffect(f, O);
  }, st.useMemo = function(f, O) {
    return ot.H.useMemo(f, O);
  }, st.useOptimistic = function(f, O) {
    return ot.H.useOptimistic(f, O);
  }, st.useReducer = function(f, O, H) {
    return ot.H.useReducer(f, O, H);
  }, st.useRef = function(f) {
    return ot.H.useRef(f);
  }, st.useState = function(f) {
    return ot.H.useState(f);
  }, st.useSyncExternalStore = function(f, O, H) {
    return ot.H.useSyncExternalStore(
      f,
      O,
      H
    );
  }, st.useTransition = function() {
    return ot.H.useTransition();
  }, st.version = "19.3.1", st;
}
var Rg;
function dr() {
  return Rg || (Rg = 1, tr.exports = l0()), tr.exports;
}
var Lg;
function a0() {
  return Lg || (Lg = 1, Pc.exports = e0()), Pc.exports;
}
var u = a0(), Bt = dr();
const Ut = /* @__PURE__ */ t0(Bt);
var er = { exports: {} }, Gi = {}, lr = { exports: {} }, ar = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kg;
function n0() {
  return kg || (kg = 1, (function(o) {
    function g(Y, tt) {
      var et = Y.length;
      Y.push(tt);
      t: for (; 0 < et; ) {
        var St = et - 1 >>> 1, zt = Y[St];
        if (0 < h(zt, tt))
          Y[St] = tt, Y[et] = zt, et = St;
        else break t;
      }
    }
    function y(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function r(Y) {
      if (Y.length === 0) return null;
      var tt = Y[0], et = Y.pop();
      if (et !== tt) {
        Y[0] = et;
        t: for (var St = 0, zt = Y.length, xe = zt >>> 1; St < xe; ) {
          var B = 2 * (St + 1) - 1, b = Y[B], f = B + 1, O = Y[f];
          if (0 > h(b, et))
            f < zt && 0 > h(O, b) ? (Y[St] = O, Y[f] = et, St = f) : (Y[St] = b, Y[B] = et, St = B);
          else if (f < zt && 0 > h(O, et))
            Y[St] = O, Y[f] = et, St = f;
          else break t;
        }
      }
      return tt;
    }
    function h(Y, tt) {
      var et = Y.sortIndex - tt.sortIndex;
      return et !== 0 ? et : Y.id - tt.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      o.unstable_now = function() {
        return m.now();
      };
    } else {
      var w = Date, j = w.now();
      o.unstable_now = function() {
        return w.now() - j;
      };
    }
    var N = [], G = [], U = 1, S = null, R = 3, Q = !1, dt = !1, bt = !1, P = !1, it = typeof setTimeout == "function" ? setTimeout : null, yt = typeof clearTimeout == "function" ? clearTimeout : null, vt = typeof setImmediate < "u" ? setImmediate : null;
    function qt(Y) {
      for (var tt = y(G); tt !== null; ) {
        if (tt.callback === null) r(G);
        else if (tt.startTime <= Y)
          r(G), tt.sortIndex = tt.expirationTime, g(N, tt);
        else break;
        tt = y(G);
      }
    }
    function Ht(Y) {
      if (bt = !1, qt(Y), !dt)
        if (y(N) !== null)
          dt = !0, Tt || (Tt = !0, ft());
        else {
          var tt = y(G);
          tt !== null && Vt(Ht, tt.startTime - Y);
        }
    }
    var Tt = !1, ut = -1, ot = 5, Lt = -1;
    function W() {
      return P ? !0 : !(o.unstable_now() - Lt < ot);
    }
    function jt() {
      if (P = !1, Tt) {
        var Y = o.unstable_now();
        Lt = Y;
        var tt = !0;
        try {
          t: {
            dt = !1, bt && (bt = !1, yt(ut), ut = -1), Q = !0;
            var et = R;
            try {
              e: {
                for (qt(Y), S = y(N); S !== null && !(S.expirationTime > Y && W()); ) {
                  var St = S.callback;
                  if (typeof St == "function") {
                    S.callback = null, R = S.priorityLevel;
                    var zt = St(
                      S.expirationTime <= Y
                    );
                    if (Y = o.unstable_now(), typeof zt == "function") {
                      S.callback = zt, qt(Y), tt = !0;
                      break e;
                    }
                    S === y(N) && r(N), qt(Y);
                  } else r(N);
                  S = y(N);
                }
                if (S !== null) tt = !0;
                else {
                  var xe = y(G);
                  xe !== null && Vt(
                    Ht,
                    xe.startTime - Y
                  ), tt = !1;
                }
              }
              break t;
            } finally {
              S = null, R = et, Q = !1;
            }
            tt = void 0;
          }
        } finally {
          tt ? ft() : Tt = !1;
        }
      }
    }
    var ft;
    if (typeof vt == "function")
      ft = function() {
        vt(jt);
      };
    else if (typeof MessageChannel < "u") {
      var Wt = new MessageChannel(), ae = Wt.port2;
      Wt.port1.onmessage = jt, ft = function() {
        ae.postMessage(null);
      };
    } else
      ft = function() {
        it(jt, 0);
      };
    function Vt(Y, tt) {
      ut = it(function() {
        Y(o.unstable_now());
      }, tt);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, o.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ot = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, o.unstable_next = function(Y) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var tt = 3;
          break;
        default:
          tt = R;
      }
      var et = R;
      R = tt;
      try {
        return Y();
      } finally {
        R = et;
      }
    }, o.unstable_requestPaint = function() {
      P = !0;
    }, o.unstable_runWithPriority = function(Y, tt) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var et = R;
      R = Y;
      try {
        return tt();
      } finally {
        R = et;
      }
    }, o.unstable_scheduleCallback = function(Y, tt, et) {
      var St = o.unstable_now();
      switch (typeof et == "object" && et !== null ? (et = et.delay, et = typeof et == "number" && 0 < et ? St + et : St) : et = St, Y) {
        case 1:
          var zt = -1;
          break;
        case 2:
          zt = 250;
          break;
        case 5:
          zt = 1073741823;
          break;
        case 4:
          zt = 1e4;
          break;
        default:
          zt = 5e3;
      }
      return zt = et + zt, Y = {
        id: U++,
        callback: tt,
        priorityLevel: Y,
        startTime: et,
        expirationTime: zt,
        sortIndex: -1
      }, et > St ? (Y.sortIndex = et, g(G, Y), y(N) === null && Y === y(G) && (bt ? (yt(ut), ut = -1) : bt = !0, Vt(Ht, et - St))) : (Y.sortIndex = zt, g(N, Y), dt || Q || (dt = !0, Tt || (Tt = !0, ft()))), Y;
    }, o.unstable_shouldYield = W, o.unstable_wrapCallback = function(Y) {
      var tt = R;
      return function() {
        var et = R;
        R = tt;
        try {
          return Y.apply(this, arguments);
        } finally {
          R = et;
        }
      };
    };
  })(ar)), ar;
}
var Bg;
function i0() {
  return Bg || (Bg = 1, lr.exports = n0()), lr.exports;
}
var nr = { exports: {} }, pe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gg;
function u0() {
  if (Gg) return pe;
  Gg = 1;
  var o = dr();
  function g(U) {
    var S = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        S += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + U + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var r = {
    d: {
      f: y,
      r: function() {
        throw Error(g(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, h = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), w = Symbol.for("react.optimistic_key");
  function j(U, S, R) {
    var Q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: Q == null ? null : Q === w ? w : "" + Q,
      children: U,
      containerInfo: S,
      implementation: R
    };
  }
  var N = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function G(U, S) {
    if (U === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, pe.browser = function(U) {
    return { $$typeof: m, _reason: U };
  }, pe.createPortal = function(U, S) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(g(299));
    return j(U, S, null, R);
  }, pe.flushSync = function(U) {
    var S = N.T, R = r.p;
    try {
      if (N.T = null, r.p = 2, U) return U();
    } finally {
      N.T = S, r.p = R, r.d.f();
    }
  }, pe.preconnect = function(U, S) {
    typeof U == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(U, S));
  }, pe.prefetchDNS = function(U) {
    typeof U == "string" && r.d.D(U);
  }, pe.preinit = function(U, S) {
    if (typeof U == "string" && S && typeof S.as == "string") {
      var R = S.as, Q = G(R, S.crossOrigin), dt = typeof S.integrity == "string" ? S.integrity : void 0, bt = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      R === "style" ? r.d.S(
        U,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: Q,
          integrity: dt,
          fetchPriority: bt
        }
      ) : R === "script" && r.d.X(U, {
        crossOrigin: Q,
        integrity: dt,
        fetchPriority: bt,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, pe.preinitModule = function(U, S) {
    if (typeof U == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var R = G(
            S.as,
            S.crossOrigin
          );
          r.d.M(U, {
            crossOrigin: R,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(U);
  }, pe.preload = function(U, S) {
    if (typeof U == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var R = S.as, Q = G(R, S.crossOrigin);
      r.d.L(U, R, {
        crossOrigin: Q,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, pe.preloadModule = function(U, S) {
    if (typeof U == "string")
      if (S) {
        var R = G(S.as, S.crossOrigin);
        r.d.m(U, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: R,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(U);
  }, pe.requestFormReset = function(U) {
    r.d.r(U);
  }, pe.unstable_batchedUpdates = function(U, S) {
    return U(S);
  }, pe.useFormState = function(U, S, R) {
    return N.H.useFormState(U, S, R);
  }, pe.useFormStatus = function() {
    return N.H.useHostTransitionStatus();
  }, pe.version = "19.3.1", pe;
}
var Yg;
function s0() {
  if (Yg) return nr.exports;
  Yg = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (g) {
        console.error(g);
      }
  }
  return o(), nr.exports = u0(), nr.exports;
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
var qg;
function o0() {
  if (qg) return Gi;
  qg = 1;
  var o = i0(), g = dr(), y = s0();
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
  function m(t) {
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
  function j(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function N(t) {
    if (m(t) !== t)
      throw Error(r(188));
  }
  function G(t) {
    var e = t.alternate;
    if (!e) {
      if (e = m(t), e === null) throw Error(r(188));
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
        for (var s = !1, c = n.child; c; ) {
          if (c === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (c === a) {
            s = !0, a = n, l = i;
            break;
          }
          c = c.sibling;
        }
        if (!s) {
          for (c = i.child; c; ) {
            if (c === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (c === a) {
              s = !0, a = i, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? t : e;
  }
  function U(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = U(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function S(t, e, l, a, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && S(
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
  function R(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function Q(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function dt(t) {
    var e = [null, null], l = R(t);
    return l === null || bt(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function bt(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && bt(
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
  function P(t) {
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
  var it = null, yt = null;
  function vt(t, e, l) {
    return t === l ? !0 : t === e ? (it = t, !0) : !1;
  }
  function qt(t, e, l) {
    return t === l ? (yt = t, !1) : t === e ? (yt !== null && (it = t), !0) : !1;
  }
  function Ht(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Tt(t, e, l) {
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
  var ut = Object.assign, ot = Symbol.for("react.element"), Lt = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), jt = Symbol.for("react.fragment"), ft = Symbol.for("react.strict_mode"), Wt = Symbol.for("react.profiler"), ae = Symbol.for("react.consumer"), Vt = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), tt = Symbol.for("react.suspense"), et = Symbol.for("react.suspense_list"), St = Symbol.for("react.memo"), zt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), B = Symbol.for("react.legacy_hidden"), b = Symbol.for("react.memo_cache_sentinel"), f = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), H = Symbol.iterator;
  function D(t) {
    return t === null || typeof t != "object" ? null : (t = H && t[H] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var X = Symbol.for("react.client.reference");
  function $(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === X ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case jt:
        return "Fragment";
      case Wt:
        return "Profiler";
      case ft:
        return "StrictMode";
      case tt:
        return "Suspense";
      case et:
        return "SuspenseList";
      case xe:
        return "Activity";
      case f:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case W:
          return "Portal";
        case Vt:
          return t.displayName || "Context";
        case ae:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case St:
          return e = t.displayName || null, e !== null ? e : $(t.type) || "Memo";
        case zt:
          e = t._payload, t = t._init;
          try {
            return $(t(e));
          } catch {
          }
      }
    return null;
  }
  var at = Array.isArray, Z = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, It = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Hl = [], Rl = -1;
  function Ve(t) {
    return { current: t };
  }
  function ee(t) {
    0 > Rl || (t.current = Hl[Rl], Hl[Rl] = null, Rl--);
  }
  function Mt(t, e) {
    Rl++, Hl[Rl] = t.current, t.current = e;
  }
  var Ze = Ve(null), ha = Ve(null), Ce = Ve(null), Ga = Ve(null);
  function Ya(t, e) {
    switch (Mt(Ce, e), Mt(ha, t), Mt(Ze, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Vh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Vh(e), t = Zh(e, t);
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
    ee(Ze), Mt(Ze, t);
  }
  function Ll() {
    ee(Ze), ee(ha), ee(Ce);
  }
  function Vn(t) {
    var e = t.memoizedState;
    e !== null && (Un._currentValue = e.memoizedState, Mt(Ga, t)), e = Ze.current;
    var l = Zh(e, t.type);
    e !== l && (Mt(ha, t), Mt(Ze, l));
  }
  function ga(t) {
    ha.current === t && (ee(Ze), ee(ha)), Ga.current === t && (ee(Ga), Un._currentValue = It);
  }
  var Zn, Vi;
  function tl(t) {
    if (Zn === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Zn = e && e[1] || "", Vi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zn + t + Vi;
  }
  var qa = !1;
  function Va(t, e) {
    if (!t || qa) return "";
    qa = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var k = function() {
                throw Error();
              };
              if (Object.defineProperty(k.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(k, []);
                } catch (q) {
                  var z = q;
                }
                Reflect.construct(t, [], k);
              } else {
                try {
                  k.call();
                } catch (q) {
                  z = q;
                }
                k = !1;
                try {
                  var _ = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), k = !0, new t();
                } finally {
                  k && (_ !== void 0 ? Object.defineProperty(t.prototype, "props", _) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                z = q;
              }
              (k = t()) && typeof k.catch == "function" && k.catch(function() {
              });
            }
          } catch (q) {
            if (q && z && typeof q.stack == "string")
              return [q.stack, z.stack];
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
      var i = a.DetermineComponentFrameRoot(), s = i[0], c = i[1];
      if (s && c) {
        var p = s.split(`
`), T = c.split(`
`);
        for (n = a = 0; a < p.length && !p[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < T.length && !T[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === p.length || n === T.length)
          for (a = p.length - 1, n = T.length - 1; 1 <= a && 0 <= n && p[a] !== T[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (p[a] !== T[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || p[a] !== T[n]) {
                  var C = `
` + p[a].replace(" at new ", " at ");
                  return t.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", t.displayName)), C;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      qa = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? tl(l) : "";
  }
  function Zi(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return tl(t.type);
      case 16:
        return tl("Lazy");
      case 13:
        return t.child !== e && e !== null ? tl("Suspense Fallback") : tl("Suspense");
      case 19:
        return tl("SuspenseList");
      case 0:
      case 15:
        return Va(t.type, !1);
      case 11:
        return Va(t.type.render, !1);
      case 1:
        return Va(t.type, !0);
      case 31:
        return tl("Activity");
      case 30:
        return tl("ViewTransition");
      default:
        return "";
    }
  }
  function Xn(t) {
    try {
      var e = "", l = null;
      do
        e += Zi(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Za = Object.prototype.hasOwnProperty, Xa = o.unstable_scheduleCallback, Qa = o.unstable_cancelCallback, Xi = o.unstable_shouldYield, Qi = o.unstable_requestPaint, ye = o.unstable_now, d = o.unstable_getCurrentPriorityLevel, v = o.unstable_ImmediatePriority, M = o.unstable_UserBlockingPriority, V = o.unstable_NormalPriority, nt = o.unstable_LowPriority, Et = o.unstable_IdlePriority, ne = o.log, we = o.unstable_setDisableYieldValue, Qn = null, De = null;
  function kl(t) {
    if (typeof ne == "function" && we(t), De && typeof De.setStrictMode == "function")
      try {
        De.setStrictMode(Qn, t);
      } catch {
      }
  }
  var Ue = Math.clz32 ? Math.clz32 : d1, c1 = Math.log, r1 = Math.LN2;
  function d1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (c1(t) / r1 | 0) | 0;
  }
  var Ki = 256, Ji = 262144, Wi = 4194304;
  function pa(t) {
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
  function Ii(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, s = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~i, a !== 0 ? n = pa(a) : (s &= c, s !== 0 ? n = pa(s) : l || (l = c & ~t, l !== 0 && (n = pa(l))))) : (c = a & ~i, c !== 0 ? n = pa(c) : s !== 0 ? n = pa(s) : l || (l = a & ~t, l !== 0 && (n = pa(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Kn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function gr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ue(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function f1(t, e) {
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
  function pr() {
    var t = Wi;
    return Wi <<= 1, (Wi & 62914560) === 0 && (Wi = 4194304), t;
  }
  function ws(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Jn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function h1(t, e, l, a, n, i) {
    var s = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, p = t.expirationTimes, T = t.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var C = 31 - Ue(l), k = 1 << C;
      c[C] = 0, p[C] = -1;
      var z = T[C];
      if (z !== null)
        for (T[C] = null, C = 0; C < z.length; C++) {
          var _ = z[C];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~k;
    }
    a !== 0 && mr(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(s & ~e));
  }
  function mr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ue(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function xr(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ue(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function yr(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Ts(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Ts(t) {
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
  function Ns(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function br() {
    var t = I.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ng(t.type));
  }
  function vr(t, e) {
    var l = I.p;
    try {
      return I.p = t, e();
    } finally {
      I.p = l;
    }
  }
  var vl = Math.random().toString(36).slice(2), ce = "__reactFiber$" + vl, Te = "__reactProps$" + vl, Ka = "__reactContainer$" + vl, jr = "__reactEvents$" + vl, g1 = "__reactListeners$" + vl, p1 = "__reactHandles$" + vl, Sr = "__reactResources$" + vl, Wn = "__reactMarker$" + vl, $i = "__reactLoad$" + vl;
  function Fi(t) {
    delete t[ce], delete t[Te], delete t[g1], delete t[p1];
  }
  function ma(t) {
    var e;
    if (e = t[ce]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ka] || l[ce]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = sg(t); t !== null; ) {
            if (l = t[ce]) return l;
            t = sg(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ja(t) {
    if (t = t[ce] || t[Ka]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function In(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Wa(t) {
    var e = t[Sr];
    return e || (e = t[Sr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ie(t) {
    t[Wn] = !0;
  }
  function zr(t) {
    t[$i] = void 0;
  }
  var Er = /* @__PURE__ */ new Set(), wr = {};
  function xa(t, e) {
    Ia(t, e), Ia(t + "Capture", e);
  }
  function Ia(t, e) {
    for (wr[t] = e, t = 0; t < e.length; t++)
      Er.add(e[t]);
  }
  var m1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Tr = {}, Nr = {};
  function x1(t) {
    return Za.call(Nr, t) ? !0 : Za.call(Tr, t) ? !1 : m1.test(t) ? Nr[t] = !0 : (Tr[t] = !0, !1);
  }
  var Nt = !1;
  function Ar() {
    var t = Nt;
    return Nt = !1, t;
  }
  function Pi(t, e, l) {
    if (x1(e))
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
  function tu(t, e, l) {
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
  function jl(t, e, l, a) {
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
  function He(t) {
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
  function Mr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function y1(t, e, l) {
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
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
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
  function As(t) {
    if (!t._valueTracker) {
      var e = Mr(t) ? "checked" : "value";
      t._valueTracker = y1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function _r(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Mr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var b1 = /[\n"\\]/g;
  function Xe(t) {
    return t.replace(
      b1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ms(t, e, l, a, n, i, s, c) {
    t.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.type = s : t.removeAttribute("type"), e != null ? s === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + He(e)) : t.value !== "" + He(e) && (t.value = "" + He(e)) : s !== "submit" && s !== "reset" || t.removeAttribute("value"), e != null ? s === "number" && t.value == e ? _s(t, He(t.value)) : _s(t, He(e)) : l != null ? _s(t, He(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + He(c) : t.removeAttribute("name");
  }
  function Or(t, e, l, a, n, i, s, c) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        As(t);
        return;
      }
      l = l != null ? "" + He(l) : "", e = e != null ? "" + He(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.name = s), As(t);
  }
  function _s(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function $a(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + He(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Cr(t, e, l) {
    if (e != null && (e = "" + He(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + He(l) : "";
  }
  function Dr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (at(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = He(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), As(t);
  }
  function Fa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var v1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ur(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || v1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Hr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Nt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Ur(t, n, a), Nt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Ur(t, i, e[i]);
  }
  function Os(t) {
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
  var j1 = /* @__PURE__ */ new Map([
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
  ]), S1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function eu(t) {
    return S1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function cl() {
  }
  var Cs = null;
  function Ds(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Pa = null, tn = null;
  function Rr(t) {
    var e = Ja(t);
    if (e && (t = e.stateNode)) {
      var l = t[Te] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Ms(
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
              'input[name="' + Xe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[Te] || null;
                if (!n) throw Error(r(90));
                Ms(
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
              a = l[e], a.form === t.form && _r(a);
          }
          break t;
        case "textarea":
          Cr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && $a(t, !!l.multiple, e, !1);
      }
    }
  }
  var Us = !1;
  function Lr(t, e, l) {
    if (Us) return t(e, l);
    Us = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Us = !1, (Pa !== null || tn !== null) && (es(), Pa && (e = Pa, t = tn, tn = Pa = null, Rr(e), t)))
        for (e = 0; e < t.length; e++) Rr(t[e]);
    }
  }
  function $n(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[Te] || null;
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
  var Sl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Hs = !1;
  if (Sl)
    try {
      var Fn = {};
      Object.defineProperty(Fn, "passive", {
        get: function() {
          Hs = !0;
        }
      }), window.addEventListener("test", Fn, Fn), window.removeEventListener("test", Fn, Fn);
    } catch {
      Hs = !1;
    }
  var Bl = null, Rs = null, lu = null;
  function kr() {
    if (lu) return lu;
    var t, e = Rs, l = e.length, a, n = "value" in Bl ? Bl.value : Bl.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var s = l - t;
    for (a = 1; a <= s && e[l - a] === n[i - a]; a++) ;
    return lu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function au(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function nu() {
    return !0;
  }
  function Br() {
    return !1;
  }
  function ve(t) {
    function e(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(i) : i[c]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? nu : Br, this.isPropagationStopped = Br, this;
    }
    return ut(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = nu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = nu);
      },
      persist: function() {
      },
      isPersistent: nu
    }), e;
  }
  var Gl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, iu = ve(Gl), Pn = ut({}, Gl, { view: 0, detail: 0 }), z1 = ve(Pn), Ls, ks, ti, uu = ut({}, Pn, {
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
    getModifierState: Gs,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== ti && (ti && t.type === "mousemove" ? (Ls = t.screenX - ti.screenX, ks = t.screenY - ti.screenY) : ks = Ls = 0, ti = t), Ls);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ks;
    }
  }), Gr = ve(uu), E1 = ut({}, uu, { dataTransfer: 0 }), w1 = ve(E1), T1 = ut({}, Pn, { relatedTarget: 0 }), Bs = ve(T1), N1 = ut({}, Gl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), A1 = ve(N1), M1 = ut({}, Gl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), _1 = ve(M1), O1 = ut({}, Gl, { data: 0 }), Yr = ve(O1), C1 = {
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
  }, D1 = {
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
  }, U1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function H1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = U1[t]) ? !!e[t] : !1;
  }
  function Gs() {
    return H1;
  }
  var R1 = ut({}, Pn, {
    key: function(t) {
      if (t.key) {
        var e = C1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = au(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? D1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Gs,
    charCode: function(t) {
      return t.type === "keypress" ? au(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? au(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), L1 = ve(R1), k1 = ut({}, uu, {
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
  }), qr = ve(k1), B1 = ut({}, Gl, { submitter: 0 }), G1 = ve(B1), Y1 = ut({}, Pn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Gs
  }), q1 = ve(Y1), V1 = ut({}, Gl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Z1 = ve(V1), X1 = ut({}, uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Q1 = ve(X1), K1 = ut({}, Gl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), J1 = ve(K1), W1 = [9, 13, 27, 32], Ys = Sl && "CompositionEvent" in window, ei = null;
  Sl && "documentMode" in document && (ei = document.documentMode);
  var I1 = Sl && "TextEvent" in window && !ei, Vr = Sl && (!Ys || ei && 8 < ei && 11 >= ei), Zr = " ", Xr = !1;
  function Qr(t, e) {
    switch (t) {
      case "keyup":
        return W1.indexOf(e.keyCode) !== -1;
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
  function Kr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var en = !1;
  function $1(t, e) {
    switch (t) {
      case "compositionend":
        return Kr(e);
      case "keypress":
        return e.which !== 32 ? null : (Xr = !0, Zr);
      case "textInput":
        return t = e.data, t === Zr && Xr ? null : t;
      default:
        return null;
    }
  }
  function F1(t, e) {
    if (en)
      return t === "compositionend" || !Ys && Qr(t, e) ? (t = kr(), lu = Rs = Bl = null, en = !1, t) : null;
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
        return Vr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var P1 = {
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
  function Jr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!P1[t.type] : e === "textarea";
  }
  function Wr(t, e, l, a) {
    Pa ? tn ? tn.push(a) : tn = [a] : Pa = a, e = ss(e, "onChange"), 0 < e.length && (l = new iu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var li = null, ai = null;
  function tp(t) {
    Lh(t, 0);
  }
  function su(t) {
    var e = In(t);
    if (_r(e)) return t;
  }
  function Ir(t, e) {
    if (t === "change") return e;
  }
  var $r = !1;
  if (Sl) {
    var qs;
    if (Sl) {
      var Vs = "oninput" in document;
      if (!Vs) {
        var Fr = document.createElement("div");
        Fr.setAttribute("oninput", "return;"), Vs = typeof Fr.oninput == "function";
      }
      qs = Vs;
    } else qs = !1;
    $r = qs && (!document.documentMode || 9 < document.documentMode);
  }
  function Pr() {
    li && (li.detachEvent("onpropertychange", td), ai = li = null);
  }
  function td(t) {
    if (t.propertyName === "value" && su(ai)) {
      var e = [];
      Wr(
        e,
        ai,
        t,
        Ds(t)
      ), Lr(tp, e);
    }
  }
  function ep(t, e, l) {
    t === "focusin" ? (Pr(), li = e, ai = l, li.attachEvent("onpropertychange", td)) : t === "focusout" && Pr();
  }
  function lp(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return su(ai);
  }
  function ap(t, e) {
    if (t === "click") return su(e);
  }
  function np(t, e) {
    if (t === "input" || t === "change")
      return su(e);
  }
  function ip(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Re = typeof Object.is == "function" ? Object.is : ip;
  function ni(t, e) {
    if (Re(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Za.call(e, n) || !Re(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Zs(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ed(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ld(t, e) {
    var l = ed(t);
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
      l = ed(l);
    }
  }
  function ad(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ad(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function nd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Zs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Zs(t.document);
    }
    return e;
  }
  function Xs(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var up = Sl && "documentMode" in document && 11 >= document.documentMode, ln = null, Qs = null, ii = null, Ks = !1;
  function id(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ks || ln == null || ln !== Zs(a) || (a = ln, "selectionStart" in a && Xs(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ii && ni(ii, a) || (ii = a, a = ss(Qs, "onSelect"), 0 < a.length && (e = new iu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = ln)));
  }
  function ya(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var an = {
    animationend: ya("Animation", "AnimationEnd"),
    animationiteration: ya("Animation", "AnimationIteration"),
    animationstart: ya("Animation", "AnimationStart"),
    transitionrun: ya("Transition", "TransitionRun"),
    transitionstart: ya("Transition", "TransitionStart"),
    transitioncancel: ya("Transition", "TransitionCancel"),
    transitionend: ya("Transition", "TransitionEnd")
  }, Js = {}, ud = {};
  Sl && (ud = document.createElement("div").style, "AnimationEvent" in window || (delete an.animationend.animation, delete an.animationiteration.animation, delete an.animationstart.animation), "TransitionEvent" in window || delete an.transitionend.transition);
  function ba(t) {
    if (Js[t]) return Js[t];
    if (!an[t]) return t;
    var e = an[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in ud)
        return Js[t] = e[l];
    return t;
  }
  var sd = ba("animationend"), od = ba("animationiteration"), cd = ba("animationstart"), sp = ba("transitionrun"), op = ba("transitionstart"), cp = ba("transitioncancel"), rd = ba("transitionend"), dd = /* @__PURE__ */ new Map(), Ws = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ws.push("scrollEnd");
  function el(t, e) {
    dd.set(t, e), xa(e, [t]);
  }
  var rp = 0;
  function zl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = il.identifierPrefix;
    var l = rp++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function fd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = En;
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
  function El(t, e) {
    return t = fd(t), e = fd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ou = typeof reportError == "function" ? reportError : function(t) {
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
  }, Qe = [], nn = 0, Is = 0;
  function cu() {
    for (var t = nn, e = Is = nn = 0; e < t; ) {
      var l = Qe[e];
      Qe[e++] = null;
      var a = Qe[e];
      Qe[e++] = null;
      var n = Qe[e];
      Qe[e++] = null;
      var i = Qe[e];
      if (Qe[e++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && hd(l, n, i);
    }
  }
  function ru(t, e, l, a) {
    Qe[nn++] = t, Qe[nn++] = e, Qe[nn++] = l, Qe[nn++] = a, Is |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function $s(t, e, l, a) {
    return ru(t, e, l, a), du(t);
  }
  function va(t, e) {
    return ru(t, null, null, e), du(t);
  }
  function hd(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Ue(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function du(t) {
    if (50 < Ni)
      throw Ni = 0, ts = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var un = {};
  function dp(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ne(t, e, l, a) {
    return new dp(t, e, l, a);
  }
  function Fs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function wl(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ne(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function gd(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function fu(t, e, l, a, n, i) {
    var s = 0;
    if (a = t, typeof a == "function") Fs(a) && (s = 1);
    else if (typeof a == "string")
      s = Bm(
        t,
        l,
        Ze.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case xe:
          return t = Ne(31, l, e, n), t.elementType = xe, t.lanes = i, t;
        case jt:
          return ja(l.children, n, i, e);
        case ft:
          s = 8, n |= 24;
          break;
        case Wt:
          return t = Ne(12, l, e, n | 2), t.elementType = Wt, t.lanes = i, t;
        case tt:
          return t = Ne(13, l, e, n), t.elementType = tt, t.lanes = i, t;
        case et:
          return t = Ne(19, l, e, n), t.elementType = et, t.lanes = i, t;
        case B:
        case f:
          return t = n | 32, t = Ne(30, l, e, t), t.elementType = f, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Vt:
                s = 10;
                break t;
              case ae:
                s = 9;
                break t;
              case Y:
                s = 11;
                break t;
              case St:
                s = 14;
                break t;
              case zt:
                s = 16, a = null;
                break t;
            }
          s = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = Ne(s, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function ja(t, e, l, a) {
    return t = Ne(7, t, a, e), t.lanes = l, t;
  }
  function Ps(t, e, l) {
    return t = Ne(6, t, null, e), t.lanes = l, t;
  }
  function pd(t) {
    var e = Ne(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function to(t, e, l) {
    return e = Ne(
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
  var md = /* @__PURE__ */ new WeakMap();
  function Ke(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = md.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Xn(e)
      }, md.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Xn(e)
    };
  }
  var sn = [], on = 0, hu = null, ui = 0, Je = [], We = 0, Yl = null, rl = 1, dl = "";
  function Tl(t, e) {
    sn[on++] = ui, sn[on++] = hu, hu = t, ui = e;
  }
  function xd(t, e, l) {
    Je[We++] = rl, Je[We++] = dl, Je[We++] = Yl, Yl = t;
    var a = rl;
    t = dl;
    var n = 32 - Ue(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Ue(e) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, rl = 1 << 32 - Ue(e) + n | l << n | a, dl = i + t;
    } else
      rl = 1 << i | l << n | a, dl = t;
  }
  function gu(t) {
    t.return !== null && (Tl(t, 1), xd(t, 1, 0));
  }
  function eo(t) {
    for (; t === hu; )
      hu = sn[--on], sn[on] = null, ui = sn[--on], sn[on] = null;
    for (; t === Yl; )
      Yl = Je[--We], Je[We] = null, dl = Je[--We], Je[We] = null, rl = Je[--We], Je[We] = null;
  }
  function yd(t, e) {
    Je[We++] = rl, Je[We++] = dl, Je[We++] = Yl, rl = e.id, dl = e.overflow, Yl = t;
  }
  var ue = null, Gt = null, ht = !1, ql = null, Ie = !1, lo = Error(r(519));
  function Vl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw si(Ke(e, t)), lo;
  }
  function bd(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ce] = t, e[Te] = a, l) {
      case "dialog":
        pt("cancel", e), pt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        pt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Mi.length; l++)
          pt(Mi[l], e);
        break;
      case "source":
        pt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        pt("error", e), pt("load", e);
        break;
      case "details":
        pt("toggle", e);
        break;
      case "input":
        pt("invalid", e), Or(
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
        pt("invalid", e);
        break;
      case "textarea":
        pt("invalid", e), Dr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Yh(e.textContent, l) ? (a.popover != null && (pt("beforetoggle", e), pt("toggle", e)), a.onScroll != null && pt("scroll", e), a.onScrollEnd != null && pt("scrollend", e), a.onClick != null && (e.onclick = cl), e = !0) : e = !1, e || Vl(t, !0);
  }
  function pu(t) {
    for (ue = t.return; ue; )
      switch (ue.tag) {
        case 5:
        case 31:
        case 13:
          Ie = !1;
          return;
        case 27:
        case 3:
          Ie = !0;
          return;
        default:
          ue = ue.return;
      }
  }
  function cn(t) {
    if (t !== ue) return !1;
    if (!ht) return pu(t), ht = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Dc(t.type, t.memoizedProps)), l = !l), l && Gt && Vl(t), pu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Gt = ug(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Gt = ug(t);
    } else
      e === 27 ? (e = Gt, ia(t.type) ? (t = qc, qc = null, Gt = t) : Gt = e) : Gt = ue ? Fe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Sa() {
    Gt = ue = null, ht = !1;
  }
  function ao() {
    var t = ql;
    return t !== null && (_e === null ? _e = t : _e.push.apply(
      _e,
      t
    ), ql = null), t;
  }
  function si(t) {
    ql === null ? ql = [t] : ql.push(t);
  }
  var no = Ve(null), za = null, Nl = null;
  function Zl(t, e, l) {
    Mt(no, e._currentValue), e._currentValue = l;
  }
  function Al(t) {
    t._currentValue = no.current, ee(no);
  }
  function mu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function io(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var c = i;
          i = n;
          for (var p = 0; p < e.length; p++)
            if (c.context === e[p]) {
              i.lanes |= l, c = i.alternate, c !== null && (c.lanes |= l), mu(
                i.return,
                l,
                t
              ), a || (s = null);
              break t;
            }
          i = c.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(r(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), mu(s, l, t), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), mu(
          n.return,
          l,
          t
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === t) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function Ea(t, e, l, a) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(r(387));
        if (s = s.memoizedProps, s !== null) {
          var c = n.type;
          Re(n.pendingProps.value, s.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === Ga.current) {
        if (s = n.alternate, s === null) throw Error(r(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Un) : t = [Un]);
      }
      n = n.return;
    }
    return t !== null && io(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function xu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Re(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function wa(t) {
    za = t, Nl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function re(t) {
    return vd(za, t);
  }
  function yu(t, e) {
    return za === null && wa(t), vd(t, e);
  }
  function vd(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Nl === null) {
      if (t === null) throw Error(r(308));
      Nl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Nl = Nl.next = e;
    return l;
  }
  var fp = typeof AbortController < "u" ? AbortController : function() {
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
  }, hp = o.unstable_scheduleCallback, gp = o.unstable_NormalPriority, $t = {
    $$typeof: Vt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function uo() {
    return {
      controller: new fp(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function oi(t) {
    t.refCount--, t.refCount === 0 && hp(gp, function() {
      t.controller.abort();
    });
  }
  function jd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var ci = null;
  function pp(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ri = null, so = 0, Ta = 0, rn = null;
  function mp(t, e) {
    if (ri === null) {
      var l = ri = [];
      so = 0, Ta = Ec(), rn = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return so++, e.then(Sd, Sd), e;
  }
  function Sd() {
    if (--so === 0 && (ci = null, ri !== null)) {
      rn !== null && (rn.status = "fulfilled");
      var t = ri;
      ri = null, Ta = 0, rn = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function xp(t, e) {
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
  var zd = Z.S;
  Z.S = function(t, e) {
    if (mh = ye(), typeof e == "object" && e !== null && typeof e.then == "function" && mp(t, e), ci !== null)
      for (var l = An; l !== null; )
        jd(l, ci), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = An; a !== null; )
        jd(a, l), a = a.next;
      if (Ta !== 0) {
        a = ci, a === null && (a = ci = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    zd !== null && zd(t, e);
  };
  var Na = Ve(null);
  function oo() {
    var t = Na.current;
    return t !== null ? t : kt.pooledCache;
  }
  function bu(t, e) {
    e === null ? Mt(Na, Na.current) : Mt(Na, e.pool);
  }
  function Ed() {
    var t = oo();
    return t === null ? null : { parent: $t._currentValue, pool: t };
  }
  var dn = Error(r(460)), co = Error(r(474)), vu = Error(r(542)), ju = { then: function() {
  } };
  function wd(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Td(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(cl, cl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Ad(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(cl, cl);
        else {
          if (t = kt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Ad(t), t;
        }
        throw Ma = e, dn;
    }
  }
  function Aa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ma = l, dn) : l;
    }
  }
  var Ma = null;
  function Nd() {
    if (Ma === null) throw Error(r(459));
    var t = Ma;
    return Ma = null, t;
  }
  function Ad(t) {
    if (t === dn || t === vu)
      throw Error(r(483));
  }
  var fn = null, di = 0;
  function Su(t) {
    var e = di;
    return di += 1, fn === null && (fn = []), Td(fn, t, e);
  }
  function Xl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function zu(t, e) {
    throw e.$$typeof === ot ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Md(t) {
    function e(E, x) {
      if (t) {
        var A = E.deletions;
        A === null ? (E.deletions = [x], E.flags |= 16) : A.push(x);
      }
    }
    function l(E, x) {
      if (!t) return null;
      for (; x !== null; )
        e(E, x), x = x.sibling;
      return null;
    }
    function a(E) {
      for (var x = /* @__PURE__ */ new Map(); E !== null; )
        E.key === null ? x.set(E.index, E) : x.set(E.key, E), E = E.sibling;
      return x;
    }
    function n(E, x) {
      return E = wl(E, x), E.index = 0, E.sibling = null, E;
    }
    function i(E, x, A) {
      return E.index = A, t ? (A = E.alternate, A !== null ? (A = A.index, A < x ? (E.flags |= 2, x) : A) : (E.flags |= 134217730, x)) : (E.flags |= 1048576, x);
    }
    function s(E) {
      return t && E.alternate === null && (E.flags |= 134217730), E;
    }
    function c(E, x, A, L) {
      return x === null || x.tag !== 6 ? (x = Ps(A, E.mode, L), x.return = E, x) : (x = n(x, A), x.return = E, x);
    }
    function p(E, x, A, L) {
      var K = A.type;
      return K === jt ? (E = C(
        E,
        x,
        A.props.children,
        L,
        A.key
      ), Xl(E, A), E) : x !== null && (x.elementType === K || typeof K == "object" && K !== null && K.$$typeof === zt && Aa(K) === x.type) ? (x = n(x, A.props), Xl(x, A), x.return = E, x) : (x = fu(
        A.type,
        A.key,
        A.props,
        null,
        E.mode,
        L
      ), Xl(x, A), x.return = E, x);
    }
    function T(E, x, A, L) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== A.containerInfo || x.stateNode.implementation !== A.implementation ? (x = to(A, E.mode, L), x.return = E, x) : (x = n(x, A.children || []), x.return = E, x);
    }
    function C(E, x, A, L, K) {
      return x === null || x.tag !== 7 ? (x = ja(
        A,
        E.mode,
        L,
        K
      ), x.return = E, x) : (x = n(x, A), x.return = E, x);
    }
    function k(E, x, A) {
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return x = Ps(
          "" + x,
          E.mode,
          A
        ), x.return = E, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Lt:
            return A = fu(
              x.type,
              x.key,
              x.props,
              null,
              E.mode,
              A
            ), Xl(A, x), A.return = E, A;
          case W:
            return x = to(
              x,
              E.mode,
              A
            ), x.return = E, x;
          case zt:
            return x = Aa(x), k(E, x, A);
        }
        if (at(x) || D(x))
          return x = ja(
            x,
            E.mode,
            A,
            null
          ), x.return = E, x;
        if (typeof x.then == "function")
          return k(E, Su(x), A);
        if (x.$$typeof === Vt)
          return k(
            E,
            yu(E, x),
            A
          );
        zu(E, x);
      }
      return null;
    }
    function z(E, x, A, L) {
      var K = x !== null ? x.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return K !== null ? null : c(E, x, "" + A, L);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Lt:
            return A.key === K ? p(E, x, A, L) : null;
          case W:
            return A.key === K ? T(E, x, A, L) : null;
          case zt:
            return A = Aa(A), z(E, x, A, L);
        }
        if (at(A) || D(A))
          return K !== null ? null : C(E, x, A, L, null);
        if (typeof A.then == "function")
          return z(
            E,
            x,
            Su(A),
            L
          );
        if (A.$$typeof === Vt)
          return z(
            E,
            x,
            yu(E, A),
            L
          );
        zu(E, A);
      }
      return null;
    }
    function _(E, x, A, L, K) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return E = E.get(A) || null, c(x, E, "" + L, K);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case Lt:
            return E = E.get(
              L.key === null ? A : L.key
            ) || null, p(x, E, L, K);
          case W:
            return E = E.get(
              L.key === null ? A : L.key
            ) || null, T(x, E, L, K);
          case zt:
            return L = Aa(L), _(
              E,
              x,
              A,
              L,
              K
            );
        }
        if (at(L) || D(L))
          return E = E.get(A) || null, C(x, E, L, K, null);
        if (typeof L.then == "function")
          return _(
            E,
            x,
            A,
            Su(L),
            K
          );
        if (L.$$typeof === Vt)
          return _(
            E,
            x,
            A,
            yu(x, L),
            K
          );
        zu(x, L);
      }
      return null;
    }
    function q(E, x, A, L) {
      for (var K = null, xt = null, F = x, lt = x = 0, te = null; F !== null && lt < A.length; lt++) {
        F.index > lt ? (te = F, F = null) : te = F.sibling;
        var wt = z(
          E,
          F,
          A[lt],
          L
        );
        if (wt === null) {
          F === null && (F = te);
          break;
        }
        t && F && wt.alternate === null && e(E, F), x = i(wt, x, lt), xt === null ? K = wt : xt.sibling = wt, xt = wt, F = te;
      }
      if (lt === A.length)
        return l(E, F), ht && Tl(E, lt), K;
      if (F === null) {
        for (; lt < A.length; lt++)
          F = k(E, A[lt], L), F !== null && (x = i(
            F,
            x,
            lt
          ), xt === null ? K = F : xt.sibling = F, xt = F);
        return ht && Tl(E, lt), K;
      }
      for (F = a(F); lt < A.length; lt++)
        te = _(
          F,
          E,
          lt,
          A[lt],
          L
        ), te !== null && (t && (wt = te.alternate, wt !== null && F.delete(wt.key === null ? lt : wt.key)), x = i(
          te,
          x,
          lt
        ), xt === null ? K = te : xt.sibling = te, xt = te);
      return t && F.forEach(function(ra) {
        return e(E, ra);
      }), ht && Tl(E, lt), K;
    }
    function J(E, x, A, L) {
      if (A == null) throw Error(r(151));
      for (var K = null, xt = null, F = x, lt = x = 0, te = null, wt = A.next(); F !== null && !wt.done; lt++, wt = A.next()) {
        F.index > lt ? (te = F, F = null) : te = F.sibling;
        var ra = z(E, F, wt.value, L);
        if (ra === null) {
          F === null && (F = te);
          break;
        }
        t && F && ra.alternate === null && e(E, F), x = i(ra, x, lt), xt === null ? K = ra : xt.sibling = ra, xt = ra, F = te;
      }
      if (wt.done)
        return l(E, F), ht && Tl(E, lt), K;
      if (F === null) {
        for (; !wt.done; lt++, wt = A.next())
          wt = k(E, wt.value, L), wt !== null && (x = i(wt, x, lt), xt === null ? K = wt : xt.sibling = wt, xt = wt);
        return ht && Tl(E, lt), K;
      }
      for (F = a(F); !wt.done; lt++, wt = A.next())
        wt = _(F, E, lt, wt.value, L), wt !== null && (t && (te = wt.alternate, te !== null && F.delete(
          te.key === null ? lt : te.key
        )), x = i(wt, x, lt), xt === null ? K = wt : xt.sibling = wt, xt = wt);
      return t && F.forEach(function($m) {
        return e(E, $m);
      }), ht && Tl(E, lt), K;
    }
    function rt(E, x, A, L) {
      if (typeof A == "object" && A !== null && A.type === jt && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Lt:
            t: {
              for (var K = A.key; x !== null; ) {
                if (x.key === K) {
                  if (K = A.type, K === jt) {
                    if (x.tag === 7) {
                      l(
                        E,
                        x.sibling
                      ), L = n(
                        x,
                        A.props.children
                      ), Xl(L, A), L.return = E, E = L;
                      break t;
                    }
                  } else if (x.elementType === K || typeof K == "object" && K !== null && K.$$typeof === zt && Aa(K) === x.type) {
                    l(
                      E,
                      x.sibling
                    ), L = n(x, A.props), Xl(L, A), L.return = E, E = L;
                    break t;
                  }
                  l(E, x);
                  break;
                } else e(E, x);
                x = x.sibling;
              }
              A.type === jt ? (L = ja(
                A.props.children,
                E.mode,
                L,
                A.key
              ), Xl(L, A), L.return = E, E = L) : (L = fu(
                A.type,
                A.key,
                A.props,
                null,
                E.mode,
                L
              ), Xl(L, A), L.return = E, E = L);
            }
            return s(E);
          case W:
            t: {
              for (K = A.key; x !== null; ) {
                if (x.key === K)
                  if (x.tag === 4 && x.stateNode.containerInfo === A.containerInfo && x.stateNode.implementation === A.implementation) {
                    l(
                      E,
                      x.sibling
                    ), L = n(x, A.children || []), L.return = E, E = L;
                    break t;
                  } else {
                    l(E, x);
                    break;
                  }
                else e(E, x);
                x = x.sibling;
              }
              L = to(A, E.mode, L), L.return = E, E = L;
            }
            return s(E);
          case zt:
            return A = Aa(A), rt(
              E,
              x,
              A,
              L
            );
        }
        if (at(A))
          return q(
            E,
            x,
            A,
            L
          );
        if (D(A)) {
          if (K = D(A), typeof K != "function") throw Error(r(150));
          return A = K.call(A), J(
            E,
            x,
            A,
            L
          );
        }
        if (typeof A.then == "function")
          return rt(
            E,
            x,
            Su(A),
            L
          );
        if (A.$$typeof === Vt)
          return rt(
            E,
            x,
            yu(E, A),
            L
          );
        zu(E, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, x !== null && x.tag === 6 ? (l(E, x.sibling), L = n(x, A), L.return = E, E = L) : (l(E, x), L = Ps(A, E.mode, L), L.return = E, E = L), s(E)) : l(E, x);
    }
    return function(E, x, A, L) {
      try {
        di = 0;
        var K = rt(
          E,
          x,
          A,
          L
        );
        return fn = null, K;
      } catch (F) {
        if (F === dn || F === vu) throw F;
        var xt = Ne(29, F, null, E.mode);
        return xt.lanes = L, xt.return = E, xt;
      } finally {
      }
    };
  }
  var _a = Md(!0), _d = Md(!1), Ql = !1;
  function ro(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function fo(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Kl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Jl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (At & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = du(t), hd(t, null, l), e;
    }
    return ru(t, a, e, l), du(t);
  }
  function fi(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, xr(t, l);
    }
  }
  function ho(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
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
  var go = !1;
  function hi() {
    if (go) {
      var t = rn;
      if (t !== null) throw t;
    }
  }
  function gi(t, e, l, a) {
    go = !1;
    var n = t.updateQueue;
    Ql = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var p = c, T = p.next;
      p.next = null, s === null ? i = T : s.next = T, s = p;
      var C = t.alternate;
      C !== null && (C = C.updateQueue, c = C.lastBaseUpdate, c !== s && (c === null ? C.firstBaseUpdate = T : c.next = T, C.lastBaseUpdate = p));
    }
    if (i !== null) {
      var k = n.baseState;
      s = 0, C = T = p = null, c = i;
      do {
        var z = c.lane & -536870913, _ = z !== c.lane;
        if (_ ? (mt & z) === z : (a & z) === z) {
          z !== 0 && z === Ta && (go = !0), C !== null && (C = C.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var q = t, J = c;
            z = e;
            var rt = l;
            switch (J.tag) {
              case 1:
                if (q = J.payload, typeof q == "function") {
                  k = q.call(rt, k, z);
                  break t;
                }
                k = q;
                break t;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = J.payload, z = typeof q == "function" ? q.call(rt, k, z) : q, z == null) break t;
                k = ut({}, k, z);
                break t;
              case 2:
                Ql = !0;
            }
          }
          z = c.callback, z !== null && (t.flags |= 64, _ && (t.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [z] : _.push(z));
        } else
          _ = {
            lane: z,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, C === null ? (T = C = _, p = k) : C = C.next = _, s |= z;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          _ = c, c = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      C === null && (p = k), n.baseState = p, n.firstBaseUpdate = T, n.lastBaseUpdate = C, i === null && (n.shared.lanes = 0), ea |= s, t.lanes = s, t.memoizedState = k;
    }
  }
  function Od(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Cd(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Od(l[t], e);
  }
  var Wl = Ve(null), Eu = Ve(0);
  function Dd(t, e) {
    t = Dl, Mt(Eu, t), Mt(Wl, e), Dl = t | e.baseLanes;
  }
  function po() {
    Mt(Eu, Dl), Mt(Wl, Wl.current);
  }
  function mo() {
    Dl = Eu.current, ee(Wl), ee(Eu);
  }
  var de = Ve(null), be = null;
  function Il(t) {
    var e = t.alternate;
    Mt(fe, fe.current & 1), Mt(de, t), be === null && (e === null || Wl.current !== null || e.memoizedState !== null) && (be = t);
  }
  function xo(t) {
    Mt(fe, fe.current), Mt(de, t), be === null && (be = t);
  }
  function Ud(t) {
    t.tag === 22 ? (Mt(fe, fe.current), Mt(de, t), be === null && (be = t)) : $l();
  }
  function $l() {
    Mt(fe, fe.current), Mt(de, de.current);
  }
  function Le(t) {
    ee(de), be === t && (be = null), ee(fe);
  }
  var fe = Ve(0);
  function pi(t, e) {
    Mt(de, de.current), Mt(fe, e);
  }
  function yo(t) {
    ee(fe), ee(de), be === t && (be = null);
  }
  function wu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Gc(l) || Yc(l)))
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
  var Ml = 0, ct = null, Rt = null, Ft = null, Tu = !1, hn = !1, Oa = !1, Nu = 0, mi = 0, gn = null, yp = 0;
  function Qt() {
    throw Error(r(321));
  }
  function bo(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Re(t[l], e[l])) return !1;
    return !0;
  }
  function vo(t, e, l, a, n, i) {
    return Ml = i, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Z.H = t === null || t.memoizedState === null ? yf : bf, Oa = !1, i = l(a, n), Oa = !1, hn && (i = Rd(
      e,
      l,
      a,
      n
    )), Hd(t), i;
  }
  function Hd(t) {
    Z.H = Uu;
    var e = Rt !== null && Rt.next !== null;
    if (Ml = 0, Ft = Rt = ct = null, Tu = !1, mi = 0, gn = null, e) throw Error(r(300));
    t === null || Pt || (t = t.dependencies, t !== null && xu(t) && (Pt = !0));
  }
  function Rd(t, e, l, a) {
    ct = t;
    var n = 0;
    do {
      if (hn && (gn = null), mi = 0, hn = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Ft = Rt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Z.H = Tp, i = e(l, a);
    } while (hn);
    return i;
  }
  function bp() {
    var t = Z.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? xi(e) : e, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function jo() {
    var t = Nu !== 0;
    return Nu = 0, t;
  }
  function So(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function zo(t) {
    if (Tu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Tu = !1;
    }
    Ml = 0, Ft = Rt = ct = null, hn = !1, mi = Nu = 0, gn = null;
  }
  function je() {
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
    if (Rt === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var e = Ft === null ? ct.memoizedState : Ft.next;
    if (e !== null)
      Ft = e, Rt = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(r(467)) : Error(r(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, Ft === null ? ct.memoizedState = Ft = t : Ft = Ft.next = t;
    }
    return Ft;
  }
  function Au() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xi(t) {
    var e = mi;
    return mi += 1, gn === null && (gn = []), t = Td(gn, t, e), e = ct, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, Z.H = e === null || e.memoizedState === null ? yf : bf), t;
  }
  function Mu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return xi(t);
      if (t.$$typeof === O) return;
      if (t.$$typeof === Vt) return re(t);
    }
    throw Error(r(438, String(t)));
  }
  function Eo(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Au(), ct.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = b;
    return e.index++, l;
  }
  function _l(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function _u(t) {
    var e = Jt();
    return wo(e, Rt, t);
  }
  function wo(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      e.baseQueue = n = i, a.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var c = s = null, p = null, T = e, C = !1;
      do {
        var k = T.lane & -536870913;
        if (k !== T.lane ? (mt & k) === k : (Ml & k) === k) {
          var z = T.revertLane;
          if (z === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), k === Ta && (C = !0);
          else if ((Ml & z) === z) {
            T = T.next, z === Ta && (C = !0);
            continue;
          } else
            k = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }, p === null ? (c = p = k, s = i) : p = p.next = k, ct.lanes |= z, ea |= z;
          k = T.action, Oa && l(i, k), i = T.hasEagerState ? T.eagerState : l(i, k);
        } else
          z = {
            lane: k,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, p === null ? (c = p = z, s = i) : p = p.next = z, ct.lanes |= k, ea |= k;
        T = T.next;
      } while (T !== null && T !== e);
      if (p === null ? s = i : p.next = c, !Re(i, t.memoizedState) && (Pt = !0, C && (l = rn, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = s, t.baseQueue = p, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function To(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = t(i, s.action), s = s.next;
      while (s !== n);
      Re(i, e.memoizedState) || (Pt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Ld(t, e, l) {
    var a = ct, n = Jt(), i = ht;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var s = !Re(
      (Rt || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Pt = !0), n = n.queue, Mo(Gd.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || s || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, pn(
      t ? 9 : 8,
      { destroy: void 0 },
      Bd.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, kt === null) throw Error(r(349));
      i || (Ml & 127) !== 0 || kd(a, e, l);
    }
    return l;
  }
  function kd(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ct.updateQueue, e === null ? (e = Au(), ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Bd(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Yd(e) && qd(t);
  }
  function Gd(t, e, l) {
    return l(function() {
      Yd(e) && qd(t);
    });
  }
  function Yd(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Re(t, l);
    } catch {
      return !0;
    }
  }
  function qd(t) {
    var e = va(t, 2);
    e !== null && Oe(e, t, 2);
  }
  function No(t) {
    var e = je();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Oa) {
        kl(!0);
        try {
          l();
        } finally {
          kl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _l,
      lastRenderedState: t
    }, e;
  }
  function Vd(t, e, l, a) {
    return t.baseState = l, wo(
      t,
      Rt,
      typeof a == "function" ? a : _l
    );
  }
  function vp(t, e, l, a, n) {
    if (Du(t)) throw Error(r(485));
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
        then: function(s) {
          i.listeners.push(s);
        }
      };
      Z.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Zd(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Zd(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = Z.T, s = {};
      s.types = i !== null ? i.types : null, Z.T = s;
      try {
        var c = l(n, a), p = Z.S;
        p !== null && p(s, c), Xd(t, e, c);
      } catch (T) {
        Ao(t, e, T);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), Z.T = i;
      }
    } else
      try {
        i = l(n, a), Xd(t, e, i);
      } catch (T) {
        Ao(t, e, T);
      }
  }
  function Xd(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Qd(t, e, a);
      },
      function(a) {
        return Ao(t, e, a);
      }
    ) : Qd(t, e, l);
  }
  function Qd(t, e, l) {
    e.status = "fulfilled", e.value = l, Kd(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Zd(t, l)));
  }
  function Ao(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Kd(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Kd(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Jd(t, e) {
    return e;
  }
  function Wd(t, e) {
    if (ht) {
      var l = kt.formState;
      if (l !== null) {
        t: {
          var a = ct;
          if (ht) {
            if (Gt) {
              e: {
                for (var n = Gt, i = Ie; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = Fe(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Gt = Fe(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Vl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = je(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jd,
      lastRenderedState: e
    }, l.queue = a, l = pf.bind(
      null,
      ct,
      a
    ), a.dispatch = l, a = No(!1), i = Uo.bind(
      null,
      ct,
      !1,
      a.queue
    ), a = je(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = vp.bind(
      null,
      ct,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Id(t) {
    var e = Jt();
    return $d(e, Rt, t);
  }
  function $d(t, e, l) {
    if (e = wo(
      t,
      e,
      Jd
    )[0], t = _u(_l)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = xi(e);
      } catch (s) {
        throw s === dn ? vu : s;
      }
    else a = e;
    e = Jt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (ct.flags |= 2048, pn(
      9,
      { destroy: void 0 },
      jp.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function jp(t, e) {
    t.action = e;
  }
  function Fd(t) {
    var e = Jt(), l = Rt;
    if (l !== null)
      return $d(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function pn(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ct.updateQueue, e === null && (e = Au(), ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Pd() {
    return Jt().memoizedState;
  }
  function Ou(t, e, l, a) {
    var n = je();
    ct.flags |= t, n.memoizedState = pn(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Cu(t, e, l, a) {
    var n = Jt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Rt !== null && a !== null && bo(a, Rt.memoizedState.deps) ? n.memoizedState = pn(e, i, l, a) : (ct.flags |= t, n.memoizedState = pn(
      1 | e,
      i,
      l,
      a
    ));
  }
  function tf(t, e) {
    Ou(8390656, 8, t, e);
  }
  function Mo(t, e) {
    Cu(2048, 8, t, e);
  }
  function Sp(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = Au(), ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ef(t) {
    var e = Jt().memoizedState;
    return Sp({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function lf(t, e) {
    return Cu(4, 2, t, e);
  }
  function af(t, e) {
    return Cu(4, 4, t, e);
  }
  function nf(t, e) {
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
  function uf(t, e, l) {
    l = l != null ? l.concat([t]) : null, Cu(4, 4, nf.bind(null, e, t), l);
  }
  function _o() {
  }
  function sf(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && bo(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function of(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && bo(e, a[1]))
      return a[0];
    if (a = t(), Oa) {
      kl(!0);
      try {
        t();
      } finally {
        kl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Oo(t, e, l) {
    return l === void 0 || (Ml & 1073741824) !== 0 && (mt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = yh(), ct.lanes |= t, ea |= t, l);
  }
  function cf(t, e, l, a) {
    return Re(l, e) ? l : Wl.current !== null ? (t = Oo(t, l, a), Re(t, e) || (Pt = !0), t) : (Ml & 106) === 0 || (Ml & 1073741824) !== 0 && (mt & 261930) === 0 ? (Pt = !0, t.memoizedState = l) : (t = yh(), ct.lanes |= t, ea |= t, e);
  }
  function rf(t, e, l, a, n) {
    var i = I.p;
    I.p = i !== 0 && 8 > i ? i : 8;
    var s = Z.T, c = {};
    c.types = s !== null ? s.types : null, Z.T = c, Uo(t, !1, e, l);
    try {
      var p = n(), T = Z.S;
      if (T !== null && T(c, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var C = xp(
          p,
          a
        );
        yi(
          t,
          e,
          C,
          Ye(t)
        );
      } else
        yi(
          t,
          e,
          a,
          Ye(t)
        );
    } catch (k) {
      yi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: k },
        Ye()
      );
    } finally {
      I.p = i, s !== null && c.types !== null && (s.types = c.types), Z.T = s;
    }
  }
  function zp() {
  }
  function Co(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = df(t).queue;
    rf(
      t,
      n,
      e,
      It,
      l === null ? zp : function() {
        return ff(t), l(a);
      }
    );
  }
  function df(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: It,
      baseState: It,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _l,
        lastRenderedState: It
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
        lastRenderedReducer: _l,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ff(t) {
    var e = df(t);
    e.next === null && (e = t.alternate.memoizedState), yi(
      t,
      e.next.queue,
      {},
      Ye()
    );
  }
  function Do() {
    return re(Un);
  }
  function hf() {
    return Jt().memoizedState;
  }
  function gf() {
    return Jt().memoizedState;
  }
  function Ep(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ye();
          t = Kl(l);
          var a = Jl(e, t, l);
          a !== null && (Oe(a, e, l), fi(a, e, l)), e = { cache: uo() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function wp(t, e, l) {
    var a = Ye();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(t) ? mf(e, l) : (l = $s(t, e, l, a), l !== null && (Oe(l, t, a), xf(l, e, a)));
  }
  function pf(t, e, l) {
    var a = Ye();
    yi(t, e, l, a);
  }
  function yi(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Du(t)) mf(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var s = e.lastRenderedState, c = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = c, Re(c, s))
            return ru(t, e, n, 0), kt === null && cu(), !1;
        } catch {
        } finally {
        }
      if (l = $s(t, e, n, a), l !== null)
        return Oe(l, t, a), xf(l, e, a), !0;
    }
    return !1;
  }
  function Uo(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: Ec(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(t)) {
      if (e) throw Error(r(479));
    } else
      e = $s(
        t,
        l,
        a,
        2
      ), e !== null && Oe(e, t, 2);
  }
  function Du(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function mf(t, e) {
    hn = Tu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function xf(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, xr(t, l);
    }
  }
  var Uu = {
    readContext: re,
    use: Mu,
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
  }, yf = {
    readContext: re,
    use: Mu,
    useCallback: function(t, e) {
      return je().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: re,
    useEffect: tf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Ou(
        4194308,
        4,
        nf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Ou(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Ou(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = je();
      e = e === void 0 ? null : e;
      var a = t();
      if (Oa) {
        kl(!0);
        try {
          t();
        } finally {
          kl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = je();
      if (l !== void 0) {
        var n = l(e);
        if (Oa) {
          kl(!0);
          try {
            l(e);
          } finally {
            kl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = wp.bind(
        null,
        ct,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = je();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = No(t);
      var e = t.queue, l = pf.bind(null, ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: _o,
    useDeferredValue: function(t, e) {
      var l = je();
      return Oo(l, t, e);
    },
    useTransition: function() {
      var t = No(!1);
      return t = rf.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), je().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ct, n = je();
      if (ht) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), kt === null)
          throw Error(r(349));
        (mt & 127) !== 0 || kd(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, tf(Gd.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, pn(
        9,
        { destroy: void 0 },
        Bd.bind(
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
      var t = je(), e = kt.identifierPrefix;
      if (ht) {
        var l = dl, a = rl;
        l = (a & ~(1 << 32 - Ue(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Nu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = yp++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Do,
    useFormState: Wd,
    useActionState: Wd,
    useOptimistic: function(t) {
      var e = je();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Uo.bind(
        null,
        ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Eo,
    useCacheRefresh: function() {
      return je().memoizedState = Ep.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = je(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((At & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, bf = {
    readContext: re,
    use: Mu,
    useCallback: sf,
    useContext: re,
    useEffect: Mo,
    useImperativeHandle: uf,
    useInsertionEffect: lf,
    useLayoutEffect: af,
    useMemo: of,
    useReducer: _u,
    useRef: Pd,
    useState: function() {
      return _u(_l);
    },
    useDebugValue: _o,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return cf(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = _u(_l)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : xi(t),
        e
      ];
    },
    useSyncExternalStore: Ld,
    useId: hf,
    useHostTransitionStatus: Do,
    useFormState: Id,
    useActionState: Id,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Vd(l, Rt, t, e);
    },
    useMemoCache: Eo,
    useCacheRefresh: gf,
    useEffectEvent: ef
  }, Tp = {
    readContext: re,
    use: Mu,
    useCallback: sf,
    useContext: re,
    useEffect: Mo,
    useImperativeHandle: uf,
    useInsertionEffect: lf,
    useLayoutEffect: af,
    useMemo: of,
    useReducer: To,
    useRef: Pd,
    useState: function() {
      return To(_l);
    },
    useDebugValue: _o,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Rt === null ? Oo(l, t, e) : cf(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = To(_l)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : xi(t),
        e
      ];
    },
    useSyncExternalStore: Ld,
    useId: hf,
    useHostTransitionStatus: Do,
    useFormState: Fd,
    useActionState: Fd,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Rt !== null ? Vd(l, Rt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Eo,
    useCacheRefresh: gf,
    useEffectEvent: ef
  };
  function Ho(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : ut({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Ro = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ye(), n = Kl(a);
      n.payload = e, l != null && (n.callback = l), e = Jl(t, n, a), e !== null && (Oe(e, t, a), fi(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ye(), n = Kl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Jl(t, n, a), e !== null && (Oe(e, t, a), fi(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ye(), a = Kl(l);
      a.tag = 2, e != null && (a.callback = e), e = Jl(t, a, l), e !== null && (Oe(e, t, l), fi(e, t, l));
    }
  };
  function vf(t, e, l, a, n, i, s) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, s) : e.prototype && e.prototype.isPureReactComponent ? !ni(l, a) || !ni(n, i) : !0;
  }
  function jf(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Ro.enqueueReplaceState(e, e.state, null);
  }
  function Ca(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = ut({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Sf(t) {
    ou(t);
  }
  function zf(t) {
    console.error(t);
  }
  function Ef(t) {
    ou(t);
  }
  function Hu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function wf(t, e, l) {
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
  function Lo(t, e, l) {
    return l = Kl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Hu(t, e);
    }, l;
  }
  function Tf(t) {
    return t = Kl(t), t.tag = 3, t;
  }
  function Nf(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        wf(e, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (t.callback = function() {
      wf(e, l, a), typeof n != "function" && (la === null ? la = /* @__PURE__ */ new Set([this]) : la.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Np(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && Ea(
        e,
        l,
        n,
        !0
      ), l = de.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return be === null ? ls() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ju ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), jc(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ju ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), jc(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return jc(t, a, n), ls(), !1;
    }
    if (ht)
      return e = de.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== lo && (t = Error(r(422), { cause: a }), si(Ke(t, l)))) : (a !== lo && (e = Error(r(423), {
        cause: a
      }), si(
        Ke(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ke(a, l), n = Lo(
        t.stateNode,
        a,
        n
      ), ho(t, n), Kt !== 4 && (Kt = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Ke(i, l), Ti === null ? Ti = [i] : Ti.push(i), Kt !== 4 && (Kt = 2), e === null) return !0;
    a = Ke(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Lo(l.stateNode, a, t), ho(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (la === null || !la.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Tf(n), Nf(
              n,
              t,
              l,
              a
            ), ho(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ko = Error(r(461)), Pt = !1;
  function le(t, e, l, a) {
    e.child = t === null ? _d(e, null, l, a) : _a(
      e,
      t.child,
      l,
      a
    );
  }
  function Af(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var s = {};
      for (var c in a)
        c !== "ref" && (s[c] = a[c]);
    } else s = a;
    return wa(e), a = vo(
      t,
      e,
      l,
      s,
      i,
      n
    ), c = jo(), t !== null && !Pt ? (So(t, e, n), Ol(t, e, n)) : (ht && c && gu(e), e.flags |= 1, le(t, e, a, n), e.child);
  }
  function Mf(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Fs(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, _f(
        t,
        e,
        i,
        a,
        n
      )) : (t = fu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Qo(t, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ni, l(s, a) && t.ref === e.ref)
        return Ol(t, e, n);
    }
    return e.flags |= 1, t = wl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function _f(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (ni(i, a) && t.ref === e.ref)
        if (Pt = !1, e.pendingProps = a = i, Qo(t, n))
          (t.flags & 131072) !== 0 && (Pt = !0);
        else
          return e.lanes = t.lanes, Ol(t, e, n);
    }
    return Bo(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Of(t, e, l, a) {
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
        return Cf(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && bu(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Dd(e, i) : po(), Ud(e);
      else
        return a = e.lanes = 536870912, Cf(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (bu(e, i.cachePool), Dd(e, i), $l(), e.memoizedState = null) : (t !== null && bu(e, null), po(), $l());
    return le(t, e, n, l), e.child;
  }
  function bi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Cf(t, e, l, a, n) {
    var i = oo();
    return i = i === null ? null : { parent: $t._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && bu(e, null), po(), Ud(e), t !== null && Ea(t, e, a, !0), e.childLanes = n, null;
  }
  function Ru(t, e) {
    return e = Lu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Df(t, e, l) {
    return _a(e, t.child, null, l), t = Ru(e, e.pendingProps), t.flags |= 2, Le(e), e.memoizedState = null, t;
  }
  function Ap(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ht) {
        if (a.mode === "hidden")
          return t = Ru(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, bi(null, t);
        if (xo(e), (t = Gt) ? (t = ig(
          t,
          Ie
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Yl !== null ? { id: rl, overflow: dl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pd(t), l.return = e, e.child = l, ue = e, Gt = null)) : t = null, t === null) throw Vl(e);
        return e.lanes = 536870912, null;
      }
      return Ru(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (xo(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Df(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (Pt || Ea(t, e, l, !1), n = (l & t.childLanes) !== 0, Pt || n) {
        if (Wl.current === null) {
          if (a = kt, a !== null && (s = yr(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, va(t, s), Oe(a, t, s), ko;
          ls();
        }
        e = Df(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Gt = Fe(s.nextSibling), ue = e, ht = !0, ql = null, Ie = !1, t !== null && yd(e, t), e = Ru(e, a), e.flags |= 134221824;
      return e;
    }
    return t = wl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function mn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Bo(t, e, l, a, n) {
    return wa(e), l = vo(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = jo(), t !== null && !Pt ? (So(t, e, n), Ol(t, e, n)) : (ht && a && gu(e), e.flags |= 1, le(t, e, l, n), e.child);
  }
  function Uf(t, e, l, a, n, i) {
    return wa(e), e.updateQueue = null, l = Rd(
      e,
      a,
      l,
      n
    ), Hd(t), a = jo(), t !== null && !Pt ? (So(t, e, i), Ol(t, e, i)) : (ht && a && gu(e), e.flags |= 1, le(t, e, l, i), e.child);
  }
  function Hf(t, e, l, a, n) {
    if (wa(e), e.stateNode === null) {
      var i = un, s = l.contextType;
      typeof s == "object" && s !== null && (i = re(s)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ro, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, ro(e), s = l.contextType, i.context = typeof s == "object" && s !== null ? re(s) : un, i.state = e.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ho(
        e,
        l,
        s,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Ro.enqueueReplaceState(i, i.state, null), gi(e, a, i, n), hi(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var c = e.memoizedProps, p = Ca(l, c);
      i.props = p;
      var T = i.context, C = l.contextType;
      s = un, typeof C == "object" && C !== null && (s = re(C));
      var k = l.getDerivedStateFromProps;
      C = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, C || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c || T !== s) && jf(
        e,
        i,
        a,
        s
      ), Ql = !1;
      var z = e.memoizedState;
      i.state = z, gi(e, a, i, n), hi(), T = e.memoizedState, c || z !== T || Ql ? (typeof k == "function" && (Ho(
        e,
        l,
        k,
        a
      ), T = e.memoizedState), (p = Ql || vf(
        e,
        l,
        p,
        a,
        z,
        T,
        s
      )) ? (C || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = T), i.props = a, i.state = T, i.context = s, a = p) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, fo(t, e), s = e.memoizedProps, C = Ca(l, s), i.props = C, k = e.pendingProps, z = i.context, T = l.contextType, p = un, typeof T == "object" && T !== null && (p = re(T)), c = l.getDerivedStateFromProps, (T = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== k || z !== p) && jf(
        e,
        i,
        a,
        p
      ), Ql = !1, z = e.memoizedState, i.state = z, gi(e, a, i, n), hi();
      var _ = e.memoizedState;
      s !== k || z !== _ || Ql || t !== null && t.dependencies !== null && xu(t.dependencies) ? (typeof c == "function" && (Ho(
        e,
        l,
        c,
        a
      ), _ = e.memoizedState), (C = Ql || vf(
        e,
        l,
        C,
        a,
        z,
        _,
        p
      ) || t !== null && t.dependencies !== null && xu(t.dependencies)) ? (T || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, _, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        _,
        p
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = _), i.props = a, i.state = _, i.context = p, a = C) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, mn(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = _a(
      e,
      t.child,
      null,
      n
    ), e.child = _a(
      e,
      null,
      l,
      n
    )) : le(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = Ol(
      t,
      e,
      n
    ), t;
  }
  function Rf(t, e, l, a) {
    return Sa(), e.flags |= 256, le(t, e, l, a), e.child;
  }
  var Go = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Yo(t) {
    return { baseLanes: t, cachePool: Ed() };
  }
  function qo(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ge), t;
  }
  function Lf(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, s;
    if ((s = i) || (s = t !== null && t.memoizedState === null ? !1 : (fe.current & 2) !== 0), s && (n = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ht) {
        if (n ? Il(e) : $l(), (t = Gt) ? (t = ig(
          t,
          Ie
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Yl !== null ? { id: rl, overflow: dl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pd(t), l.return = e, e.child = l, ue = e, Gt = null)) : t = null, t === null) throw Vl(e);
        return Yc(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? ($l(), n = e.mode, i = Lu(
        { mode: "hidden", children: i },
        n
      ), a = ja(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = Yo(l), a.childLanes = qo(
        t,
        s,
        l
      ), e.memoizedState = Go, bi(null, a)) : (Il(e), Vo(e, i));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var p = c.dehydrated;
      if (p !== null)
        return Mp(
          t,
          e,
          i,
          s,
          a,
          p,
          c,
          l
        );
    }
    return n ? ($l(), n = a.fallback, i = e.mode, c = t.child, p = c.sibling, a = wl(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, p !== null ? n = wl(p, n) : (n = ja(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, bi(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Yo(l) : (i = n.cachePool, i !== null ? (c = $t._currentValue, i = i.parent !== c ? { parent: c, pool: c } : i) : i = Ed(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = qo(
      t,
      s,
      l
    ), e.memoizedState = Go, bi(t.child, a)) : (Il(e), l = t.child, t = l.sibling, l = wl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Vo(t, e) {
    return e = Lu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Lu(t, e) {
    return t = Ne(22, t, null, e), t.lanes = 0, t;
  }
  function ku(t, e, l) {
    return _a(e, t.child, null, l), t = Vo(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Mp(t, e, l, a, n, i, s, c) {
    if (l)
      return e.flags & 256 ? (Il(e), e.flags &= -257, ku(
        t,
        e,
        c
      )) : e.memoizedState !== null ? ($l(), e.child = t.child, e.flags |= 128, null) : ($l(), i = n.fallback, s = e.mode, n = Lu(
        { mode: "visible", children: n.children },
        s
      ), i = ja(
        i,
        s,
        c,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, _a(e, t.child, null, c), n = e.child, n.memoizedState = Yo(c), n.childLanes = qo(
        t,
        a,
        c
      ), e.memoizedState = Go, bi(null, n));
    if (Il(e), Yc(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, si({ value: n, source: null, stack: null })), ku(
        t,
        e,
        c
      );
    }
    if (Pt || Ea(t, e, c, !1), a = (c & t.childLanes) !== 0, Pt || a) {
      if (Wl.current !== null)
        return ku(
          t,
          e,
          c
        );
      if (a = kt, a !== null && (n = yr(
        a,
        c
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, va(t, n), Oe(a, t, n), ko;
      return Gc(i) || ls(), ku(
        t,
        e,
        c
      );
    }
    return Gc(i) ? (e.flags |= 192, e.child = t.child, null) : (t = s.treeContext, Gt = Fe(i.nextSibling), ue = e, ht = !0, ql = null, Ie = !1, t !== null && yd(e, t), e = Vo(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function kf(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), mu(t.return, e, l);
  }
  function Bf(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && wu(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Bu(t, e, l, a, n, i) {
    var s = t.memoizedState;
    s === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = e, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function Zo(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Xo(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = fe.current;
    if (e.flags & 128)
      return pi(e, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, pi(e, s), n === "backwards" && t !== null ? (Zo(t), le(t, e, a, l), Zo(t)) : le(t, e, a, l), a = ht ? ui : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && kf(t, l, e);
        else if (t.tag === 19)
          kf(t, l, e);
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
        l = Bf(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Zo(e)), Bu(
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
          if (t = n.alternate, t !== null && wu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Bu(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Bu(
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
        l = Bf(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Bu(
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
  function Gf(t, e, l) {
    var a = e.pendingProps;
    return Zl(e, e.type, a.value), le(t, e, a.children, l), e.child;
  }
  function Ol(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), ea |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Ea(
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
      for (t = e.child, l = wl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = wl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Qo(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && xu(t)));
  }
  function _p(t, e, l) {
    switch (e.tag) {
      case 3:
        Ya(e, e.stateNode.containerInfo), Zl(e, $t, t.memoizedState.cache), Sa();
        break;
      case 27:
      case 5:
        Vn(e);
        break;
      case 4:
        Ya(e, e.stateNode.containerInfo);
        break;
      case 10:
        Zl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, xo(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Il(e), e.flags |= 128, null;
          a = Ea(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Lf(t, e, l) : (Il(e), t = Ol(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Il(e);
        break;
      case 19:
        if (e.flags & 128)
          return Xo(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (Ea(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Xo(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), pi(e, fe.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Of(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Zl(e, $t, t.memoizedState.cache);
    }
    return Ol(t, e, l);
  }
  function Yf(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Pt = !0;
      else {
        if (!Qo(t, l) && (e.flags & 128) === 0)
          return Pt = !1, _p(
            t,
            e,
            l
          );
        Pt = (t.flags & 131072) !== 0;
      }
    else
      Pt = !1, ht && (e.flags & 1048576) !== 0 && xd(e, ui, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Aa(e.elementType), e.type = t, typeof t == "function")
            Fs(t) ? (a = Ca(t, a), e.tag = 1, e = Hf(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Bo(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Y) {
                e.tag = 11, e = Af(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === St) {
                e.tag = 14, e = Mf(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Vt) {
                e.tag = 10, e.type = t, e = Gf(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = $(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Bo(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = Ca(
          a,
          e.pendingProps
        ), Hf(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (Ya(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, fo(t, e), gi(e, a, null, l);
          var s = e.memoizedState;
          if (a = s.cache, Zl(e, $t, a), a !== i.cache && io(
            e,
            [$t],
            l,
            !0
          ), hi(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Rf(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ke(
                Error(r(424)),
                e
              ), si(n), e = Rf(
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
              for (Gt = Fe(t.firstChild), ue = e, ht = !0, ql = null, Ie = !0, l = _d(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Sa(), a === n) {
              e = Ol(
                t,
                e,
                l
              );
              break t;
            }
            le(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return mn(t, e), t === null ? (l = fg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ht || (e.stateNode = Xh(
          e.type,
          e.pendingProps,
          Ce.current,
          e
        )) : e.memoizedState = fg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Vn(e), t === null && ht && (a = e.stateNode = og(
          e.type,
          e.pendingProps,
          Ce.current
        ), ue = e, Ie = !0, n = Gt, ia(e.type) ? (qc = n, Gt = Fe(a.firstChild)) : Gt = n), le(
          t,
          e,
          e.pendingProps.children,
          l
        ), mn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ht && ((n = a = Gt) && (a = Em(
          a,
          e.type,
          e.pendingProps,
          Ie
        ), a !== null ? (e.stateNode = a, ue = e, Gt = Fe(a.firstChild), Ie = !1, n = !0) : n = !1), n || Vl(e)), Vn(e), n = e.type, i = e.pendingProps, s = t !== null ? t.memoizedProps : null, a = i.children, Dc(n, i) ? a = null : s !== null && Dc(n, s) && (e.flags |= 32), e.memoizedState !== null && (n = vo(
          t,
          e,
          bp,
          null,
          null,
          l
        ), Un._currentValue = n), mn(t, e), le(t, e, a, l), e.child;
      case 6:
        return t === null && ht && ((t = l = Gt) && (l = wm(
          l,
          e.pendingProps,
          Ie
        ), l !== null ? (e.stateNode = l, ue = e, Gt = null, t = !0) : t = !1), t || Vl(e)), null;
      case 13:
        return Lf(t, e, l);
      case 4:
        return Ya(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = _a(
          e,
          null,
          a,
          l
        ) : le(t, e, a, l), e.child;
      case 11:
        return Af(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, mn(t, e), le(t, e, a, l), e.child;
      case 8:
        return le(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return le(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Gf(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, wa(e), n = re(n), a = a(n), e.flags |= 1, le(t, e, a, l), e.child;
      case 14:
        return Mf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return _f(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Xo(t, e, l);
      case 31:
        return Ap(t, e, l);
      case 22:
        return Of(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return wa(e), a = re($t), t === null ? (n = oo(), n === null && (n = kt, i = uo(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, ro(e), Zl(e, $t, n)) : ((t.lanes & l) !== 0 && (fo(t, e), gi(e, null, null, l), hi()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Zl(e, $t, a)) : (a = i.cache, Zl(e, $t, a), a !== n.cache && io(
          e,
          [$t],
          l,
          !0
        ))), le(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ht && gu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : mn(t, e), le(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Cl(t) {
    t.flags |= 4;
  }
  function Ko(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? mg(e, a) : mg(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Sh()) t.flags |= 8192;
        else
          throw Ma = ju, co;
    } else t.flags &= -16777217;
  }
  function qf(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !xg(e))
      if (Sh()) t.flags |= 8192;
      else
        throw Ma = ju, co;
  }
  function Gu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? pr() : 536870912, t.lanes |= e, jn |= e);
  }
  function vi(t, e) {
    if (!ht)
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
  function Yt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Op(t, e, l) {
    var a = e.pendingProps;
    switch (eo(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Yt(e), null;
      case 1:
        return Yt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Al($t), Ll(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (cn(e) ? Cl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ao())), Yt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Cl(e), i !== null ? (Yt(e), qf(e, i)) : (Yt(e), Ko(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (Cl(e), Yt(e), qf(e, i)) : (Yt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Cl(e), Yt(e), Ko(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (ga(e), l = Ce.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Cl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Yt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ze.current, cn(e) ? bd(e) : (t = og(n, a, l), e.stateNode = t, Cl(e));
        }
        return Yt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ga(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Cl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Yt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Ze.current, cn(e))
            bd(e);
          else {
            var s = Oi(
              Ce.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            i[ce] = e, i[Te] = a;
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
            t: switch (ge(i, n, a), n) {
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
            a && Cl(e);
          }
        }
        return Yt(e), e.subtreeFlags &= -33554433, Ko(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Cl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = Ce.current, cn(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = ue, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ce] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Yh(t.nodeValue, l)), t || Vl(e, !0);
          } else
            t = Oi(t).createTextNode(
              a
            ), t[ce] = e, e.stateNode = t;
        }
        return Yt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = cn(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ce] = e;
            } else
              Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Yt(e), t = !1;
          } else
            l = ao(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Yt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = cn(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ce] = e;
            } else
              Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Yt(e), n = !1;
          } else
            n = ao(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
        }
        return Le(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Gu(e, e.updateQueue), Yt(e), null);
      case 4:
        return Ll(), t === null && Ac(e.stateNode.containerInfo), e.flags |= 67108864, Yt(e), null;
      case 10:
        return Al(e.type), Yt(e), null;
      case 19:
        if (yo(e), a = e.memoizedState, a === null) return Yt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) vi(a, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = wu(t), i !== null) {
                  for (e.flags |= 128, vi(a, !1), t = i.updateQueue, e.updateQueue = t, Gu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    gd(l, t), l = l.sibling;
                  return pi(
                    e,
                    fe.current & 1 | 2
                  ), ht && Tl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && ye() > Fu && (e.flags |= 128, n = !0, vi(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = wu(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, Gu(e, t), vi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !ht)
                return Yt(e), null;
            } else
              2 * ye() - a.renderingStartTime > Fu && l !== 536870912 && (e.flags |= 128, n = !0, vi(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = ye(), t.sibling = null, i = fe.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ht ? pi(e, i) : (l = i, Mt(de, e), Mt(fe, l), be === null && (be = e)), ht && Tl(e, a.treeForkCount), t;
        }
        return Yt(e), null;
      case 22:
      case 23:
        return Le(e), mo(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Yt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Yt(e), l = e.updateQueue, l !== null && Gu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && ee(Na), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Al($t), Yt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Yt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function Cp(t, e) {
    switch (eo(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Al($t), Ll(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ga(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Le(e), e.alternate === null)
            throw Error(r(340));
          Sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Le(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          Sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return yo(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ll(), null;
      case 10:
        return Al(e.type), null;
      case 22:
      case 23:
        return Le(e), mo(), t !== null && ee(Na), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Al($t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vf(t, e) {
    switch (eo(e), e.tag) {
      case 3:
        Al($t), Ll();
        break;
      case 26:
      case 27:
      case 5:
        ga(e);
        break;
      case 4:
        Ll();
        break;
      case 31:
        e.memoizedState !== null && Le(e);
        break;
      case 13:
        Le(e);
        break;
      case 19:
        yo(e);
        break;
      case 10:
        Al(e.type);
        break;
      case 22:
      case 23:
        Le(e), mo(), t !== null && ee(Na);
        break;
      case 24:
        Al($t);
    }
  }
  function ji(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Ct(e, e.return, c);
    }
  }
  function Fl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var s = a.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, n = e;
              var p = l, T = c;
              try {
                T();
              } catch (C) {
                Ct(
                  n,
                  p,
                  C
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (C) {
      Ct(e, e.return, C);
    }
  }
  function Zf(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Cd(e, l);
      } catch (a) {
        Ct(t, t.return, a);
      }
    }
  }
  function Xf(t, e, l) {
    l.props = Ca(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ct(t, e, a);
    }
  }
  function fl(t, e) {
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
            var n = t.stateNode, i = zl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Fh(i)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var s = new qe(t);
              S(
                t.child,
                !1,
                Sm,
                s,
                void 0,
                void 0
              ), t.stateNode = s;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (c) {
      Ct(t, e, c);
    }
  }
  function he(t, e) {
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
  function Yu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        ng(
          t.stateNode,
          e[l]
        );
  }
  function Qf(t) {
    for (var e = t.return; e !== null && (Wo(e) && ng(t.stateNode, e.stateNode), !Jo(e)); )
      e = e.return;
  }
  function Si(t) {
    for (var e = t.return; e !== null && (Wo(e) && zm(t.stateNode, e.stateNode), !Jo(e)); )
      e = e.return;
  }
  function Jo(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Wo(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Io(t) {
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
  function $o(t, e, l) {
    try {
      var a = t.stateNode;
      nm(a, t.type, l, e), a[Te] = e;
    } catch (n) {
      Ct(t, t.return, n);
    }
  }
  function Kf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ia(t.type) || t.tag === 4;
  }
  function Fo(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Kf(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ia(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Po(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = cl)), Yu(t, a), Nt = !0;
    else if (n !== 4 && (n === 27 && (Yu(t, a), a = null, ia(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Po(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Po(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function qu(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), Yu(t, a), Nt = !0;
    else if (n !== 4 && (n === 27 && (Yu(t, a), a = null, ia(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (qu(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        qu(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Jf(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ge(e, a, l), e[ce] = t, e[Te] = l;
    } catch (i) {
      Ct(t, t.return, i);
    }
  }
  var Vu = !1, ke = null;
  function Wf(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Vu = !0);
  }
  var hl = null;
  function If() {
    var t = hl;
    return hl = null, t;
  }
  var Ae = 0;
  function xn(t, e, l, a, n) {
    return Ae = 0, $f(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function $f(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (a !== null) {
          var c = Rc(s);
          a.push(c), c.view && (i = !0);
        } else
          i || Rc(s).view && (i = !0);
        Vu = !0, Ih(
          s,
          Ae === 0 ? e : e + "_" + Ae,
          l
        ), Ae++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || $f(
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
  function gl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? $h(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || gl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Zu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Zu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = El(e.default, e.share), e !== "none" && (xn(
            t,
            l,
            e,
            null,
            !1
          ) || gl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function tc(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = zl(a, l), i = El(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? xn(t, n, i, null, !1) ? (Zu(t), l.paired || e || wn(t, a.onEnter)) : gl(t.child, !1) : Zu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        tc(t, e), t = t.sibling;
    else Zu(t);
  }
  function ec(t) {
    if (ke !== null && ke.size !== 0) {
      var e = ke;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var i = El(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (xn(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, wn(t, l.onShare)) : gl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            ec(t);
          }
          t = t.sibling;
        }
    }
  }
  function lc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = zl(e, t.stateNode), a = ke !== null ? ke.get(l) : void 0, n = El(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (xn(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, ke.delete(l), wn(t, e.onShare)) : wn(t, e.onExit) : gl(t.child, !1)), ke !== null && ec(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        lc(t), t = t.sibling;
    else
      ke !== null && ec(t);
  }
  function Ff(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = zl(e, t.stateNode);
        e = El(e.default, e.update), t.flags &= -5, e !== "none" && xn(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ff(t);
      t = t.sibling;
    }
  }
  function ac(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, gl(t.child, !1));
          }
          ac(t);
        }
        t = t.sibling;
      }
  }
  function Xu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, gl(t.child, !1), ac(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Xu(t), t = t.sibling;
    else ac(t);
  }
  function Pf(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? gl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Pf(t), t = t.sibling;
  }
  function nc(t, e, l, a, n, i, s) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null && Ae < i.length) {
          var T = i[Ae], C = Rc(p);
          (T.view || C.view) && (c = !0);
          var k;
          if (k = (t.flags & 4) === 0)
            if (C.clip) k = !0;
            else {
              k = T.rect;
              var z = C.rect;
              k = k.y !== z.y || k.x !== z.x || k.height !== z.height || k.width !== z.width;
            }
          k && (t.flags |= 4), C.abs ? C = !T.abs : (T = T.rect, C = C.rect, C = T.height !== C.height || T.width !== C.width), C && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Ih(
          p,
          Ae === 0 ? l : l + "_" + Ae,
          n
        ), c && (t.flags & 4) !== 0 || (hl === null && (hl = []), hl.push(
          p,
          Ae === 0 ? a : a + "_" + Ae,
          e.memoizedProps
        )), Ae++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s ? t.flags |= e.flags & 32 : nc(
        t,
        e.child,
        l,
        a,
        n,
        i,
        s
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function th(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = zl(l, a), i = El(l.default, l.update), s;
        s = t.memoizedState, t.memoizedState = null, a = t;
        var c = t.child;
        Ae = 0, n = nc(
          a,
          c,
          n,
          n,
          i,
          s,
          !1
        ), (t.flags & 4) !== 0 && n && wn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && th(t);
      t = t.sibling;
    }
  }
  var se = !1, _t = !1, pl = !1, ic = !1, eh = typeof WeakSet == "function" ? WeakSet : Set, oe = null, ml = !1, zi = !1, Qu = !1, uc = !1;
  function Dp(t, e, l) {
    if (t = t.containerInfo, Oc = Hn, t = nd(t), Xs(t)) {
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
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break t;
            }
            var c = 0, p = -1, T = -1, C = 0, k = 0, z = t, _ = null;
            e: for (; ; ) {
              for (var q; z !== a || i !== 0 && z.nodeType !== 3 || (p = c + i), z !== s || n !== 0 && z.nodeType !== 3 || (T = c + n), z.nodeType === 3 && (c += z.nodeValue.length), (q = z.firstChild) !== null; )
                _ = z, z = q;
              for (; ; ) {
                if (z === t) break e;
                if (_ === a && ++C === i && (p = c), _ === s && ++k === n && (T = c), (q = z.nextSibling) !== null) break;
                z = _, _ = z.parentNode;
              }
              z = q;
            }
            a = p === -1 || T === -1 ? null : { start: p, end: T };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Cc = { focusedElem: t, selectionRange: a }, Hn = !1, l = (l & 335544064) === l, oe = e, e = l ? 9270 : 1024; oe !== null; ) {
      if (t = oe, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && lc(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Wf(t), Ku(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && lc(a), Ku(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Wf(t), Ku(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, oe = a) : (l && Ff(t), Ku(l));
      }
    }
    ke = null;
  }
  function Ku(t) {
    for (; oe !== null; ) {
      var e = oe, l = t, a = e.alternate, n = e.flags;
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
              var s = Ca(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              Ct(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Bc(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Bc(a);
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
          l && a !== null && (l = zl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = El(n.default, n.update), n !== "none" && xn(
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
        a.return = e.return, oe = a;
        break;
      }
      oe = e.return;
    }
  }
  function lh(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xl(t, l), a & 4 && ji(5, l);
        break;
      case 1:
        if (xl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (s) {
              Ct(l, l.return, s);
            }
          else {
            var n = Ca(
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
            } catch (s) {
              Ct(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Zf(l), a & 512 && fl(l, l.return);
        break;
      case 3:
        if (xl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            Cd(t, e);
          } catch (s) {
            Ct(l, l.return, s);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Jf(l);
      case 26:
      case 5:
        xl(t, l), e === null && a & 4 && Io(l), a & 512 && fl(l, l.return);
        break;
      case 12:
        xl(t, l);
        break;
      case 31:
        xl(t, l), a & 4 && uh(t, l);
        break;
      case 13:
        xl(t, l), a & 4 && sh(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Xp.bind(
          null,
          l
        ), Tm(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || se, !a) {
          var i = e !== null && e.memoizedState !== null || _t;
          e = se, n = _t, se = a, (_t = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), nl(
            t,
            l,
            a
          )) : xl(t, l), se = e, _t = n;
        }
        break;
      case 30:
        xl(t, l), a & 512 && fl(l, l.return);
        break;
      case 7:
        a & 512 && fl(l, l.return);
      default:
        xl(t, l);
    }
  }
  function sc(t, e) {
    for (t = t.child; t !== null; )
      ah(t, e), t = t.sibling;
  }
  function ah(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (p) {
          Ct(t, t.return, p);
        }
        oc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Nt = !0;
        } catch (p) {
          Ct(t, t.return, p);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? Wh(c, !0) : Wh(t.stateNode, !1);
        } catch (p) {
          Ct(t, t.return, p);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && sc(t, e);
        break;
      default:
        sc(t, e);
    }
  }
  function oc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              ah(l, a);
              break t;
            case 22:
              l.memoizedState === null && oc(l, a);
              break t;
            default:
              oc(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function nh(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, nh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Fi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Zt = null, Me = !1;
  function ll(t, e, l) {
    for (l = l.child; l !== null; )
      ih(t, e, l), l = l.sibling;
  }
  function ih(t, e, l) {
    if (De && typeof De.onCommitFiberUnmount == "function")
      try {
        De.onCommitFiberUnmount(Qn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        _t || he(l, e), ll(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !_t && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        _t || he(l, e), Si(l);
        var a = Zt, n = Me;
        ia(l.type) && (Zt = l.stateNode, Me = !1), ll(
          t,
          e,
          l
        ), cg(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Zt = a, Me = n;
        break;
      case 5:
        _t || he(l, e), Si(l);
      case 6:
        if (l.tag === 6 && Si(l), a = Zt, n = Me, Zt = null, ll(
          t,
          e,
          l
        ), Zt = a, Me = n, Zt !== null)
          if (Me)
            try {
              (Zt.nodeType === 9 ? Zt.body : Zt.nodeName === "HTML" ? Zt.ownerDocument.body : Zt).removeChild(l.stateNode), Nt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
          else
            try {
              Zt.removeChild(l.stateNode), Nt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Zt !== null && (Me ? (t = Zt, Jh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Rn(t)) : Jh(Zt, l.stateNode));
        break;
      case 4:
        a = Zt, n = Me, Zt = l.stateNode.containerInfo, Me = !0, ll(
          t,
          e,
          l
        ), Zt = a, Me = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fl(2, l, e), _t || Fl(4, l, e), ll(
          t,
          e,
          l
        );
        break;
      case 1:
        _t || (he(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Xf(
          l,
          e,
          a
        )), ll(
          t,
          e,
          l
        );
        break;
      case 21:
        ll(
          t,
          e,
          l
        );
        break;
      case 22:
        _t = (a = _t) || l.memoizedState !== null, ll(
          t,
          e,
          l
        ), _t = a;
        break;
      case 30:
        he(l, e), ll(
          t,
          e,
          l
        );
        break;
      case 7:
        _t || he(l, e), ll(
          t,
          e,
          l
        );
        break;
      default:
        ll(
          t,
          e,
          l
        );
    }
  }
  function uh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Rn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
    }
  }
  function sh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Rn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
  }
  function Up(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new eh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new eh()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Ju(t, e) {
    var l = Up(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Qp.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function Se(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = t, c = e, p = c;
        t: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (ia(p.type)) {
                Zt = p.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              Zt = p.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              Zt = p.stateNode.containerInfo, Me = !0;
              break t;
          }
          p = p.return;
        }
        if (Zt === null) throw Error(r(160));
        ih(s, c, i), Zt = null, Me = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        oh(e, t, l), e = e.sibling;
  }
  var al = null;
  function oh(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        Se(e, t, l), ze(t), n & 4 && (Fl(3, t, t.return), ji(3, t), Fl(5, t, t.return));
        break;
      case 1:
        Se(e, t, l), ze(t), n & 512 && (_t || a === null || he(a, a.return)), n & 64 && se && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = al, Se(e, t, l), ze(t), n & 512 && (_t || a === null || he(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (se)
                  t.stateNode = Xh(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Wn] || a[ce] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ge(a, e, l), a[ce] = t, ie(a), e = a;
                        break t;
                      case "link":
                        if (i = pg(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), ge(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = pg(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), ge(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[ce] = t, ie(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                se || Qc(i, t.type, t.stateNode);
            else
              t.stateNode = gg(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || _t || e.parentNode.removeChild(e)) : n.count--, l === null ? se || Qc(i, t.type, t.stateNode) : gg(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && $o(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Se(e, t, l), ze(t), n & 512 && (_t || a === null || he(a, a.return)), a !== null && n & 4 && $o(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = pl, pl = !1, Se(e, t, l), pl = i, ze(t), n & 512 && (_t || a === null || he(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Fa(e, ""), Nt = !0;
          } catch (C) {
            Ct(t, t.return, C);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, $o(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (ic = !0);
        break;
      case 6:
        if (Se(e, t, l), ze(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Nt = !0;
          } catch (C) {
            Ct(t, t.return, C);
          }
        }
        break;
      case 3:
        if (Nt = !1, cs = null, i = al, al = Ci(e.containerInfo), Se(e, t, l), al = i, ze(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Rn(e.containerInfo);
          } catch (C) {
            Ct(t, t.return, C);
          }
        ic && (ic = !1, ch(t)), Nt = !1;
        break;
      case 4:
        n = pl, pl = se, a = Ar(), i = al, al = Ci(
          t.stateNode.containerInfo
        ), Se(e, t, l), ze(t), al = i, Nt && zi && (Qu = !0), Nt = a, pl = n;
        break;
      case 12:
        Se(e, t, l), ze(t);
        break;
      case 31:
        Se(e, t, l), ze(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 13:
        Se(e, t, l), ze(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && ($u = ye()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var c = se, p = _t, T = pl;
        se = c || i, pl = T || i, _t = p || s, Se(e, t, l), _t = p, pl = T, se = c, ze(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || s || se || _t || (e = s || _t, l = se, a = _t, se = i || se, _t = e, Pl(t, 2), se = l, _t = a), !i && pl || sc(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ju(t, l))));
        break;
      case 19:
        Se(e, t, l), ze(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 30:
        n & 512 && (_t || a === null || he(a, a.return)), n = Ar(), i = zi, s = (l & 335544064) === l, c = t.memoizedProps, zi = s && El(
          c.default,
          c.update
        ) !== "none", Se(e, t, l), ze(t), s && a !== null && Nt && (t.flags |= 4), zi = i, Nt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (_t || a === null || he(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        Se(e, t, l), ze(t);
    }
  }
  function ze(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Kf(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Wo(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Jo(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, p = Fo(t);
            qu(
              t,
              p,
              c,
              s
            );
            break;
          case 5:
            var T = l.stateNode;
            l.flags & 32 && (Fa(T, ""), l.flags &= -33);
            var C = Fo(t);
            qu(
              t,
              C,
              T,
              s
            );
            break;
          case 3:
          case 4:
            var k = l.stateNode.containerInfo, z = Fo(t);
            Po(
              t,
              z,
              k,
              s
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (_) {
        Ct(t, t.return, _);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function ch(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        ch(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Hn = !0, e.reset(), Hn = !1), t = t.sibling;
      }
  }
  function yn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        rh(e, t), e = e.sibling;
    else th(e);
  }
  function rh(t, e) {
    var l = t.alternate;
    if (l === null) tc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (uc = ml = !1, If(), yn(e, t), !ml && !Qu) {
            if (t = hl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                $h(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), uc = !0;
          }
          hl = null;
          break;
        case 5:
          yn(e, t);
          break;
        case 4:
          a = ml, ml = !1, yn(e, t), ml && (Qu = !0), ml = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? tc(t, !1) : yn(e, t));
          break;
        case 30:
          a = ml, n = If(), ml = !1, yn(e, t), ml && (t.flags |= 4);
          var i = t.memoizedProps, s = t.stateNode;
          e = zl(i, s), s = zl(l.memoizedProps, s);
          var c = El(i.default, i.update);
          c === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Ae = 0, e = nc(
            t,
            l,
            e,
            s,
            c,
            i,
            !0
          ), Ae !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (wn(
            t,
            t.memoizedProps.onUpdate
          ), hl = n) : n !== null && (n.push.apply(n, hl), hl = n), ml = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          yn(e, t);
      }
  }
  function xl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        lh(t, e.alternate, e), e = e.sibling;
  }
  function Pl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Fl(4, l, l.return), Pl(
            l,
            a
          );
          break;
        case 1:
          he(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Xf(
            l,
            l.return,
            n
          ), Pl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && cg(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          he(l, l.return), l.tag !== 5 && l.tag !== 27 || Si(l), Pl(
            l,
            a
          );
          break;
        case 6:
          Si(l);
          break;
        case 26:
          he(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || _t || n.parentNode.removeChild(n), Pl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Pl(
            l,
            a
          );
          break;
        case 30:
          he(l, l.return), Pl(
            l,
            a
          );
          break;
        case 7:
          he(l, l.return);
        default:
          Pl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function nl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, i = e, s = i.flags, c = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          nl(
            n,
            i,
            l
          ), ji(4, i);
          break;
        case 1:
          if (nl(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (C) {
              Ct(a, a.return, C);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var p = a.stateNode;
            try {
              var T = n.shared.hiddenCallbacks;
              if (T !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < T.length; n++)
                  Od(T[n], p);
            } catch (C) {
              Ct(a, a.return, C);
            }
          }
          c && s & 64 && Zf(i), fl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Jf(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Qf(i), nl(
            n,
            i,
            l
          ), c && a === null && s & 4 && Io(i), fl(i, i.return);
          break;
        case 6:
          Qf(i);
          break;
        case 26:
          p = i.stateNode, i.memoizedState !== null || p === null || se || Qc(
            Ci(p.ownerDocument),
            i.type,
            p
          ), nl(
            n,
            i,
            l
          ), c && a === null && s & 4 && Io(i), fl(i, i.return);
          break;
        case 12:
          nl(
            n,
            i,
            l
          );
          break;
        case 31:
          nl(
            n,
            i,
            l
          ), c && s & 4 && uh(n, i);
          break;
        case 13:
          nl(
            n,
            i,
            l
          ), c && s & 4 && sh(n, i);
          break;
        case 22:
          i.memoizedState === null && nl(
            n,
            i,
            l
          ), fl(i, i.return);
          break;
        case 30:
          nl(
            n,
            i,
            l
          ), fl(i, i.return);
          break;
        case 7:
          fl(i, i.return);
        default:
          nl(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function cc(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && oi(l));
  }
  function rc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && oi(t));
  }
  function $e(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        dh(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Pf(e);
  }
  function dh(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Xu(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        $e(
          t,
          e,
          l,
          a
        ), i & 2048 && ji(9, e);
        break;
      case 1:
        $e(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        $e(
          t,
          e,
          l,
          a
        ), n && uc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && oi(i)));
        break;
      case 12:
        if (i & 2048) {
          $e(
            t,
            e,
            l,
            a
          ), i = e.stateNode;
          try {
            var s = e.memoizedProps, c = s.id, p = s.onPostCommit;
            typeof p == "function" && p(
              c,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (T) {
            Ct(e, e.return, T);
          }
        } else
          $e(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        $e(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        $e(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = e.stateNode, c = e.alternate, e.memoizedState !== null ? (n && c !== null && c.memoizedState === null && Xu(c), s._visibility & 2 ? $e(
          t,
          e,
          l,
          a
        ) : Ei(
          t,
          e
        )) : (n && c !== null && c.memoizedState !== null && Xu(e), s._visibility & 2 ? $e(
          t,
          e,
          l,
          a
        ) : (s._visibility |= 2, bn(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && cc(c, e);
        break;
      case 24:
        $e(
          t,
          e,
          l,
          a
        ), i & 2048 && rc(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (gl(i.child, !0), gl(e.child, !0))), $e(
          t,
          e,
          l,
          a
        );
        break;
      default:
        $e(
          t,
          e,
          l,
          a
        );
    }
  }
  function bn(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, s = e, c = l, p = a, T = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          bn(
            i,
            s,
            c,
            p,
            n
          ), ji(8, s);
          break;
        case 23:
          break;
        case 22:
          var C = s.stateNode;
          s.memoizedState !== null ? C._visibility & 2 ? bn(
            i,
            s,
            c,
            p,
            n
          ) : Ei(
            i,
            s
          ) : (C._visibility |= 2, bn(
            i,
            s,
            c,
            p,
            n
          )), n && T & 2048 && cc(
            s.alternate,
            s
          );
          break;
        case 24:
          bn(
            i,
            s,
            c,
            p,
            n
          ), n && T & 2048 && rc(s.alternate, s);
          break;
        default:
          bn(
            i,
            s,
            c,
            p,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Ei(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Ei(l, a), n & 2048 && cc(
              a.alternate,
              a
            );
            break;
          case 24:
            Ei(l, a), n & 2048 && rc(a.alternate, a);
            break;
          default:
            Ei(l, a);
        }
        e = e.sibling;
      }
  }
  var Da = 8192;
  function Ua(t, e, l) {
    if (t.subtreeFlags & Da)
      for (t = t.child; t !== null; )
        fh(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function fh(t, e, l) {
    switch (t.tag) {
      case 26:
        Ua(
          t,
          e,
          l
        ), t.flags & Da && (t.memoizedState !== null ? Gm(
          l,
          al,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && bg(l, t)));
        break;
      case 5:
        Ua(
          t,
          e,
          l
        ), t.flags & Da && (t = t.stateNode, (e & 335544128) === e && bg(l, t));
        break;
      case 3:
      case 4:
        var a = al;
        al = Ci(t.stateNode.containerInfo), Ua(
          t,
          e,
          l
        ), al = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Da, Da = 16777216, Ua(
          t,
          e,
          l
        ), Da = a) : Ua(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Da) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, ke === null && (ke = /* @__PURE__ */ new Map()), ke.set(a, n);
        }
        Ua(
          t,
          e,
          l
        );
        break;
      default:
        Ua(
          t,
          e,
          l
        );
    }
  }
  function hh(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function wi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          oe = a, ph(
            a,
            t
          );
        }
      hh(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        gh(t), t = t.sibling;
  }
  function gh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        wi(t), t.flags & 2048 && Fl(9, t, t.return);
        break;
      case 3:
        wi(t);
        break;
      case 12:
        wi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Wu(t)) : wi(t);
        break;
      default:
        wi(t);
    }
  }
  function Wu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          oe = a, ph(
            a,
            t
          );
        }
      hh(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, e, e.return), Wu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Wu(e));
          break;
        default:
          Wu(e);
      }
      t = t.sibling;
    }
  }
  function ph(t, e) {
    for (; oe !== null; ) {
      var l = oe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          oi(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, oe = a;
      else
        t: for (l = t; oe !== null; ) {
          a = oe;
          var n = a.sibling, i = a.return;
          if (nh(a), a === l) {
            oe = null;
            break t;
          }
          if (n !== null) {
            n.return = i, oe = n;
            break t;
          }
          oe = i;
        }
    }
  }
  var Hp = {
    getCacheForType: function(t) {
      var e = re($t), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return re($t).controller.signal;
    }
  }, Rp = typeof WeakMap == "function" ? WeakMap : Map, At = 0, kt = null, gt = null, mt = 0, Ot = 0, Be = null, ta = !1, vn = !1, dc = !1, Dl = 0, Kt = 0, ea = 0, Ha = 0, Iu = 0, Ge = 0, jn = 0, Ti = null, _e = null, fc = !1, $u = 0, mh = 0, Fu = 1 / 0, Pu = null, la = null, Xt = 0, il = null, Ra = null, yl = 0, hc = 0, gc = null, xh = null, Sn = null, zn = null, En = null, Ni = 0, ts = null;
  function Ye() {
    return (At & 2) !== 0 && mt !== 0 ? mt & -mt : Z.T !== null ? Ec() : br();
  }
  function yh() {
    if (Ge === 0)
      if ((mt & 536870912) === 0 || ht) {
        var t = Ji;
        Ji <<= 1, (Ji & 3932160) === 0 && (Ji = 262144), Ge = t;
      } else Ge = 536870912;
    return t = de.current, t !== null && (t.flags |= 32), Ge;
  }
  function wn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Fh(
        zl(t.memoizedProps, l)
      )), zn === null && (zn = []), zn.push(e.bind(null, a));
    }
  }
  function Oe(t, e, l) {
    (t === kt && (Ot === 2 || Ot === 9) || t.cancelPendingCommit !== null) && (Tn(t, 0), aa(
      t,
      mt,
      Ge,
      !1
    )), Jn(t, l), ((At & 2) === 0 || t !== kt) && (t === kt && ((At & 2) === 0 && (Ha |= l), Kt === 4 && aa(
      t,
      mt,
      Ge,
      !1
    )), bl(t));
  }
  function bh(t, e, l) {
    if ((At & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Kn(t, e), n = a ? Bp(t, e) : mc(t, e, !0), i = a;
    do {
      if (n === 0) {
        vn && !a && aa(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Lp(l)) {
          n = mc(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            e = s;
            t: {
              var c = t;
              n = Ti;
              var p = c.current.memoizedState.isDehydrated;
              if (p && (Tn(c, s).flags |= 256), s = mc(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (dc && !p) {
                  c.errorRecoveryDisabledLanes |= i, Ha |= i, n = 4;
                  break t;
                }
                i = _e, _e = n, i !== null && (_e === null ? _e = i : _e.push.apply(
                  _e,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Tn(t, 0), aa(t, e, 0, !0);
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
              aa(
                a,
                e,
                Ge,
                !ta
              );
              break t;
            case 2:
              _e = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (n = $u + 300 - ye(), 10 < n)) {
            if (aa(
              a,
              e,
              Ge,
              !ta
            ), Ii(a, 0, !0) !== 0) break t;
            yl = e, a.timeoutHandle = Hc(
              vh.bind(
                null,
                a,
                l,
                _e,
                Pu,
                fc,
                e,
                Ge,
                Ha,
                jn,
                ta,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          vh(
            a,
            l,
            _e,
            Pu,
            fc,
            e,
            Ge,
            Ha,
            jn,
            ta,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    bl(t);
  }
  function vh(t, e, l, a, n, i, s, c, p, T, C, k, z, _) {
    t.timeoutHandle = -1;
    var q = e.subtreeFlags, J = (i & 335544064) === i;
    if (k = null, (J || q & 8192 || (q & 16785408) === 16785408) && (k = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: cl
    }, ke = null, fh(
      e,
      i,
      k
    ), J && (q = k, J = t.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (q.count++, q.waitingForViewTransition = !0, q = Hi.bind(q), J.finished.then(q, q))), q = (i & 62914560) === i ? $u - ye() : (i & 4194048) === i ? mh - ye() : 0, q = Ym(
      k,
      q
    ), q !== null)) {
      yl = i, t.cancelPendingCommit = q(
        Ah.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          s,
          c,
          p,
          T,
          C,
          k,
          null,
          z,
          _
        )
      ), aa(t, i, s, !T);
      return;
    }
    Ah(
      t,
      e,
      i,
      l,
      a,
      n,
      s,
      c,
      p,
      T,
      C,
      k
    );
  }
  function Lp(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Re(i(), n)) return !1;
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
  function aa(t, e, l, a) {
    e = gr(t, e), e &= ~Iu, e &= ~Ha, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Ue(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && mr(t, l, e);
  }
  function es() {
    return (At & 6) === 0 ? (Ai(0), !1) : !0;
  }
  function pc() {
    if (gt !== null) {
      if (Ot === 0)
        var t = gt.return;
      else
        t = gt, Nl = za = null, zo(t), fn = null, di = 0, t = gt;
      for (; t !== null; )
        Vf(t.alternate, t), t = t.return;
      gt = null;
    }
  }
  function Tn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, sm(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), yl = 0, pc(), kt = t, gt = l = wl(t.current, null), mt = e, Ot = 0, Be = null, ta = !1, vn = Kn(t, e), dc = !1, jn = Ge = Iu = Ha = ea = Kt = 0, _e = Ti = null, fc = !1, Dl = gr(t, e), cu(), l;
  }
  function jh(t, e) {
    ct = null, Z.H = Uu, e === dn || e === vu ? (e = Nd(), Ot = 3) : e === co ? (e = Nd(), Ot = 4) : Ot = e === ko ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Be = e, gt === null && (Kt = 1, Hu(
      t,
      Ke(e, t.current)
    ));
  }
  function Sh() {
    var t = de.current;
    return t === null ? !0 : (mt & 4194048) === mt ? be === null : (mt & 62914560) === mt || (mt & 536870912) !== 0 ? t === be : !1;
  }
  function zh() {
    var t = Z.H;
    return Z.H = Uu, t === null ? Uu : t;
  }
  function Eh() {
    var t = Z.A;
    return Z.A = Hp, t;
  }
  function ls() {
    Kt = 4, ta || (mt & 4194048) !== mt && de.current !== null || (vn = !0), (ea & 134217727) === 0 && (Ha & 134217727) === 0 || kt === null || aa(
      kt,
      mt,
      Ge,
      !1
    );
  }
  function mc(t, e, l) {
    var a = At;
    At |= 2;
    var n = zh(), i = Eh();
    (kt !== t || mt !== e) && (Pu = null, Tn(t, e)), e = !1;
    var s = Kt;
    t: do
      try {
        if (Ot !== 0 && gt !== null) {
          var c = gt, p = Be;
          switch (Ot) {
            case 8:
              pc(), s = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              de.current === null && (e = !0);
              var T = Ot;
              if (Ot = 0, Be = null, Nn(t, c, p, T), l && vn) {
                s = 0;
                break t;
              }
              break;
            default:
              T = Ot, Ot = 0, Be = null, Nn(t, c, p, T);
          }
        }
        kp(), s = Kt;
        break;
      } catch (C) {
        jh(t, C);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Nl = za = null, At = a, Z.H = n, Z.A = i, gt === null && (kt = null, mt = 0, cu()), s;
  }
  function kp() {
    for (; gt !== null; ) wh(gt);
  }
  function Bp(t, e) {
    var l = At;
    At |= 2;
    var a = zh(), n = Eh();
    kt !== t || mt !== e ? (Pu = null, Fu = ye() + 500, Tn(t, e)) : vn = Kn(
      t,
      e
    );
    t: do
      try {
        if (Ot !== 0 && gt !== null) {
          e = gt;
          var i = Be;
          e: switch (Ot) {
            case 1:
              Ot = 0, Be = null, Nn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (wd(i)) {
                Ot = 0, Be = null, Th(e);
                break;
              }
              e = function() {
                Ot !== 2 && Ot !== 9 || kt !== t || (Ot = 7), bl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Ot = 7;
              break t;
            case 4:
              Ot = 5;
              break t;
            case 7:
              wd(i) ? (Ot = 0, Be = null, Th(e)) : (Ot = 0, Be = null, Nn(t, e, i, 7));
              break;
            case 5:
              var s = null;
              switch (gt.tag) {
                case 26:
                  s = gt.memoizedState;
                case 5:
                case 27:
                  var c = gt;
                  if (s ? xg(s) : c.stateNode.complete) {
                    Ot = 0, Be = null;
                    var p = c.sibling;
                    if (p !== null) gt = p;
                    else {
                      var T = c.return;
                      T !== null ? (gt = T, as(T)) : gt = null;
                    }
                    break e;
                  }
              }
              Ot = 0, Be = null, Nn(t, e, i, 5);
              break;
            case 6:
              Ot = 0, Be = null, Nn(t, e, i, 6);
              break;
            case 8:
              pc(), Kt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Gp();
        break;
      } catch (C) {
        jh(t, C);
      }
    while (!0);
    return Nl = za = null, Z.H = a, Z.A = n, At = l, gt !== null ? 0 : (kt = null, mt = 0, cu(), Kt);
  }
  function Gp() {
    for (; gt !== null && !Xi(); )
      wh(gt);
  }
  function wh(t) {
    var e = Yf(t.alternate, t, Dl);
    t.memoizedProps = t.pendingProps, e === null ? as(t) : gt = e;
  }
  function Th(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Uf(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          mt
        );
        break;
      case 11:
        e = Uf(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          mt
        );
        break;
      case 5:
        zo(e);
        var a = e;
        a === ue && (ht ? (pu(a), a.tag === 5 && a.stateNode != null && (Gt = a.stateNode)) : (pu(a), ht = !0));
      default:
        Vf(l, e), e = gt = gd(e, Dl), e = Yf(l, e, Dl);
    }
    t.memoizedProps = t.pendingProps, e === null ? as(t) : gt = e;
  }
  function Nn(t, e, l, a) {
    Nl = za = null, zo(e), fn = null, di = 0;
    var n = e.return;
    try {
      if (Np(
        t,
        n,
        e,
        l,
        mt
      )) {
        Kt = 1, Hu(
          t,
          Ke(l, t.current)
        ), gt = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw gt = n, i;
      Kt = 1, Hu(
        t,
        Ke(l, t.current)
      ), gt = null;
      return;
    }
    e.flags & 32768 ? (ht || a === 1 ? t = !0 : vn || (mt & 536870912) !== 0 ? t = !1 : (ta = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = de.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Nh(e, t)) : as(e);
  }
  function as(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Nh(
          e,
          ta
        );
        return;
      }
      t = e.return;
      var l = Op(
        e.alternate,
        e,
        Dl
      );
      if (l !== null) {
        gt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        gt = e;
        return;
      }
      gt = e = t;
    } while (e !== null);
    Kt === 0 && (Kt = 5);
  }
  function Nh(t, e) {
    do {
      var l = Cp(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, gt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        gt = t;
        return;
      }
      gt = t = l;
    } while (t !== null);
    Kt = 6, gt = null;
  }
  function Ah(t, e, l, a, n, i, s, c, p, T, C, k) {
    t.cancelPendingCommit = null;
    do
      ns();
    while (Xt !== 0);
    if ((At & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === kt && (gt = kt = null, mt = 0), Ra = e, il = t, yl = l, gc = n, xh = a, Yp(
        t,
        e,
        l,
        s,
        c,
        p,
        k
      );
    }
  }
  function Yp(t, e, l, a, n, i, s) {
    var c = e.lanes | e.childLanes;
    if (hc = c, c |= Is, h1(
      t,
      l,
      c,
      a,
      n,
      i
    ), zn = null, (l & 335544064) === l ? (En = pp(t), a = 10262) : (En = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Kp(V, function() {
      return vc(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Vu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = Z.T, Z.T = null, n = I.p, I.p = 2, i = At, At |= 4;
      try {
        Dp(t, e, l);
      } finally {
        At = i, I.p = n, Z.T = a;
      }
    }
    Xt = 1, Vu ? Sn = hm(
      s,
      t.containerInfo,
      En,
      xc,
      yc,
      Vp,
      bc,
      vc,
      qp
    ) : (xc(), yc(), bc());
  }
  function qp(t) {
    if (Xt !== 0) {
      var e = il.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Vp() {
    Xt === 3 && (Xt = 0, rh(Ra, il), Xt = 4);
  }
  function xc() {
    if (Xt === 1) {
      Xt = 0;
      var t = il, e = Ra, l = yl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = Z.T, Z.T = null;
        var n = I.p;
        I.p = 2;
        var i = At;
        At |= 4;
        try {
          zi = Qu = !1, oh(e, t, l), l = Cc;
          var s = nd(t.containerInfo), c = l.focusedElem, p = l.selectionRange;
          if (s !== c && c && c.ownerDocument && ad(
            c.ownerDocument.documentElement,
            c
          )) {
            if (p !== null && Xs(c)) {
              var T = p.start, C = p.end;
              if (C === void 0 && (C = T), "selectionStart" in c)
                c.selectionStart = T, c.selectionEnd = Math.min(
                  C,
                  c.value.length
                );
              else {
                var k = c.ownerDocument || document, z = k && k.defaultView || window;
                if (z.getSelection) {
                  var _ = z.getSelection(), q = c.textContent.length, J = Math.min(p.start, q), rt = p.end === void 0 ? J : Math.min(p.end, q);
                  !_.extend && J > rt && (s = rt, rt = J, J = s);
                  var E = ld(
                    c,
                    J
                  ), x = ld(
                    c,
                    rt
                  );
                  if (E && x && (_.rangeCount !== 1 || _.anchorNode !== E.node || _.anchorOffset !== E.offset || _.focusNode !== x.node || _.focusOffset !== x.offset)) {
                    var A = k.createRange();
                    A.setStart(E.node, E.offset), _.removeAllRanges(), J > rt ? (_.addRange(A), _.extend(x.node, x.offset)) : (A.setEnd(x.node, x.offset), _.addRange(A));
                  }
                }
              }
            }
            for (k = [], _ = c; _ = _.parentNode; )
              _.nodeType === 1 && k.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < k.length; c++) {
              var L = k[c];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          Hn = !!Oc, Cc = Oc = null;
        } finally {
          At = i, I.p = n, Z.T = a;
        }
      }
      t.current = e, Xt = 2;
    }
  }
  function yc() {
    if (Xt === 2) {
      Xt = 0;
      var t = il, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = Z.T, Z.T = null;
        var a = I.p;
        I.p = 2;
        var n = At;
        At |= 4;
        try {
          lh(t, e.alternate, e);
        } finally {
          At = n, I.p = a, Z.T = l;
        }
      }
      Xt = 3;
    }
  }
  function bc() {
    if (Xt === 4 || Xt === 3) {
      Xt = 0;
      var t = Sn;
      Sn = null, Qi();
      var e = il, l = Ra, a = yl, n = xh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Xt = 5 : (Xt = 0, Ra = il = null, Mh(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (la = null), Ns(a), l = l.stateNode, De && typeof De.onCommitFiberRoot == "function")
        try {
          De.onCommitFiberRoot(
            Qn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = Z.T, i = I.p, I.p = 2, Z.T = null;
        try {
          for (var s = e.onRecoverableError, c = 0; c < n.length; c++) {
            var p = n[c];
            s(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          Z.T = l, I.p = i;
        }
      }
      if (n = zn, s = En, En = null, n !== null && (zn = null, s === null && (s = []), t !== null))
        for (p = 0; p < n.length; p++)
          l = (0, n[p])(
            s
          ), l !== void 0 && t.finished.finally(l);
      (yl & 3) !== 0 && ns(), bl(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === ts ? Ni++ : (Ni = 0, ts = e) : (Ni = 0, ts = null), Ai(0);
    }
  }
  function Mh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, oi(e)));
  }
  function ns() {
    return Sn !== null && (Sn.skipTransition(), Sn = null), xc(), yc(), bc(), vc();
  }
  function vc() {
    if (Xt !== 5) return !1;
    var t = il, e = hc;
    hc = 0;
    var l = Ns(yl), a = Z.T, n = I.p;
    try {
      I.p = 32 > l ? 32 : l, Z.T = null, l = gc, gc = null;
      var i = il, s = yl;
      if (Xt = 0, Ra = il = null, yl = 0, (At & 6) !== 0) throw Error(r(331));
      var c = At;
      if (At |= 4, gh(i.current), dh(
        i,
        i.current,
        s,
        l
      ), At = c, Ai(0, !1), De && typeof De.onPostCommitFiberRoot == "function")
        try {
          De.onPostCommitFiberRoot(Qn, i);
        } catch {
        }
      return !0;
    } finally {
      I.p = n, Z.T = a, Mh(t, e);
    }
  }
  function _h(t, e, l) {
    e = Ke(l, e), e = Lo(t.stateNode, e, 2), t = Jl(t, e, 2), t !== null && (Jn(t, 2), bl(t));
  }
  function Ct(t, e, l) {
    if (t.tag === 3)
      _h(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          _h(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (la === null || !la.has(a))) {
            t = Ke(l, t), l = Tf(2), a = Jl(e, l, 2), a !== null && (Nf(
              l,
              a,
              e,
              t
            ), Jn(a, 2), bl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function jc(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Rp();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (dc = !0, n.add(l), t = Zp.bind(null, t, e, l), e.then(t, t));
  }
  function Zp(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, kt === t && (mt & l) === l && ((Kt === 4 || Kt === 3 && (mt & 62914560) === mt && 300 > ye() - $u) && (At & 2) === 0 ? Tn(t, 0) : Iu |= l, jn === mt && (jn = 0)), bl(t);
  }
  function Oh(t, e) {
    e === 0 && (e = pr()), t = va(t, e), t !== null && (Jn(t, e), bl(t));
  }
  function Xp(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Oh(t, l);
  }
  function Qp(t, e) {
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
    a !== null && a.delete(e), Oh(t, l);
  }
  function Kp(t, e) {
    return Xa(t, e);
  }
  var An = null, Mn = null, Sc = !1, is = !1, zc = !1, na = 0;
  function bl(t) {
    t !== Mn && t.next === null && (Mn === null ? An = Mn = t : Mn = Mn.next = t), is = !0, Sc || (Sc = !0, Wp());
  }
  function Ai(t, e) {
    if (!zc && is) {
      zc = !0;
      do
        for (var l = !1, a = An; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, c = a.pingedLanes;
              i = (1 << 31 - Ue(42 | t) + 1) - 1, i &= n & ~(s & ~c), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Hh(a, i));
          } else
            i = mt, i = Ii(
              a,
              a === kt ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Kn(a, i) || (l = !0, Hh(a, i));
          a = a.next;
        }
      while (l);
      zc = !1;
    }
  }
  function Jp() {
    Ch();
  }
  function Ch() {
    is = Sc = !1;
    var t = 0;
    na !== 0 && um() && (t = na);
    for (var e = ye(), l = null, a = An; a !== null; ) {
      var n = a.next, i = Dh(a, e);
      i === 0 ? (a.next = null, l === null ? An = n : l.next = n, n === null && (Mn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (is = !0)), a = n;
    }
    Xt !== 0 && Xt !== 5 || Ai(t), na !== 0 && (na = 0);
  }
  function Dh(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Ue(i), c = 1 << s, p = n[s];
      p === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[s] = f1(c, e)) : p <= e && (t.expiredLanes |= c), i &= ~c;
    }
    if (e = kt, l = mt, l = Ii(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Ot === 2 || Ot === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Qa(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Kn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && Qa(a), Ns(l)) {
        case 2:
        case 8:
          l = M;
          break;
        case 32:
          l = V;
          break;
        case 268435456:
          l = Et;
          break;
        default:
          l = V;
      }
      return a = Uh.bind(null, t), l = Xa(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && Qa(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Uh(t, e) {
    if (Xt !== 0 && Xt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (ns() && t.callbackNode !== l)
      return null;
    var a = mt;
    return a = Ii(
      t,
      t === kt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (bh(t, a, e), Dh(t, ye()), t.callbackNode != null && t.callbackNode === l ? Uh.bind(null, t) : null);
  }
  function Hh(t, e) {
    if (ns()) return null;
    bh(t, e, !0);
  }
  function Wp() {
    om(function() {
      (At & 6) !== 0 ? Xa(
        v,
        Jp
      ) : Ch();
    });
  }
  function Ec() {
    if (na === 0) {
      var t = Ta;
      t === 0 && (t = Ki, Ki <<= 1, (Ki & 261888) === 0 && (Ki = 256)), na = t;
    }
    return na;
  }
  function Rh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : eu(t);
  }
  function Ip(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = Rh(
        (n[Te] || null).action
      ), s = a.submitter;
      s && (e = (e = s[Te] || null) ? Rh(e.formAction) : s.getAttribute("formAction"), e !== null && (i = e, s = null));
      var c = new iu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (na !== 0) {
                  var p = new FormData(n, s);
                  Co(
                    l,
                    {
                      pending: !0,
                      data: p,
                      method: n.method,
                      action: i
                    },
                    null,
                    p
                  );
                }
              } else
                typeof i == "function" && (c.preventDefault(), p = new FormData(n, s), Co(
                  l,
                  {
                    pending: !0,
                    data: p,
                    method: n.method,
                    action: i
                  },
                  i,
                  p
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var wc = 0; wc < Ws.length; wc++) {
    var Tc = Ws[wc], $p = Tc.toLowerCase(), Fp = Tc[0].toUpperCase() + Tc.slice(1);
    el(
      $p,
      "on" + Fp
    );
  }
  el(sd, "onAnimationEnd"), el(od, "onAnimationIteration"), el(cd, "onAnimationStart"), el("dblclick", "onDoubleClick"), el("focusin", "onFocus"), el("focusout", "onBlur"), el(sp, "onTransitionRun"), el(op, "onTransitionStart"), el(cp, "onTransitionCancel"), el(rd, "onTransitionEnd"), Ia("onMouseEnter", ["mouseout", "mouseover"]), Ia("onMouseLeave", ["mouseout", "mouseover"]), Ia("onPointerEnter", ["pointerout", "pointerover"]), Ia("onPointerLeave", ["pointerout", "pointerover"]), xa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), xa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), xa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), xa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), xa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), xa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Mi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Pp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mi)
  );
  function Lh(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var s = a.length - 1; 0 <= s; s--) {
            var c = a[s], p = c.instance, T = c.currentTarget;
            if (c = c.listener, p !== i && n.isPropagationStopped())
              break t;
            i = c, n.currentTarget = T;
            try {
              i(n);
            } catch (C) {
              ou(C);
            }
            n.currentTarget = null, i = p;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (c = a[s], p = c.instance, T = c.currentTarget, c = c.listener, p !== i && n.isPropagationStopped())
              break t;
            i = c, n.currentTarget = T;
            try {
              i(n);
            } catch (C) {
              ou(C);
            }
            n.currentTarget = null, i = p;
          }
      }
    }
  }
  function pt(t, e) {
    var l = e[jr];
    l === void 0 && (l = e[jr] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (kh(e, t, 2, !1), l.add(a));
  }
  function Nc(t, e, l) {
    var a = 0;
    e && (a |= 4), kh(
      l,
      t,
      a,
      e
    );
  }
  var us = "_reactListening" + Math.random().toString(36).slice(2);
  function Ac(t) {
    if (!t[us]) {
      t[us] = !0, Er.forEach(function(l) {
        l !== "selectionchange" && (Pp.has(l) || Nc(l, !1, t), Nc(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[us] || (e[us] = !0, Nc("selectionchange", !1, e));
    }
  }
  function kh(t, e, l, a) {
    switch (Ng(e)) {
      case 2:
        var n = Xm;
        break;
      case 8:
        n = Qm;
        break;
      default:
        n = Jc;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Hs || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function Mc(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var p = s.tag;
              if ((p === 3 || p === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = ma(c), s === null) return;
            if (p = s.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              a = i = s;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Lr(function() {
      var T = i, C = Ds(l), k = [];
      t: {
        var z = dd.get(t);
        if (z !== void 0) {
          var _ = iu, q = t;
          switch (t) {
            case "keypress":
              if (au(l) === 0) break t;
            case "keydown":
            case "keyup":
              _ = L1;
              break;
            case "focusin":
              q = "focus", _ = Bs;
              break;
            case "focusout":
              q = "blur", _ = Bs;
              break;
            case "beforeblur":
            case "afterblur":
              _ = Bs;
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
              _ = Gr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = w1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = q1;
              break;
            case sd:
            case od:
            case cd:
              _ = A1;
              break;
            case rd:
              _ = Z1;
              break;
            case "scroll":
            case "scrollend":
              _ = z1;
              break;
            case "wheel":
              _ = Q1;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = _1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = qr;
              break;
            case "submit":
              _ = G1;
              break;
            case "toggle":
            case "beforetoggle":
              _ = J1;
          }
          var J = (e & 4) !== 0, rt = !J && (t === "scroll" || t === "scrollend"), E = J ? z !== null ? z + "Capture" : null : z;
          J = [];
          for (var x = T, A; x !== null; ) {
            var L = x;
            if (A = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || A === null || E === null || (L = $n(x, E), L != null && J.push(
              _i(x, L, A)
            )), rt) break;
            x = x.return;
          }
          0 < J.length && (z = new _(
            z,
            q,
            null,
            l,
            C
          ), k.push({ event: z, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (_ = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", _ && l !== Cs && (q = l.relatedTarget || l.fromElement) && (ma(q) || q[Ka]))
            break t;
          (z || _) && (q = C.window === C ? C : (_ = C.ownerDocument) ? _.defaultView || _.parentWindow : window, z ? (_ = l.relatedTarget || l.toElement, z = T, _ = _ ? ma(_) : null, _ !== null && (rt = m(_), J = _.tag, _ !== rt || J !== 5 && J !== 27 && J !== 6) && (_ = null)) : (z = null, _ = T), z !== _ && (J = Gr, L = "onMouseLeave", E = "onMouseEnter", x = "mouse", (t === "pointerout" || t === "pointerover") && (J = qr, L = "onPointerLeave", E = "onPointerEnter", x = "pointer"), rt = z == null ? q : In(z), A = _ == null ? q : In(_), q = new J(
            L,
            x + "leave",
            z,
            l,
            C
          ), q.target = rt, q.relatedTarget = A, L = null, ma(C) === T && (J = new J(
            E,
            x + "enter",
            _,
            l,
            C
          ), J.target = A, J.relatedTarget = rt, L = J), rt = L, J = z && _ ? Tt(
            z,
            _,
            tm
          ) : null, z !== null && Bh(
            k,
            q,
            z,
            J,
            !1
          ), _ !== null && rt !== null && Bh(
            k,
            rt,
            _,
            J,
            !0
          )));
        }
        t: {
          if (z = T ? In(T) : window, _ = z.nodeName && z.nodeName.toLowerCase(), _ === "select" || _ === "input" && z.type === "file")
            var K = Ir;
          else if (Jr(z))
            if ($r)
              K = np;
            else {
              K = lp;
              var xt = ep;
            }
          else
            _ = z.nodeName, !_ || _.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? T && Os(T.elementType) && (K = Ir) : K = ap;
          if (K && (K = K(t, T))) {
            Wr(
              k,
              K,
              l,
              C
            );
            break t;
          }
          xt && xt(t, z, T);
        }
        switch (xt = T ? In(T) : window, t) {
          case "focusin":
            (Jr(xt) || xt.contentEditable === "true") && (ln = xt, Qs = T, ii = null);
            break;
          case "focusout":
            ii = Qs = ln = null;
            break;
          case "mousedown":
            Ks = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ks = !1, id(k, l, C);
            break;
          case "selectionchange":
            if (up) break;
          case "keydown":
          case "keyup":
            id(k, l, C);
        }
        var F;
        if (Ys)
          t: {
            switch (t) {
              case "compositionstart":
                var lt = "onCompositionStart";
                break t;
              case "compositionend":
                lt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                lt = "onCompositionUpdate";
                break t;
            }
            lt = void 0;
          }
        else
          en ? Qr(t, l) && (lt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (lt = "onCompositionStart");
        lt && (Vr && l.locale !== "ko" && (en || lt !== "onCompositionStart" ? lt === "onCompositionEnd" && en && (F = kr()) : (Bl = C, Rs = "value" in Bl ? Bl.value : Bl.textContent, en = !0)), xt = ss(T, lt), 0 < xt.length && (lt = new Yr(
          lt,
          t,
          null,
          l,
          C
        ), k.push({ event: lt, listeners: xt }), F ? lt.data = F : (F = Kr(l), F !== null && (lt.data = F)))), (F = I1 ? $1(t, l) : F1(t, l)) && (lt = ss(T, "onBeforeInput"), 0 < lt.length && (xt = new Yr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          C
        ), k.push({
          event: xt,
          listeners: lt
        }), xt.data = F)), Ip(
          k,
          t,
          T,
          l,
          C
        );
      }
      Lh(k, e);
    });
  }
  function _i(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ss(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = $n(t, l), n != null && a.unshift(
        _i(t, n, i)
      ), n = $n(t, e), n != null && a.push(
        _i(t, n, i)
      )), t.tag === 3) return a;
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
  function Bh(t, e, l, a, n) {
    for (var i = e._reactName, s = []; l !== null && l !== a; ) {
      var c = l, p = c.alternate, T = c.stateNode;
      if (c = c.tag, p !== null && p === a) break;
      c !== 5 && c !== 26 && c !== 27 || T === null || (p = T, n ? (T = $n(l, i), T != null && s.unshift(
        _i(l, T, p)
      )) : n || (T = $n(l, i), T != null && s.push(
        _i(l, T, p)
      ))), l = l.return;
    }
    s.length !== 0 && t.push({ event: e, listeners: s });
  }
  var em = /\r\n?/g, lm = /\u0000|\uFFFD/g;
  function Gh(t) {
    return (typeof t == "string" ? t : "" + t).replace(em, `
`).replace(lm, "");
  }
  function Yh(t, e) {
    return e = Gh(e), Gh(t) === e;
  }
  function Dt(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Fa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Fa(t, "" + a);
        else return;
        break;
      case "className":
        tu(t, "class", a);
        break;
      case "tabIndex":
        tu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        tu(t, l, a);
        break;
      case "style":
        Hr(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          tu(t, "data", a);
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
        a = eu(a), t.setAttribute(l, a);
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
        a = eu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = cl);
        return;
      case "onScroll":
        a != null && pt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && pt("scrollend", t);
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
        l = eu(a), t.setAttributeNS(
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
        pt("beforetoggle", t), pt("toggle", t), Pi(t, "popover", a);
        break;
      case "xlinkActuate":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Pi(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = j1.get(l) || l, Pi(t, l, a);
        else return;
    }
    Nt = !0;
  }
  function _c(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        Hr(t, a, i);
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
        if (typeof a == "string") Fa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Fa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && pt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && pt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = cl);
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
        if (!wr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[Te] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            Nt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Pi(t, l, a);
          }
        return;
    }
    Nt = !0;
  }
  function ge(t, e, l) {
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
        pt("error", t), pt("load", t);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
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
                  Dt(t, e, i, s, l, null);
              }
          }
        n && Dt(t, e, "srcSet", l.srcSet, l, null), a && Dt(t, e, "src", l.src, l, null);
        return;
      case "input":
        pt("invalid", t);
        var c = i = s = n = null, p = null, T = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var C = l[a];
            if (C != null)
              switch (a) {
                case "name":
                  n = C;
                  break;
                case "type":
                  s = C;
                  break;
                case "checked":
                  p = C;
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
                  Dt(t, e, a, C, l, null);
              }
          }
        Or(
          t,
          i,
          c,
          p,
          T,
          s,
          n,
          !1
        );
        return;
      case "select":
        pt("invalid", t), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                i = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                a = c;
              default:
                Dt(t, e, n, c, l, null);
            }
        e = i, l = s, t.multiple = !!a, e != null ? $a(t, !!a, e, !1) : l != null && $a(t, !!a, l, !0);
        return;
      case "textarea":
        pt("invalid", t), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (c = l[s], c != null))
            switch (s) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                i = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(r(91));
                break;
              default:
                Dt(t, e, s, c, l, null);
            }
        Dr(t, a, n, i);
        return;
      case "option":
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Dt(t, e, p, a, l, null);
            }
        return;
      case "dialog":
        pt("beforetoggle", t), pt("toggle", t), pt("cancel", t), pt("close", t);
        break;
      case "iframe":
      case "object":
        pt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Mi.length; a++)
          pt(Mi[a], t);
        break;
      case "image":
        pt("error", t), pt("load", t);
        break;
      case "details":
        pt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        pt("error", t), pt("load", t);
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
          if (l.hasOwnProperty(T) && (a = l[T], a != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Dt(t, e, T, a, l, null);
            }
        return;
      default:
        if (Os(e)) {
          for (C in l)
            l.hasOwnProperty(C) && (a = l[C], a !== void 0 && _c(
              t,
              e,
              C,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Dt(t, e, c, a, l, null));
  }
  var am = {};
  function nm(t, e, l, a) {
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
        var n = null, i = null, s = null, c = null, p = null, T = null, C = null;
        for (_ in l) {
          var k = l[_];
          if (l.hasOwnProperty(_) && k != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = k;
              default:
                a.hasOwnProperty(_) || Dt(t, e, _, null, a, k);
            }
        }
        for (var z in a) {
          var _ = a[z];
          if (k = l[z], a.hasOwnProperty(z) && (_ != null || k != null))
            switch (z) {
              case "type":
                _ !== k && (Nt = !0), i = _;
                break;
              case "name":
                _ !== k && (Nt = !0), n = _;
                break;
              case "checked":
                _ !== k && (Nt = !0), T = _;
                break;
              case "defaultChecked":
                _ !== k && (Nt = !0), C = _;
                break;
              case "value":
                _ !== k && (Nt = !0), s = _;
                break;
              case "defaultValue":
                _ !== k && (Nt = !0), c = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(r(137, e));
                break;
              default:
                _ !== k && Dt(
                  t,
                  e,
                  z,
                  _,
                  a,
                  k
                );
            }
        }
        Ms(
          t,
          s,
          c,
          p,
          T,
          C,
          i,
          n
        );
        return;
      case "select":
        _ = s = c = z = null;
        for (i in l)
          if (p = l[i], l.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                _ = p;
              default:
                a.hasOwnProperty(i) || Dt(
                  t,
                  e,
                  i,
                  null,
                  a,
                  p
                );
            }
        for (n in a)
          if (i = a[n], p = l[n], a.hasOwnProperty(n) && (i != null || p != null))
            switch (n) {
              case "value":
                i !== p && (Nt = !0), z = i;
                break;
              case "defaultValue":
                i !== p && (Nt = !0), c = i;
                break;
              case "multiple":
                i !== p && (Nt = !0), s = i;
              default:
                i !== p && Dt(
                  t,
                  e,
                  n,
                  i,
                  a,
                  p
                );
            }
        e = c, l = s, a = _, z != null ? $a(t, !!l, z, !1) : !!a != !!l && (e != null ? $a(t, !!l, e, !0) : $a(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = z = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, c, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (Nt = !0), z = n;
                break;
              case "defaultValue":
                n !== i && (Nt = !0), _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Dt(t, e, s, n, a, i);
            }
        Cr(t, z, _);
        return;
      case "option":
        for (var q in l)
          if (z = l[q], l.hasOwnProperty(q) && z != null && !a.hasOwnProperty(q))
            switch (q) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Dt(
                  t,
                  e,
                  q,
                  null,
                  a,
                  z
                );
            }
        for (p in a)
          if (z = a[p], _ = l[p], a.hasOwnProperty(p) && z !== _ && (z != null || _ != null))
            switch (p) {
              case "selected":
                z !== _ && (Nt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Dt(
                  t,
                  e,
                  p,
                  z,
                  a,
                  _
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
        for (var J in l)
          z = l[J], l.hasOwnProperty(J) && z != null && !a.hasOwnProperty(J) && Dt(t, e, J, null, a, z);
        for (T in a)
          if (z = a[T], _ = l[T], a.hasOwnProperty(T) && z !== _ && (z != null || _ != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, e));
                break;
              default:
                Dt(
                  t,
                  e,
                  T,
                  z,
                  a,
                  _
                );
            }
        return;
      default:
        if (Os(e)) {
          for (var rt in l)
            z = l[rt], l.hasOwnProperty(rt) && z !== void 0 && !a.hasOwnProperty(rt) && _c(
              t,
              e,
              rt,
              void 0,
              a,
              z
            );
          for (C in a)
            z = a[C], _ = l[C], !a.hasOwnProperty(C) || z === _ || z === void 0 && _ === void 0 || _c(
              t,
              e,
              C,
              z,
              a,
              _
            );
          return;
        }
    }
    for (var E in l)
      z = l[E], l.hasOwnProperty(E) && z != null && !a.hasOwnProperty(E) && Dt(t, e, E, null, a, z);
    for (k in a)
      z = a[k], _ = l[k], !a.hasOwnProperty(k) || z === _ || z == null && _ == null || Dt(t, e, k, z, a, _);
  }
  function qh(t) {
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
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, c = n.duration;
        if (i && c && qh(s)) {
          for (s = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var p = l[a], T = p.startTime;
            if (T > c) break;
            var C = p.transferSize, k = p.initiatorType;
            C && qh(k) && (p = p.responseEnd, s += C * (p < c ? 1 : (c - T) / (p - T)));
          }
          if (--a, e += 8 * (i + s) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Oc = null, Cc = null;
  function Oi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Vh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Zh(t, e) {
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
  function Xh(t, e, l, a) {
    return l = Oi(
      l
    ).createElement(t), l[ce] = a, l[Te] = e, ge(l, t, e), ie(l), l;
  }
  function Dc(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Uc = null;
  function um() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Uc ? !1 : (Uc = t, !0) : (Uc = null, !1);
  }
  var Hc = typeof setTimeout == "function" ? setTimeout : void 0, sm = typeof clearTimeout == "function" ? clearTimeout : void 0, Qh = typeof Promise == "function" ? Promise : void 0, Kh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Hc, om = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qh < "u" ? function(t) {
    return Qh.resolve(null).then(t).catch(cm);
  } : Hc;
  function cm(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ia(t) {
    return t === "head";
  }
  function Jh(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), Rn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Vc(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Vc(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, c = i.nodeName;
            i[Wn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Vc(t.ownerDocument.body);
      l = n;
    } while (l);
    Rn(e);
  }
  function Wh(t, e) {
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
  function Ih(t, e, l) {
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
  function $h(t, e) {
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
  function Rc(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return rm(e, l, t);
  }
  function dm(t) {
    return t.documentElement.clientHeight;
  }
  function fm(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function hm(t, e, l, a, n, i, s, c, p) {
    var T = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var C = T.startViewTransition({
        update: function() {
          var z = T.defaultView, _ = z.navigation && z.navigation.transition, q = T.fonts.status;
          a();
          var J = [];
          if (q === "loaded" && (dm(T), T.fonts.status === "loading" && J.push(T.fonts.ready)), q = J.length, t !== null)
            for (var rt = t.suspenseyImages, E = 0, x = 0; x < rt.length; x++) {
              var A = rt[x];
              if (!A.complete) {
                var L = A.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < z.innerHeight && L.left < z.innerWidth) {
                  if (E += yg(A), E > rs) {
                    J.length = q;
                    break;
                  }
                  A = new Promise(
                    fm.bind(A)
                  ), J.push(A);
                }
              }
            }
          if (0 < J.length)
            return z = Promise.race([
              Promise.all(J),
              new Promise(function(K) {
                return setTimeout(K, 500);
              })
            ]).then(n, n), (_ ? Promise.allSettled([_.finished, z]) : z).then(i, i);
          if (n(), _)
            return _.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      T.__reactViewTransition = C;
      var k = [];
      return C.ready.then(
        function() {
          for (var z = T.documentElement.getAnimations({
            subtree: !0
          }), _ = 0; _ < z.length; _++) {
            var q = z[_], J = q.effect, rt = J.pseudoElement;
            if (rt != null && rt.startsWith("::view-transition")) {
              k.push(q), q = J.getKeyframes();
              for (var E = rt = void 0, x = !0, A = 0; A < q.length; A++) {
                var L = q[A], K = L.width;
                if (rt === void 0) rt = K;
                else if (rt !== K) {
                  x = !1;
                  break;
                }
                if (K = L.height, E === void 0) E = K;
                else if (E !== K) {
                  x = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              x && rt !== void 0 && E !== void 0 && (J.setKeyframes(q), x = getComputedStyle(
                J.target,
                J.pseudoElement
              ), x.width !== rt || x.height !== E) && (x = q[0], x.width = rt, x.height = E, x = q[q.length - 1], x.width = rt, x.height = E, J.setKeyframes(q));
            }
          }
          s();
        },
        function(z) {
          T.__reactViewTransition === C && (T.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && p(z);
          } finally {
            a(), n(), s();
          }
        }
      ), C.finished.finally(function() {
        for (var z = 0; z < k.length; z++)
          k[z].cancel();
        T.__reactViewTransition === C && (T.__reactViewTransition = null), c();
      }), C;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function La(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  La.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : ut({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, La.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, La.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Fh(t) {
    return {
      name: t,
      group: new La("group", t),
      imagePair: new La("image-pair", t),
      old: new La("old", t),
      new: new La("new", t)
    };
  }
  function qe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  qe.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (tg(i, t, e, l) === -1) {
        var s = this, c = e;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(p) {
          s.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, p) : e.handleEvent(p);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = _n(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), S(
          this._fragmentFiber.child,
          !1,
          gm,
          t,
          c,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function gm(t, e, l, a) {
    return P(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  qe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = tg(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = _n(n.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        pm,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function pm(t, e, l, a) {
    return P(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function _n(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Ph(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function tg(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Ph(a);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && Ph(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  qe.prototype.dispatchEvent = function(t) {
    var e = R(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = P(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            _n(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            _n(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, qe.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      eg,
      t,
      void 0,
      void 0
    );
  };
  function eg(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), Nm(t, e));
  }
  qe.prototype.focusLast = function(t) {
    var e = [];
    S(
      this._fragmentFiber.child,
      !0,
      Lc,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !eg(e[l], t); l--) ;
  };
  function Lc(t, e) {
    return e.push(t), !1;
  }
  qe.prototype.blur = function() {
    var t = R(
      this._fragmentFiber
    );
    t !== null && (t = P(t), t = Oi(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      mm,
      t,
      void 0,
      void 0
    ));
  };
  function mm(t, e) {
    return t.tag === 6 ? !1 : (t = P(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  qe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      xm,
      t,
      void 0,
      void 0
    );
  };
  function xm(t, e) {
    return t.tag === 6 || (t = P(t), e.observe(t)), !1;
  }
  qe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        ym,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < ul.length; l++) {
        var a = ul[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : ul[e++] = a;
      }
      ul.length = e;
    }
  };
  function ym(t, e) {
    return t.tag === 6 || (t = P(t), e.unobserve(t)), !1;
  }
  var ul = [], kc = !1;
  function bm(t, e, l) {
    ul.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), kc || (kc = !0, Am(function() {
      kc = !1;
      var a = ul;
      ul = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  qe.prototype.getClientRects = function() {
    var t = [];
    return S(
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
      t = P(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  qe.prototype.getRootNode = function(t) {
    var e = R(
      this._fragmentFiber
    );
    return e === null ? this : P(e).getRootNode(t);
  }, qe.prototype.compareDocumentPosition = function(t) {
    var e = R(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    S(
      this._fragmentFiber.child,
      !1,
      Lc,
      l,
      void 0,
      void 0
    );
    var a = P(e);
    if (l.length === 0) {
      if (l = a, Q(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = dt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = P(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = P(l[0]), n = P(l[l.length - 1]);
    var i = Q(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = e.compareDocumentPosition(t), c = n.compareDocumentPosition(t), p = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || p || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || jm(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function jm(t, e, l, a, n) {
    var i = ma(n);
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
        for (i = e, e = R(e); i !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = Tt(
      l,
      i,
      Ht
    ), e === null ? e = !1 : (S(
      e,
      !0,
      vt,
      i,
      l
    ), i = it, it = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = Tt(
      a,
      i,
      Ht
    ), e === null ? e = !1 : (S(
      e,
      !0,
      qt,
      i,
      a
    ), i = it, yt = it = null, e = i !== null)), e) : !1;
  }
  function lg(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  qe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      Lc,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = dt(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = P(a), lg(t, l);
        return;
      }
      if (a = P(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = P(n), lg(n, l)) : P(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Sm(t, e) {
    return t = P(t), ag(t, e), !1;
  }
  function ag(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function ng(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          _n(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, c = 0; c < ul.length; c++) {
        var p = ul[c];
        (p.fragmentInstance !== e || p.observer !== i || p.instance !== t) && (ul[s++] = p);
      }
      ul.length = s, i.observe(t);
    }), ag(t, e));
  }
  function zm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          _n(n.optionsOrUseCapture)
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
  function Bc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Bc(l), Fi(l);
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
  function Em(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Wn])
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
      if (t = Fe(t.nextSibling), t === null) break;
    }
    return null;
  }
  function wm(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Fe(t.nextSibling), t === null)) return null;
    return t;
  }
  function ig(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Fe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Gc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Yc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Tm(t, e) {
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
  function Fe(t) {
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
  var qc = null;
  function ug(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Fe(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function sg(t) {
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
  function Am(t) {
    Kh(function() {
      Kh(function(e) {
        return t(e);
      });
    });
  }
  function og(t, e, l) {
    switch (e = Oi(l), t) {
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
  function cg(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Dt(t, e, a, null, am, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === cl && (t.onclick = null), Fi(t);
  }
  function Vc(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Fi(t);
  }
  var Pe = /* @__PURE__ */ new Map(), rg = /* @__PURE__ */ new Set();
  function Ci(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ul = I.d;
  I.d = {
    f: Mm,
    r: _m,
    D: Om,
    C: Cm,
    L: Dm,
    m: Um,
    X: Rm,
    S: Hm,
    M: Lm
  };
  function Mm() {
    var t = Ul.f(), e = es();
    return t || e;
  }
  function _m(t) {
    var e = Ja(t);
    e !== null && e.tag === 5 && e.type === "form" ? ff(e) : Ul.r(t);
  }
  var On = typeof document > "u" ? null : document;
  function dg(t, e, l) {
    var a = On;
    if (a && typeof e == "string" && e) {
      var n = Xe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), rg.has(n) || (rg.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ge(e, "link", t), ie(e), a.head.appendChild(e)));
    }
  }
  function Om(t) {
    Ul.D(t), dg("dns-prefetch", t, null);
  }
  function Cm(t, e) {
    Ul.C(t, e), dg("preconnect", t, e);
  }
  function Dm(t, e, l) {
    Ul.L(t, e, l);
    var a = On;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Xe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Xe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Xe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Xe(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = Cn(t);
          break;
        case "script":
          i = Dn(t);
      }
      if (!(Pe.has(i) || (t = ut(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Pe.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Di(i)) || e === "script" && a.querySelector(Ui(i))))) {
        var s = a.createElement("link");
        ge(s, "link", t), e === "style" && (s[$i] = !0, s.onload = s.onerror = function() {
          zr(s);
        }), ie(s), a.head.appendChild(s);
      }
    }
  }
  function Um(t, e) {
    Ul.m(t, e);
    var l = On;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Xe(a) + '"][href="' + Xe(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Dn(t);
      }
      if (!Pe.has(i) && (t = ut({ rel: "modulepreload", href: t }, e), Pe.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ui(i)))
              return;
        }
        a = l.createElement("link"), ge(a, "link", t), ie(a), l.head.appendChild(a);
      }
    }
  }
  function Hm(t, e, l) {
    Ul.S(t, e, l);
    var a = On;
    if (a && t) {
      var n = Wa(a).hoistableStyles, i = Cn(t);
      e = e || "default";
      var s = n.get(i);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = a.querySelector(
          Di(i)
        ))
          c.loading = 5;
        else {
          t = ut(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Pe.get(i)) && Zc(t, l);
          var p = s = a.createElement("link");
          ie(p), ge(p, "link", t), p._p = new Promise(function(T, C) {
            p.onload = T, p.onerror = C;
          }), p.addEventListener("load", function() {
            c.loading |= 1;
          }), p.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, os(s, e, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, n.set(i, s);
      }
    }
  }
  function Rm(t, e) {
    Ul.X(t, e);
    var l = On;
    if (l && t) {
      var a = Wa(l).hoistableScripts, n = Dn(t), i = a.get(n);
      i || (i = l.querySelector(Ui(n)), i || (t = ut({ src: t, async: !0 }, e), (e = Pe.get(n)) && Xc(t, e), i = l.createElement("script"), ie(i), ge(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function Lm(t, e) {
    Ul.M(t, e);
    var l = On;
    if (l && t) {
      var a = Wa(l).hoistableScripts, n = Dn(t), i = a.get(n);
      i || (i = l.querySelector(Ui(n)), i || (t = ut({ src: t, async: !0, type: "module" }, e), (e = Pe.get(n)) && Xc(t, e), i = l.createElement("script"), ie(i), ge(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function fg(t, e, l, a) {
    var n = (n = Ce.current) ? Ci(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Cn(l.href), e = Wa(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Cn(l.href);
          var i = Wa(
            n
          ).hoistableStyles, s = i.get(t);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, s), (i = n.querySelector(
            Di(t)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Pe.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Pe.set(t, i)), km(
            n,
            t,
            i,
            s.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return s;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = Dn(l), e = Wa(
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
  function Cn(t) {
    return 'href="' + Xe(t) + '"';
  }
  function Di(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function hg(t) {
    return ut({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function km(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[$i] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[$i] = !0, e.onload = e.onerror = zr.bind(null, e), ge(e, "link", l), ie(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Dn(t) {
    return '[src="' + Xe(t) + '"]';
  }
  function Ui(t) {
    return "script[async]" + t;
  }
  function gg(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Xe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ie(a), a;
          var n = ut({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ie(a), ge(a, "style", n), os(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = Cn(l.href);
          var i = t.querySelector(
            Di(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ie(i), i;
          a = hg(l), (n = Pe.get(n)) && Zc(a, n), i = (t.ownerDocument || t).createElement("link"), ie(i);
          var s = i;
          return s._p = new Promise(function(c, p) {
            s.onload = c, s.onerror = p;
          }), ge(i, "link", a), e.state.loading |= 4, os(i, l.precedence, t), e.instance = i;
        case "script":
          return i = Dn(l.src), (n = t.querySelector(
            Ui(i)
          )) ? (e.instance = n, ie(n), n) : (a = l, (n = Pe.get(i)) && (a = ut({}, l), Xc(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ie(n), ge(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, os(a, l.precedence, t));
    return e.instance;
  }
  function os(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var c = a[s];
      if (c.dataset.precedence === e) i = c;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Zc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Xc(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var cs = null;
  function pg(t, e, l) {
    if (cs === null) {
      var a = /* @__PURE__ */ new Map(), n = cs = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = cs, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Wn] || i[ce] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(e) || "";
        s = t + s;
        var c = a.get(s);
        c ? c.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Qc(t, e, l) {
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
  function mg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function xg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function yg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function bg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += yg(e), t.suspenseyImages.push(e)), t = qm.bind(t), e.decode().then(t, t));
  }
  function Gm(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Cn(a.href), i = e.querySelector(
          Di(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Hi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ie(i);
          return;
        }
        i = e.ownerDocument || e, a = hg(a), (n = Pe.get(n)) && Zc(a, n), i = i.createElement("link"), ie(i);
        var s = i;
        s._p = new Promise(function(c, p) {
          s.onload = c, s.onerror = p;
        }), ge(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Hi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var rs = 0;
  function Ym(t, e) {
    return t.stylesheets && t.count === 0 && fs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && fs(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && rs === 0 && (rs = 62500 * im());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && fs(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > rs ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function vg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) fs(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Hi() {
    this.count--, vg(this);
  }
  function qm() {
    this.imgCount--, vg(this);
  }
  var ds = null;
  function fs(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, ds = /* @__PURE__ */ new Map(), e.forEach(Vm, t), ds = null, Hi.call(t));
  }
  function Vm(t, e) {
    if (!(e.state.loading & 4)) {
      var l = ds.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), ds.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = e.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = Hi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Un = {
    $$typeof: Vt,
    Provider: null,
    Consumer: null,
    _currentValue: It,
    _currentValue2: It,
    _threadCount: 0
  };
  function Zm(t, e, l, a, n, i, s, c, p) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ws(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ws(0), this.hiddenUpdates = ws(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jg(t, e, l, a, n, i, s, c, p, T, C, k) {
    return t = new Zm(
      t,
      e,
      l,
      s,
      p,
      T,
      C,
      k,
      c
    ), e = 1, i === !0 && (e |= 24), i = Ne(3, null, null, e), t.current = i, i.stateNode = t, e = uo(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, ro(i), t;
  }
  function Sg(t) {
    return t ? (t = un, t) : un;
  }
  function zg(t, e, l, a, n, i) {
    n = Sg(n), a.context === null ? a.context = n : a.pendingContext = n, a = Kl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Jl(t, a, e), l !== null && (Oe(l, t, e), fi(l, t, e));
  }
  function Eg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Kc(t, e) {
    Eg(t, e), (t = t.alternate) && Eg(t, e);
  }
  function wg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = va(t, 67108864);
      e !== null && Oe(e, t, 67108864), Kc(t, 67108864);
    }
  }
  function Tg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ye();
      e = Ts(e);
      var l = va(t, e);
      l !== null && Oe(l, t, e), Kc(t, e);
    }
  }
  var Hn = !0;
  function Xm(t, e, l, a) {
    var n = Z.T;
    Z.T = null;
    var i = I.p;
    try {
      I.p = 2, Jc(t, e, l, a);
    } finally {
      I.p = i, Z.T = n;
    }
  }
  function Qm(t, e, l, a) {
    var n = Z.T;
    Z.T = null;
    var i = I.p;
    try {
      I.p = 8, Jc(t, e, l, a);
    } finally {
      I.p = i, Z.T = n;
    }
  }
  function Jc(t, e, l, a) {
    if (Hn) {
      var n = Wc(a);
      if (n === null)
        Mc(
          t,
          e,
          a,
          hs,
          l
        ), Ag(t, a);
      else if (Jm(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Ag(t, a), e & 4 && -1 < Km.indexOf(t)) {
        for (; n !== null; ) {
          var i = Ja(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = pa(i.pendingLanes);
                  if (s !== 0) {
                    var c = i;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var p = 1 << 31 - Ue(s);
                      c.entanglements[1] |= p, s &= ~p;
                    }
                    bl(i), (At & 6) === 0 && (Fu = ye() + 500, Ai(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = va(i, 2), c !== null && Oe(c, i, 2), es(), Kc(i, 2);
            }
          if (i = Wc(a), i === null && Mc(
            t,
            e,
            a,
            hs,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        Mc(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Wc(t) {
    return t = Ds(t), Ic(t);
  }
  var hs = null;
  function Ic(t) {
    if (hs = null, t = ma(t), t !== null) {
      var e = m(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = w(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = j(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return hs = t, null;
  }
  function Ng(t) {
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
        switch (d()) {
          case v:
            return 2;
          case M:
            return 8;
          case V:
          case nt:
            return 32;
          case Et:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var $c = !1, ua = null, sa = null, oa = null, Ri = /* @__PURE__ */ new Map(), Li = /* @__PURE__ */ new Map(), ca = [], Km = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ag(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ua = null;
        break;
      case "dragenter":
      case "dragleave":
        sa = null;
        break;
      case "mouseover":
      case "mouseout":
        oa = null;
        break;
      case "pointerover":
      case "pointerout":
        Ri.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Li.delete(e.pointerId);
    }
  }
  function ki(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = Ja(e), e !== null && wg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Jm(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ua = ki(
          ua,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return sa = ki(
          sa,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return oa = ki(
          oa,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return Ri.set(
          i,
          ki(
            Ri.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, Li.set(
          i,
          ki(
            Li.get(i) || null,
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
  function Mg(t) {
    var e = ma(t.target);
    if (e !== null) {
      var l = m(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = w(l), e !== null) {
            t.blockedOn = e, vr(t.priority, function() {
              Tg(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = j(l), e !== null) {
            t.blockedOn = e, vr(t.priority, function() {
              Tg(l);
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
  function gs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Wc(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Cs = a, l.target.dispatchEvent(a), Cs = null;
      } else
        return e = Ja(l), e !== null && wg(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function _g(t, e, l) {
    gs(t) && l.delete(e);
  }
  function Wm() {
    $c = !1, ua !== null && gs(ua) && (ua = null), sa !== null && gs(sa) && (sa = null), oa !== null && gs(oa) && (oa = null), Ri.forEach(_g), Li.forEach(_g);
  }
  function ps(t, e) {
    t.blockedOn === e && (t.blockedOn = null, $c || ($c = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      Wm
    )));
  }
  var ms = null;
  function Og(t) {
    ms !== t && (ms = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        ms === t && (ms = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Ic(a || l) === null)
              continue;
            break;
          }
          var i = Ja(l);
          i !== null && (t.splice(e, 3), e -= 3, Co(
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
  function Rn(t) {
    function e(p) {
      return ps(p, t);
    }
    ua !== null && ps(ua, t), sa !== null && ps(sa, t), oa !== null && ps(oa, t), Ri.forEach(e), Li.forEach(e);
    for (var l = 0; l < ca.length; l++) {
      var a = ca[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ca.length && (l = ca[0], l.blockedOn === null); )
      Mg(l), l.blockedOn === null && ca.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[Te] || null;
        if (typeof i == "function")
          s || Og(l);
        else if (s) {
          var c = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[Te] || null)
              c = s.formAction;
            else if (Ic(n) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), Og(l);
        }
      }
  }
  function Cg() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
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
  function Fc(t) {
    this._internalRoot = t;
  }
  xs.prototype.render = Fc.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Ye();
    zg(l, a, t, e, null, null);
  }, xs.prototype.unmount = Fc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      zg(t.current, 2, null, t, null, null), es(), e[Ka] = null;
    }
  };
  function xs(t) {
    this._internalRoot = t;
  }
  xs.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = br();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ca.length && e !== 0 && e < ca[l].priority; l++) ;
      ca.splice(l, 0, t), l === 0 && Mg(t);
    }
  };
  var Dg = g.version;
  if (Dg !== "19.3.1")
    throw Error(
      r(
        527,
        Dg,
        "19.3.1"
      )
    );
  I.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = G(e), t = t !== null ? U(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Im = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ys = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ys.isDisabled && ys.supportsFiber)
      try {
        Qn = ys.inject(
          Im
        ), De = ys;
      } catch {
      }
  }
  return Gi.createRoot = function(t, e) {
    if (!h(t)) throw Error(r(299));
    var l = !1, a = "", n = Sf, i = zf, s = Ef;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = jg(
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
      s,
      Cg
    ), t[Ka] = e.current, Ac(t), new Fc(e);
  }, Gi.hydrateRoot = function(t, e, l) {
    if (!h(t)) throw Error(r(299));
    var a = !1, n = "", i = Sf, s = zf, c = Ef, p = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), e = jg(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      p,
      i,
      s,
      c,
      Cg
    ), e.context = Sg(null), l = e.current, a = Ye(), a = Ts(a), n = Kl(a), n.callback = null, Jl(l, n, a), l = a, e.current.lanes = l, Jn(e, l), bl(e), t[Ka] = e.current, Ac(t), new xs(e);
  }, Gi.version = "19.3.1", Gi;
}
var Vg;
function c0() {
  if (Vg) return er.exports;
  Vg = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (g) {
        console.error(g);
      }
  }
  return o(), er.exports = o0(), er.exports;
}
var r0 = c0();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d0 = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Pg = (...o) => o.filter((g, y, r) => !!g && g.trim() !== "" && r.indexOf(g) === y).join(" ").trim();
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
const h0 = Bt.forwardRef(
  ({
    color: o = "currentColor",
    size: g = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: r,
    className: h = "",
    children: m,
    iconNode: w,
    ...j
  }, N) => Bt.createElement(
    "svg",
    {
      ref: N,
      ...f0,
      width: g,
      height: g,
      stroke: o,
      strokeWidth: r ? Number(y) * 24 / Number(g) : y,
      className: Pg("lucide", h),
      ...j
    },
    [
      ...w.map(([G, U]) => Bt.createElement(G, U)),
      ...Array.isArray(m) ? m : [m]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = (o, g) => {
  const y = Bt.forwardRef(
    ({ className: r, ...h }, m) => Bt.createElement(h0, {
      ref: m,
      iconNode: g,
      className: Pg(`lucide-${d0(o)}`, r),
      ...h
    })
  );
  return y.displayName = `${o}`, y;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g0 = Ee("Activity", [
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
const p0 = Ee("BatteryCharging", [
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
const m0 = Ee("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = Ee("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x0 = Ee("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zg = Ee("GitBranch", [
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
const y0 = Ee("House", [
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
const b0 = Ee("LayoutGrid", [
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
const v0 = Ee("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j0 = Ee("Pencil", [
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
const S0 = Ee("Sun", [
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
const e1 = Ee("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z0 = Ee("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l1 = Ee("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fr = Ee("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), js = (o, g) => {
  var r, h;
  const y = (r = o == null ? void 0 : o.states) == null ? void 0 : r[g];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((h = y.attributes) != null && h.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function E0({ data: o, unit: g }) {
  const y = o.map((U) => ({ t: Date.parse(U.last_changed || U.last_updated || ""), v: Number(U.state) })).filter((U) => Number.isFinite(U.t) && Number.isFinite(U.v));
  if (y.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let r = Math.min(...y.map((U) => U.v)), h = Math.max(...y.map((U) => U.v));
  r === h && (r -= 1, h += 1);
  const m = y[0].t, w = y[y.length - 1].t, j = (U) => 34 + (U - m) / Math.max(1, w - m) * 462, N = (U) => 162 - (U - r) / (h - r) * 139, G = y.map((U) => `${j(U.t)},${N(U.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((U) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + U * 46.3, x2: "496", y2: 23 + U * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + U * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (h - (h - r) * U / 3).toFixed(1) })
    ] }, U)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${G} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(m).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(w).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: g })
  ] }) });
}
function w0({ sensor: o, hass: g, onClose: y }) {
  var Q, dt, bt, P;
  const [r, h] = Ut.useState(24), [m, w] = Ut.useState([]), [j, N] = Ut.useState(!1), [G, U] = Ut.useState(""), S = (Q = g == null ? void 0 : g.states) == null ? void 0 : Q[o.entityId], R = ((dt = S == null ? void 0 : S.attributes) == null ? void 0 : dt.unit_of_measurement) || "";
  return Ut.useEffect(() => {
    let it = !1;
    return (async () => {
      if (w([]), U(""), !o.entityId) {
        U("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(g != null && g.callApi)) {
        U("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      N(!0);
      try {
        const vt = /* @__PURE__ */ new Date(), qt = new Date(vt.getTime() - r * 36e5), Ht = "history/period/" + encodeURIComponent(qt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(vt.toISOString()) + "&minimal_response&no_attributes", Tt = await g.callApi("GET", Ht);
        it || w(Array.isArray(Tt == null ? void 0 : Tt[0]) ? Tt[0] : []);
      } catch (vt) {
        it || U("Historie konnte nicht geladen werden: " + (vt instanceof Error ? vt.message : "HA Recorder prüfen"));
      } finally {
        it || N(!1);
      }
    })(), () => {
      it = !0;
    };
  }, [o.entityId, r, g == null ? void 0 : g.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (it) => {
    it.target === it.currentTarget && y();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((bt = S == null ? void 0 : S.attributes) == null ? void 0 : bt.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(l1, { size: 19 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ u.jsx("strong", { children: js(g, o.entityId) })
      ] }),
      /* @__PURE__ */ u.jsx(x0, { size: 33 })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(g0, { size: 14 }),
        " ",
        ((P = S == null ? void 0 : S.attributes) == null ? void 0 : P.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(t1, { size: 14 }),
        " ",
        S != null && S.last_changed ? new Date(S.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(z0, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((it) => /* @__PURE__ */ u.jsx("button", { type: "button", className: r === it ? "active" : "", onClick: () => h(it), children: it === 168 ? "7 Tage" : it + " h" }, it)) })
    ] }),
    j ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : G ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: G }) : /* @__PURE__ */ u.jsx(E0, { data: m, unit: R }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const da = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, kn = (o, g, y) => o + (g - o) * y, bs = (o, g) => {
  const y = { x: kn(da.tl.x, da.tr.x, o), y: kn(da.tl.y, da.tr.y, o) }, r = { x: kn(da.bl.x, da.br.x, o), y: kn(da.bl.y, da.br.y, o) };
  return { x: kn(y.x, r.x, g), y: kn(y.y, r.y, g) };
}, Xg = (o) => o.map((g) => g.x.toFixed(2) + "," + g.y.toFixed(2)).join(" "), Qg = (o) => Math.max(0, Math.min(1, o));
function sl({ x: o, y: g, w: y = 20, h: r = 28, side: h = !1, lit: m = !0 }) {
  const w = h ? [[o, g], [o + y, g - 8], [o + y, g + r - 8], [o, g + r]] : [[o, g], [o + y, g + 5], [o + y, g + r + 5], [o, g + r]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: w.map((j) => j.join(",")).join(" "), fill: m ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: w.map((j) => j.join(",")).join(" "), fill: "#f3bd75", opacity: m ? ".15" : "0" }),
    h ? /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${g - 4}v${r}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${g + 2}v${r}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: h ? `M${o + 2} ${g + r - 2}l${y - 4} -7` : `M${o + 2} ${g + r - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function T0({ a: o }) {
  const g = o.cols || 4, y = o.rows || 2, r = Qg(o.x / 100) * 0.7 + 0.08, h = Qg(o.y / 100) * 0.55 + 0.09, m = Math.min(g * 0.044, 0.96 - r), w = Math.min(y * 0.1, 0.97 - h), j = (G, U, S, R) => [bs(G, U), bs(G + S, U), bs(G + S, U + R), bs(G, U + R)], N = j(r, h, m, w);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: Xg(N), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: g * y }, (G, U) => {
      const S = U % g, R = Math.floor(U / g), Q = j(r + S * m / g, h + R * w / y, m / g, w / y);
      return /* @__PURE__ */ u.jsx("polygon", { points: Xg(Q), fill: (R + S) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, U);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${N[0].x} ${N[0].y}L${N[1].x} ${N[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function N0({ device: o }) {
  const y = (o.houseAddons || []).filter((R) => R.enabled !== !1).filter((R) => R.kind === "pv"), r = "es-house-" + o.id.replace(/[^\w-]/g, ""), [h, m] = Ut.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Ut.useEffect(() => {
    const R = window.setInterval(() => m((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(R);
  }, []);
  const w = o.houseImages, j = (w == null ? void 0 : w.mode) || "auto", N = (w == null ? void 0 : w.nightFrom) ?? 19, G = (w == null ? void 0 : w.dayFrom) ?? 7, U = N > G ? h >= N || h < G : h >= N && h < G, S = j === "day" ? (w == null ? void 0 : w.day) || (w == null ? void 0 : w.night) : j === "night" || U ? (w == null ? void 0 : w.night) || (w == null ? void 0 : w.day) : (w == null ? void 0 : w.day) || (w == null ? void 0 : w.night);
  return S ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: r + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: r + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + r + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: S, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + r + "-mask)" })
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
    Array.from({ length: 10 }, (R, Q) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + Q * 5.7}L245 ${194 + Q * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, Q)),
    Array.from({ length: 8 }, (R, Q) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + Q * 7.1}L348 ${147 + Q * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, Q)),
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
      /* @__PURE__ */ u.jsx(sl, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ u.jsx(sl, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx(sl, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ u.jsx(sl, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ u.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx(sl, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ u.jsx(sl, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ u.jsx(sl, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx(sl, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ u.jsx(sl, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(sl, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(sl, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ u.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    y.map((R) => /* @__PURE__ */ u.jsx(T0, { a: R }, R.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function Ss({ device: o }) {
  const { width: g, height: y, type: r } = o, h = g / 2, m = Math.min(y * 0.45, 85);
  if (r === "schichtspeicher" || r === "warmwasserspeicher") return null;
  if (r === "wohnhaus") return /* @__PURE__ */ u.jsx(N0, { device: o });
  if (r === "gebaude")
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: g - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ u.jsxs("g", { transform: `scale(${g / 360} ${y / 290})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ u.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ u.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: o.name }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (r === "pv_anlage" || r === "solarthermie")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h - 47},${m - 38})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ u.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (r === "windkraftanlage")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h},${m - 7})`, children: [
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
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h},${m})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (j, N) => /* @__PURE__ */ u.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${N * 45} 18 21)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (r === "batteriespeicher" || r === "wechselrichter" || r === "stromzaehler" || r === "wallbox")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h - 35},${m - 35})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ u.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ u.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ u.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (r === "waermepumpe")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h - 47},${m - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ u.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ u.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (j, N) => /* @__PURE__ */ u.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${N * 72} 35 42)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(r)) {
    const j = r === "holzvergaser" ? "#e58b52" : r === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h - 43},${m - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ u.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ u.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ u.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: j }),
      /* @__PURE__ */ u.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(r) ? /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h},${m - 5}) scale(${r === "pumpe" ? 0.7 : 0.78})`, children: [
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
  ] }) : /* @__PURE__ */ u.jsxs("g", { transform: `translate(${h},${m - 3})`, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ u.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
function A0({ addon: o }) {
  const g = "#8fa9b3", y = "#253b4c", r = "#637d89", h = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: y, stroke: g, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: r }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: h }),
    /* @__PURE__ */ u.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: r, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (m, w) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${w * 72} -4 0)` }, w)),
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
    Array.from({ length: 3 }, (m, w) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + w * 8} -18L${1 + w * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, w))
  ] });
}
const M0 = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], _0 = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], O0 = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], C0 = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], D0 = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), ka = [
  ["heat", M0],
  ["hydraulic", _0],
  ["electric", O0],
  ["general", C0]
].flatMap(([o, g]) => g.map((y) => ({
  id: y === "Gruppe" ? "gebaude" : D0(y),
  label: y,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
}))), a1 = { version: 1, name: "Meine Energieanlage", devices: [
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
  const g = o;
  if (g.version !== 1 || typeof g.name != "string" || !Array.isArray(g.devices) || !Array.isArray(g.pipes) || g.devices.length > 1e3 || g.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const y = /* @__PURE__ */ new Set();
  for (const r of g.devices) {
    if (!r || typeof r.id != "string" || y.has(r.id) || !ka.some((h) => h.id === r.type) || typeof r.name != "string" || typeof r.x != "number" || typeof r.y != "number" || !Number.isFinite(r.x) || !Number.isFinite(r.y)) throw Error("Ungültiges Gerät");
    y.add(r.id);
  }
  for (const r of g.pipes) if (!r || !y.has(r.source) || !y.has(r.target) || r.source === r.target || !["thermal", "electric"].includes(r.kind) || r.lineType !== void 0 && !["supply", "return", "electric"].includes(r.lineType) || r.bendX !== void 0 && (!Number.isFinite(r.bendX) || typeof r.bendX != "number")) throw Error("Ungültige Leitung");
  return g;
}
const hr = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function H0(o) {
  if (o === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const g = ka.find((h) => h.id === o);
  if (!g) return [];
  const y = g.kind === "electric", r = g.kind === "heat" || g.kind === "hydraulic";
  return y ? [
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
function n1(o, g = 120, y = 100, r) {
  const h = ka.find((N) => N.id === o);
  if (!h) throw Error("Unbekannter Komponententyp");
  const m = o === "schichtspeicher" || o === "warmwasserspeicher", w = o === "gebaude", j = o === "wohnhaus";
  return {
    id: hr(),
    type: o,
    name: r || h.label,
    x: g,
    y,
    width: j ? 440 : w ? 360 : m ? 118 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: j ? 315 : w ? 290 : m ? 190 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: H0(o),
    temperatures: m ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: j ? [] : void 0,
    houseImages: j ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: m ? 1e3 : void 0
  };
}
function zs(o, g, y) {
  var r;
  return (r = o.devices.find((h) => h.id === g)) == null ? void 0 : r.ports.find((h) => h.id === y);
}
function Ba(o, g) {
  const y = Math.max(0, Math.min(100, g.height)) / 100;
  return g.side === "top" ? { x: o.x + o.width * y, y: o.y } : g.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (g.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function i1(o, g) {
  return o.medium !== g.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || g.role === "neutral" ? !0 : o.role === g.role : !0;
}
function Kg(o, g, y, r, h) {
  if (g === r) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const m = zs(o, g, y), w = zs(o, r, h);
  if (!m || !w || !i1(m, w)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const j = o.devices.find((R) => R.id === g), N = o.devices.find((R) => R.id === r), G = Ba(j, m), U = Ba(N, w), S = (G.x + U.x) / 2;
  return {
    id: hr(),
    fromId: g,
    fromPort: y,
    toId: r,
    toPort: h,
    medium: m.medium,
    role: m.medium === "electric" ? "neutral" : m.role === "neutral" ? w.role : m.role,
    width: 4,
    waypoints: [{ x: S, y: G.y }, { x: S, y: U.y }],
    sensors: []
  };
}
function R0(o) {
  return { ...o, sensors: [...o.sensors, { id: hr(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function L0(o) {
  const g = o.devices.map((h) => {
    var w;
    const m = n1(h.type, h.x, h.y, h.name);
    return m.id = h.id, m.entityId = (w = h.bindings) == null ? void 0 : w.primary, h.id === "central" && (m.volumeLiters = 1500), (h.id === "house" || h.id === "eduard") && (m.volumeLiters = 1e3), m;
  }), y = { schema: 2, name: o.name, devices: g, lines: [] }, r = (h) => g.find((m) => m.id === h);
  for (const h of o.pipes) {
    const m = r(h.source), w = r(h.target);
    if (!m || !w) continue;
    const j = h.kind === "electric" ? "electric" : "thermal", N = m.ports.find((S) => S.medium === j && S.role !== "return" && S.side === "right") || m.ports.find((S) => S.medium === j && S.role !== "return") || m.ports[0], G = w.ports.find((S) => S.medium === j && S.role === (N == null ? void 0 : N.role) && S.side === "left") || w.ports.find((S) => S.medium === j && S.role === (N == null ? void 0 : N.role)) || w.ports.find((S) => S.medium === j) || w.ports[0];
    if (!N || !G) continue;
    const U = {
      id: h.id,
      fromId: m.id,
      fromPort: N.id,
      toId: w.id,
      toPort: G.id,
      medium: j,
      role: j === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(U);
  }
  return y;
}
const cr = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, me = (o) => typeof o == "number" && Number.isFinite(o);
function qi(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const g = o;
  if (g.schema !== 2 || typeof g.name != "string" || !Array.isArray(g.devices) || !Array.isArray(g.lines) || g.devices.length > 400 || g.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const h of g.devices) {
    if (!h || typeof h.id != "string" || y.has(h.id) || !ka.some((j) => j.id === h.type) || typeof h.name != "string" || !me(h.x) || !me(h.y) || !me(h.width) || !me(h.height) || h.width < 60 || h.height < 60 || h.width > 1e3 || h.height > 1e3 || !Array.isArray(h.ports) || !Array.isArray(h.temperatures) || h.ports.length > 30 || h.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(h.id), h.parentId !== void 0 && typeof h.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (h.views !== void 0 && (!Array.isArray(h.views) || h.views.some((j) => !["overview", "electric", "heat"].includes(j)))) throw Error("Ungültige Seitenzuordnung");
    if (h.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(h.display)) throw Error("Ungültige Sensor-Darstellung");
    if (h.showStatus !== void 0 && typeof h.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (h.houseImages !== void 0) {
      const j = h.houseImages;
      if (h.type !== "wohnhaus" || typeof j != "object" || j === null || j.day !== void 0 && (typeof j.day != "string" || !j.day.startsWith("data:image/") || j.day.length > 9e5) || j.night !== void 0 && (typeof j.night != "string" || !j.night.startsWith("data:image/") || j.night.length > 9e5) || j.mode !== void 0 && !["auto", "day", "night"].includes(j.mode) || j.dayFrom !== void 0 && (!Number.isInteger(j.dayFrom) || j.dayFrom < 0 || j.dayFrom > 23) || j.nightFrom !== void 0 && (!Number.isInteger(j.nightFrom) || j.nightFrom < 0 || j.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (h.houseAddons !== void 0) {
      if (h.type !== "wohnhaus" || !Array.isArray(h.houseAddons) || h.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const j = /* @__PURE__ */ new Set();
      for (const N of h.houseAddons) {
        if (!N || typeof N.id != "string" || j.has(N.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(N.kind) || typeof N.label != "string" || !me(N.x) || !me(N.y) || N.x < 0 || N.x > 100 || N.y < 0 || N.y > 100 || N.cols !== void 0 && (!Number.isInteger(N.cols) || N.cols < 1 || N.cols > 12) || N.rows !== void 0 && (!Number.isInteger(N.rows) || N.rows < 1 || N.rows > 8) || N.entityId !== void 0 && typeof N.entityId != "string" || N.enabled !== void 0 && typeof N.enabled != "boolean" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display) || N.size !== void 0 && (!me(N.size) || N.size < 0.5 || N.size > 3))
          throw Error("Ungültiges Gebäudeelement");
        j.add(N.id);
      }
    }
    const m = /* @__PURE__ */ new Set();
    for (const j of h.ports) {
      if (!j || typeof j.id != "string" || m.has(j.id) || !me(j.height) || j.height < 0 || j.height > 100 || !["left", "right", "top", "bottom"].includes(j.side) || !["thermal", "electric"].includes(j.medium) || !["supply", "return", "neutral"].includes(j.role) || typeof j.label != "string") throw Error("Ungültiger Anschluss");
      m.add(j.id);
    }
    const w = /* @__PURE__ */ new Set();
    for (const j of h.temperatures) {
      if (!j || typeof j.id != "string" || w.has(j.id) || !me(j.height) || j.height < 0 || j.height > 100 || typeof j.entityId != "string" || typeof j.label != "string" || j.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(j.display)) throw Error("Ungültiger Temperatursensor");
      w.add(j.id);
    }
  }
  if (g.freeLines !== void 0) {
    if (!Array.isArray(g.freeLines) || g.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const h = /* @__PURE__ */ new Set();
    for (const m of g.freeLines) {
      if (!m || typeof m.id != "string" || h.has(m.id) || typeof m.name != "string" || !Array.isArray(m.points) || m.points.length < 2 || m.points.length > 40 || m.points.some((w) => !me(w == null ? void 0 : w.x) || !me(w == null ? void 0 : w.y)) || typeof m.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(m.color) || !me(m.width) || m.width < 1 || m.width > 24 || m.glow !== void 0 && typeof m.glow != "boolean") throw Error("Ungültige freie Leitung");
      h.add(m.id);
    }
  }
  if (g.sidebar !== void 0) {
    const h = g.sidebar;
    if (!h || !me(h.width) || h.width < 140 || h.width > 450 || !Array.isArray(h.widgets) || h.widgets.length > 40 || h.showAuto !== void 0 && typeof h.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const m = /* @__PURE__ */ new Set();
    for (const w of h.widgets) {
      if (!w || typeof w.id != "string" || m.has(w.id) || !["device", "sensor", "text", "clock"].includes(w.kind) || typeof w.title != "string" || w.title.length > 100 || w.deviceId !== void 0 && typeof w.deviceId != "string" || w.entityId !== void 0 && typeof w.entityId != "string" || w.text !== void 0 && (typeof w.text != "string" || w.text.length > 400) || w.enabled !== void 0 && typeof w.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      m.add(w.id);
    }
  }
  for (const h of g.devices)
    if (h.parentId) {
      const m = g.devices.find((w) => w.id === h.parentId);
      if (!m || m.type !== "gebaude" || m.id === h.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const r = /* @__PURE__ */ new Set();
  for (const h of g.lines) {
    const m = zs(g, h == null ? void 0 : h.fromId, h == null ? void 0 : h.fromPort), w = zs(g, h == null ? void 0 : h.toId, h == null ? void 0 : h.toPort);
    if (!h || typeof h.id != "string" || r.has(h.id) || h.fromId === h.toId || !m || !w || !i1(m, w) || !["thermal", "electric"].includes(h.medium) || h.medium !== m.medium || !["supply", "return", "neutral"].includes(h.role) || !me(h.width) || h.width < 1 || h.width > 24 || !Array.isArray(h.waypoints) || h.waypoints.length > 40 || !Array.isArray(h.sensors) || h.sensors.length > 20) throw Error("Ungültige Leitung");
    r.add(h.id);
    for (const j of h.waypoints) if (!me(j == null ? void 0 : j.x) || !me(j == null ? void 0 : j.y)) throw Error("Ungültiger Wegpunkt");
    for (const j of h.sensors) if (!j || typeof j.id != "string" || !me(j.position) || j.position < 0 || j.position > 1 || typeof j.entityId != "string" || typeof j.label != "string" || j.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(j.display)) throw Error("Ungültiger Leitungssensor");
  }
  return g;
}
function Jg(o, g) {
  const y = o.devices.find((G) => G.id === g.fromId), r = o.devices.find((G) => G.id === g.toId), h = y == null ? void 0 : y.ports.find((G) => G.id === g.fromPort), m = r == null ? void 0 : r.ports.find((G) => G.id === g.toPort);
  if (!y || !r || !h || !m) return [];
  const w = Ba(y, h), j = Ba(r, m);
  if (g.waypoints.length) return [w, ...g.waypoints, j];
  const N = (w.x + j.x) / 2;
  return [w, { x: N, y: w.y }, { x: N, y: j.y }, j];
}
function k0(o, g) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((m, w) => Math.hypot(m.x - o[w].x, m.y - o[w].y)), r = y.reduce((m, w) => m + w, 0);
  if (r < 1e-3) return o[0];
  let h = r * Math.max(0, Math.min(1, g));
  for (let m = 0; m < y.length; m++) {
    if (h <= y[m]) {
      const w = y[m] ? h / y[m] : 0;
      return { x: o[m].x + (o[m + 1].x - o[m].x) * w, y: o[m].y + (o[m + 1].y - o[m].y) * w };
    }
    h -= y[m];
  }
  return o[o.length - 1];
}
function qn(o, g) {
  var h;
  const y = g ? (h = o == null ? void 0 : o[g]) == null ? void 0 : h.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const r = Number(y);
  return Number.isFinite(r) ? r : null;
}
function fa(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Yi({ entityId: o, label: g, display: y = "value", hass: r, onOpen: h, insideTank: m = !1 }) {
  var Q, dt, bt;
  const [w, j] = Ut.useState([]);
  if (Ut.useEffect(() => {
    const P = r == null ? void 0 : r.callApi;
    if (y !== "chart" || !o || !P) return;
    let it = !1;
    return (async () => {
      try {
        const vt = /* @__PURE__ */ new Date(), qt = new Date(vt.getTime() - 6 * 36e5), Ht = "history/period/" + encodeURIComponent(qt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(vt.toISOString()) + "&minimal_response&no_attributes", Tt = await P("GET", Ht), ut = ((Tt == null ? void 0 : Tt[0]) || []).map((ot) => Number(ot.state)).filter(Number.isFinite);
        it || j(ut.filter((ot, Lt) => Lt % Math.max(1, Math.floor(ut.length / 30)) === 0).slice(-32));
      } catch {
        it || j([]);
      }
    })(), () => {
      it = !0;
    };
  }, [y, o, r == null ? void 0 : r.callApi]), y === "hidden") return null;
  const N = (Q = r == null ? void 0 : r.states) == null ? void 0 : Q[o], G = N && !["unknown", "unavailable"].includes(N.state) ? N.state + (((dt = N.attributes) == null ? void 0 : dt.unit_of_measurement) || "") : "–", U = qn(r == null ? void 0 : r.states, o), S = U === null ? "#9fb5c7" : fa(U), R = g || ((bt = N == null ? void 0 : N.attributes) == null ? void 0 : bt.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("circle", { r: m ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: m ? 3 : 5, fill: S })
  ] });
  if (y === "chart") {
    const P = w.length ? Math.min(...w) : 0, it = w.length ? Math.max(...w) : 1, yt = w.map((vt, qt) => `${-39 + (w.length === 1 ? 0 : qt / (w.length - 1)) * 78},${-1 - (vt - P) / (it - P || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (vt) => {
      vt.stopPropagation(), h == null || h();
    }, role: h ? "button" : void 0, "aria-label": R, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      yt && /* @__PURE__ */ u.jsx("polyline", { points: yt, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: G })
    ] });
  }
  return m ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: G })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: S }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: G }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: R.length > 14 ? R.slice(0, 13) + "…" : R })
  ] });
}
const Bn = 1100, Gn = 710, ol = (o, g, y) => Math.max(g, Math.min(y, o));
function B0({ device: o, index: g, states: y, hass: r, onOpenSensor: h }) {
  const m = "es-gradient-" + g, w = o.temperatures.map((G) => ({ height: G.height, value: qn(y, G.entityId), id: G.id, label: G.label })).sort((G, U) => G.height - U.height), j = w.filter((G) => G.value !== null), N = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: m, x1: "0", x2: "0", y1: "0", y2: "1", children: j.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : j.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: fa(j[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: fa(j[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        j[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: fa(j[0].value) }),
        j.map((G) => /* @__PURE__ */ u.jsx("stop", { offset: G.height + "%", stopColor: fa(G.value) }, G.id)),
        j[j.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: fa(j[j.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + g, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: N, rx: "9", fill: "url(#es-steel-" + g + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: N - 8, rx: "4", fill: "url(#" + m + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + N, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    w.map((G) => {
      var U, S;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + G.height / 100 * (N - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: ((U = o.temperatures.find((R) => R.id === G.id)) == null ? void 0 : U.entityId) || "", label: G.label, display: ((S = o.temperatures.find((R) => R.id === G.id)) == null ? void 0 : S.display) || "value", hass: r, insideTank: !0, onOpen: () => {
          var R;
          return h == null ? void 0 : h({ entityId: ((R = o.temperatures.find((Q) => Q.id === G.id)) == null ? void 0 : R.entityId) || "", label: o.name + " · " + G.label });
        } }) })
      ] }, G.id);
    })
  ] });
}
function G0({ device: o, states: g, index: y, hass: r, onOpenSensor: h, editing: m = !1 }) {
  var G, U, S, R, Q, dt, bt;
  const w = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", j = o.type === "gebaude" || o.type === "wohnhaus", N = qn(g, o.entityId || "");
  if (j && o.type === "gebaude") return /* @__PURE__ */ u.jsx(Ss, { device: o });
  if (j && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (G = o.houseImages) != null && G.day || (U = o.houseImages) != null && U.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(Ss, { device: { ...o, width: 370, height: 280 } }) }),
    m && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const P = o.entityId ? (S = g == null ? void 0 : g[o.entityId]) == null ? void 0 : S.state : void 0, it = P && !["unknown", "unavailable"].includes(P) ? P : "–", yt = N === null ? it || "–" : N.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: N === null ? "#9db4c5" : fa(N) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: yt }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { width: o.width, height: o.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    w ? /* @__PURE__ */ u.jsx(B0, { device: o, states: g, index: y, hass: r, onOpenSensor: h }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ u.jsx(Ss, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((Q = (R = r == null ? void 0 : r.states) == null ? void 0 : R[o.entityId || ""]) == null ? void 0 : Q.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((bt = (dt = r == null ? void 0 : r.states) == null ? void 0 : dt[o.entityId || ""]) == null ? void 0 : bt.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9})`, children: /* @__PURE__ */ u.jsx(Yi, { entityId: o.entityId, label: o.name, display: o.display, hass: r, onOpen: () => h == null ? void 0 : h({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function u1({
  plant: o,
  states: g,
  hass: y,
  onOpenSensor: r,
  onOpenDevice: h,
  editing: m = !1,
  selectedDevice: w,
  selectedLine: j,
  onPickDevice: N,
  onPickPort: G,
  onConnectPorts: U,
  portEditing: S = !1,
  onMovePort: R,
  onPickLine: Q,
  onPickLineSensor: dt,
  onMoveDevice: bt,
  onAssignParent: P,
  onResizeDevice: it,
  onMoveWaypoint: yt,
  onAddWaypoint: vt,
  onMoveHouseAddon: qt,
  onPickHouseAddon: Ht,
  onPickFreeLine: Tt,
  selectedFreeLine: ut,
  onMoveFreePoint: ot
}) {
  const Lt = Bt.useRef(null), W = Bt.useRef(null), [jt, ft] = Bt.useState(null), Wt = Ut.useMemo(() => {
    if (m || !o.devices.length) return `0 0 ${Bn} ${Gn}`;
    const B = [], b = [];
    for (const I of o.devices)
      B.push(I.x, I.x + I.width), b.push(I.y, I.y + I.height);
    for (const I of o.lines)
      for (const It of Jg(o, I))
        B.push(It.x), b.push(It.y);
    for (const I of o.freeLines || [])
      for (const It of I.points)
        B.push(It.x), b.push(It.y);
    if (!B.length) return `0 0 ${Bn} ${Gn}`;
    const f = Math.min(...B), O = Math.max(...B), H = Math.min(...b), D = Math.max(...b), X = Math.max(300, O - f), $ = Math.max(240, D - H), at = Math.max(45, X * 0.11), Z = Math.max(44, $ * 0.14);
    return `${f - at} ${H - Z} ${X + at * 2} ${$ + Z * 2}`;
  }, [m, o]);
  function ae(B) {
    var H;
    const b = (H = Lt.current) == null ? void 0 : H.getScreenCTM();
    if (!b || !Lt.current) return null;
    const f = Lt.current.createSVGPoint();
    f.x = B.clientX, f.y = B.clientY;
    const O = f.matrixTransform(b.inverse());
    return { x: O.x, y: O.y };
  }
  function Vt(B, b, f, O) {
    var $;
    if (!m) return;
    B.stopPropagation();
    const H = ae(B);
    if (!H) return;
    const D = o.devices.find((at) => at.id === b), X = o.lines.find((at) => at.id === b);
    f === "device" && (N == null || N(b)), W.current = {
      type: f,
      id: b,
      index: O,
      start: H,
      origin: f === "waypoint" ? (X == null ? void 0 : X.waypoints[O || 0]) || H : { x: (D == null ? void 0 : D.x) || 0, y: (D == null ? void 0 : D.y) || 0 },
      width: D == null ? void 0 : D.width,
      height: D == null ? void 0 : D.height
    }, ($ = Lt.current) == null || $.setPointerCapture(B.pointerId);
  }
  function Y(B, b, f) {
    var D, X;
    if (!m) return;
    const O = (D = b.houseAddons) == null ? void 0 : D.find(($) => $.id === f);
    if (!O) return;
    B.stopPropagation();
    const H = ae(B);
    H && (N == null || N(b.id), Ht == null || Ht(b.id, f), W.current = { type: "addon", id: b.id, addonId: f, start: H, origin: { x: O.x, y: O.y } }, (X = Lt.current) == null || X.setPointerCapture(B.pointerId));
  }
  function tt(B, b, f) {
    var D, X;
    if (!m) return;
    B.stopPropagation();
    const O = ae(B), H = (D = o.freeLines) == null ? void 0 : D.find(($) => $.id === b);
    !O || !H || (Tt == null || Tt(b), W.current = { type: "free-point", id: b, index: f, start: O, origin: H.points[f] }, (X = Lt.current) == null || X.setPointerCapture(B.pointerId));
  }
  function et(B, b, f) {
    var D;
    if (!m) return;
    B.stopPropagation();
    const O = ae(B);
    if (!O) return;
    const H = S && w === b.id;
    W.current = { type: H ? "port-adjust" : "port", id: b.id, portId: f.id, start: O, origin: O }, H || ft({ from: Ba(b, f), to: O }), (D = Lt.current) == null || D.setPointerCapture(B.pointerId);
  }
  function St(B, b) {
    const f = ae(B);
    let O = !1;
    if (f && b.portId)
      for (const H of o.devices) {
        for (const D of H.ports) {
          const X = Ba(H, D);
          if (H.id !== b.id && Math.hypot(f.x - X.x, f.y - X.y) < 19) {
            U == null || U(b.id, b.portId, H.id, D.id), O = !0;
            break;
          }
        }
        if (O) break;
      }
    !O && b.portId && Math.hypot(((f == null ? void 0 : f.x) || 0) - b.start.x, ((f == null ? void 0 : f.y) || 0) - b.start.y) < 14 && (G == null || G(b.id, b.portId)), ft(null);
  }
  function zt(B) {
    const b = W.current, f = ae(B);
    if (!b || !f) return;
    if (b.type === "port") {
      ft((D) => D ? { ...D, to: f } : null);
      return;
    }
    if (b.type === "port-adjust" && b.portId) {
      const D = o.devices.find((Z) => Z.id === b.id);
      if (!D) return;
      const X = [
        { side: "left", v: Math.abs(f.x - D.x) },
        { side: "right", v: Math.abs(f.x - (D.x + D.width)) },
        { side: "top", v: Math.abs(f.y - D.y) },
        { side: "bottom", v: Math.abs(f.y - (D.y + D.height)) }
      ];
      X.sort((Z, I) => Z.v - I.v);
      const $ = X[0].side, at = $ === "left" || $ === "right" ? (f.y - D.y) / D.height : (f.x - D.x) / D.width;
      R == null || R(D.id, b.portId, $, Math.round(ol(at * 100, 0, 100)));
      return;
    }
    const O = f.x - b.start.x, H = f.y - b.start.y;
    if (b.type === "addon" && b.addonId) {
      const D = o.devices.find((X) => X.id === b.id);
      D && (qt == null || qt(
        D.id,
        b.addonId,
        Math.round(ol(b.origin.x + O / D.width * 100, 0, 100)),
        Math.round(ol(b.origin.y + H / Math.max(1, D.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (b.type === "free-point" && b.index !== void 0) {
      ot == null || ot(b.id, b.index, { x: Math.round(ol(b.origin.x + O, 0, Bn)), y: Math.round(ol(b.origin.y + H, 0, Gn)) });
      return;
    }
    b.type === "device" && (bt == null || bt(b.id, ol(b.origin.x + O, 0, Bn - 60), ol(b.origin.y + H, 0, Gn - 60))), b.type === "resize" && (it == null || it(b.id, ol((b.width || 120) + O, 65, 850), ol((b.height || 130) + H, 70, 650))), b.type === "waypoint" && b.index !== void 0 && (yt == null || yt(b.id, b.index, { x: ol(b.origin.x + O, 0, Bn), y: ol(b.origin.y + H, 0, Gn) }));
  }
  function xe(B) {
    var b, f;
    if (((b = W.current) == null ? void 0 : b.type) === "port" && St(B, W.current), ((f = W.current) == null ? void 0 : f.type) === "device") {
      const O = o.devices.find((H) => {
        var D;
        return H.id === ((D = W.current) == null ? void 0 : D.id);
      });
      if (O && O.type !== "gebaude") {
        const H = O.x + O.width / 2, D = O.y + O.height / 2, X = [...o.devices].reverse().find(($) => $.type === "gebaude" && H > $.x + 12 && H < $.x + $.width - 12 && D > $.y + 30 && D < $.y + $.height - 12);
        P == null || P(O.id, X == null ? void 0 : X.id);
      }
    }
    W.current = null, B.currentTarget.hasPointerCapture(B.pointerId) && B.currentTarget.releasePointerCapture(B.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: Lt,
      viewBox: Wt,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (m ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: zt,
      onPointerUp: xe,
      onPointerCancel: xe,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) })
        ] }),
        m && /* @__PURE__ */ u.jsx("rect", { width: Bn, height: Gn, fill: "url(#es-studio-grid)" }),
        jt && /* @__PURE__ */ u.jsx("path", { d: `M${jt.from.x} ${jt.from.y} L${jt.to.x} ${jt.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((B, b) => (B.type === "gebaude" ? -1 : 0) - (b.type === "gebaude" ? -1 : 0)).map((B, b) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${B.x},${B.y})`, className: m ? "es-studio-object-edit" : "es-studio-object-view", onClick: (f) => {
          m || (f.stopPropagation(), h == null || h(B.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: B.width + 6, height: B.height + 6, rx: "14", fill: "none", stroke: w === B.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ u.jsx(G0, { device: B, states: g, index: b, hass: y, editing: m, onOpenSensor: m ? void 0 : r }),
          m && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: B.width, height: B.type === "gebaude" ? 87 : (B.type === "wohnhaus", B.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (f) => Vt(f, B.id, "device") }),
          m && B.ports.map((f) => {
            const O = Ba(B, f);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${O.x - B.x},${O.y - B.y})`, className: "es-studio-port", style: { cursor: S && w === B.id ? "move" : "crosshair" }, onPointerDown: (H) => et(H, B, f), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: f.medium === "electric" ? "#e1ba72" : f.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, f.id);
          }),
          m && w === B.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (f) => Vt(f, B.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: B.width - 14, y: B.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${B.width - 9} ${B.height + 2}l11 -11 M${B.width - 2} ${B.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, B.id)),
        o.lines.map((B) => {
          const b = Jg(o, B);
          if (b.length < 2) return null;
          const f = b.map((H) => `${H.x},${H.y}`).join(" "), O = B.medium === "electric" ? "#69d6fc" : B.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: m ? "es-studio-line-edit" : "", children: [
            m && /* @__PURE__ */ u.jsx("polyline", { points: f, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, B.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (H) => {
              H.stopPropagation(), Q == null || Q(B.id);
            }, onDoubleClick: (H) => {
              if (!vt) return;
              const D = ae(H);
              D && vt(B.id, D);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: f, fill: "none", stroke: O, strokeWidth: B.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: f, fill: "none", stroke: O, strokeWidth: B.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            B.sensors.map((H) => {
              const D = k0(b, H.position);
              return qn(g, H.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${D.x},${D.y})`, onPointerDown: (X) => {
                m && (X.stopPropagation(), Q == null || Q(B.id), dt == null || dt(B.id, H.id));
              }, className: m ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Yi, { entityId: H.entityId, label: H.label, display: H.display, hass: y, onOpen: () => r == null ? void 0 : r({ entityId: H.entityId, label: H.label, display: H.display }) }) }, H.id);
            }),
            m && j === B.id && B.waypoints.map((H, D) => /* @__PURE__ */ u.jsx("rect", { x: H.x - 7, y: H.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (X) => Vt(X, B.id, "waypoint", D) }, D))
          ] }, B.id);
        }),
        (o.freeLines || []).map((B) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((b) => b.x + "," + b.y).join(" "), stroke: B.color, strokeWidth: B.width * 3, strokeOpacity: B.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((b) => b.x + "," + b.y).join(" "), stroke: B.color, strokeWidth: B.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          m && /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((b) => b.x + "," + b.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (b) => {
            b.stopPropagation(), Tt == null || Tt(B.id);
          } }),
          m && B.points.map((b, f) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (O) => tt(O, B.id, f), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: b.x, cy: b.y, r: ut === B.id ? 9 : 6, fill: B.color, stroke: "#152336", strokeWidth: "2" }) }, f))
        ] }, B.id)),
        o.devices.filter((B) => B.type === "wohnhaus").flatMap((B) => (B.houseAddons || []).filter((b) => b.enabled !== !1 && b.kind !== "pv").map((b) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${B.x + B.width * b.x / 100},${B.y + (B.height - 29) * b.y / 100})`,
            onPointerDown: (f) => Y(f, B, b.id),
            onClick: (f) => {
              m || (f.stopPropagation(), b.entityId ? r == null || r({ entityId: b.entityId, label: b.label, display: b.display }) : h == null || h(B.id));
            },
            style: { cursor: m ? "move" : "pointer" },
            children: [
              b.kind === "sensor" ? /* @__PURE__ */ u.jsx(Yi, { entityId: b.entityId || "", label: b.label, display: b.display || "value", hass: y, onOpen: () => r == null ? void 0 : r({ entityId: b.entityId || "", label: b.label, display: b.display }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${b.size || 1})`, children: /* @__PURE__ */ u.jsx(A0, { addon: b }) }),
              b.kind !== "sensor" && b.entityId && !m && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: b.entityId, label: b.label, display: b.display || "dot", hass: y, onOpen: () => r == null ? void 0 : r({ entityId: b.entityId || "", label: b.label }) }) }),
              m && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          B.id + "-" + b.id
        )))
      ]
    }
  );
}
function Y0({ plant: o, device: g, hass: y, onClose: r, onSensor: h }) {
  const m = ["schichtspeicher", "warmwasserspeicher"].includes(g.type), w = o.lines.filter((N) => N.fromId === g.id || N.toId === g.id), j = [...g.temperatures].filter((N) => qn(y == null ? void 0 : y.states, N.entityId) !== null).sort((N, G) => N.height - G.height);
  return /* @__PURE__ */ u.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ u.jsx("h2", { children: g.name }),
        /* @__PURE__ */ u.jsx("span", { children: g.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: r, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(l1, { size: 20 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: m ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: j.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : j.map((N) => /* @__PURE__ */ u.jsx("stop", { offset: N.height + "%", stopColor: fa(qn(y == null ? void 0 : y.states, N.entityId)) }, N.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": g.name, children: /* @__PURE__ */ u.jsx(Ss, { device: { ...g, width: 140, height: 130 } }) }) }),
      g.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(Zg, { size: 16 }),
          " Gebäudeausstattung (",
          (g.houseAddons || []).length,
          ")"
        ] }),
        (g.houseAddons || []).filter((N) => N.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (g.houseAddons || []).filter((N) => N.enabled !== !1).map((N) => N.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: N.entityId, label: g.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: js(y, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: N.kind === "pv" ? (N.cols || 4) * (N.rows || 2) + " Module" : "–" })
        ] }, N.id))
      ] }),
      m && g.volumeLiters !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ u.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          g.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      g.entityId && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: g.entityId, label: g.name }), children: [
        /* @__PURE__ */ u.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ u.jsx("strong", { children: js(y, g.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      g.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(e1, { size: 16 }),
          " Temperaturen"
        ] }),
        g.temperatures.map((N) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: N.entityId, label: g.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: js(y, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(Zg, { size: 16 }),
        " Verbindungen (",
        w.length,
        ")"
      ] }),
      w.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      w.map((N) => {
        const G = o.devices.find((U) => U.id === (N.fromId === g.id ? N.toId : N.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.medium === "electric" ? "Strom" : N.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (G == null ? void 0 : G.name) || "Verbindung" })
        ] }, N.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Es = (o, g) => {
  var r;
  const y = o == null ? void 0 : o[g];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((r = y.attributes) != null && r.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, q0 = (o) => o === "wohnhaus" ? y0 : ["pv_anlage", "wechselrichter"].includes(o) ? S0 : o === "batteriespeicher" ? p0 : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? e1 : fr, V0 = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function s1({ d: o, title: g, states: y, onSelect: r }) {
  const h = q0(o.type), m = o.temperatures.find((w) => w.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => r(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(h, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      g || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? Es(y, o.entityId) : m ? Es(y, m.entityId) : "›" })
  ] });
}
function Z0({ w: o, plant: g, states: y, onSelect: r, onSensor: h, time: m }) {
  if (o.enabled === !1) return null;
  const w = g.devices.find((j) => j.id === o.deviceId);
  return o.kind === "device" && w ? /* @__PURE__ */ u.jsx(s1, { d: w, title: o.title || w.name, states: y, onSelect: r }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(t1, { size: 15 }),
    /* @__PURE__ */ u.jsx("span", { children: o.title || "Uhrzeit" }),
    /* @__PURE__ */ u.jsx("strong", { children: m })
  ] }) : o.kind === "text" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ u.jsx("strong", { children: o.title }),
    /* @__PURE__ */ u.jsx("p", { children: o.text || "Notiz" })
  ] }) : o.kind === "sensor" ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => o.entityId && h({ entityId: o.entityId, label: o.title }), children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(fr, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      o.title || o.entityId || "Sensor",
      /* @__PURE__ */ u.jsx("small", { children: o.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: Es(y, o.entityId || "") })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    o.title,
    ": Bitte Objekt auswählen."
  ] });
}
function X0({ plant: o, states: g, onSelect: y, onSensor: r, onClose: h }) {
  var S;
  const [m, w] = Ut.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Ut.useEffect(() => {
    const R = window.setInterval(() => w((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(R);
  }, []);
  const j = o.sidebar, N = o.devices.filter((R) => V0.includes(R.type)), G = o.devices.filter((R) => R.type === "wohnhaus"), U = (j == null ? void 0 : j.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (j == null ? void 0 : j.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(b0, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: h, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(m0, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    U && N.length === 0 && !((S = j == null ? void 0 : j.widgets) != null && S.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      U && N.map((R) => /* @__PURE__ */ u.jsx(s1, { d: R, states: g, onSelect: y }, R.id)),
      ((j == null ? void 0 : j.widgets) || []).map((R) => /* @__PURE__ */ u.jsx(Z0, { w: R, plant: o, states: g, onSelect: y, onSensor: r, time: m }, R.id))
    ] }),
    U && G.some((R) => (R.houseAddons || []).some((Q) => Q.enabled !== !1 && Q.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      G.flatMap((R) => (R.houseAddons || []).filter((Q) => Q.enabled !== !1 && Q.kind !== "pv").map((Q) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => Q.entityId ? r({ entityId: Q.entityId, label: Q.label }) : y(R.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          Q.kind === "wallbox" ? "ϟ" : Q.kind === "klima" ? "❄" : Q.kind === "grid" ? "⌁" : "◉",
          " ",
          Q.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: Q.entityId ? Es(g, Q.entityId) : "›" })
      ] }, Q.id)))
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const Yn = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, ir = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, ur = (o, g) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : g, sr = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, or = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, vs = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, Wg = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function Ig({ value: o, min: g, max: y, onCommit: r }) {
  const [h, m] = Ut.useState(String(Math.round(o)));
  Ut.useEffect(() => m(String(Math.round(o))), [o]);
  const w = () => {
    const j = Number(h);
    Number.isFinite(j) ? r(Math.max(g, Math.min(y, j))) : m(String(Math.round(o)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: g,
      max: y,
      value: h,
      onChange: (j) => m(j.target.value),
      onBlur: w,
      onKeyDown: (j) => {
        j.key === "Enter" && j.currentTarget.blur();
      }
    }
  );
}
function Q0({ plant: o, states: g, onSave: y, onClose: r, forceSave: h = !1 }) {
  var tl, qa, Va, Zi, Xn, Za, Xa, Qa, Xi, Qi, ye;
  const [m, w] = Bt.useState(() => structuredClone(o)), [j, N] = Bt.useState(null), [G, U] = Bt.useState(null), [S, R] = Bt.useState(null), [Q, dt] = Bt.useState(!1), [bt, P] = Bt.useState(null), [it, yt] = Bt.useState(null), [vt, qt] = Bt.useState("all"), [Ht, Tt] = Bt.useState(""), [ut, ot] = Bt.useState(!1), [Lt, W] = Bt.useState(!1), [jt, ft] = Bt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Wt, ae] = Bt.useState(!0), [Vt, Y] = Bt.useState(!0), [tt, et] = Bt.useState(!1), [St, zt] = Bt.useState(!1), xe = Bt.useMemo(() => Object.entries(g || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [g]), B = Bt.useMemo(() => ka.filter((d) => (vt === "all" || ur(d.id, d.kind) === vt) && d.label.toLowerCase().includes(Ht.toLowerCase())), [vt, Ht]), b = m.devices.find((d) => d.id === j), f = m.lines.find((d) => d.id === G), O = (m.freeLines || []).find((d) => d.id === S), H = (d) => {
    w((v) => d(v)), ot(!0);
  }, D = (d) => {
    j && H((v) => ({ ...v, devices: v.devices.map((M) => M.id === j ? { ...M, ...d } : M) }));
  }, X = (d) => {
    G && H((v) => ({ ...v, lines: v.lines.map((M) => M.id === G ? { ...M, ...d } : M) }));
  }, $ = (d) => {
    S && H((v) => ({ ...v, freeLines: (v.freeLines || []).map((M) => M.id === S ? { ...M, ...d } : M) }));
  }, at = (d) => H((v) => {
    var M, V, nt;
    return { ...v, sidebar: { width: ((M = v.sidebar) == null ? void 0 : M.width) || 205, widgets: ((V = v.sidebar) == null ? void 0 : V.widgets) || [], showAuto: ((nt = v.sidebar) == null ? void 0 : nt.showAuto) ?? !0, ...d } };
  }), Z = (d, v) => {
    var M;
    return at({ widgets: (((M = m.sidebar) == null ? void 0 : M.widgets) || []).map((V) => V.id === d ? { ...V, ...v } : V) });
  }, I = async (d, v) => {
    if (!(!b || b.type !== "wohnhaus")) {
      if (!v.type.startsWith("image/")) {
        ft("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const M = URL.createObjectURL(v), V = new Image();
        try {
          V.src = M, await V.decode();
        } finally {
          URL.revokeObjectURL(M);
        }
        const nt = Math.min(1, 1600 / Math.max(V.naturalWidth, V.naturalHeight)), Et = document.createElement("canvas");
        Et.width = Math.round(V.naturalWidth * nt), Et.height = Math.round(V.naturalHeight * nt);
        const ne = Et.getContext("2d");
        if (!ne) throw Error("Canvas nicht verfügbar");
        ne.drawImage(V, 0, 0, Et.width, Et.height);
        const we = Et.toDataURL("image/jpeg", 0.84);
        if (we.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        D({ houseImages: { ...b.houseImages, [d]: we } }), ft((d === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (M) {
        ft("Bild konnte nicht geladen werden: " + (M instanceof Error ? M.message : "Dateifehler"));
      }
    }
  }, It = (d, v) => {
    if (!b) return;
    const M = b.ports.map((V) => V.id === d ? { ...V, ...v } : V);
    D({ ports: M });
  }, Hl = (d, v) => {
    b && D({ temperatures: b.temperatures.map((M) => M.id === d ? { ...M, ...v } : M) });
  }, Rl = (d) => {
    const v = m.devices.length, M = m.devices.find((Et) => Et.id === j && Et.type === "gebaude"), V = d !== "gebaude" && d !== "wohnhaus" ? M : void 0, nt = n1(d, V ? V.x + 70 : 55 + v % 5 * 170, V ? V.y + 95 : 65 + Math.floor(v / 5) % 3 * 160);
    V && (nt.parentId = V.id), H((Et) => ({ ...Et, devices: [...Et.devices, nt] })), N(nt.id), U(null), R(null), dt(!1), Y(!0), ft("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, Ve = (d, v) => {
    if (!it) {
      yt({ device: d, port: v }), ft("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const M = Kg(m, it.device, it.port, d, v);
      H((V) => ({ ...V, lines: [...V.lines, M] })), U(M.id), R(null), N(null), dt(!1), ft("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (M) {
      ft(M instanceof Error ? M.message : "Verbindung nicht möglich");
    }
    yt(null);
  }, ee = async () => {
    W(!0);
    try {
      await y(qi(m)), ot(!1), r();
    } catch (d) {
      ft("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      W(!1);
    }
  }, Mt = () => {
    b ? (H((d) => ({ ...d, lines: d.lines.filter((v) => v.fromId !== b.id && v.toId !== b.id), devices: d.devices.filter((v) => v.id !== b.id).map((v) => v.parentId === b.id ? { ...v, parentId: void 0 } : v) })), N(null)) : f ? (H((d) => ({ ...d, lines: d.lines.filter((v) => v.id !== f.id) })), U(null)) : O && (H((d) => ({ ...d, freeLines: (d.freeLines || []).filter((v) => v.id !== O.id) })), R(null));
  }, Ze = () => {
    const d = new Blob([JSON.stringify(m, null, 2)], { type: "application/json" }), v = URL.createObjectURL(d), M = document.createElement("a");
    M.href = v, M.download = "energy-studio-anlage.json", M.click(), setTimeout(() => URL.revokeObjectURL(v), 2e3);
  }, ha = async (d) => {
    var M;
    const v = (M = d.currentTarget.files) == null ? void 0 : M[0];
    if (v) {
      try {
        const V = qi(JSON.parse(await v.text()));
        w(V), ot(!0), N(null), U(null), yt(null), ft("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (V) {
        ft(V instanceof Error ? V.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, Ce = (d, v) => {
    f && X({ sensors: f.sensors.map((M) => M.id === d ? { ...M, ...v } : M) });
  }, Ga = () => {
    var v;
    if (!b) return;
    const d = ((v = ka.find((M) => M.id === b.type)) == null ? void 0 : v.kind) === "electric" ? "electric" : "thermal";
    D({ ports: [...b.ports, { id: Yn(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, Ya = (d) => {
    b && (D({ ports: b.ports.filter((v) => v.id !== d) }), H((v) => ({ ...v, lines: v.lines.filter((M) => !(M.fromId === b.id && M.fromPort === d) && !(M.toId === b.id && M.toPort === d)) })));
  }, Ll = (d, v, M, V) => {
    try {
      const nt = Kg(m, d, v, M, V);
      H((Et) => ({ ...Et, lines: [...Et.lines, nt] })), U(nt.id), N(null), yt(null), Y(!0), ft("Verbindung erstellt");
    } catch (nt) {
      ft(nt instanceof Error ? nt.message : "Verbindung nicht möglich");
    }
  }, Vn = (d) => {
    U(d), R(null), N(null), dt(!1), Y(!0);
  }, ga = (d) => {
    R(d), U(null), N(null), dt(!1), Y(!0);
  }, Zn = () => {
    const d = m.devices.find((nt) => nt.type === "wohnhaus"), v = d ? d.x + d.width / 2 : 380, M = d ? d.y + d.height * 0.58 : 280, V = { id: Yn(), name: "Neon-Energieleitung", color: "#6ad9ff", width: 3, glow: !0, points: [{ x: Math.round(v - 120), y: Math.round(M) }, { x: Math.round(v + 120), y: Math.round(M) }] };
    H((nt) => ({ ...nt, freeLines: [...nt.freeLines || [], V] })), ga(V.id), ft("Freie Neonleitung: Punkte im Bild ziehen oder rechts neue hinzufügen.");
  }, Vi = (d) => {
    N(d), U(null), R(null), dt(!1), Y(!0);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ u.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ u.jsxs("span", { className: "studio-toolbar-count", children: [
        m.devices.length,
        " Objekte · ",
        m.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => ae((d) => !d), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => Y((d) => !d), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: Q ? "studio-active" : "", onClick: () => {
        dt(!0), N(null), U(null), R(null), Y(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Neon-Energieleitung frei zeichnen", onClick: Zn, type: "button", children: "＋ Neonleitung" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Ze, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          ha(d);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (w({ schema: 2, name: m.name, devices: [], lines: [] }), ot(!0), N(null), U(null), yt(null), ft("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: ee, disabled: !ut && !h || Lt, children: Lt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: r, children: "Schließen" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Wt && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: B.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Ht, onChange: (d) => Tt(d.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(ir).map(([d, v]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: vt === d ? "active" : "", onClick: () => qt(d), children: [
          d === "all" ? "▦" : sr[d],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: v })
        ] }, d)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (vt === "all" && !Ht ? Object.keys(ir).filter((d) => d !== "all") : ["results"]).map((d) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          d !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            sr[d],
            " ",
            ir[d]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: B.filter((v) => d === "results" || ur(v.id, v.kind) === d).map((v) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => Rl(v.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: sr[ur(v.id, v.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: v.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, v.id)) })
        ] }, d)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: m.name }),
          /* @__PURE__ */ u.jsx("span", { children: it ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          it && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            yt(null), ft("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          u1,
          {
            plant: m,
            states: g,
            editing: !0,
            selectedDevice: j,
            selectedLine: G,
            selectedFreeLine: S,
            onPickFreeLine: ga,
            onMoveFreePoint: (d, v, M) => H((V) => ({ ...V, freeLines: (V.freeLines || []).map((nt) => nt.id === d ? { ...nt, points: nt.points.map((Et, ne) => ne === v ? M : Et) } : nt) })),
            onPickHouseAddon: (d, v) => {
              N(d), P(v), dt(!1), Y(!0);
            },
            onMoveHouseAddon: (d, v, M, V) => H((nt) => ({ ...nt, devices: nt.devices.map((Et) => Et.id === d ? { ...Et, houseAddons: (Et.houseAddons || []).map((ne) => ne.id === v ? { ...ne, x: M, y: V } : ne) } : Et) })),
            onPickDevice: Vi,
            onPickLine: Vn,
            onPickPort: Ve,
            onConnectPorts: Ll,
            portEditing: St && !!j,
            onMovePort: (d, v, M, V) => H((nt) => ({ ...nt, devices: nt.devices.map((Et) => Et.id === d ? { ...Et, ports: Et.ports.map((ne) => ne.id === v ? { ...ne, side: M, height: V } : ne) } : Et) })),
            onPickLineSensor: (d, v) => {
              U(d), Y(!0);
            },
            onMoveDevice: (d, v, M) => H((V) => {
              const nt = V.devices.find((we) => we.id === d);
              if (!nt) return V;
              const Et = v - nt.x, ne = M - nt.y;
              return { ...V, devices: V.devices.map((we) => we.id === d ? { ...we, x: v, y: M } : nt.type === "gebaude" && we.parentId === d ? { ...we, x: we.x + Et, y: we.y + ne } : we) };
            }),
            onAssignParent: (d, v) => H((M) => ({ ...M, devices: M.devices.map((V) => V.id === d ? { ...V, parentId: v } : V) })),
            onResizeDevice: (d, v, M) => H((V) => ({ ...V, devices: V.devices.map((nt) => nt.id === d ? { ...nt, width: v, height: M } : nt) })),
            onMoveWaypoint: (d, v, M) => H((V) => ({ ...V, lines: V.lines.map((nt) => nt.id === d ? { ...nt, waypoints: nt.waypoints.map((Et, ne) => ne === v ? M : Et) } : nt) })),
            onAddWaypoint: (d, v) => H((M) => ({ ...M, lines: M.lines.map((V) => V.id === d ? { ...V, waypoints: [...V.waypoints, v] } : V) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: jt })
      ] }),
      Vt && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: Q ? "Seitenleiste" : "Eigenschaften" }),
        Q ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((tl = m.sidebar) == null ? void 0 : tl.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((qa = m.sidebar) == null ? void 0 : qa.width) || 205, onChange: (d) => at({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Va = m.sidebar) == null ? void 0 : Va.showAuto) !== !1, onChange: (d) => at({ showAuto: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            at({ showAuto: !1, widgets: m.devices.filter((v) => d.includes(v.type)).map((v) => ({ id: Yn(), kind: "device", title: v.name, deviceId: v.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var v;
            return at({ widgets: [...((v = m.sidebar) == null ? void 0 : v.widgets) || [], { id: Yn(), kind: d, title: d === "device" ? "Gerät" : d === "sensor" ? "Livewert" : d === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            d === "device" ? "Gerät" : d === "sensor" ? "Sensor" : d === "clock" ? "Uhrzeit" : "Text"
          ] }, d)) }),
          (((Zi = m.sidebar) == null ? void 0 : Zi.widgets) || []).map((d, v) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                v + 1,
                ". ",
                d.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => at({ widgets: m.sidebar.widgets.filter((M) => M.id !== d.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (M) => Z(d.id, { enabled: M.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: d.title, onChange: (M) => Z(d.id, { title: M.target.value }) })
            ] }),
            d.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: d.deviceId || "", onChange: (M) => Z(d.id, { deviceId: M.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                m.devices.map((M) => /* @__PURE__ */ u.jsx("option", { value: M.id, children: M.name }, M.id))
              ] })
            ] }),
            d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (M) => Z(d.id, { entityId: M.target.value }) })
            ] }),
            d.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: d.text || "", maxLength: 400, onChange: (M) => Z(d.id, { text: M.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: v === 0, onClick: () => {
                const M = [...m.sidebar.widgets];
                [M[v - 1], M[v]] = [M[v], M[v - 1]], at({ widgets: M });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: v === m.sidebar.widgets.length - 1, onClick: () => {
                const M = [...m.sidebar.widgets];
                [M[v], M[v + 1]] = [M[v + 1], M[v]], at({ widgets: M });
              }, children: "↓" })
            ] })
          ] }, d.id))
        ] }) : b ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Xn = ka.find((d) => d.id === b.type)) == null ? void 0 : Xn.label }),
          b.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: b.parentId || "", onChange: (d) => D({ parentId: d.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              m.devices.filter((d) => d.type === "gebaude").map((d) => /* @__PURE__ */ u.jsx("option", { value: d.id, children: d.name }, d.id))
            ] })
          ] }),
          b.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              m.devices.filter((d) => d.parentId === b.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ae(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          b.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var M;
                const v = (M = d.currentTarget.files) == null ? void 0 : M[0];
                v && I("day", v), d.currentTarget.value = "";
              } })
            ] }),
            ((Za = b.houseImages) == null ? void 0 : Za.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => D({ houseImages: { ...b.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var M;
                const v = (M = d.currentTarget.files) == null ? void 0 : M[0];
                v && I("night", v), d.currentTarget.value = "";
              } })
            ] }),
            ((Xa = b.houseImages) == null ? void 0 : Xa.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => D({ houseImages: { ...b.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Qa = b.houseImages) == null ? void 0 : Qa.mode) || "auto", onChange: (d) => D({ houseImages: { ...b.houseImages, mode: d.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Xi = b.houseImages) == null ? void 0 : Xi.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Qi = b.houseImages) == null ? void 0 : Qi.dayFrom) ?? 7, onChange: (d) => D({ houseImages: { ...b.houseImages, dayFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((ye = b.houseImages) == null ? void 0 : ye.nightFrom) ?? 19, onChange: (d) => D({ houseImages: { ...b.houseImages, nightFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(or).filter((d) => d !== "pv").map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => D({ houseAddons: [...b.houseAddons || [], { id: Yn(), kind: d, label: or[d] + " " + ((b.houseAddons || []).filter((v) => v.kind === d).length + 1), x: d === "sensor" ? 45 : d === "wallbox" ? 79 : d === "klima" ? 65 : d === "grid" ? 10 : 65, y: d === "sensor" ? 48 : d === "wallbox" ? 70 : d === "klima" ? 74 : d === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              or[d]
            ] }, d)) }),
            (b.houseAddons || []).map((d) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                bt === d.id ? "◎ " : d.enabled === !1 ? "○ " : "● ",
                d.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, label: v.target.value } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, enabled: v.target.checked } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, x: Math.min(100, Math.max(0, Number(v.target.value) || 0)) } : M) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, y: Math.min(100, Math.max(0, Number(v.target.value) || 0)) } : M) }) })
                ] })
              ] }),
              d.kind !== "sensor" && d.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                d.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: d.size || 1, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, size: Number(v.target.value) } : M) }) })
              ] }),
              d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, display: v.target.value } : M) }), children: Object.entries(vs).map(([v, M]) => /* @__PURE__ */ u.jsx("option", { value: v, children: M }, v)) })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, cols: Math.min(12, Math.max(1, Number(v.target.value) || 1)) } : M) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, rows: Math.min(8, Math.max(1, Number(v.target.value) || 1)) } : M) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (v) => D({ houseAddons: b.houseAddons.map((M) => M.id === d.id ? { ...M, entityId: v.target.value } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => D({ houseAddons: b.houseAddons.filter((v) => v.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: b.name, onChange: (d) => D({ name: d.target.value }) })
          ] }),
          b.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: b.display || "value", onChange: (d) => D({ display: d.target.value }), children: Object.entries(vs).map(([d, v]) => /* @__PURE__ */ u.jsx("option", { value: d, children: v }, d)) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(Ig, { value: b.width, min: 65, max: 800, onCommit: (d) => D({ width: d }) }, b.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(Ig, { value: b.height, min: 70, max: 650, onCommit: (d) => D({ height: d }) }, b.id + "-h")
            ] })
          ] }),
          Wg(b.type) && /* @__PURE__ */ u.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: b.volumeLiters || 0, onChange: (d) => D({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(b.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: b.showStatus !== !1, onChange: (d) => D({ showStatus: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: b.entityId || "", onChange: (d) => D({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (St ? " active" : ""), onClick: () => zt((d) => !d), children: [
            "◎ Anschlüsse (",
            b.ports.length,
            ") ",
            St ? "· Ziehen aktiv" : "⌄"
          ] }),
          St && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            b.ports.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Ya(d.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (v) => It(d.id, { label: v.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: d.role, disabled: d.medium === "electric", onChange: (v) => It(d.id, { role: v.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ u.jsxs("select", { value: d.side, onChange: (v) => It(d.id, { side: v.target.value }), children: [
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
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (v) => It(d.id, { height: Number(v.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: Ga, children: "＋ Anschluss" })
          ] }),
          Wg(b.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              b.temperatures.length,
              ")"
            ] }),
            b.temperatures.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => D({ temperatures: b.temperatures.filter((v) => v.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (v) => Hl(d.id, { label: v.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: d.entityId, onChange: (v) => Hl(d.id, { entityId: v.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (v) => Hl(d.id, { display: v.target.value }), children: Object.entries(vs).map(([v, M]) => /* @__PURE__ */ u.jsx("option", { value: v, children: M }, v)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (v) => Hl(d.id, { height: Number(v.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => D({ temperatures: [...b.temperatures, { id: Yn(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Mt, children: "✕ Löschen" })
        ] }) : O ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: O.name, onChange: (d) => $({ name: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: O.color, onChange: (d) => $({ color: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            O.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: O.width, onChange: (d) => $({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: O.glow !== !1, onChange: (d) => $({ glow: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => $({ points: [...O.points, { x: Math.round(O.points.at(-1).x + 40), y: Math.round(O.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          O.points.map((d, v) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              v + 1,
              " (",
              Math.round(d.x),
              " / ",
              Math.round(d.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: O.points.length <= 2, onClick: () => $({ points: O.points.filter((M, V) => V !== v) }), children: "×" })
          ] }) }, v)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Mt, children: "Leitung entfernen" })
        ] }) : f ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            f.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          f.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: f.role, onChange: (d) => X({ role: d.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            f.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: f.width, onChange: (d) => X({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = m.devices.find((M) => M.id === f.fromId), v = m.devices.find((M) => M.id === f.toId);
            X({ waypoints: [...f.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((v == null ? void 0 : v.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((v == null ? void 0 : v.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => X({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          f.waypoints.map((d, v) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              v + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => X({ waypoints: f.waypoints.filter((M, V) => V !== v) }), children: "×" })
          ] }, v)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              f.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => X(R0(f)), children: "＋ Sensor an Leitung" }),
            f.sensors.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => X({ sensors: f.sensors.filter((v) => v.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (v) => Ce(d.id, { label: v.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (v) => Ce(d.id, { entityId: v.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (v) => Ce(d.id, { display: v.target.value }), children: Object.entries(vs).map(([v, M]) => /* @__PURE__ */ u.jsx("option", { value: v, children: M }, v)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (v) => Ce(d.id, { position: Number(v.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Mt, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: xe.map(([d, v]) => {
          var M;
          return /* @__PURE__ */ u.jsx("option", { value: d, label: ((M = v.attributes) == null ? void 0 : M.friendly_name) || d }, d);
        }) }),
        tt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => et((d) => !d), children: tt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const o1 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}", K0 = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}';
function rr(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function J0(o) {
  try {
    if (o.plant) {
      const g = U0(o.plant);
      return g.devices.length === 7 && g.pipes.length === 5 && g.devices.every((r) => {
        var m;
        const h = a1.devices.find((w) => w.id === r.id);
        return h && h.type === r.type && h.name === r.name && h.x === r.x && h.y === r.y && !((m = r.bindings) != null && m.primary);
      }) ? structuredClone(cr) : L0(g);
    }
  } catch {
  }
  return structuredClone(cr);
}
function $g(o) {
  try {
    const g = localStorage.getItem(rr(o));
    if (g) {
      const y = qi(JSON.parse(g));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((h) => {
        const m = a1.devices.find((w) => w.id === h.id);
        return m && m.name === h.name && m.x === h.x && m.y === h.y && !h.entityId && !h.parentId && h.temperatures.every((w) => !w.entityId);
      }) ? structuredClone(cr) : y;
    }
  } catch (g) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", g);
  }
  return J0(o);
}
function Fg(o, g) {
  var r, h;
  if (!g) return "–";
  const y = (r = o == null ? void 0 : o.states) == null ? void 0 : r[g];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((h = y.attributes) != null && h.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function W0({ config: o, hass: g }) {
  var Lt;
  const [y, r] = Ut.useState(null), [h, m] = Ut.useState(null), w = Ut.useRef(null), [j, N] = Ut.useState(() => $g(o)), [G, U] = Ut.useState(!1), [S, R] = Ut.useState(!0), [Q, dt] = Ut.useState(""), [bt, P] = Ut.useState("loading"), [it, yt] = Ut.useState(!1), vt = Ut.useRef(0), qt = Ut.useRef(null), Ht = o.project_id || "main";
  Ut.useEffect(() => {
    let W = !0;
    const jt = $g(o);
    N(jt), P("loading"), yt(!1), vt.current = 0;
    const ft = g == null ? void 0 : g.callWS;
    if (!ft) {
      P("local");
      return;
    }
    return ft({ type: "energy_studio/get_plant", project_id: Ht }).then((Wt) => {
      W && (vt.current = Wt.revision, Wt.plant && N(qi(Wt.plant)), yt(!Wt.plant && jt.devices.length > 0), P("connected"), !Wt.plant && jt.devices.length > 0 ? dt("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : dt(""));
    }).catch(() => {
      W && (P("local"), dt("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      W = !1;
    };
  }, [Ht, g == null ? void 0 : g.callWS]), Ut.useEffect(() => {
    const W = qt.current;
    W && (G && !W.open && W.showModal(), !G && W.open && W.close());
  }, [G]), Ut.useEffect(() => {
    const W = w.current;
    W && (h && !W.open && W.showModal(), !h && W.open && W.close());
  }, [h]);
  const Tt = j, ut = async (W) => {
    const jt = qi(W), ft = g == null ? void 0 : g.callWS;
    if (ft && bt === "connected") {
      const Wt = await ft({
        type: "energy_studio/save_plant",
        project_id: Ht,
        plant: jt,
        revision: vt.current
      });
      vt.current = Wt.revision, N(jt), yt(!1);
      try {
        localStorage.setItem(rr(o), JSON.stringify(jt));
      } catch {
      }
      dt("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(rr(o), JSON.stringify(jt)), N(jt), dt("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, ot = ((Lt = g == null ? void 0 : g.user) == null ? void 0 : Lt.is_admin) !== !1;
  return Ut.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ u.jsx(fr, { size: 19 }),
        o.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ u.jsx("b", { children: "●" }),
          " ",
          g ? "Home Assistant" : "Vorschau"
        ] }),
        j.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => R((W) => !W), title: S ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ u.jsx(v0, { size: 15 }),
          /* @__PURE__ */ u.jsx("span", { children: "Übersicht" })
        ] }),
        ot && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => U(!0), children: [
          /* @__PURE__ */ u.jsx(j0, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + bt, children: bt === "connected" ? "● HA verbunden" : bt === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    j.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => U(!0), children: "Anlage erstellen" })
    ] }),
    j.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      S && /* @__PURE__ */ u.jsx(X0, { plant: j, states: g == null ? void 0 : g.states, onSelect: m, onSensor: r, onClose: () => R(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(u1, { plant: Tt, states: g == null ? void 0 : g.states, hass: g, onOpenSensor: r, onOpenDevice: m }) }) })
    ] }),
    j.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: j.devices.map((W) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: W.name }),
      /* @__PURE__ */ u.jsx("small", { children: W.entityId ? Fg(g, W.entityId) : W.temperatures.find((jt) => jt.entityId) ? Fg(g, W.temperatures.find((jt) => jt.entityId).entityId) : "–" })
    ] }, W.id)) }),
    Q && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: Q }),
    /* @__PURE__ */ u.jsx("dialog", { ref: w, className: "es-object-dialog", onClose: () => m(null), onClick: (W) => {
      W.target === W.currentTarget && m(null);
    }, children: h && j.devices.find((W) => W.id === h) && /* @__PURE__ */ u.jsx(
      Y0,
      {
        plant: j,
        device: j.devices.find((W) => W.id === h),
        hass: g,
        onClose: () => m(null),
        onSensor: (W) => {
          m(null), r(W);
        }
      }
    ) }),
    y && /* @__PURE__ */ u.jsx(w0, { sensor: y, hass: g, onClose: () => r(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: qt, className: "es-modal-dialog", onClose: () => U(!1), children: G && /* @__PURE__ */ u.jsx(Q0, { plant: j, states: g == null ? void 0 : g.states, forceSave: it, onSave: ut, onClose: () => U(!1) }, Ht) })
  ] }));
}
class I0 extends HTMLElement {
  constructor() {
    super();
    Ln(this, "root");
    Ln(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Ln(this, "homeAssistant");
    Ln(this, "container");
    const y = this.attachShadow({ mode: "open" }), r = document.createElement("style");
    r.textContent = o1 + `
` + K0, y.append(r), this.container = document.createElement("div"), y.append(this.container), this.root = r0.createRoot(this.container);
  }
  setConfig(y) {
    if (!y || y.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...y }, this.render();
  }
  set hass(y) {
    this.homeAssistant = y, this.render();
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
    Ln(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(y) {
    this.config = { ...y }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(y) {
    this.config = { ...this.config, ...y }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const y = document.createElement("style");
    y.textContent = o1, this.append(y);
    const r = document.createElement("div");
    r.className = "es-editor";
    const h = document.createElement("strong");
    h.textContent = "Energy Studio – Kartenoptionen", r.append(h);
    const m = (j, N, G, U) => {
      const S = document.createElement("label");
      S.textContent = j, r.append(S);
      const R = document.createElement("input");
      R.value = N, R.addEventListener("change", () => U(R.value)), r.append(R);
    };
    m("Titel", this.config.title || "Energy Studio", void 0, (j) => this.update({ title: j })), m("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (j) => this.update({ project_id: j }));
    const w = document.createElement("small");
    w.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", r.append(w), this.append(r);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", I0);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", $0);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
