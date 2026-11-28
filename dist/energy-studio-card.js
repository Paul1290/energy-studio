var Vg = Object.defineProperty;
var Xg = (o, m, y) => m in o ? Vg(o, m, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[m] = y;
var xn = (o, m, y) => Xg(o, typeof m != "symbol" ? m + "" : m, y);
function Qg(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var Do = { exports: {} }, pi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var j0;
function kg() {
  if (j0) return pi;
  j0 = 1;
  var o = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function y(r, h, j) {
    var O = null;
    if (j !== void 0 && (O = "" + j), h.key !== void 0 && (O = "" + h.key), "key" in h) {
      j = {};
      for (var N in h)
        N !== "key" && (j[N] = h[N]);
    } else j = h;
    return h = j.ref, {
      $$typeof: o,
      type: r,
      key: O,
      ref: h !== void 0 ? h : null,
      props: j
    };
  }
  return pi.Fragment = m, pi.jsx = y, pi.jsxs = y, pi;
}
var Uo = { exports: {} }, nt = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var z0;
function Kg() {
  if (z0) return nt;
  z0 = 1;
  var o = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), j = Symbol.for("react.consumer"), O = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), q = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), B = Symbol.for("react.view_transition"), at = Symbol.iterator;
  function jt(p) {
    return p === null || typeof p != "object" ? null : (p = at && p[at] || p["@@iterator"], typeof p == "function" ? p : null);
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
  function Et(p, L, $) {
    this.props = p, this.context = L, this.refs = ot, this.updater = $ || ht;
  }
  Et.prototype.isReactComponent = {}, Et.prototype.setState = function(p, L) {
    if (typeof p != "object" && typeof p != "function" && p != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, p, L, "setState");
  }, Et.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function Tt() {
  }
  Tt.prototype = Et.prototype;
  function Ot(p, L, $) {
    this.props = p, this.context = L, this.refs = ot, this.updater = $ || ht;
  }
  var _t = Ot.prototype = new Tt();
  _t.constructor = Ot, I(_t, Et.prototype), _t.isPureReactComponent = !0;
  var ut = Array.isArray;
  function et() {
  }
  var it = { H: null, A: null, T: null, S: null }, Kt = Object.prototype.hasOwnProperty;
  function W(p, L, $) {
    var J = $.ref;
    return {
      $$typeof: o,
      type: p,
      key: L,
      ref: J !== void 0 ? J : null,
      props: $
    };
  }
  function Nt(p, L) {
    return W(p.type, L, p.props);
  }
  function Zt(p) {
    return typeof p == "object" && p !== null && p.$$typeof === o;
  }
  function Bt(p) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function($) {
      return L[$];
    });
  }
  var Z = /\/+/g;
  function V(p, L) {
    return typeof p == "object" && p !== null && p.key != null ? Bt("" + p.key) : L.toString(36);
  }
  function w(p) {
    switch (p.status) {
      case "fulfilled":
        return p.value;
      case "rejected":
        throw p.reason;
      default:
        switch (typeof p.status == "string" ? p.then(et, et) : (p.status = "pending", p.then(
          function(L) {
            p.status === "pending" && (p.status = "fulfilled", p.value = L);
          },
          function(L) {
            p.status === "pending" && (p.status = "rejected", p.reason = L);
          }
        )), p.status) {
          case "fulfilled":
            return p.value;
          case "rejected":
            throw p.reason;
        }
    }
    throw p;
  }
  function M(p, L, $, J, vt) {
    var xt = typeof p;
    (xt === "undefined" || xt === "boolean") && (p = null);
    var mt = !1;
    if (p === null) mt = !0;
    else
      switch (xt) {
        case "bigint":
        case "string":
        case "number":
          mt = !0;
          break;
        case "object":
          switch (p.$$typeof) {
            case o:
            case m:
              mt = !0;
              break;
            case U:
              return mt = p._init, M(
                mt(p._payload),
                L,
                $,
                J,
                vt
              );
          }
      }
    if (mt)
      return vt = vt(p), mt = J === "" ? "." + V(p, 0) : J, ut(vt) ? ($ = "", mt != null && ($ = mt.replace(Z, "$&/") + "/"), M(vt, L, $, "", function(We) {
        return We;
      })) : vt != null && (Zt(vt) && (vt = Nt(
        vt,
        $ + (vt.key == null || p && p.key === vt.key ? "" : ("" + vt.key).replace(
          Z,
          "$&/"
        ) + "/") + mt
      )), L.push(vt)), 1;
    mt = 0;
    var K = J === "" ? "." : J + ":";
    if (ut(p))
      for (var lt = 0; lt < p.length; lt++)
        J = p[lt], xt = K + V(J, lt), mt += M(
          J,
          L,
          $,
          xt,
          vt
        );
    else if (lt = jt(p), typeof lt == "function")
      for (p = lt.call(p), lt = 0; !(J = p.next()).done; )
        J = J.value, xt = K + V(J, lt++), mt += M(
          J,
          L,
          $,
          xt,
          vt
        );
    else if (xt === "object") {
      if (typeof p.then == "function")
        return M(
          w(p),
          L,
          $,
          J,
          vt
        );
      throw L = String(p), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return mt;
  }
  function H(p, L, $) {
    if (p == null) return p;
    var J = [], vt = 0;
    return M(p, J, "", "", function(xt) {
      return L.call($, xt, vt++);
    }), J;
  }
  function Y(p) {
    if (p._status === -1) {
      var L = p._result, $ = L();
      $.then(
        function(J) {
          (p._status === 0 || p._status === -1) && (p._status = 1, p._result = J, $.status === void 0 && ($.status = "fulfilled", $.value = J));
        },
        function(J) {
          (p._status === 0 || p._status === -1) && (p._status = 2, p._result = J, $.status === void 0 && ($.status = "rejected", $.reason = J));
        }
      ), p._status === -1 && (p._status = 0, p._result = $);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var X = typeof reportError == "function" ? reportError : function(p) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof p == "object" && p !== null && typeof p.message == "string" ? String(p.message) : String(p),
        error: p
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", p);
      return;
    }
    console.error(p);
  };
  function yt(p) {
    var L = it.T, $ = {};
    $.types = L !== null ? L.types : null, it.T = $;
    try {
      var J = p(), vt = it.S;
      vt !== null && vt($, J), typeof J == "object" && J !== null && typeof J.then == "function" && J.then(et, X);
    } catch (xt) {
      X(xt);
    } finally {
      L !== null && $.types !== null && (L.types = $.types), it.T = L;
    }
  }
  function Wt(p) {
    var L = it.T;
    if (L !== null) {
      var $ = L.types;
      $ === null ? L.types = [p] : $.indexOf(p) === -1 && $.push(p);
    } else yt(Wt.bind(null, p));
  }
  var de = {
    map: H,
    forEach: function(p, L, $) {
      H(
        p,
        function() {
          L.apply(this, arguments);
        },
        $
      );
    },
    count: function(p) {
      var L = 0;
      return H(p, function() {
        L++;
      }), L;
    },
    toArray: function(p) {
      return H(p, function(L) {
        return L;
      }) || [];
    },
    only: function(p) {
      if (!Zt(p))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return p;
    }
  };
  return nt.Activity = S, nt.Children = de, nt.Component = Et, nt.Fragment = y, nt.Profiler = h, nt.PureComponent = Ot, nt.StrictMode = r, nt.Suspense = A, nt.ViewTransition = B, nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = it, nt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(p) {
      return it.H.useMemoCache(p);
    }
  }, nt.addTransitionType = Wt, nt.cache = function(p) {
    return function() {
      return p.apply(null, arguments);
    };
  }, nt.cacheSignal = function() {
    return null;
  }, nt.cloneElement = function(p, L, $) {
    if (p == null)
      throw Error(
        "The argument must be a React element, but you passed " + p + "."
      );
    var J = I({}, p.props), vt = p.key;
    if (L != null)
      for (xt in L.key !== void 0 && (vt = "" + L.key), L)
        !Kt.call(L, xt) || xt === "key" || xt === "__self" || xt === "__source" || xt === "ref" && L.ref === void 0 || (J[xt] = L[xt]);
    var xt = arguments.length - 2;
    if (xt === 1) J.children = $;
    else if (1 < xt) {
      for (var mt = Array(xt), K = 0; K < xt; K++)
        mt[K] = arguments[K + 2];
      J.children = mt;
    }
    return W(p.type, vt, J);
  }, nt.createContext = function(p) {
    return p = {
      $$typeof: O,
      _currentValue: p,
      _currentValue2: p,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, p.Provider = p, p.Consumer = {
      $$typeof: j,
      _context: p
    }, p;
  }, nt.createElement = function(p, L, $) {
    var J, vt = {}, xt = null;
    if (L != null)
      for (J in L.key !== void 0 && (xt = "" + L.key), L)
        Kt.call(L, J) && J !== "key" && J !== "__self" && J !== "__source" && (vt[J] = L[J]);
    var mt = arguments.length - 2;
    if (mt === 1) vt.children = $;
    else if (1 < mt) {
      for (var K = Array(mt), lt = 0; lt < mt; lt++)
        K[lt] = arguments[lt + 2];
      vt.children = K;
    }
    if (p && p.defaultProps)
      for (J in mt = p.defaultProps, mt)
        vt[J] === void 0 && (vt[J] = mt[J]);
    return W(p, xt, vt);
  }, nt.createRef = function() {
    return { current: null };
  }, nt.forwardRef = function(p) {
    return { $$typeof: N, render: p };
  }, nt.isValidElement = Zt, nt.lazy = function(p) {
    return {
      $$typeof: U,
      _payload: { _status: -1, _result: p },
      _init: Y
    };
  }, nt.memo = function(p, L) {
    return {
      $$typeof: q,
      type: p,
      compare: L === void 0 ? null : L
    };
  }, nt.startTransition = yt, nt.unstable_useCacheRefresh = function() {
    return it.H.useCacheRefresh();
  }, nt.use = function(p) {
    return it.H.use(p);
  }, nt.useActionState = function(p, L, $) {
    return it.H.useActionState(p, L, $);
  }, nt.useCallback = function(p, L) {
    return it.H.useCallback(p, L);
  }, nt.useContext = function(p) {
    return it.H.useContext(p);
  }, nt.useDebugValue = function() {
  }, nt.useDeferredValue = function(p, L) {
    return it.H.useDeferredValue(p, L);
  }, nt.useEffect = function(p, L) {
    return it.H.useEffect(p, L);
  }, nt.useEffectEvent = function(p) {
    return it.H.useEffectEvent(p);
  }, nt.useId = function() {
    return it.H.useId();
  }, nt.useImperativeHandle = function(p, L, $) {
    return it.H.useImperativeHandle(p, L, $);
  }, nt.useInsertionEffect = function(p, L) {
    return it.H.useInsertionEffect(p, L);
  }, nt.useLayoutEffect = function(p, L) {
    return it.H.useLayoutEffect(p, L);
  }, nt.useMemo = function(p, L) {
    return it.H.useMemo(p, L);
  }, nt.useOptimistic = function(p, L) {
    return it.H.useOptimistic(p, L);
  }, nt.useReducer = function(p, L, $) {
    return it.H.useReducer(p, L, $);
  }, nt.useRef = function(p) {
    return it.H.useRef(p);
  }, nt.useState = function(p) {
    return it.H.useState(p);
  }, nt.useSyncExternalStore = function(p, L, $) {
    return it.H.useSyncExternalStore(
      p,
      L,
      $
    );
  }, nt.useTransition = function() {
    return it.H.useTransition();
  }, nt.version = "19.3.1", nt;
}
var E0;
function Jo() {
  return E0 || (E0 = 1, Uo.exports = Kg()), Uo.exports;
}
var T0;
function Jg() {
  return T0 || (T0 = 1, Do.exports = kg()), Do.exports;
}
var c = Jg(), qt = Jo();
const Gt = /* @__PURE__ */ Qg(qt);
var Ho = { exports: {} }, yi = {}, Ro = { exports: {} }, Lo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N0;
function Wg() {
  return N0 || (N0 = 1, (function(o) {
    function m(w, M) {
      var H = w.length;
      w.push(M);
      t: for (; 0 < H; ) {
        var Y = H - 1 >>> 1, X = w[Y];
        if (0 < h(X, M))
          w[Y] = M, w[H] = X, H = Y;
        else break t;
      }
    }
    function y(w) {
      return w.length === 0 ? null : w[0];
    }
    function r(w) {
      if (w.length === 0) return null;
      var M = w[0], H = w.pop();
      if (H !== M) {
        w[0] = H;
        t: for (var Y = 0, X = w.length, yt = X >>> 1; Y < yt; ) {
          var Wt = 2 * (Y + 1) - 1, de = w[Wt], p = Wt + 1, L = w[p];
          if (0 > h(de, H))
            p < X && 0 > h(L, de) ? (w[Y] = L, w[p] = H, Y = p) : (w[Y] = de, w[Wt] = H, Y = Wt);
          else if (p < X && 0 > h(L, H))
            w[Y] = L, w[p] = H, Y = p;
          else break t;
        }
      }
      return M;
    }
    function h(w, M) {
      var H = w.sortIndex - M.sortIndex;
      return H !== 0 ? H : w.id - M.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var j = performance;
      o.unstable_now = function() {
        return j.now();
      };
    } else {
      var O = Date, N = O.now();
      o.unstable_now = function() {
        return O.now() - N;
      };
    }
    var A = [], q = [], U = 1, S = null, B = 3, at = !1, jt = !1, ht = !1, I = !1, ot = typeof setTimeout == "function" ? setTimeout : null, Et = typeof clearTimeout == "function" ? clearTimeout : null, Tt = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(w) {
      for (var M = y(q); M !== null; ) {
        if (M.callback === null) r(q);
        else if (M.startTime <= w)
          r(q), M.sortIndex = M.expirationTime, m(A, M);
        else break;
        M = y(q);
      }
    }
    function _t(w) {
      if (ht = !1, Ot(w), !jt)
        if (y(A) !== null)
          jt = !0, ut || (ut = !0, Zt());
        else {
          var M = y(q);
          M !== null && V(_t, M.startTime - w);
        }
    }
    var ut = !1, et = -1, it = 5, Kt = -1;
    function W() {
      return I ? !0 : !(o.unstable_now() - Kt < it);
    }
    function Nt() {
      if (I = !1, ut) {
        var w = o.unstable_now();
        Kt = w;
        var M = !0;
        try {
          t: {
            jt = !1, ht && (ht = !1, Et(et), et = -1), at = !0;
            var H = B;
            try {
              e: {
                for (Ot(w), S = y(A); S !== null && !(S.expirationTime > w && W()); ) {
                  var Y = S.callback;
                  if (typeof Y == "function") {
                    S.callback = null, B = S.priorityLevel;
                    var X = Y(
                      S.expirationTime <= w
                    );
                    if (w = o.unstable_now(), typeof X == "function") {
                      S.callback = X, Ot(w), M = !0;
                      break e;
                    }
                    S === y(A) && r(A), Ot(w);
                  } else r(A);
                  S = y(A);
                }
                if (S !== null) M = !0;
                else {
                  var yt = y(q);
                  yt !== null && V(
                    _t,
                    yt.startTime - w
                  ), M = !1;
                }
              }
              break t;
            } finally {
              S = null, B = H, at = !1;
            }
            M = void 0;
          }
        } finally {
          M ? Zt() : ut = !1;
        }
      }
    }
    var Zt;
    if (typeof Tt == "function")
      Zt = function() {
        Tt(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var Bt = new MessageChannel(), Z = Bt.port2;
      Bt.port1.onmessage = Nt, Zt = function() {
        Z.postMessage(null);
      };
    } else
      Zt = function() {
        ot(Nt, 0);
      };
    function V(w, M) {
      et = ot(function() {
        w(o.unstable_now());
      }, M);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(w) {
      w.callback = null;
    }, o.unstable_forceFrameRate = function(w) {
      0 > w || 125 < w ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : it = 0 < w ? Math.floor(1e3 / w) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, o.unstable_next = function(w) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var M = 3;
          break;
        default:
          M = B;
      }
      var H = B;
      B = M;
      try {
        return w();
      } finally {
        B = H;
      }
    }, o.unstable_requestPaint = function() {
      I = !0;
    }, o.unstable_runWithPriority = function(w, M) {
      switch (w) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          w = 3;
      }
      var H = B;
      B = w;
      try {
        return M();
      } finally {
        B = H;
      }
    }, o.unstable_scheduleCallback = function(w, M, H) {
      var Y = o.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? Y + H : Y) : H = Y, w) {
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
      return X = H + X, w = {
        id: U++,
        callback: M,
        priorityLevel: w,
        startTime: H,
        expirationTime: X,
        sortIndex: -1
      }, H > Y ? (w.sortIndex = H, m(q, w), y(A) === null && w === y(q) && (ht ? (Et(et), et = -1) : ht = !0, V(_t, H - Y))) : (w.sortIndex = X, m(A, w), jt || at || (jt = !0, ut || (ut = !0, Zt()))), w;
    }, o.unstable_shouldYield = W, o.unstable_wrapCallback = function(w) {
      var M = B;
      return function() {
        var H = B;
        B = M;
        try {
          return w.apply(this, arguments);
        } finally {
          B = H;
        }
      };
    };
  })(Lo)), Lo;
}
var A0;
function $g() {
  return A0 || (A0 = 1, Ro.exports = Wg()), Ro.exports;
}
var Bo = { exports: {} }, fe = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _0;
function Fg() {
  if (_0) return fe;
  _0 = 1;
  var o = Jo();
  function m(U) {
    var S = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        S += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + U + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var r = {
    d: {
      f: y,
      r: function() {
        throw Error(m(522));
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
  }, h = Symbol.for("react.portal"), j = Symbol.for("react.recoverable"), O = Symbol.for("react.optimistic_key");
  function N(U, S, B) {
    var at = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: at == null ? null : at === O ? O : "" + at,
      children: U,
      containerInfo: S,
      implementation: B
    };
  }
  var A = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function q(U, S) {
    if (U === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.browser = function(U) {
    return { $$typeof: j, _reason: U };
  }, fe.createPortal = function(U, S) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(m(299));
    return N(U, S, null, B);
  }, fe.flushSync = function(U) {
    var S = A.T, B = r.p;
    try {
      if (A.T = null, r.p = 2, U) return U();
    } finally {
      A.T = S, r.p = B, r.d.f();
    }
  }, fe.preconnect = function(U, S) {
    typeof U == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(U, S));
  }, fe.prefetchDNS = function(U) {
    typeof U == "string" && r.d.D(U);
  }, fe.preinit = function(U, S) {
    if (typeof U == "string" && S && typeof S.as == "string") {
      var B = S.as, at = q(B, S.crossOrigin), jt = typeof S.integrity == "string" ? S.integrity : void 0, ht = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      B === "style" ? r.d.S(
        U,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: at,
          integrity: jt,
          fetchPriority: ht
        }
      ) : B === "script" && r.d.X(U, {
        crossOrigin: at,
        integrity: jt,
        fetchPriority: ht,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, fe.preinitModule = function(U, S) {
    if (typeof U == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var B = q(
            S.as,
            S.crossOrigin
          );
          r.d.M(U, {
            crossOrigin: B,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(U);
  }, fe.preload = function(U, S) {
    if (typeof U == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var B = S.as, at = q(B, S.crossOrigin);
      r.d.L(U, B, {
        crossOrigin: at,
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
  }, fe.preloadModule = function(U, S) {
    if (typeof U == "string")
      if (S) {
        var B = q(S.as, S.crossOrigin);
        r.d.m(U, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: B,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(U);
  }, fe.requestFormReset = function(U) {
    r.d.r(U);
  }, fe.unstable_batchedUpdates = function(U, S) {
    return U(S);
  }, fe.useFormState = function(U, S, B) {
    return A.H.useFormState(U, S, B);
  }, fe.useFormStatus = function() {
    return A.H.useHostTransitionStatus();
  }, fe.version = "19.3.1", fe;
}
var M0;
function Ig() {
  if (M0) return Bo.exports;
  M0 = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (m) {
        console.error(m);
      }
  }
  return o(), Bo.exports = Fg(), Bo.exports;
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
var O0;
function Pg() {
  if (O0) return yi;
  O0 = 1;
  var o = $g(), m = Jo(), y = Ig();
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
  function j(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function O(t) {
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
  function A(t) {
    if (j(t) !== t)
      throw Error(r(188));
  }
  function q(t) {
    var e = t.alternate;
    if (!e) {
      if (e = j(t), e === null) throw Error(r(188));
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
          if (i === l) return A(n), t;
          if (i === a) return A(n), e;
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var u = !1, s = n.child; s; ) {
          if (s === l) {
            u = !0, l = n, a = i;
            break;
          }
          if (s === a) {
            u = !0, a = n, l = i;
            break;
          }
          s = s.sibling;
        }
        if (!u) {
          for (s = i.child; s; ) {
            if (s === l) {
              u = !0, l = i, a = n;
              break;
            }
            if (s === a) {
              u = !0, a = i, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!u) throw Error(r(189));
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
  var et = Object.assign, it = Symbol.for("react.element"), Kt = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), Nt = Symbol.for("react.fragment"), Zt = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), Z = Symbol.for("react.consumer"), V = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), H = Symbol.for("react.suspense_list"), Y = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), yt = Symbol.for("react.activity"), Wt = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), p = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function J(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var vt = Symbol.for("react.client.reference");
  function xt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === vt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Nt:
        return "Fragment";
      case Bt:
        return "Profiler";
      case Zt:
        return "StrictMode";
      case M:
        return "Suspense";
      case H:
        return "SuspenseList";
      case yt:
        return "Activity";
      case p:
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
        case w:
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
  var mt = Array.isArray, K = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, We = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jn = [], _l = -1;
  function Ne(t) {
    return { current: t };
  }
  function d(t) {
    0 > _l || (t.current = jn[_l], jn[_l] = null, _l--);
  }
  function E(t, e) {
    _l++, jn[_l] = t.current, t.current = e;
  }
  var R = Ne(null), P = Ne(null), bt = Ne(null), Xt = Ne(null);
  function Be(t, e) {
    switch (E(bt, e), E(P, t), E(R, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? wh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = wh(e), t = Ch(e, t);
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
    d(R), d(P), d(bt);
  }
  function Iu(t) {
    var e = t.memoizedState;
    e !== null && (yn._currentValue = e.memoizedState, E(Xt, t)), e = R.current;
    var l = Ch(e, t.type);
    e !== l && (E(P, t), E(R, l));
  }
  function bi(t) {
    P.current === t && (d(R), d(P)), Xt.current === t && (d(Xt), yn._currentValue = We);
  }
  var Pu, Fo;
  function Ml(t) {
    if (Pu === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Pu = e && e[1] || "", Fo = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Pu + t + Fo;
  }
  var tc = !1;
  function ec(t, e) {
    if (!t || tc) return "";
    tc = !0;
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
                  var v = G;
                }
                Reflect.construct(t, [], D);
              } else {
                try {
                  D.call();
                } catch (G) {
                  v = G;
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
                v = G;
              }
              (D = t()) && typeof D.catch == "function" && D.catch(function() {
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
      var i = a.DetermineComponentFrameRoot(), u = i[0], s = i[1];
      if (u && s) {
        var f = u.split(`
`), x = s.split(`
`);
        for (n = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < x.length && !x[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === f.length || n === x.length)
          for (a = f.length - 1, n = x.length - 1; 1 <= a && 0 <= n && f[a] !== x[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (f[a] !== x[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || f[a] !== x[n]) {
                  var _ = `
` + f[a].replace(" at new ", " at ");
                  return t.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", t.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      tc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Ml(l) : "";
  }
  function K0(t, e) {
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
        return ec(t.type, !1);
      case 11:
        return ec(t.type.render, !1);
      case 1:
        return ec(t.type, !0);
      case 31:
        return Ml("Activity");
      case 30:
        return Ml("ViewTransition");
      default:
        return "";
    }
  }
  function Io(t) {
    try {
      var e = "", l = null;
      do
        e += K0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var lc = Object.prototype.hasOwnProperty, ac = o.unstable_scheduleCallback, nc = o.unstable_cancelCallback, J0 = o.unstable_shouldYield, W0 = o.unstable_requestPaint, Ae = o.unstable_now, $0 = o.unstable_getCurrentPriorityLevel, Po = o.unstable_ImmediatePriority, tr = o.unstable_UserBlockingPriority, xi = o.unstable_NormalPriority, F0 = o.unstable_LowPriority, er = o.unstable_IdlePriority, I0 = o.log, P0 = o.unstable_setDisableYieldValue, zn = null, _e = null;
  function Ol(t) {
    if (typeof I0 == "function" && P0(t), _e && typeof _e.setStrictMode == "function")
      try {
        _e.setStrictMode(zn, t);
      } catch {
      }
  }
  var Me = Math.clz32 ? Math.clz32 : lm, tm = Math.log, em = Math.LN2;
  function lm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (tm(t) / em | 0) | 0;
  }
  var Si = 256, ji = 262144, zi = 4194304;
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
  function Ei(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~i, a !== 0 ? n = na(a) : (u &= s, u !== 0 ? n = na(u) : l || (l = s & ~t, l !== 0 && (n = na(l))))) : (s = a & ~i, s !== 0 ? n = na(s) : u !== 0 ? n = na(u) : l || (l = a & ~t, l !== 0 && (n = na(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function En(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function lr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Me(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function am(t, e) {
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
  function ar() {
    var t = zi;
    return zi <<= 1, (zi & 62914560) === 0 && (zi = 4194304), t;
  }
  function ic(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Tn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function nm(t, e, l, a, n, i) {
    var u = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, f = t.expirationTimes, x = t.hiddenUpdates;
    for (l = u & ~l; 0 < l; ) {
      var _ = 31 - Me(l), D = 1 << _;
      s[_] = 0, f[_] = -1;
      var v = x[_];
      if (v !== null)
        for (x[_] = null, _ = 0; _ < v.length; _++) {
          var T = v[_];
          T !== null && (T.lane &= -536870913);
        }
      l &= ~D;
    }
    a !== 0 && nr(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function nr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Me(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ir(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Me(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ur(t, e) {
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
  function cc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function cr() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : g0(t.type));
  }
  function sr(t, e) {
    var l = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = l;
    }
  }
  var hl = Math.random().toString(36).slice(2), ie = "__reactFiber$" + hl, xe = "__reactProps$" + hl, Oa = "__reactContainer$" + hl, or = "__reactEvents$" + hl, im = "__reactListeners$" + hl, um = "__reactHandles$" + hl, rr = "__reactResources$" + hl, Nn = "__reactMarker$" + hl, Ti = "__reactLoad$" + hl;
  function Ni(t) {
    delete t[ie], delete t[xe], delete t[im], delete t[um];
  }
  function ia(t) {
    var e;
    if (e = t[ie]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[ie]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Wh(t); t !== null; ) {
            if (l = t[ie]) return l;
            t = Wh(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function wa(t) {
    if (t = t[ie] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function An(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Ca(t) {
    var e = t[rr];
    return e || (e = t[rr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Nn] = !0;
  }
  function fr(t) {
    t[Ti] = void 0;
  }
  var dr = /* @__PURE__ */ new Set(), hr = {};
  function ua(t, e) {
    Da(t, e), Da(t + "Capture", e);
  }
  function Da(t, e) {
    for (hr[t] = e, t = 0; t < e.length; t++)
      dr.add(e[t]);
  }
  var cm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mr = {}, gr = {};
  function sm(t) {
    return lc.call(gr, t) ? !0 : lc.call(mr, t) ? !1 : cm.test(t) ? gr[t] = !0 : (mr[t] = !0, !1);
  }
  var zt = !1;
  function pr() {
    var t = zt;
    return zt = !1, t;
  }
  function Ai(t, e, l) {
    if (sm(e))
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
  function _i(t, e, l) {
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
  function ml(t, e, l, a) {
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
  function yr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function om(t, e, l) {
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
  function sc(t) {
    if (!t._valueTracker) {
      var e = yr(t) ? "checked" : "value";
      t._valueTracker = om(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function vr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = yr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var rm = /[\n"\\]/g;
  function Ye(t) {
    return t.replace(
      rm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function oc(t, e, l, a, n, i, u, s) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Oe(e)) : t.value !== "" + Oe(e) && (t.value = "" + Oe(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? rc(t, Oe(t.value)) : rc(t, Oe(e)) : l != null ? rc(t, Oe(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Oe(s) : t.removeAttribute("name");
  }
  function br(t, e, l, a, n, i, u, s) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        sc(t);
        return;
      }
      l = l != null ? "" + Oe(l) : "", e = e != null ? "" + Oe(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), sc(t);
  }
  function rc(t, e) {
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
  function xr(t, e, l) {
    if (e != null && (e = "" + Oe(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Oe(l) : "";
  }
  function Sr(t, e, l, a) {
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
    l = Oe(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), sc(t);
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
  var fm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function jr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || fm.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function zr(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", zt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (jr(t, n, a), zt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && jr(t, i, e[i]);
  }
  function fc(t) {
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
  var dm = /* @__PURE__ */ new Map([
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
  ]), hm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Mi(t) {
    return hm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ll() {
  }
  var dc = null;
  function hc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ra = null, La = null;
  function Er(t) {
    var e = wa(t);
    if (e && (t = e.stateNode)) {
      var l = t[xe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (oc(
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
              'input[name="' + Ye(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[xe] || null;
                if (!n) throw Error(r(90));
                oc(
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
              a = l[e], a.form === t.form && vr(a);
          }
          break t;
        case "textarea":
          xr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ua(t, !!l.multiple, e, !1);
      }
    }
  }
  var mc = !1;
  function Tr(t, e, l) {
    if (mc) return t(e, l);
    mc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (mc = !1, (Ra !== null || La !== null) && (Mu(), Ra && (e = Ra, t = La, La = Ra = null, Er(e), t)))
        for (e = 0; e < t.length; e++) Er(t[e]);
    }
  }
  function _n(t, e) {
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
  var gl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gc = !1;
  if (gl)
    try {
      var Mn = {};
      Object.defineProperty(Mn, "passive", {
        get: function() {
          gc = !0;
        }
      }), window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
    } catch {
      gc = !1;
    }
  var wl = null, pc = null, Oi = null;
  function Nr() {
    if (Oi) return Oi;
    var t, e = pc, l = e.length, a, n = "value" in wl ? wl.value : wl.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var u = l - t;
    for (a = 1; a <= u && e[l - a] === n[i - a]; a++) ;
    return Oi = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function wi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ci() {
    return !0;
  }
  function Ar() {
    return !1;
  }
  function ge(t) {
    function e(l, a, n, i, u) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(i) : i[s]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Ci : Ar, this.isPropagationStopped = Ar, this;
    }
    return et(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ci);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ci);
      },
      persist: function() {
      },
      isPersistent: Ci
    }), e;
  }
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Di = ge(Cl), On = et({}, Cl, { view: 0, detail: 0 }), mm = ge(On), yc, vc, wn, Ui = et({}, On, {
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
    getModifierState: xc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== wn && (wn && t.type === "mousemove" ? (yc = t.screenX - wn.screenX, vc = t.screenY - wn.screenY) : vc = yc = 0, wn = t), yc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : vc;
    }
  }), _r = ge(Ui), gm = et({}, Ui, { dataTransfer: 0 }), pm = ge(gm), ym = et({}, On, { relatedTarget: 0 }), bc = ge(ym), vm = et({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), bm = ge(vm), xm = et({}, Cl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Sm = ge(xm), jm = et({}, Cl, { data: 0 }), Mr = ge(jm), zm = {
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
  }, Em = {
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
  }, Tm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Nm(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Tm[t]) ? !!e[t] : !1;
  }
  function xc() {
    return Nm;
  }
  var Am = et({}, On, {
    key: function(t) {
      if (t.key) {
        var e = zm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Em[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: xc,
    charCode: function(t) {
      return t.type === "keypress" ? wi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? wi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), _m = ge(Am), Mm = et({}, Ui, {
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
  }), Or = ge(Mm), Om = et({}, Cl, { submitter: 0 }), wm = ge(Om), Cm = et({}, On, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: xc
  }), Dm = ge(Cm), Um = et({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hm = ge(Um), Rm = et({}, Ui, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Lm = ge(Rm), Bm = et({}, Cl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ym = ge(Bm), qm = [9, 13, 27, 32], Sc = gl && "CompositionEvent" in window, Cn = null;
  gl && "documentMode" in document && (Cn = document.documentMode);
  var Gm = gl && "TextEvent" in window && !Cn, wr = gl && (!Sc || Cn && 8 < Cn && 11 >= Cn), Cr = " ", Dr = !1;
  function Ur(t, e) {
    switch (t) {
      case "keyup":
        return qm.indexOf(e.keyCode) !== -1;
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
  function Hr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ba = !1;
  function Zm(t, e) {
    switch (t) {
      case "compositionend":
        return Hr(e);
      case "keypress":
        return e.which !== 32 ? null : (Dr = !0, Cr);
      case "textInput":
        return t = e.data, t === Cr && Dr ? null : t;
      default:
        return null;
    }
  }
  function Vm(t, e) {
    if (Ba)
      return t === "compositionend" || !Sc && Ur(t, e) ? (t = Nr(), Oi = pc = wl = null, Ba = !1, t) : null;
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
        return wr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Xm = {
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
  function Rr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Xm[t.type] : e === "textarea";
  }
  function Lr(t, e, l, a) {
    Ra ? La ? La.push(a) : La = [a] : Ra = a, e = Hu(e, "onChange"), 0 < e.length && (l = new Di(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Dn = null, Un = null;
  function Qm(t) {
    Th(t, 0);
  }
  function Hi(t) {
    var e = An(t);
    if (vr(e)) return t;
  }
  function Br(t, e) {
    if (t === "change") return e;
  }
  var Yr = !1;
  if (gl) {
    var jc;
    if (gl) {
      var zc = "oninput" in document;
      if (!zc) {
        var qr = document.createElement("div");
        qr.setAttribute("oninput", "return;"), zc = typeof qr.oninput == "function";
      }
      jc = zc;
    } else jc = !1;
    Yr = jc && (!document.documentMode || 9 < document.documentMode);
  }
  function Gr() {
    Dn && (Dn.detachEvent("onpropertychange", Zr), Un = Dn = null);
  }
  function Zr(t) {
    if (t.propertyName === "value" && Hi(Un)) {
      var e = [];
      Lr(
        e,
        Un,
        t,
        hc(t)
      ), Tr(Qm, e);
    }
  }
  function km(t, e, l) {
    t === "focusin" ? (Gr(), Dn = e, Un = l, Dn.attachEvent("onpropertychange", Zr)) : t === "focusout" && Gr();
  }
  function Km(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hi(Un);
  }
  function Jm(t, e) {
    if (t === "click") return Hi(e);
  }
  function Wm(t, e) {
    if (t === "input" || t === "change")
      return Hi(e);
  }
  function $m(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var we = typeof Object.is == "function" ? Object.is : $m;
  function Hn(t, e) {
    if (we(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!lc.call(e, n) || !we(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Ec(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Vr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xr(t, e) {
    var l = Vr(t);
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
      l = Vr(l);
    }
  }
  function Qr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Qr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function kr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Ec(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Ec(t.document);
    }
    return e;
  }
  function Tc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Fm = gl && "documentMode" in document && 11 >= document.documentMode, Ya = null, Nc = null, Rn = null, Ac = !1;
  function Kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ac || Ya == null || Ya !== Ec(a) || (a = Ya, "selectionStart" in a && Tc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Rn && Hn(Rn, a) || (Rn = a, a = Hu(Nc, "onSelect"), 0 < a.length && (e = new Di(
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
  }, _c = {}, Jr = {};
  gl && (Jr = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function sa(t) {
    if (_c[t]) return _c[t];
    if (!qa[t]) return t;
    var e = qa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Jr)
        return _c[t] = e[l];
    return t;
  }
  var Wr = sa("animationend"), $r = sa("animationiteration"), Fr = sa("animationstart"), Im = sa("transitionrun"), Pm = sa("transitionstart"), t1 = sa("transitioncancel"), Ir = sa("transitionend"), Pr = /* @__PURE__ */ new Map(), Mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Mc.push("scrollEnd");
  function $e(t, e) {
    Pr.set(t, e), ua(e, [t]);
  }
  var e1 = 0;
  function pl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = tl.identifierPrefix;
    var l = e1++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function tf(t) {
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
    return t = tf(t), e = tf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ri = typeof reportError == "function" ? reportError : function(t) {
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
  }, qe = [], Ga = 0, Oc = 0;
  function Li() {
    for (var t = Ga, e = Oc = Ga = 0; e < t; ) {
      var l = qe[e];
      qe[e++] = null;
      var a = qe[e];
      qe[e++] = null;
      var n = qe[e];
      qe[e++] = null;
      var i = qe[e];
      if (qe[e++] = null, a !== null && n !== null) {
        var u = a.pending;
        u === null ? n.next = n : (n.next = u.next, u.next = n), a.pending = n;
      }
      i !== 0 && ef(l, n, i);
    }
  }
  function Bi(t, e, l, a) {
    qe[Ga++] = t, qe[Ga++] = e, qe[Ga++] = l, qe[Ga++] = a, Oc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function wc(t, e, l, a) {
    return Bi(t, e, l, a), Yi(t);
  }
  function oa(t, e) {
    return Bi(t, null, null, e), Yi(t);
  }
  function ef(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Me(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function Yi(t) {
    if (50 < ni)
      throw ni = 0, _u = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Za = {};
  function l1(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Se(t, e, l, a) {
    return new l1(t, e, l, a);
  }
  function Cc(t) {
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
  function lf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function qi(t, e, l, a, n, i) {
    var u = 0;
    if (a = t, typeof a == "function") Cc(a) && (u = 1);
    else if (typeof a == "string")
      u = Og(
        t,
        l,
        R.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case yt:
          return t = Se(31, l, e, n), t.elementType = yt, t.lanes = i, t;
        case Nt:
          return ra(l.children, n, i, e);
        case Zt:
          u = 8, n |= 24;
          break;
        case Bt:
          return t = Se(12, l, e, n | 2), t.elementType = Bt, t.lanes = i, t;
        case M:
          return t = Se(13, l, e, n), t.elementType = M, t.lanes = i, t;
        case H:
          return t = Se(19, l, e, n), t.elementType = H, t.lanes = i, t;
        case Wt:
        case p:
          return t = n | 32, t = Se(30, l, e, t), t.elementType = p, t.lanes = i, t.stateNode = {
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
              case w:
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
  function ra(t, e, l, a) {
    return t = Se(7, t, a, e), t.lanes = l, t;
  }
  function Dc(t, e, l) {
    return t = Se(6, t, null, e), t.lanes = l, t;
  }
  function af(t) {
    var e = Se(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Uc(t, e, l) {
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
  var nf = /* @__PURE__ */ new WeakMap();
  function Ge(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = nf.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Io(e)
      }, nf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Io(e)
    };
  }
  var Va = [], Xa = 0, Gi = null, Ln = 0, Ze = [], Ve = 0, Dl = null, al = 1, nl = "";
  function bl(t, e) {
    Va[Xa++] = Ln, Va[Xa++] = Gi, Gi = t, Ln = e;
  }
  function uf(t, e, l) {
    Ze[Ve++] = al, Ze[Ve++] = nl, Ze[Ve++] = Dl, Dl = t;
    var a = al;
    t = nl;
    var n = 32 - Me(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Me(e) + n;
    if (30 < i) {
      var u = n - n % 5;
      i = (a & (1 << u) - 1).toString(32), a >>= u, n -= u, al = 1 << 32 - Me(e) + n | l << n | a, nl = i + t;
    } else
      al = 1 << i | l << n | a, nl = t;
  }
  function Zi(t) {
    t.return !== null && (bl(t, 1), uf(t, 1, 0));
  }
  function Hc(t) {
    for (; t === Gi; )
      Gi = Va[--Xa], Va[Xa] = null, Ln = Va[--Xa], Va[Xa] = null;
    for (; t === Dl; )
      Dl = Ze[--Ve], Ze[Ve] = null, nl = Ze[--Ve], Ze[Ve] = null, al = Ze[--Ve], Ze[Ve] = null;
  }
  function cf(t, e) {
    Ze[Ve++] = al, Ze[Ve++] = nl, Ze[Ve++] = Dl, al = e.id, nl = e.overflow, Dl = t;
  }
  var le = null, Rt = null, rt = !1, Ul = null, Xe = !1, Rc = Error(r(519));
  function Hl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Bn(Ge(e, t)), Rc;
  }
  function sf(t) {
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
        for (l = 0; l < ui.length; l++)
          dt(ui[l], e);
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
        dt("invalid", e), br(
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
        dt("invalid", e), Sr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Mh(e.textContent, l) ? (a.popover != null && (dt("beforetoggle", e), dt("toggle", e)), a.onScroll != null && dt("scroll", e), a.onScrollEnd != null && dt("scrollend", e), a.onClick != null && (e.onclick = ll), e = !0) : e = !1, e || Hl(t, !0);
  }
  function Vi(t) {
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
  function Qa(t) {
    if (t !== le) return !1;
    if (!rt) return Vi(t), rt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ho(t.type, t.memoizedProps)), l = !l), l && Rt && Hl(t), Vi(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Rt = Jh(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Rt = Jh(t);
    } else
      e === 27 ? (e = Rt, Fl(t.type) ? (t = jo, jo = null, Rt = t) : Rt = e) : Rt = le ? ke(t.stateNode.nextSibling) : null;
    return !0;
  }
  function fa() {
    Rt = le = null, rt = !1;
  }
  function Lc() {
    var t = Ul;
    return t !== null && (Ee === null ? Ee = t : Ee.push.apply(
      Ee,
      t
    ), Ul = null), t;
  }
  function Bn(t) {
    Ul === null ? Ul = [t] : Ul.push(t);
  }
  var Bc = Ne(null), da = null, xl = null;
  function Rl(t, e, l) {
    E(Bc, e._currentValue), e._currentValue = l;
  }
  function Sl(t) {
    t._currentValue = Bc.current, d(Bc);
  }
  function Xi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Yc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var u = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var s = i;
          i = n;
          for (var f = 0; f < e.length; f++)
            if (s.context === e[f]) {
              i.lanes |= l, s = i.alternate, s !== null && (s.lanes |= l), Xi(
                i.return,
                l,
                t
              ), a || (u = null);
              break t;
            }
          i = s.next;
        }
      } else if (n.tag === 18) {
        if (u = n.return, u === null) throw Error(r(341));
        u.lanes |= l, i = u.alternate, i !== null && (i.lanes |= l), Xi(u, l, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, u = n.alternate, u !== null && (u.lanes |= l), Xi(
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
  function ha(t, e, l, a) {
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
          var s = n.type;
          we(n.pendingProps.value, u.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === Xt.current) {
        if (u = n.alternate, u === null) throw Error(r(387));
        u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(yn) : t = [yn]);
      }
      n = n.return;
    }
    return t !== null && Yc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Qi(t) {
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
  function ma(t) {
    da = t, xl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ue(t) {
    return of(da, t);
  }
  function ki(t, e) {
    return da === null && ma(t), of(t, e);
  }
  function of(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, xl === null) {
      if (t === null) throw Error(r(308));
      xl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else xl = xl.next = e;
    return l;
  }
  var a1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, n1 = o.unstable_scheduleCallback, i1 = o.unstable_NormalPriority, $t = {
    $$typeof: V,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qc() {
    return {
      controller: new a1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yn(t) {
    t.refCount--, t.refCount === 0 && n1(i1, function() {
      t.controller.abort();
    });
  }
  function rf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var qn = null;
  function u1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Gn = null, Gc = 0, ga = 0, ka = null;
  function c1(t, e) {
    if (Gn === null) {
      var l = Gn = [];
      Gc = 0, ga = ao(), ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Gc++, e.then(ff, ff), e;
  }
  function ff() {
    if (--Gc === 0 && (qn = null, Gn !== null)) {
      ka !== null && (ka.status = "fulfilled");
      var t = Gn;
      Gn = null, ga = 0, ka = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function s1(t, e) {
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
  var df = K.S;
  K.S = function(t, e) {
    if (nh = Ae(), typeof e == "object" && e !== null && typeof e.then == "function" && c1(t, e), qn !== null)
      for (var l = fn; l !== null; )
        rf(l, qn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = fn; a !== null; )
        rf(a, l), a = a.next;
      if (ga !== 0) {
        a = qn, a === null && (a = qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    df !== null && df(t, e);
  };
  var pa = Ne(null);
  function Zc() {
    var t = pa.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function Ki(t, e) {
    e === null ? E(pa, pa.current) : E(pa, e.pool);
  }
  function hf() {
    var t = Zc();
    return t === null ? null : { parent: $t._currentValue, pool: t };
  }
  var Ka = Error(r(460)), Vc = Error(r(474)), Ji = Error(r(542)), Wi = { then: function() {
  } };
  function mf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function gf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ll, ll), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, yf(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ll, ll);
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
            throw t = e.reason, yf(t), t;
        }
        throw va = e, Ka;
    }
  }
  function ya(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (va = l, Ka) : l;
    }
  }
  var va = null;
  function pf() {
    if (va === null) throw Error(r(459));
    var t = va;
    return va = null, t;
  }
  function yf(t) {
    if (t === Ka || t === Ji)
      throw Error(r(483));
  }
  var Ja = null, Zn = 0;
  function $i(t) {
    var e = Zn;
    return Zn += 1, Ja === null && (Ja = []), gf(Ja, t, e);
  }
  function Ll(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Fi(t, e) {
    throw e.$$typeof === it ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function vf(t) {
    function e(b, g) {
      if (t) {
        var z = b.deletions;
        z === null ? (b.deletions = [g], b.flags |= 16) : z.push(g);
      }
    }
    function l(b, g) {
      if (!t) return null;
      for (; g !== null; )
        e(b, g), g = g.sibling;
      return null;
    }
    function a(b) {
      for (var g = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? g.set(b.index, b) : g.set(b.key, b), b = b.sibling;
      return g;
    }
    function n(b, g) {
      return b = vl(b, g), b.index = 0, b.sibling = null, b;
    }
    function i(b, g, z) {
      return b.index = z, t ? (z = b.alternate, z !== null ? (z = z.index, z < g ? (b.flags |= 2, g) : z) : (b.flags |= 134217730, g)) : (b.flags |= 1048576, g);
    }
    function u(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, g, z, C) {
      return g === null || g.tag !== 6 ? (g = Dc(z, b.mode, C), g.return = b, g) : (g = n(g, z), g.return = b, g);
    }
    function f(b, g, z, C) {
      var Q = z.type;
      return Q === Nt ? (b = _(
        b,
        g,
        z.props.children,
        C,
        z.key
      ), Ll(b, z), b) : g !== null && (g.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === X && ya(Q) === g.type) ? (g = n(g, z.props), Ll(g, z), g.return = b, g) : (g = qi(
        z.type,
        z.key,
        z.props,
        null,
        b.mode,
        C
      ), Ll(g, z), g.return = b, g);
    }
    function x(b, g, z, C) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== z.containerInfo || g.stateNode.implementation !== z.implementation ? (g = Uc(z, b.mode, C), g.return = b, g) : (g = n(g, z.children || []), g.return = b, g);
    }
    function _(b, g, z, C, Q) {
      return g === null || g.tag !== 7 ? (g = ra(
        z,
        b.mode,
        C,
        Q
      ), g.return = b, g) : (g = n(g, z), g.return = b, g);
    }
    function D(b, g, z) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = Dc(
          "" + g,
          b.mode,
          z
        ), g.return = b, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case Kt:
            return z = qi(
              g.type,
              g.key,
              g.props,
              null,
              b.mode,
              z
            ), Ll(z, g), z.return = b, z;
          case W:
            return g = Uc(
              g,
              b.mode,
              z
            ), g.return = b, g;
          case X:
            return g = ya(g), D(b, g, z);
        }
        if (mt(g) || J(g))
          return g = ra(
            g,
            b.mode,
            z,
            null
          ), g.return = b, g;
        if (typeof g.then == "function")
          return D(b, $i(g), z);
        if (g.$$typeof === V)
          return D(
            b,
            ki(b, g),
            z
          );
        Fi(b, g);
      }
      return null;
    }
    function v(b, g, z, C) {
      var Q = g !== null ? g.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return Q !== null ? null : s(b, g, "" + z, C);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Kt:
            return z.key === Q ? f(b, g, z, C) : null;
          case W:
            return z.key === Q ? x(b, g, z, C) : null;
          case X:
            return z = ya(z), v(b, g, z, C);
        }
        if (mt(z) || J(z))
          return Q !== null ? null : _(b, g, z, C, null);
        if (typeof z.then == "function")
          return v(
            b,
            g,
            $i(z),
            C
          );
        if (z.$$typeof === V)
          return v(
            b,
            g,
            ki(b, z),
            C
          );
        Fi(b, z);
      }
      return null;
    }
    function T(b, g, z, C, Q) {
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return b = b.get(z) || null, s(g, b, "" + C, Q);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Kt:
            return b = b.get(
              C.key === null ? z : C.key
            ) || null, f(g, b, C, Q);
          case W:
            return b = b.get(
              C.key === null ? z : C.key
            ) || null, x(g, b, C, Q);
          case X:
            return C = ya(C), T(
              b,
              g,
              z,
              C,
              Q
            );
        }
        if (mt(C) || J(C))
          return b = b.get(z) || null, _(g, b, C, Q, null);
        if (typeof C.then == "function")
          return T(
            b,
            g,
            z,
            $i(C),
            Q
          );
        if (C.$$typeof === V)
          return T(
            b,
            g,
            z,
            ki(g, C),
            Q
          );
        Fi(g, C);
      }
      return null;
    }
    function G(b, g, z, C) {
      for (var Q = null, pt = null, F = g, tt = g = 0, Pt = null; F !== null && tt < z.length; tt++) {
        F.index > tt ? (Pt = F, F = null) : Pt = F.sibling;
        var St = v(
          b,
          F,
          z[tt],
          C
        );
        if (St === null) {
          F === null && (F = Pt);
          break;
        }
        t && F && St.alternate === null && e(b, F), g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St, F = Pt;
      }
      if (tt === z.length)
        return l(b, F), rt && bl(b, tt), Q;
      if (F === null) {
        for (; tt < z.length; tt++)
          F = D(b, z[tt], C), F !== null && (g = i(
            F,
            g,
            tt
          ), pt === null ? Q = F : pt.sibling = F, pt = F);
        return rt && bl(b, tt), Q;
      }
      for (F = a(F); tt < z.length; tt++)
        Pt = T(
          F,
          b,
          tt,
          z[tt],
          C
        ), Pt !== null && (t && (St = Pt.alternate, St !== null && F.delete(St.key === null ? tt : St.key)), g = i(
          Pt,
          g,
          tt
        ), pt === null ? Q = Pt : pt.sibling = Pt, pt = Pt);
      return t && F.forEach(function(la) {
        return e(b, la);
      }), rt && bl(b, tt), Q;
    }
    function k(b, g, z, C) {
      if (z == null) throw Error(r(151));
      for (var Q = null, pt = null, F = g, tt = g = 0, Pt = null, St = z.next(); F !== null && !St.done; tt++, St = z.next()) {
        F.index > tt ? (Pt = F, F = null) : Pt = F.sibling;
        var la = v(b, F, St.value, C);
        if (la === null) {
          F === null && (F = Pt);
          break;
        }
        t && F && la.alternate === null && e(b, F), g = i(la, g, tt), pt === null ? Q = la : pt.sibling = la, pt = la, F = Pt;
      }
      if (St.done)
        return l(b, F), rt && bl(b, tt), Q;
      if (F === null) {
        for (; !St.done; tt++, St = z.next())
          St = D(b, St.value, C), St !== null && (g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St);
        return rt && bl(b, tt), Q;
      }
      for (F = a(F); !St.done; tt++, St = z.next())
        St = T(F, b, tt, St.value, C), St !== null && (t && (Pt = St.alternate, Pt !== null && F.delete(
          Pt.key === null ? tt : Pt.key
        )), g = i(St, g, tt), pt === null ? Q = St : pt.sibling = St, pt = St);
      return t && F.forEach(function(Zg) {
        return e(b, Zg);
      }), rt && bl(b, tt), Q;
    }
    function st(b, g, z, C) {
      if (typeof z == "object" && z !== null && z.type === Nt && z.key === null && z.props.ref === void 0 && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Kt:
            t: {
              for (var Q = z.key; g !== null; ) {
                if (g.key === Q) {
                  if (Q = z.type, Q === Nt) {
                    if (g.tag === 7) {
                      l(
                        b,
                        g.sibling
                      ), C = n(
                        g,
                        z.props.children
                      ), Ll(C, z), C.return = b, b = C;
                      break t;
                    }
                  } else if (g.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === X && ya(Q) === g.type) {
                    l(
                      b,
                      g.sibling
                    ), C = n(g, z.props), Ll(C, z), C.return = b, b = C;
                    break t;
                  }
                  l(b, g);
                  break;
                } else e(b, g);
                g = g.sibling;
              }
              z.type === Nt ? (C = ra(
                z.props.children,
                b.mode,
                C,
                z.key
              ), Ll(C, z), C.return = b, b = C) : (C = qi(
                z.type,
                z.key,
                z.props,
                null,
                b.mode,
                C
              ), Ll(C, z), C.return = b, b = C);
            }
            return u(b);
          case W:
            t: {
              for (Q = z.key; g !== null; ) {
                if (g.key === Q)
                  if (g.tag === 4 && g.stateNode.containerInfo === z.containerInfo && g.stateNode.implementation === z.implementation) {
                    l(
                      b,
                      g.sibling
                    ), C = n(g, z.children || []), C.return = b, b = C;
                    break t;
                  } else {
                    l(b, g);
                    break;
                  }
                else e(b, g);
                g = g.sibling;
              }
              C = Uc(z, b.mode, C), C.return = b, b = C;
            }
            return u(b);
          case X:
            return z = ya(z), st(
              b,
              g,
              z,
              C
            );
        }
        if (mt(z))
          return G(
            b,
            g,
            z,
            C
          );
        if (J(z)) {
          if (Q = J(z), typeof Q != "function") throw Error(r(150));
          return z = Q.call(z), k(
            b,
            g,
            z,
            C
          );
        }
        if (typeof z.then == "function")
          return st(
            b,
            g,
            $i(z),
            C
          );
        if (z.$$typeof === V)
          return st(
            b,
            g,
            ki(b, z),
            C
          );
        Fi(b, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, g !== null && g.tag === 6 ? (l(b, g.sibling), C = n(g, z), C.return = b, b = C) : (l(b, g), C = Dc(z, b.mode, C), C.return = b, b = C), u(b)) : l(b, g);
    }
    return function(b, g, z, C) {
      try {
        Zn = 0;
        var Q = st(
          b,
          g,
          z,
          C
        );
        return Ja = null, Q;
      } catch (F) {
        if (F === Ka || F === Ji) throw F;
        var pt = Se(29, F, null, b.mode);
        return pt.lanes = C, pt.return = b, pt;
      } finally {
      }
    };
  }
  var ba = vf(!0), bf = vf(!1), Bl = !1;
  function Xc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Qc(t, e) {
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
    if (a = a.shared, (At & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Yi(t), ef(t, null, l), e;
    }
    return Bi(t, a, e, l), Yi(t);
  }
  function Vn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ir(t, l);
    }
  }
  function kc(t, e) {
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
  var Kc = !1;
  function Xn() {
    if (Kc) {
      var t = ka;
      if (t !== null) throw t;
    }
  }
  function Qn(t, e, l, a) {
    Kc = !1;
    var n = t.updateQueue;
    Bl = !1;
    var i = n.firstBaseUpdate, u = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var f = s, x = f.next;
      f.next = null, u === null ? i = x : u.next = x, u = f;
      var _ = t.alternate;
      _ !== null && (_ = _.updateQueue, s = _.lastBaseUpdate, s !== u && (s === null ? _.firstBaseUpdate = x : s.next = x, _.lastBaseUpdate = f));
    }
    if (i !== null) {
      var D = n.baseState;
      u = 0, _ = x = f = null, s = i;
      do {
        var v = s.lane & -536870913, T = v !== s.lane;
        if (T ? (gt & v) === v : (a & v) === v) {
          v !== 0 && v === ga && (Kc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var G = t, k = s;
            v = e;
            var st = l;
            switch (k.tag) {
              case 1:
                if (G = k.payload, typeof G == "function") {
                  D = G.call(st, D, v);
                  break t;
                }
                D = G;
                break t;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = k.payload, v = typeof G == "function" ? G.call(st, D, v) : G, v == null) break t;
                D = et({}, D, v);
                break t;
              case 2:
                Bl = !0;
            }
          }
          v = s.callback, v !== null && (t.flags |= 64, T && (t.flags |= 8192), T = n.callbacks, T === null ? n.callbacks = [v] : T.push(v));
        } else
          T = {
            lane: v,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, _ === null ? (x = _ = T, f = D) : _ = _.next = T, u |= v;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          T = s, s = T.next, T.next = null, n.lastBaseUpdate = T, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (f = D), n.baseState = f, n.firstBaseUpdate = x, n.lastBaseUpdate = _, i === null && (n.shared.lanes = 0), Kl |= u, t.lanes = u, t.memoizedState = D;
    }
  }
  function xf(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Sf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        xf(l[t], e);
  }
  var Gl = Ne(null), Ii = Ne(0);
  function jf(t, e) {
    t = Nl, E(Ii, t), E(Gl, e), Nl = t | e.baseLanes;
  }
  function Jc() {
    E(Ii, Nl), E(Gl, Gl.current);
  }
  function Wc() {
    Nl = Ii.current, d(Gl), d(Ii);
  }
  var ce = Ne(null), me = null;
  function Zl(t) {
    var e = t.alternate;
    E(se, se.current & 1), E(ce, t), me === null && (e === null || Gl.current !== null || e.memoizedState !== null) && (me = t);
  }
  function $c(t) {
    E(se, se.current), E(ce, t), me === null && (me = t);
  }
  function zf(t) {
    t.tag === 22 ? (E(se, se.current), E(ce, t), me === null && (me = t)) : Vl();
  }
  function Vl() {
    E(se, se.current), E(ce, ce.current);
  }
  function Ce(t) {
    d(ce), me === t && (me = null), d(se);
  }
  var se = Ne(0);
  function kn(t, e) {
    E(ce, ce.current), E(se, e);
  }
  function Fc(t) {
    d(se), d(ce), me === t && (me = null);
  }
  function Pi(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || xo(l) || So(l)))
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
  var jl = 0, ct = null, Ut = null, Ft = null, tu = !1, Wa = !1, xa = !1, eu = 0, Kn = 0, $a = null, o1 = 0;
  function Qt() {
    throw Error(r(321));
  }
  function Ic(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!we(t[l], e[l])) return !1;
    return !0;
  }
  function Pc(t, e, l, a, n, i) {
    return jl = i, ct = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, K.H = t === null || t.memoizedState === null ? ud : cd, xa = !1, i = l(a, n), xa = !1, Wa && (i = Tf(
      e,
      l,
      a,
      n
    )), Ef(t), i;
  }
  function Ef(t) {
    K.H = su;
    var e = Ut !== null && Ut.next !== null;
    if (jl = 0, Ft = Ut = ct = null, tu = !1, Kn = 0, $a = null, e) throw Error(r(300));
    t === null || It || (t = t.dependencies, t !== null && Qi(t) && (It = !0));
  }
  function Tf(t, e, l, a) {
    ct = t;
    var n = 0;
    do {
      if (Wa && ($a = null), Kn = 0, Wa = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Ft = Ut = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      K.H = y1, i = e(l, a);
    } while (Wa);
    return i;
  }
  function r1() {
    var t = K.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Jn(e) : e, t = t.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== t && (ct.flags |= 1024), e;
  }
  function ts() {
    var t = eu !== 0;
    return eu = 0, t;
  }
  function es(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function ls(t) {
    if (tu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      tu = !1;
    }
    jl = 0, Ft = Ut = ct = null, Wa = !1, Kn = eu = 0, $a = null;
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
  function lu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jn(t) {
    var e = Kn;
    return Kn += 1, $a === null && ($a = []), t = gf($a, t, e), e = ct, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, K.H = e === null || e.memoizedState === null ? ud : cd), t;
  }
  function au(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Jn(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === V) return ue(t);
    }
    throw Error(r(438, String(t)));
  }
  function as(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = lu(), ct.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = de;
    return e.index++, l;
  }
  function zl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function nu(t) {
    var e = Jt();
    return ns(e, Ut, t);
  }
  function ns(t, e, l) {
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
      var s = u = null, f = null, x = e, _ = !1;
      do {
        var D = x.lane & -536870913;
        if (D !== x.lane ? (gt & D) === D : (jl & D) === D) {
          var v = x.revertLane;
          if (v === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }), D === ga && (_ = !0);
          else if ((jl & v) === v) {
            x = x.next, v === ga && (_ = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, f === null ? (s = f = D, u = i) : f = f.next = D, ct.lanes |= v, Kl |= v;
          D = x.action, xa && l(i, D), i = x.hasEagerState ? x.eagerState : l(i, D);
        } else
          v = {
            lane: D,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, f === null ? (s = f = v, u = i) : f = f.next = v, ct.lanes |= D, Kl |= D;
        x = x.next;
      } while (x !== null && x !== e);
      if (f === null ? u = i : f.next = s, !we(i, t.memoizedState) && (It = !0, _ && (l = ka, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = u, t.baseQueue = f, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function is(t) {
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
  function Nf(t, e, l) {
    var a = ct, n = Jt(), i = rt;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var u = !we(
      (Ut || n).memoizedState,
      l
    );
    if (u && (n.memoizedState = l, It = !0), n = n.queue, ss(Mf.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, Fa(
      t ? 9 : 8,
      { destroy: void 0 },
      _f.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Ht === null) throw Error(r(349));
      i || (jl & 127) !== 0 || Af(a, e, l);
    }
    return l;
  }
  function Af(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ct.updateQueue, e === null ? (e = lu(), ct.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function _f(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Of(e) && wf(t);
  }
  function Mf(t, e, l) {
    return l(function() {
      Of(e) && wf(t);
    });
  }
  function Of(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !we(t, l);
    } catch {
      return !0;
    }
  }
  function wf(t) {
    var e = oa(t, 2);
    e !== null && Te(e, t, 2);
  }
  function us(t) {
    var e = pe();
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
      lastRenderedReducer: zl,
      lastRenderedState: t
    }, e;
  }
  function Cf(t, e, l, a) {
    return t.baseState = l, ns(
      t,
      Ut,
      typeof a == "function" ? a : zl
    );
  }
  function f1(t, e, l, a, n) {
    if (cu(t)) throw Error(r(485));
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
      K.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Df(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Df(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = K.T, u = {};
      u.types = i !== null ? i.types : null, K.T = u;
      try {
        var s = l(n, a), f = K.S;
        f !== null && f(u, s), Uf(t, e, s);
      } catch (x) {
        cs(t, e, x);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), K.T = i;
      }
    } else
      try {
        i = l(n, a), Uf(t, e, i);
      } catch (x) {
        cs(t, e, x);
      }
  }
  function Uf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Hf(t, e, a);
      },
      function(a) {
        return cs(t, e, a);
      }
    ) : Hf(t, e, l);
  }
  function Hf(t, e, l) {
    e.status = "fulfilled", e.value = l, Rf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Df(t, l)));
  }
  function cs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Rf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Rf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Lf(t, e) {
    return e;
  }
  function Bf(t, e) {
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
            Hl(a);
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
      lastRenderedReducer: Lf,
      lastRenderedState: e
    }, l.queue = a, l = ad.bind(
      null,
      ct,
      a
    ), a.dispatch = l, a = us(!1), i = hs.bind(
      null,
      ct,
      !1,
      a.queue
    ), a = pe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = f1.bind(
      null,
      ct,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Yf(t) {
    var e = Jt();
    return qf(e, Ut, t);
  }
  function qf(t, e, l) {
    if (e = ns(
      t,
      e,
      Lf
    )[0], t = nu(zl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Jn(e);
      } catch (u) {
        throw u === Ka ? Ji : u;
      }
    else a = e;
    e = Jt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (ct.flags |= 2048, Fa(
      9,
      { destroy: void 0 },
      d1.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function d1(t, e) {
    t.action = e;
  }
  function Gf(t) {
    var e = Jt(), l = Ut;
    if (l !== null)
      return qf(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Fa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ct.updateQueue, e === null && (e = lu(), ct.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Zf() {
    return Jt().memoizedState;
  }
  function iu(t, e, l, a) {
    var n = pe();
    ct.flags |= t, n.memoizedState = Fa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function uu(t, e, l, a) {
    var n = Jt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ut !== null && a !== null && Ic(a, Ut.memoizedState.deps) ? n.memoizedState = Fa(e, i, l, a) : (ct.flags |= t, n.memoizedState = Fa(
      1 | e,
      i,
      l,
      a
    ));
  }
  function Vf(t, e) {
    iu(8390656, 8, t, e);
  }
  function ss(t, e) {
    uu(2048, 8, t, e);
  }
  function h1(t) {
    ct.flags |= 4;
    var e = ct.updateQueue;
    if (e === null)
      e = lu(), ct.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Xf(t) {
    var e = Jt().memoizedState;
    return h1({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Qf(t, e) {
    return uu(4, 2, t, e);
  }
  function kf(t, e) {
    return uu(4, 4, t, e);
  }
  function Kf(t, e) {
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
  function Jf(t, e, l) {
    l = l != null ? l.concat([t]) : null, uu(4, 4, Kf.bind(null, e, t), l);
  }
  function os() {
  }
  function Wf(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && Ic(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function $f(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && Ic(e, a[1]))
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
  function rs(t, e, l) {
    return l === void 0 || (jl & 1073741824) !== 0 && (gt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = uh(), ct.lanes |= t, Kl |= t, l);
  }
  function Ff(t, e, l, a) {
    return we(l, e) ? l : Gl.current !== null ? (t = rs(t, l, a), we(t, e) || (It = !0), t) : (jl & 106) === 0 || (jl & 1073741824) !== 0 && (gt & 261930) === 0 ? (It = !0, t.memoizedState = l) : (t = uh(), ct.lanes |= t, Kl |= t, e);
  }
  function If(t, e, l, a, n) {
    var i = lt.p;
    lt.p = i !== 0 && 8 > i ? i : 8;
    var u = K.T, s = {};
    s.types = u !== null ? u.types : null, K.T = s, hs(t, !1, e, l);
    try {
      var f = n(), x = K.S;
      if (x !== null && x(s, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var _ = s1(
          f,
          a
        );
        Wn(
          t,
          e,
          _,
          Re(t)
        );
      } else
        Wn(
          t,
          e,
          a,
          Re(t)
        );
    } catch (D) {
      Wn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: D },
        Re()
      );
    } finally {
      lt.p = i, u !== null && s.types !== null && (u.types = s.types), K.T = u;
    }
  }
  function m1() {
  }
  function fs(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = Pf(t).queue;
    If(
      t,
      n,
      e,
      We,
      l === null ? m1 : function() {
        return td(t), l(a);
      }
    );
  }
  function Pf(t) {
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
        lastRenderedReducer: zl,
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
        lastRenderedReducer: zl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function td(t) {
    var e = Pf(t);
    e.next === null && (e = t.alternate.memoizedState), Wn(
      t,
      e.next.queue,
      {},
      Re()
    );
  }
  function ds() {
    return ue(yn);
  }
  function ed() {
    return Jt().memoizedState;
  }
  function ld() {
    return Jt().memoizedState;
  }
  function g1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Re();
          t = Yl(l);
          var a = ql(e, t, l);
          a !== null && (Te(a, e, l), Vn(a, e, l)), e = { cache: qc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function p1(t, e, l) {
    var a = Re();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, cu(t) ? nd(e, l) : (l = wc(t, e, l, a), l !== null && (Te(l, t, a), id(l, e, a)));
  }
  function ad(t, e, l) {
    var a = Re();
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
    if (cu(t)) nd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, s = i(u, l);
          if (n.hasEagerState = !0, n.eagerState = s, we(s, u))
            return Bi(t, e, n, 0), Ht === null && Li(), !1;
        } catch {
        } finally {
        }
      if (l = wc(t, e, n, a), l !== null)
        return Te(l, t, a), id(l, e, a), !0;
    }
    return !1;
  }
  function hs(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: ao(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, cu(t)) {
      if (e) throw Error(r(479));
    } else
      e = wc(
        t,
        l,
        a,
        2
      ), e !== null && Te(e, t, 2);
  }
  function cu(t) {
    var e = t.alternate;
    return t === ct || e !== null && e === ct;
  }
  function nd(t, e) {
    Wa = tu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function id(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ir(t, l);
    }
  }
  var su = {
    readContext: ue,
    use: au,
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
  }, ud = {
    readContext: ue,
    use: au,
    useCallback: function(t, e) {
      return pe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ue,
    useEffect: Vf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, iu(
        4194308,
        4,
        Kf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return iu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      iu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = pe();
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
      var a = pe();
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
      }, a.queue = t, t = t.dispatch = p1.bind(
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
      t = us(t);
      var e = t.queue, l = ad.bind(null, ct, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: os,
    useDeferredValue: function(t, e) {
      var l = pe();
      return rs(l, t, e);
    },
    useTransition: function() {
      var t = us(!1);
      return t = If.bind(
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
        (gt & 127) !== 0 || Af(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, Vf(Mf.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, Fa(
        9,
        { destroy: void 0 },
        _f.bind(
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
        var l = nl, a = al;
        l = (a & ~(1 << 32 - Me(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = eu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = o1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: ds,
    useFormState: Bf,
    useActionState: Bf,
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
      return e.queue = l, e = hs.bind(
        null,
        ct,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: as,
    useCacheRefresh: function() {
      return pe().memoizedState = g1.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var e = pe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((At & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, cd = {
    readContext: ue,
    use: au,
    useCallback: Wf,
    useContext: ue,
    useEffect: ss,
    useImperativeHandle: Jf,
    useInsertionEffect: Qf,
    useLayoutEffect: kf,
    useMemo: $f,
    useReducer: nu,
    useRef: Zf,
    useState: function() {
      return nu(zl);
    },
    useDebugValue: os,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Ff(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = nu(zl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Nf,
    useId: ed,
    useHostTransitionStatus: ds,
    useFormState: Yf,
    useActionState: Yf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Cf(l, Ut, t, e);
    },
    useMemoCache: as,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  }, y1 = {
    readContext: ue,
    use: au,
    useCallback: Wf,
    useContext: ue,
    useEffect: ss,
    useImperativeHandle: Jf,
    useInsertionEffect: Qf,
    useLayoutEffect: kf,
    useMemo: $f,
    useReducer: is,
    useRef: Zf,
    useState: function() {
      return is(zl);
    },
    useDebugValue: os,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Ut === null ? rs(l, t, e) : Ff(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = is(zl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Jn(t),
        e
      ];
    },
    useSyncExternalStore: Nf,
    useId: ed,
    useHostTransitionStatus: ds,
    useFormState: Gf,
    useActionState: Gf,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Ut !== null ? Cf(l, Ut, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: as,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  };
  function ms(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : et({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var gs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (Te(e, t, a), Vn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Re(), n = Yl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (Te(e, t, a), Vn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Re(), a = Yl(l);
      a.tag = 2, e != null && (a.callback = e), e = ql(t, a, l), e !== null && (Te(e, t, l), Vn(e, t, l));
    }
  };
  function sd(t, e, l, a, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, u) : e.prototype && e.prototype.isPureReactComponent ? !Hn(l, a) || !Hn(n, i) : !0;
  }
  function od(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && gs.enqueueReplaceState(e, e.state, null);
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
  function rd(t) {
    Ri(t);
  }
  function fd(t) {
    console.error(t);
  }
  function dd(t) {
    Ri(t);
  }
  function ou(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function hd(t, e, l) {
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
  function ps(t, e, l) {
    return l = Yl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      ou(t, e);
    }, l;
  }
  function md(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function gd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        hd(e, l, a);
      };
    }
    var u = l.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      hd(e, l, a), typeof n != "function" && (Jl === null ? Jl = /* @__PURE__ */ new Set([this]) : Jl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function v1(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ha(
        e,
        l,
        n,
        !0
      ), l = ce.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return me === null ? Ou() : l.alternate === null && kt === 0 && (kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Wi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), to(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Wi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), to(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return to(t, a, n), Ou(), !1;
    }
    if (rt)
      return e = ce.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Rc && (t = Error(r(422), { cause: a }), Bn(Ge(t, l)))) : (a !== Rc && (e = Error(r(423), {
        cause: a
      }), Bn(
        Ge(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ge(a, l), n = ps(
        t.stateNode,
        a,
        n
      ), kc(t, n), kt !== 4 && (kt = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Ge(i, l), ai === null ? ai = [i] : ai.push(i), kt !== 4 && (kt = 2), e === null) return !0;
    a = Ge(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = ps(l.stateNode, a, t), kc(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Jl === null || !Jl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = md(n), gd(
              n,
              t,
              l,
              a
            ), kc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ys = Error(r(461)), It = !1;
  function te(t, e, l, a) {
    e.child = t === null ? bf(e, null, l, a) : ba(
      e,
      t.child,
      l,
      a
    );
  }
  function pd(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var u = {};
      for (var s in a)
        s !== "ref" && (u[s] = a[s]);
    } else u = a;
    return ma(e), a = Pc(
      t,
      e,
      l,
      u,
      i,
      n
    ), s = ts(), t !== null && !It ? (es(t, e, n), El(t, e, n)) : (rt && s && Zi(e), e.flags |= 1, te(t, e, a, n), e.child);
  }
  function yd(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Cc(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, vd(
        t,
        e,
        i,
        a,
        n
      )) : (t = qi(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Ts(t, n)) {
      var u = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Hn, l(u, a) && t.ref === e.ref)
        return El(t, e, n);
    }
    return e.flags |= 1, t = vl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function vd(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Hn(i, a) && t.ref === e.ref)
        if (It = !1, e.pendingProps = a = i, Ts(t, n))
          (t.flags & 131072) !== 0 && (It = !0);
        else
          return e.lanes = t.lanes, El(t, e, n);
    }
    return vs(
      t,
      e,
      l,
      a,
      n
    );
  }
  function bd(t, e, l, a) {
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
        return xd(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ki(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? jf(e, i) : Jc(), zf(e);
      else
        return a = e.lanes = 536870912, xd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (Ki(e, i.cachePool), jf(e, i), Vl(), e.memoizedState = null) : (t !== null && Ki(e, null), Jc(), Vl());
    return te(t, e, n, l), e.child;
  }
  function $n(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, l, a, n) {
    var i = Zc();
    return i = i === null ? null : { parent: $t._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && Ki(e, null), Jc(), zf(e), t !== null && ha(t, e, a, !0), e.childLanes = n, null;
  }
  function ru(t, e) {
    return e = fu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Sd(t, e, l) {
    return ba(e, t.child, null, l), t = ru(e, e.pendingProps), t.flags |= 2, Ce(e), e.memoizedState = null, t;
  }
  function b1(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (rt) {
        if (a.mode === "hidden")
          return t = ru(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, $n(null, t);
        if ($c(e), (t = Rt) ? (t = Kh(
          t,
          Xe
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: al, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, le = e, Rt = null)) : t = null, t === null) throw Hl(e);
        return e.lanes = 536870912, null;
      }
      return ru(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if ($c(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Sd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (It || ha(t, e, l, !1), n = (l & t.childLanes) !== 0, It || n) {
        if (Gl.current === null) {
          if (a = Ht, a !== null && (u = ur(a, l), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, oa(t, u), Te(a, t, u), ys;
          Ou();
        }
        e = Sd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Rt = ke(u.nextSibling), le = e, rt = !0, Ul = null, Xe = !1, t !== null && cf(e, t), e = ru(e, a), e.flags |= 134221824;
      return e;
    }
    return t = vl(t.child, {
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
  function vs(t, e, l, a, n) {
    return ma(e), l = Pc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ts(), t !== null && !It ? (es(t, e, n), El(t, e, n)) : (rt && a && Zi(e), e.flags |= 1, te(t, e, l, n), e.child);
  }
  function jd(t, e, l, a, n, i) {
    return ma(e), e.updateQueue = null, l = Tf(
      e,
      a,
      l,
      n
    ), Ef(t), a = ts(), t !== null && !It ? (es(t, e, i), El(t, e, i)) : (rt && a && Zi(e), e.flags |= 1, te(t, e, l, i), e.child);
  }
  function zd(t, e, l, a, n) {
    if (ma(e), e.stateNode === null) {
      var i = Za, u = l.contextType;
      typeof u == "object" && u !== null && (i = ue(u)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = gs, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, Xc(e), u = l.contextType, i.context = typeof u == "object" && u !== null ? ue(u) : Za, i.state = e.memoizedState, u = l.getDerivedStateFromProps, typeof u == "function" && (ms(
        e,
        l,
        u,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && gs.enqueueReplaceState(i, i.state, null), Qn(e, a, i, n), Xn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var s = e.memoizedProps, f = Sa(l, s);
      i.props = f;
      var x = i.context, _ = l.contextType;
      u = Za, typeof _ == "object" && _ !== null && (u = ue(_));
      var D = l.getDerivedStateFromProps;
      _ = typeof D == "function" || typeof i.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, _ || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s || x !== u) && od(
        e,
        i,
        a,
        u
      ), Bl = !1;
      var v = e.memoizedState;
      i.state = v, Qn(e, a, i, n), Xn(), x = e.memoizedState, s || v !== x || Bl ? (typeof D == "function" && (ms(
        e,
        l,
        D,
        a
      ), x = e.memoizedState), (f = Bl || sd(
        e,
        l,
        f,
        a,
        v,
        x,
        u
      )) ? (_ || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), i.props = a, i.state = x, i.context = u, a = f) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, Qc(t, e), u = e.memoizedProps, _ = Sa(l, u), i.props = _, D = e.pendingProps, v = i.context, x = l.contextType, f = Za, typeof x == "object" && x !== null && (f = ue(x)), s = l.getDerivedStateFromProps, (x = typeof s == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== D || v !== f) && od(
        e,
        i,
        a,
        f
      ), Bl = !1, v = e.memoizedState, i.state = v, Qn(e, a, i, n), Xn();
      var T = e.memoizedState;
      u !== D || v !== T || Bl || t !== null && t.dependencies !== null && Qi(t.dependencies) ? (typeof s == "function" && (ms(
        e,
        l,
        s,
        a
      ), T = e.memoizedState), (_ = Bl || sd(
        e,
        l,
        _,
        a,
        v,
        T,
        f
      ) || t !== null && t.dependencies !== null && Qi(t.dependencies)) ? (x || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, T, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        T,
        f
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = T), i.props = a, i.state = T, i.context = f, a = _) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && v === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, Ia(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = ba(
      e,
      t.child,
      null,
      n
    ), e.child = ba(
      e,
      null,
      l,
      n
    )) : te(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = El(
      t,
      e,
      n
    ), t;
  }
  function Ed(t, e, l, a) {
    return fa(), e.flags |= 256, te(t, e, l, a), e.child;
  }
  var bs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function xs(t) {
    return { baseLanes: t, cachePool: hf() };
  }
  function Ss(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= He), t;
  }
  function Td(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (se.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (rt) {
        if (n ? Zl(e) : Vl(), (t = Rt) ? (t = Kh(
          t,
          Xe
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Dl !== null ? { id: al, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, le = e, Rt = null)) : t = null, t === null) throw Hl(e);
        return So(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Vl(), n = e.mode, i = fu(
        { mode: "hidden", children: i },
        n
      ), a = ra(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = xs(l), a.childLanes = Ss(
        t,
        u,
        l
      ), e.memoizedState = bs, $n(null, a)) : (Zl(e), js(e, i));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (f !== null)
        return x1(
          t,
          e,
          i,
          u,
          a,
          f,
          s,
          l
        );
    }
    return n ? (Vl(), n = a.fallback, i = e.mode, s = t.child, f = s.sibling, a = vl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, f !== null ? n = vl(f, n) : (n = ra(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, $n(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = xs(l) : (i = n.cachePool, i !== null ? (s = $t._currentValue, i = i.parent !== s ? { parent: s, pool: s } : i) : i = hf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Ss(
      t,
      u,
      l
    ), e.memoizedState = bs, $n(t.child, a)) : (Zl(e), l = t.child, t = l.sibling, l = vl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function js(t, e) {
    return e = fu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function fu(t, e) {
    return t = Se(22, t, null, e), t.lanes = 0, t;
  }
  function du(t, e, l) {
    return ba(e, t.child, null, l), t = js(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function x1(t, e, l, a, n, i, u, s) {
    if (l)
      return e.flags & 256 ? (Zl(e), e.flags &= -257, du(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Vl(), e.child = t.child, e.flags |= 128, null) : (Vl(), i = n.fallback, u = e.mode, n = fu(
        { mode: "visible", children: n.children },
        u
      ), i = ra(
        i,
        u,
        s,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, ba(e, t.child, null, s), n = e.child, n.memoizedState = xs(s), n.childLanes = Ss(
        t,
        a,
        s
      ), e.memoizedState = bs, $n(null, n));
    if (Zl(e), So(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Bn({ value: n, source: null, stack: null })), du(
        t,
        e,
        s
      );
    }
    if (It || ha(t, e, s, !1), a = (s & t.childLanes) !== 0, It || a) {
      if (Gl.current !== null)
        return du(
          t,
          e,
          s
        );
      if (a = Ht, a !== null && (n = ur(
        a,
        s
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, oa(t, n), Te(a, t, n), ys;
      return xo(i) || Ou(), du(
        t,
        e,
        s
      );
    }
    return xo(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Rt = ke(i.nextSibling), le = e, rt = !0, Ul = null, Xe = !1, t !== null && cf(e, t), e = js(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Nd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Xi(t.return, e, l);
  }
  function Ad(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Pi(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function hu(t, e, l, a, n, i) {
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
  function zs(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Es(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var u = se.current;
    if (e.flags & 128)
      return kn(e, u), null;
    var s = (u & 2) !== 0;
    if (s ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, kn(e, u), n === "backwards" && t !== null ? (zs(t), te(t, e, a, l), zs(t)) : te(t, e, a, l), a = rt ? Ln : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Nd(t, l, e);
        else if (t.tag === 19)
          Nd(t, l, e);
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, zs(e)), hu(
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
          if (t = n.alternate, t !== null && Pi(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        hu(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        hu(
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
        l = Ad(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), hu(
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
  function _d(t, e, l) {
    var a = e.pendingProps;
    return Rl(e, e.type, a.value), te(t, e, a.children, l), e.child;
  }
  function El(t, e, l) {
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
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, l = vl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = vl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Ts(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Qi(t)));
  }
  function S1(t, e, l) {
    switch (e.tag) {
      case 3:
        Be(e, e.stateNode.containerInfo), Rl(e, $t, t.memoizedState.cache), fa();
        break;
      case 27:
      case 5:
        Iu(e);
        break;
      case 4:
        Be(e, e.stateNode.containerInfo);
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
          return e.flags |= 128, $c(e), null;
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
          return a || (l & n) !== 0 ? Td(t, e, l) : (Zl(e), t = El(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Zl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Es(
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
            return Es(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), kn(e, se.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, bd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Rl(e, $t, t.memoizedState.cache);
    }
    return El(t, e, l);
  }
  function Md(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        It = !0;
      else {
        if (!Ts(t, l) && (e.flags & 128) === 0)
          return It = !1, S1(
            t,
            e,
            l
          );
        It = (t.flags & 131072) !== 0;
      }
    else
      It = !1, rt && (e.flags & 1048576) !== 0 && uf(e, Ln, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ya(e.elementType), e.type = t, typeof t == "function")
            Cc(t) ? (a = Sa(t, a), e.tag = 1, e = zd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = vs(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === w) {
                e.tag = 11, e = pd(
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
              } else if (n === V) {
                e.tag = 10, e.type = t, e = _d(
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
        return vs(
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
        ), zd(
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
          n = i.element, Qc(t, e), Qn(e, a, null, l);
          var u = e.memoizedState;
          if (a = u.cache, Rl(e, $t, a), a !== i.cache && Yc(
            e,
            [$t],
            l,
            !0
          ), Xn(), a = u.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Ed(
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
              ), Bn(n), e = Ed(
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
              for (Rt = ke(t.firstChild), le = e, rt = !0, Ul = null, Xe = !0, l = bf(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (fa(), a === n) {
              e = El(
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
        return Ia(t, e), t === null ? (l = t0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : rt || (e.stateNode = Dh(
          e.type,
          e.pendingProps,
          bt.current,
          e
        )) : e.memoizedState = t0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Iu(e), t === null && rt && (a = e.stateNode = $h(
          e.type,
          e.pendingProps,
          bt.current
        ), le = e, Xe = !0, n = Rt, Fl(e.type) ? (jo = n, Rt = ke(a.firstChild)) : Rt = n), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ia(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && rt && ((n = a = Rt) && (a = gg(
          a,
          e.type,
          e.pendingProps,
          Xe
        ), a !== null ? (e.stateNode = a, le = e, Rt = ke(a.firstChild), Xe = !1, n = !0) : n = !1), n || Hl(e)), Iu(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, a = i.children, ho(n, i) ? a = null : u !== null && ho(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = Pc(
          t,
          e,
          r1,
          null,
          null,
          l
        ), yn._currentValue = n), Ia(t, e), te(t, e, a, l), e.child;
      case 6:
        return t === null && rt && ((t = l = Rt) && (l = pg(
          l,
          e.pendingProps,
          Xe
        ), l !== null ? (e.stateNode = l, le = e, Rt = null, t = !0) : t = !1), t || Hl(e)), null;
      case 13:
        return Td(t, e, l);
      case 4:
        return Be(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ba(
          e,
          null,
          a,
          l
        ) : te(t, e, a, l), e.child;
      case 11:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ia(t, e), te(t, e, a, l), e.child;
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
        return _d(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ma(e), n = ue(n), a = a(n), e.flags |= 1, te(t, e, a, l), e.child;
      case 14:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Es(t, e, l);
      case 31:
        return b1(t, e, l);
      case 22:
        return bd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ma(e), a = ue($t), t === null ? (n = Zc(), n === null && (n = Ht, i = qc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, Xc(e), Rl(e, $t, n)) : ((t.lanes & l) !== 0 && (Qc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Rl(e, $t, a)) : (a = i.cache, Rl(e, $t, a), a !== n.cache && Yc(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : rt && Zi(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ia(t, e), te(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Tl(t) {
    t.flags |= 4;
  }
  function Ns(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? n0(e, a) : n0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (rh()) t.flags |= 8192;
        else
          throw va = Wi, Vc;
    } else t.flags &= -16777217;
  }
  function Od(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !i0(e))
      if (rh()) t.flags |= 8192;
      else
        throw va = Wi, Vc;
  }
  function mu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ar() : 536870912, t.lanes |= e, an |= e);
  }
  function Fn(t, e) {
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
  function j1(t, e, l) {
    var a = e.pendingProps;
    switch (Hc(e), e.tag) {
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Sl($t), he(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Qa(e) ? Tl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Lc())), Lt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Tl(e), i !== null ? (Lt(e), Od(e, i)) : (Lt(e), Ns(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (Tl(e), Lt(e), Od(e, i)) : (Lt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Tl(e), Lt(e), Ns(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (bi(e), l = bt.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          t = R.current, Qa(e) ? sf(e) : (t = $h(n, a, l), e.stateNode = t, Tl(e));
        }
        return Lt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (bi(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Tl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Lt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = R.current, Qa(e))
            sf(e);
          else {
            var u = si(
              bt.current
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
            a && Tl(e);
          }
        }
        return Lt(e), e.subtreeFlags &= -33554433, Ns(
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
          if (t = bt.current, Qa(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = le, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ie] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Mh(t.nodeValue, l)), t || Hl(e, !0);
          } else
            t = si(t).createTextNode(
              a
            ), t[ie] = e, e.stateNode = t;
        }
        return Lt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Qa(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ie] = e;
            } else
              fa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), t = !1;
          } else
            l = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Lt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Qa(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[ie] = e;
            } else
              fa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Lt(e), n = !1;
          } else
            n = Lc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Ce(e), e) : (Ce(e), null);
        }
        return Ce(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), mu(e, e.updateQueue), Lt(e), null);
      case 4:
        return he(), t === null && co(e.stateNode.containerInfo), e.flags |= 67108864, Lt(e), null;
      case 10:
        return Sl(e.type), Lt(e), null;
      case 19:
        if (Fc(e), a = e.memoizedState, a === null) return Lt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Fn(a, !1);
          else {
            if (kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Pi(t), i !== null) {
                  for (e.flags |= 128, Fn(a, !1), t = i.updateQueue, e.updateQueue = t, mu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    lf(l, t), l = l.sibling;
                  return kn(
                    e,
                    se.current & 1 | 2
                  ), rt && bl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ae() > Nu && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Pi(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, mu(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !rt)
                return Lt(e), null;
            } else
              2 * Ae() - a.renderingStartTime > Nu && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ae(), t.sibling = null, i = se.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || rt ? kn(e, i) : (l = i, E(ce, e), E(se, l), me === null && (me = e)), rt && bl(e, a.treeForkCount), t;
        }
        return Lt(e), null;
      case 22:
      case 23:
        return Ce(e), Wc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Lt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Lt(e), l = e.updateQueue, l !== null && mu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && d(pa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Sl($t), Lt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Lt(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function z1(t, e) {
    switch (Hc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Sl($t), he(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return bi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ce(e), e.alternate === null)
            throw Error(r(340));
          fa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ce(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          fa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Fc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return he(), null;
      case 10:
        return Sl(e.type), null;
      case 22:
      case 23:
        return Ce(e), Wc(), t !== null && d(pa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Sl($t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wd(t, e) {
    switch (Hc(e), e.tag) {
      case 3:
        Sl($t), he();
        break;
      case 26:
      case 27:
      case 5:
        bi(e);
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
        Fc(e);
        break;
      case 10:
        Sl(e.type);
        break;
      case 22:
      case 23:
        Ce(e), Wc(), t !== null && d(pa);
        break;
      case 24:
        Sl($t);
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
            var i = l.create, u = l.inst;
            a = i(), u.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Ct(e, e.return, s);
    }
  }
  function Xl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var u = a.inst, s = u.destroy;
            if (s !== void 0) {
              u.destroy = void 0, n = e;
              var f = l, x = s;
              try {
                x();
              } catch (_) {
                Ct(
                  n,
                  f,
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
  function Cd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Sf(e, l);
      } catch (a) {
        Ct(t, t.return, a);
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
      Ct(t, e, a);
    }
  }
  function il(t, e) {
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
            var n = t.stateNode, i = pl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = qh(i)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Le(t);
              S(
                t.child,
                !1,
                hg,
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
    } catch (s) {
      Ct(t, e, s);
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
  function gu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        kh(
          t.stateNode,
          e[l]
        );
  }
  function Ud(t) {
    for (var e = t.return; e !== null && (_s(e) && kh(t.stateNode, e.stateNode), !As(e)); )
      e = e.return;
  }
  function Pn(t) {
    for (var e = t.return; e !== null && (_s(e) && mg(t.stateNode, e.stateNode), !As(e)); )
      e = e.return;
  }
  function As(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function _s(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ms(t) {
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
  function Os(t, e, l) {
    try {
      var a = t.stateNode;
      W1(a, t.type, l, e), a[xe] = e;
    } catch (n) {
      Ct(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fl(t.type) || t.tag === 4;
  }
  function ws(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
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
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ll)), gu(t, a), zt = !0;
    else if (n !== 4 && (n === 27 && (gu(t, a), a = null, Fl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function pu(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), gu(t, a), zt = !0;
    else if (n !== 4 && (n === 27 && (gu(t, a), a = null, Fl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (pu(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        pu(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Rd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      re(e, a, l), e[ie] = t, e[xe] = l;
    } catch (i) {
      Ct(t, t.return, i);
    }
  }
  var yu = !1, De = null;
  function Ld(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yu = !0);
  }
  var ul = null;
  function Bd() {
    var t = ul;
    return ul = null, t;
  }
  var je = 0;
  function Pa(t, e, l, a, n) {
    return je = 0, Yd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Yd(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (a !== null) {
          var s = po(u);
          a.push(s), s.view && (i = !0);
        } else
          i || po(u).view && (i = !0);
        yu = !0, Bh(
          u,
          je === 0 ? e : e + "_" + je,
          l
        ), je++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Yd(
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
  function cl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Yh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || cl(
        t.child,
        e
      )), t = t.sibling;
  }
  function vu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (vu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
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
          ) || cl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ds(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = pl(a, l), i = yl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Pa(t, n, i, null, !1) ? (vu(t), l.paired || e || sn(t, a.onEnter)) : cl(t.child, !1) : vu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ds(t, e), t = t.sibling;
    else vu(t);
  }
  function Us(t) {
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
                  var i = yl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Pa(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, sn(t, l.onShare)) : cl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Us(t);
          }
          t = t.sibling;
        }
    }
  }
  function Hs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = pl(e, t.stateNode), a = De !== null ? De.get(l) : void 0, n = yl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Pa(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, De.delete(l), sn(t, e.onShare)) : sn(t, e.onExit) : cl(t.child, !1)), De !== null && Us(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hs(t), t = t.sibling;
    else
      De !== null && Us(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = pl(e, t.stateNode);
        e = yl(e.default, e.update), t.flags &= -5, e !== "none" && Pa(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && qd(t);
      t = t.sibling;
    }
  }
  function Rs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, cl(t.child, !1));
          }
          Rs(t);
        }
        t = t.sibling;
      }
  }
  function bu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, cl(t.child, !1), Rs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        bu(t), t = t.sibling;
    else Rs(t);
  }
  function Gd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? cl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Gd(t), t = t.sibling;
  }
  function Ls(t, e, l, a, n, i, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (i !== null && je < i.length) {
          var x = i[je], _ = po(f);
          (x.view || _.view) && (s = !0);
          var D;
          if (D = (t.flags & 4) === 0)
            if (_.clip) D = !0;
            else {
              D = x.rect;
              var v = _.rect;
              D = D.y !== v.y || D.x !== v.x || D.height !== v.height || D.width !== v.width;
            }
          D && (t.flags |= 4), _.abs ? _ = !x.abs : (x = x.rect, _ = _.rect, _ = x.height !== _.height || x.width !== _.width), _ && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Bh(
          f,
          je === 0 ? l : l + "_" + je,
          n
        ), s && (t.flags & 4) !== 0 || (ul === null && (ul = []), ul.push(
          f,
          je === 0 ? a : a + "_" + je,
          e.memoizedProps
        )), je++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Ls(
        t,
        e.child,
        l,
        a,
        n,
        i,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Zd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = pl(l, a), i = yl(l.default, l.update), u;
        u = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        je = 0, n = Ls(
          a,
          s,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && sn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Zd(t);
      t = t.sibling;
    }
  }
  var ae = !1, Mt = !1, sl = !1, Bs = !1, Vd = typeof WeakSet == "function" ? WeakSet : Set, ne = null, ol = !1, ti = !1, xu = !1, Ys = !1;
  function E1(t, e, l) {
    if (t = t.containerInfo, ro = vn, t = kr(t), Tc(t)) {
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
            var s = 0, f = -1, x = -1, _ = 0, D = 0, v = t, T = null;
            e: for (; ; ) {
              for (var G; v !== a || i !== 0 && v.nodeType !== 3 || (f = s + i), v !== u || n !== 0 && v.nodeType !== 3 || (x = s + n), v.nodeType === 3 && (s += v.nodeValue.length), (G = v.firstChild) !== null; )
                T = v, v = G;
              for (; ; ) {
                if (v === t) break e;
                if (T === a && ++_ === i && (f = s), T === u && ++D === n && (x = s), (G = v.nextSibling) !== null) break;
                v = T, T = v.parentNode;
              }
              v = G;
            }
            a = f === -1 || x === -1 ? null : { start: f, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (fo = { focusedElem: t, selectionRange: a }, vn = !1, l = (l & 335544064) === l, ne = e, e = l ? 9270 : 1024; ne !== null; ) {
      if (t = ne, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Hs(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Ld(t), Su(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Hs(a), Su(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Ld(t), Su(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ne = a) : (l && qd(t), Su(l));
      }
    }
    De = null;
  }
  function Su(t) {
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
              var u = Sa(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                u,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Ct(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              bo(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  bo(a);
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
          l && a !== null && (l = pl(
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
        a.return = e.return, ne = a;
        break;
      }
      ne = e.return;
    }
  }
  function Xd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        rl(t, l), a & 4 && In(5, l);
        break;
      case 1:
        if (rl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Ct(l, l.return, u);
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
            } catch (u) {
              Ct(
                l,
                l.return,
                u
              );
            }
          }
        a & 64 && Cd(l), a & 512 && il(l, l.return);
        break;
      case 3:
        if (rl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            Sf(t, e);
          } catch (u) {
            Ct(l, l.return, u);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Rd(l);
      case 26:
      case 5:
        rl(t, l), e === null && a & 4 && Ms(l), a & 512 && il(l, l.return);
        break;
      case 12:
        rl(t, l);
        break;
      case 31:
        rl(t, l), a & 4 && Jd(t, l);
        break;
      case 13:
        rl(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = R1.bind(
          null,
          l
        ), yg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ae, !a) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ae, n = Mt, ae = a, (Mt = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Pe(
            t,
            l,
            a
          )) : rl(t, l), ae = e, Mt = n;
        }
        break;
      case 30:
        rl(t, l), a & 512 && il(l, l.return);
        break;
      case 7:
        a & 512 && il(l, l.return);
      default:
        rl(t, l);
    }
  }
  function qs(t, e) {
    for (t = t.child; t !== null; )
      Qd(t, e), t = t.sibling;
  }
  function Qd(t, e) {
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
        } catch (f) {
          Ct(t, t.return, f);
        }
        Gs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, zt = !0;
        } catch (f) {
          Ct(t, t.return, f);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Lh(s, !0) : Lh(t.stateNode, !1);
        } catch (f) {
          Ct(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && qs(t, e);
        break;
      default:
        qs(t, e);
    }
  }
  function Gs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Qd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Gs(l, a);
              break t;
            default:
              Gs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function kd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, kd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ni(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Yt = null, ze = !1;
  function Fe(t, e, l) {
    for (l = l.child; l !== null; )
      Kd(t, e, l), l = l.sibling;
  }
  function Kd(t, e, l) {
    if (_e && typeof _e.onCommitFiberUnmount == "function")
      try {
        _e.onCommitFiberUnmount(zn, l);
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
        Mt || oe(l, e), Pn(l);
        var a = Yt, n = ze;
        Fl(l.type) && (Yt = l.stateNode, ze = !1), Fe(
          t,
          e,
          l
        ), Fh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Yt = a, ze = n;
        break;
      case 5:
        Mt || oe(l, e), Pn(l);
      case 6:
        if (l.tag === 6 && Pn(l), a = Yt, n = ze, Yt = null, Fe(
          t,
          e,
          l
        ), Yt = a, ze = n, Yt !== null)
          if (ze)
            try {
              (Yt.nodeType === 9 ? Yt.body : Yt.nodeName === "HTML" ? Yt.ownerDocument.body : Yt).removeChild(l.stateNode), zt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
          else
            try {
              Yt.removeChild(l.stateNode), zt = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Yt !== null && (ze ? (t = Yt, Rh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), bn(t)) : Rh(Yt, l.stateNode));
        break;
      case 4:
        a = Yt, n = ze, Yt = l.stateNode.containerInfo, ze = !0, Fe(
          t,
          e,
          l
        ), Yt = a, ze = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xl(2, l, e), Mt || Xl(4, l, e), Fe(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (oe(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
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
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        bn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
    }
  }
  function Wd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        bn(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
  }
  function T1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Vd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Vd()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function ju(t, e) {
    var l = T1(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = L1.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ye(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], u = t, s = e, f = s;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Fl(f.type)) {
                Yt = f.stateNode, ze = !1;
                break t;
              }
              break;
            case 5:
              Yt = f.stateNode, ze = !1;
              break t;
            case 3:
            case 4:
              Yt = f.stateNode.containerInfo, ze = !0;
              break t;
          }
          f = f.return;
        }
        if (Yt === null) throw Error(r(160));
        Kd(u, s, i), Yt = null, ze = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        $d(e, t, l), e = e.sibling;
  }
  var Ie = null;
  function $d(t, e, l) {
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
        ye(e, t, l), ve(t), n & 4 && (Xl(3, t, t.return), In(3, t), Xl(5, t, t.return));
        break;
      case 1:
        ye(e, t, l), ve(t), n & 512 && (Mt || a === null || oe(a, a.return)), n & 64 && ae && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Ie, ye(e, t, l), ve(t), n & 512 && (Mt || a === null || oe(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ae)
                  t.stateNode = Dh(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Nn] || a[ie] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), re(a, e, l), a[ie] = t, ee(a), e = a;
                        break t;
                      case "link":
                        if (i = a0(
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
                        if (i = a0(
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
                ae || No(i, t.type, t.stateNode);
            else
              t.stateNode = l0(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : n.count--, l === null ? ae || No(i, t.type, t.stateNode) : l0(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Os(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ye(e, t, l), ve(t), n & 512 && (Mt || a === null || oe(a, a.return)), a !== null && n & 4 && Os(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = sl, sl = !1, ye(e, t, l), sl = i, ve(t), n & 512 && (Mt || a === null || oe(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ha(e, ""), zt = !0;
          } catch (_) {
            Ct(t, t.return, _);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Os(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Bs = !0);
        break;
      case 6:
        if (ye(e, t, l), ve(t), n & 4) {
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
        if (zt = !1, Lu = null, i = Ie, Ie = oi(e.containerInfo), ye(e, t, l), Ie = i, ve(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(e.containerInfo);
          } catch (_) {
            Ct(t, t.return, _);
          }
        Bs && (Bs = !1, Fd(t)), zt = !1;
        break;
      case 4:
        n = sl, sl = ae, a = pr(), i = Ie, Ie = oi(
          t.stateNode.containerInfo
        ), ye(e, t, l), ve(t), Ie = i, zt && ti && (xu = !0), zt = a, sl = n;
        break;
      case 12:
        ye(e, t, l), ve(t);
        break;
      case 31:
        ye(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ju(t, e)));
        break;
      case 13:
        ye(e, t, l), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Tu = Ae()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ju(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = a !== null && a.memoizedState !== null;
        var s = ae, f = Mt, x = sl;
        ae = s || i, sl = x || i, Mt = f || u, ye(e, t, l), Mt = f, sl = x, ae = s, ve(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || u || ae || Mt || (e = u || Mt, l = ae, a = Mt, ae = i || ae, Mt = e, Ql(t, 2), ae = l, Mt = a), !i && sl || qs(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, ju(t, l))));
        break;
      case 19:
        ye(e, t, l), ve(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ju(t, e)));
        break;
      case 30:
        n & 512 && (Mt || a === null || oe(a, a.return)), n = pr(), i = ti, u = (l & 335544064) === l, s = t.memoizedProps, ti = u && yl(
          s.default,
          s.update
        ) !== "none", ye(e, t, l), ve(t), u && a !== null && zt && (t.flags |= 4), ti = i, zt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Mt || a === null || oe(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ye(e, t, l), ve(t);
    }
  }
  function ve(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Hd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (_s(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (As(n)) break;
          n = n.return;
        }
        var u = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, f = ws(t);
            pu(
              t,
              f,
              s,
              u
            );
            break;
          case 5:
            var x = l.stateNode;
            l.flags & 32 && (Ha(x, ""), l.flags &= -33);
            var _ = ws(t);
            pu(
              t,
              _,
              x,
              u
            );
            break;
          case 3:
          case 4:
            var D = l.stateNode.containerInfo, v = ws(t);
            Cs(
              t,
              v,
              D,
              u
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (T) {
        Ct(t, t.return, T);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Fd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Fd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, vn = !0, e.reset(), vn = !1), t = t.sibling;
      }
  }
  function tn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Id(e, t), e = e.sibling;
    else Zd(e);
  }
  function Id(t, e) {
    var l = t.alternate;
    if (l === null) Ds(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Ys = ol = !1, Bd(), tn(e, t), !ol && !xu) {
            if (t = ul, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                Yh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Ys = !0;
          }
          ul = null;
          break;
        case 5:
          tn(e, t);
          break;
        case 4:
          a = ol, ol = !1, tn(e, t), ol && (xu = !0), ol = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ds(t, !1) : tn(e, t));
          break;
        case 30:
          a = ol, n = Bd(), ol = !1, tn(e, t), ol && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = pl(i, u), u = pl(l.memoizedProps, u);
          var s = yl(i.default, i.update);
          s === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, je = 0, e = Ls(
            t,
            l,
            e,
            u,
            s,
            i,
            !0
          ), je !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (sn(
            t,
            t.memoizedProps.onUpdate
          ), ul = n) : n !== null && (n.push.apply(n, ul), ul = n), ol = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          tn(e, t);
      }
  }
  function rl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Xd(t, e.alternate, e), e = e.sibling;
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
          oe(l, l.return);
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
          (a & 2) !== 0 && Fh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          oe(l, l.return), l.tag !== 5 && l.tag !== 27 || Pn(l), Ql(
            l,
            a
          );
          break;
        case 6:
          Pn(l);
          break;
        case 26:
          oe(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Mt || n.parentNode.removeChild(n), Ql(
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
          oe(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          oe(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Pe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, i = e, u = i.flags, s = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Pe(
            n,
            i,
            l
          ), In(4, i);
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
            var f = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  xf(x[n], f);
            } catch (_) {
              Ct(a, a.return, _);
            }
          }
          s && u & 64 && Cd(i), il(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Rd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Ud(i), Pe(
            n,
            i,
            l
          ), s && a === null && u & 4 && Ms(i), il(i, i.return);
          break;
        case 6:
          Ud(i);
          break;
        case 26:
          f = i.stateNode, i.memoizedState !== null || f === null || ae || No(
            oi(f.ownerDocument),
            i.type,
            f
          ), Pe(
            n,
            i,
            l
          ), s && a === null && u & 4 && Ms(i), il(i, i.return);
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
          ), s && u & 4 && Jd(n, i);
          break;
        case 13:
          Pe(
            n,
            i,
            l
          ), s && u & 4 && Wd(n, i);
          break;
        case 22:
          i.memoizedState === null && Pe(
            n,
            i,
            l
          ), il(i, i.return);
          break;
        case 30:
          Pe(
            n,
            i,
            l
          ), il(i, i.return);
          break;
        case 7:
          il(i, i.return);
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
  function Zs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Yn(l));
  }
  function Vs(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yn(t));
  }
  function Qe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Pd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Gd(e);
  }
  function Pd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && bu(e);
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
        ), i & 2048 && In(9, e);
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
        ), n && Ys && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Yn(i)));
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
            var u = e.memoizedProps, s = u.id, f = u.onPostCommit;
            typeof f == "function" && f(
              s,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (x) {
            Ct(e, e.return, x);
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
        u = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && bu(s), u._visibility & 2 ? Qe(
          t,
          e,
          l,
          a
        ) : ei(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && bu(e), u._visibility & 2 ? Qe(
          t,
          e,
          l,
          a
        ) : (u._visibility |= 2, en(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Zs(s, e);
        break;
      case 24:
        Qe(
          t,
          e,
          l,
          a
        ), i & 2048 && Vs(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (cl(i.child, !0), cl(e.child, !0))), Qe(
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
  function en(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, s = l, f = a, x = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          en(
            i,
            u,
            s,
            f,
            n
          ), In(8, u);
          break;
        case 23:
          break;
        case 22:
          var _ = u.stateNode;
          u.memoizedState !== null ? _._visibility & 2 ? en(
            i,
            u,
            s,
            f,
            n
          ) : ei(
            i,
            u
          ) : (_._visibility |= 2, en(
            i,
            u,
            s,
            f,
            n
          )), n && x & 2048 && Zs(
            u.alternate,
            u
          );
          break;
        case 24:
          en(
            i,
            u,
            s,
            f,
            n
          ), n && x & 2048 && Vs(u.alternate, u);
          break;
        default:
          en(
            i,
            u,
            s,
            f,
            n
          );
      }
      e = e.sibling;
    }
  }
  function ei(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            ei(l, a), n & 2048 && Zs(
              a.alternate,
              a
            );
            break;
          case 24:
            ei(l, a), n & 2048 && Vs(a.alternate, a);
            break;
          default:
            ei(l, a);
        }
        e = e.sibling;
      }
  }
  var ja = 8192;
  function za(t, e, l) {
    if (t.subtreeFlags & ja)
      for (t = t.child; t !== null; )
        th(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function th(t, e, l) {
    switch (t.tag) {
      case 26:
        za(
          t,
          e,
          l
        ), t.flags & ja && (t.memoizedState !== null ? wg(
          l,
          Ie,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && c0(l, t)));
        break;
      case 5:
        za(
          t,
          e,
          l
        ), t.flags & ja && (t = t.stateNode, (e & 335544128) === e && c0(l, t));
        break;
      case 3:
      case 4:
        var a = Ie;
        Ie = oi(t.stateNode.containerInfo), za(
          t,
          e,
          l
        ), Ie = a;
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
  function eh(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function li(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, ah(
            a,
            t
          );
        }
      eh(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        lh(t), t = t.sibling;
  }
  function lh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        li(t), t.flags & 2048 && Xl(9, t, t.return);
        break;
      case 3:
        li(t);
        break;
      case 12:
        li(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, zu(t)) : li(t);
        break;
      default:
        li(t);
    }
  }
  function zu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ne = a, ah(
            a,
            t
          );
        }
      eh(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, e, e.return), zu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, zu(e));
          break;
        default:
          zu(e);
      }
      t = t.sibling;
    }
  }
  function ah(t, e) {
    for (; ne !== null; ) {
      var l = ne;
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
      if (a = l.child, a !== null) a.return = l, ne = a;
      else
        t: for (l = t; ne !== null; ) {
          a = ne;
          var n = a.sibling, i = a.return;
          if (kd(a), a === l) {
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
  var N1 = {
    getCacheForType: function(t) {
      var e = ue($t), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ue($t).controller.signal;
    }
  }, A1 = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Ht = null, ft = null, gt = 0, wt = 0, Ue = null, kl = !1, ln = !1, Xs = !1, Nl = 0, kt = 0, Kl = 0, Ea = 0, Eu = 0, He = 0, an = 0, ai = null, Ee = null, Qs = !1, Tu = 0, nh = 0, Nu = 1 / 0, Au = null, Jl = null, Vt = 0, tl = null, Ta = null, fl = 0, ks = 0, Ks = null, ih = null, nn = null, un = null, cn = null, ni = 0, _u = null;
  function Re() {
    return (At & 2) !== 0 && gt !== 0 ? gt & -gt : K.T !== null ? ao() : cr();
  }
  function uh() {
    if (He === 0)
      if ((gt & 536870912) === 0 || rt) {
        var t = ji;
        ji <<= 1, (ji & 3932160) === 0 && (ji = 262144), He = t;
      } else He = 536870912;
    return t = ce.current, t !== null && (t.flags |= 32), He;
  }
  function sn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = qh(
        pl(t.memoizedProps, l)
      )), un === null && (un = []), un.push(e.bind(null, a));
    }
  }
  function Te(t, e, l) {
    (t === Ht && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null) && (on(t, 0), Wl(
      t,
      gt,
      He,
      !1
    )), Tn(t, l), ((At & 2) === 0 || t !== Ht) && (t === Ht && ((At & 2) === 0 && (Ea |= l), kt === 4 && Wl(
      t,
      gt,
      He,
      !1
    )), dl(t));
  }
  function ch(t, e, l) {
    if ((At & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || En(t, e), n = a ? O1(t, e) : Ws(t, e, !0), i = a;
    do {
      if (n === 0) {
        ln && !a && Wl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !_1(l)) {
          n = Ws(t, e, !1), i = !1;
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
              var s = t;
              n = ai;
              var f = s.current.memoizedState.isDehydrated;
              if (f && (on(s, u).flags |= 256), u = Ws(
                s,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (Xs && !f) {
                  s.errorRecoveryDisabledLanes |= i, Ea |= i, n = 4;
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
          on(t, 0), Wl(t, e, 0, !0);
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
              Wl(
                a,
                e,
                He,
                !kl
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
          if ((e & 62914560) === e && (n = Tu + 300 - Ae(), 10 < n)) {
            if (Wl(
              a,
              e,
              He,
              !kl
            ), Ei(a, 0, !0) !== 0) break t;
            fl = e, a.timeoutHandle = go(
              sh.bind(
                null,
                a,
                l,
                Ee,
                Au,
                Qs,
                e,
                He,
                Ea,
                an,
                kl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          sh(
            a,
            l,
            Ee,
            Au,
            Qs,
            e,
            He,
            Ea,
            an,
            kl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    dl(t);
  }
  function sh(t, e, l, a, n, i, u, s, f, x, _, D, v, T) {
    t.timeoutHandle = -1;
    var G = e.subtreeFlags, k = (i & 335544064) === i;
    if (D = null, (k || G & 8192 || (G & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ll
    }, De = null, th(
      e,
      i,
      D
    ), k && (G = D, k = t.containerInfo, k = (k.nodeType === 9 ? k : k.ownerDocument).__reactViewTransition, k != null && (G.count++, G.waitingForViewTransition = !0, G = di.bind(G), k.finished.then(G, G))), G = (i & 62914560) === i ? Tu - Ae() : (i & 4194048) === i ? nh - Ae() : 0, G = Cg(
      D,
      G
    ), G !== null)) {
      fl = i, t.cancelPendingCommit = G(
        ph.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          u,
          s,
          f,
          x,
          _,
          D,
          null,
          v,
          T
        )
      ), Wl(t, i, u, !x);
      return;
    }
    ph(
      t,
      e,
      i,
      l,
      a,
      n,
      u,
      s,
      f,
      x,
      _,
      D
    );
  }
  function _1(t) {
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
  function Wl(t, e, l, a) {
    e = lr(t, e), e &= ~Eu, e &= ~Ea, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Me(n), u = 1 << i;
      a[i] = -1, n &= ~u;
    }
    l !== 0 && nr(t, l, e);
  }
  function Mu() {
    return (At & 6) === 0 ? (ii(0), !1) : !0;
  }
  function Js() {
    if (ft !== null) {
      if (wt === 0)
        var t = ft.return;
      else
        t = ft, xl = da = null, ls(t), Ja = null, Zn = 0, t = ft;
      for (; t !== null; )
        wd(t.alternate, t), t = t.return;
      ft = null;
    }
  }
  function on(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, I1(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), fl = 0, Js(), Ht = t, ft = l = vl(t.current, null), gt = e, wt = 0, Ue = null, kl = !1, ln = En(t, e), Xs = !1, an = He = Eu = Ea = Kl = kt = 0, Ee = ai = null, Qs = !1, Nl = lr(t, e), Li(), l;
  }
  function oh(t, e) {
    ct = null, K.H = su, e === Ka || e === Ji ? (e = pf(), wt = 3) : e === Vc ? (e = pf(), wt = 4) : wt = e === ys ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ue = e, ft === null && (kt = 1, ou(
      t,
      Ge(e, t.current)
    ));
  }
  function rh() {
    var t = ce.current;
    return t === null ? !0 : (gt & 4194048) === gt ? me === null : (gt & 62914560) === gt || (gt & 536870912) !== 0 ? t === me : !1;
  }
  function fh() {
    var t = K.H;
    return K.H = su, t === null ? su : t;
  }
  function dh() {
    var t = K.A;
    return K.A = N1, t;
  }
  function Ou() {
    kt = 4, kl || (gt & 4194048) !== gt && ce.current !== null || (ln = !0), (Kl & 134217727) === 0 && (Ea & 134217727) === 0 || Ht === null || Wl(
      Ht,
      gt,
      He,
      !1
    );
  }
  function Ws(t, e, l) {
    var a = At;
    At |= 2;
    var n = fh(), i = dh();
    (Ht !== t || gt !== e) && (Au = null, on(t, e)), e = !1;
    var u = kt;
    t: do
      try {
        if (wt !== 0 && ft !== null) {
          var s = ft, f = Ue;
          switch (wt) {
            case 8:
              Js(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ce.current === null && (e = !0);
              var x = wt;
              if (wt = 0, Ue = null, rn(t, s, f, x), l && ln) {
                u = 0;
                break t;
              }
              break;
            default:
              x = wt, wt = 0, Ue = null, rn(t, s, f, x);
          }
        }
        M1(), u = kt;
        break;
      } catch (_) {
        oh(t, _);
      }
    while (!0);
    return e && t.shellSuspendCounter++, xl = da = null, At = a, K.H = n, K.A = i, ft === null && (Ht = null, gt = 0, Li()), u;
  }
  function M1() {
    for (; ft !== null; ) hh(ft);
  }
  function O1(t, e) {
    var l = At;
    At |= 2;
    var a = fh(), n = dh();
    Ht !== t || gt !== e ? (Au = null, Nu = Ae() + 500, on(t, e)) : ln = En(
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
              wt = 0, Ue = null, rn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (mf(i)) {
                wt = 0, Ue = null, mh(e);
                break;
              }
              e = function() {
                wt !== 2 && wt !== 9 || Ht !== t || (wt = 7), dl(t);
              }, i.then(e, e);
              break t;
            case 3:
              wt = 7;
              break t;
            case 4:
              wt = 5;
              break t;
            case 7:
              mf(i) ? (wt = 0, Ue = null, mh(e)) : (wt = 0, Ue = null, rn(t, e, i, 7));
              break;
            case 5:
              var u = null;
              switch (ft.tag) {
                case 26:
                  u = ft.memoizedState;
                case 5:
                case 27:
                  var s = ft;
                  if (u ? i0(u) : s.stateNode.complete) {
                    wt = 0, Ue = null;
                    var f = s.sibling;
                    if (f !== null) ft = f;
                    else {
                      var x = s.return;
                      x !== null ? (ft = x, wu(x)) : ft = null;
                    }
                    break e;
                  }
              }
              wt = 0, Ue = null, rn(t, e, i, 5);
              break;
            case 6:
              wt = 0, Ue = null, rn(t, e, i, 6);
              break;
            case 8:
              Js(), kt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        w1();
        break;
      } catch (_) {
        oh(t, _);
      }
    while (!0);
    return xl = da = null, K.H = a, K.A = n, At = l, ft !== null ? 0 : (Ht = null, gt = 0, Li(), kt);
  }
  function w1() {
    for (; ft !== null && !J0(); )
      hh(ft);
  }
  function hh(t) {
    var e = Md(t.alternate, t, Nl);
    t.memoizedProps = t.pendingProps, e === null ? wu(t) : ft = e;
  }
  function mh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = jd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          gt
        );
        break;
      case 11:
        e = jd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          gt
        );
        break;
      case 5:
        ls(e);
        var a = e;
        a === le && (rt ? (Vi(a), a.tag === 5 && a.stateNode != null && (Rt = a.stateNode)) : (Vi(a), rt = !0));
      default:
        wd(l, e), e = ft = lf(e, Nl), e = Md(l, e, Nl);
    }
    t.memoizedProps = t.pendingProps, e === null ? wu(t) : ft = e;
  }
  function rn(t, e, l, a) {
    xl = da = null, ls(e), Ja = null, Zn = 0;
    var n = e.return;
    try {
      if (v1(
        t,
        n,
        e,
        l,
        gt
      )) {
        kt = 1, ou(
          t,
          Ge(l, t.current)
        ), ft = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw ft = n, i;
      kt = 1, ou(
        t,
        Ge(l, t.current)
      ), ft = null;
      return;
    }
    e.flags & 32768 ? (rt || a === 1 ? t = !0 : ln || (gt & 536870912) !== 0 ? t = !1 : (kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ce.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gh(e, t)) : wu(e);
  }
  function wu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        gh(
          e,
          kl
        );
        return;
      }
      t = e.return;
      var l = j1(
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
  function gh(t, e) {
    do {
      var l = z1(t.alternate, t);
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
  function ph(t, e, l, a, n, i, u, s, f, x, _, D) {
    t.cancelPendingCommit = null;
    do
      Cu();
    while (Vt !== 0);
    if ((At & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Ht && (ft = Ht = null, gt = 0), Ta = e, tl = t, fl = l, Ks = n, ih = a, C1(
        t,
        e,
        l,
        u,
        s,
        f,
        D
      );
    }
  }
  function C1(t, e, l, a, n, i, u) {
    var s = e.lanes | e.childLanes;
    if (ks = s, s |= Oc, nm(
      t,
      l,
      s,
      a,
      n,
      i
    ), un = null, (l & 335544064) === l ? (cn = u1(t), a = 10262) : (cn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, B1(xi, function() {
      return Ps(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = K.T, K.T = null, n = lt.p, lt.p = 2, i = At, At |= 4;
      try {
        E1(t, e, l);
      } finally {
        At = i, lt.p = n, K.T = a;
      }
    }
    Vt = 1, yu ? nn = ng(
      u,
      t.containerInfo,
      cn,
      $s,
      Fs,
      U1,
      Is,
      Ps,
      D1
    ) : ($s(), Fs(), Is());
  }
  function D1(t) {
    if (Vt !== 0) {
      var e = tl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function U1() {
    Vt === 3 && (Vt = 0, Id(Ta, tl), Vt = 4);
  }
  function $s() {
    if (Vt === 1) {
      Vt = 0;
      var t = tl, e = Ta, l = fl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = K.T, K.T = null;
        var n = lt.p;
        lt.p = 2;
        var i = At;
        At |= 4;
        try {
          ti = xu = !1, $d(e, t, l), l = fo;
          var u = kr(t.containerInfo), s = l.focusedElem, f = l.selectionRange;
          if (u !== s && s && s.ownerDocument && Qr(
            s.ownerDocument.documentElement,
            s
          )) {
            if (f !== null && Tc(s)) {
              var x = f.start, _ = f.end;
              if (_ === void 0 && (_ = x), "selectionStart" in s)
                s.selectionStart = x, s.selectionEnd = Math.min(
                  _,
                  s.value.length
                );
              else {
                var D = s.ownerDocument || document, v = D && D.defaultView || window;
                if (v.getSelection) {
                  var T = v.getSelection(), G = s.textContent.length, k = Math.min(f.start, G), st = f.end === void 0 ? k : Math.min(f.end, G);
                  !T.extend && k > st && (u = st, st = k, k = u);
                  var b = Xr(
                    s,
                    k
                  ), g = Xr(
                    s,
                    st
                  );
                  if (b && g && (T.rangeCount !== 1 || T.anchorNode !== b.node || T.anchorOffset !== b.offset || T.focusNode !== g.node || T.focusOffset !== g.offset)) {
                    var z = D.createRange();
                    z.setStart(b.node, b.offset), T.removeAllRanges(), k > st ? (T.addRange(z), T.extend(g.node, g.offset)) : (z.setEnd(g.node, g.offset), T.addRange(z));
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
          vn = !!ro, fo = ro = null;
        } finally {
          At = i, lt.p = n, K.T = a;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function Fs() {
    if (Vt === 2) {
      Vt = 0;
      var t = tl, e = Ta, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = K.T, K.T = null;
        var a = lt.p;
        lt.p = 2;
        var n = At;
        At |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          At = n, lt.p = a, K.T = l;
        }
      }
      Vt = 3;
    }
  }
  function Is() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = nn;
      nn = null, W0();
      var e = tl, l = Ta, a = fl, n = ih, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Vt = 5 : (Vt = 0, Ta = tl = null, yh(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Jl = null), cc(a), l = l.stateNode, _e && typeof _e.onCommitFiberRoot == "function")
        try {
          _e.onCommitFiberRoot(
            zn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = K.T, i = lt.p, lt.p = 2, K.T = null;
        try {
          for (var u = e.onRecoverableError, s = 0; s < n.length; s++) {
            var f = n[s];
            u(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          K.T = l, lt.p = i;
        }
      }
      if (n = un, u = cn, cn = null, n !== null && (un = null, u === null && (u = []), t !== null))
        for (f = 0; f < n.length; f++)
          l = (0, n[f])(
            u
          ), l !== void 0 && t.finished.finally(l);
      (fl & 3) !== 0 && Cu(), dl(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === _u ? ni++ : (ni = 0, _u = e) : (ni = 0, _u = null), ii(0);
    }
  }
  function yh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yn(e)));
  }
  function Cu() {
    return nn !== null && (nn.skipTransition(), nn = null), $s(), Fs(), Is(), Ps();
  }
  function Ps() {
    if (Vt !== 5) return !1;
    var t = tl, e = ks;
    ks = 0;
    var l = cc(fl), a = K.T, n = lt.p;
    try {
      lt.p = 32 > l ? 32 : l, K.T = null, l = Ks, Ks = null;
      var i = tl, u = fl;
      if (Vt = 0, Ta = tl = null, fl = 0, (At & 6) !== 0) throw Error(r(331));
      var s = At;
      if (At |= 4, lh(i.current), Pd(
        i,
        i.current,
        u,
        l
      ), At = s, ii(0, !1), _e && typeof _e.onPostCommitFiberRoot == "function")
        try {
          _e.onPostCommitFiberRoot(zn, i);
        } catch {
        }
      return !0;
    } finally {
      lt.p = n, K.T = a, yh(t, e);
    }
  }
  function vh(t, e, l) {
    e = Ge(l, e), e = ps(t.stateNode, e, 2), t = ql(t, e, 2), t !== null && (Tn(t, 2), dl(t));
  }
  function Ct(t, e, l) {
    if (t.tag === 3)
      vh(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          vh(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Jl === null || !Jl.has(a))) {
            t = Ge(l, t), l = md(2), a = ql(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), Tn(a, 2), dl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function to(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new A1();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Xs = !0, n.add(l), t = H1.bind(null, t, e, l), e.then(t, t));
  }
  function H1(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (gt & l) === l && ((kt === 4 || kt === 3 && (gt & 62914560) === gt && 300 > Ae() - Tu) && (At & 2) === 0 ? on(t, 0) : Eu |= l, an === gt && (an = 0)), dl(t);
  }
  function bh(t, e) {
    e === 0 && (e = ar()), t = oa(t, e), t !== null && (Tn(t, e), dl(t));
  }
  function R1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), bh(t, l);
  }
  function L1(t, e) {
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
    a !== null && a.delete(e), bh(t, l);
  }
  function B1(t, e) {
    return ac(t, e);
  }
  var fn = null, dn = null, eo = !1, Du = !1, lo = !1, $l = 0;
  function dl(t) {
    t !== dn && t.next === null && (dn === null ? fn = dn = t : dn = dn.next = t), Du = !0, eo || (eo = !0, q1());
  }
  function ii(t, e) {
    if (!lo && Du) {
      lo = !0;
      do
        for (var l = !1, a = fn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = a.suspendedLanes, s = a.pingedLanes;
              i = (1 << 31 - Me(42 | t) + 1) - 1, i &= n & ~(u & ~s), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, zh(a, i));
          } else
            i = gt, i = Ei(
              a,
              a === Ht ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || En(a, i) || (l = !0, zh(a, i));
          a = a.next;
        }
      while (l);
      lo = !1;
    }
  }
  function Y1() {
    xh();
  }
  function xh() {
    Du = eo = !1;
    var t = 0;
    $l !== 0 && F1() && (t = $l);
    for (var e = Ae(), l = null, a = fn; a !== null; ) {
      var n = a.next, i = Sh(a, e);
      i === 0 ? (a.next = null, l === null ? fn = n : l.next = n, n === null && (dn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (Du = !0)), a = n;
    }
    Vt !== 0 && Vt !== 5 || ii(t), $l !== 0 && ($l = 0);
  }
  function Sh(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - Me(i), s = 1 << u, f = n[u];
      f === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[u] = am(s, e)) : f <= e && (t.expiredLanes |= s), i &= ~s;
    }
    if (e = Ht, l = gt, l = Ei(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && nc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || En(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && nc(a), cc(l)) {
        case 2:
        case 8:
          l = tr;
          break;
        case 32:
          l = xi;
          break;
        case 268435456:
          l = er;
          break;
        default:
          l = xi;
      }
      return a = jh.bind(null, t), l = ac(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && nc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function jh(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Cu() && t.callbackNode !== l)
      return null;
    var a = gt;
    return a = Ei(
      t,
      t === Ht ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (ch(t, a, e), Sh(t, Ae()), t.callbackNode != null && t.callbackNode === l ? jh.bind(null, t) : null);
  }
  function zh(t, e) {
    if (Cu()) return null;
    ch(t, e, !0);
  }
  function q1() {
    P1(function() {
      (At & 6) !== 0 ? ac(
        Po,
        Y1
      ) : xh();
    });
  }
  function ao() {
    if ($l === 0) {
      var t = ga;
      t === 0 && (t = Si, Si <<= 1, (Si & 261888) === 0 && (Si = 256)), $l = t;
    }
    return $l;
  }
  function Eh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Mi(t);
  }
  function G1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = Eh(
        (n[xe] || null).action
      ), u = a.submitter;
      u && (e = (e = u[xe] || null) ? Eh(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var s = new Di(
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
                  var f = new FormData(n, u);
                  fs(
                    l,
                    {
                      pending: !0,
                      data: f,
                      method: n.method,
                      action: i
                    },
                    null,
                    f
                  );
                }
              } else
                typeof i == "function" && (s.preventDefault(), f = new FormData(n, u), fs(
                  l,
                  {
                    pending: !0,
                    data: f,
                    method: n.method,
                    action: i
                  },
                  i,
                  f
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var no = 0; no < Mc.length; no++) {
    var io = Mc[no], Z1 = io.toLowerCase(), V1 = io[0].toUpperCase() + io.slice(1);
    $e(
      Z1,
      "on" + V1
    );
  }
  $e(Wr, "onAnimationEnd"), $e($r, "onAnimationIteration"), $e(Fr, "onAnimationStart"), $e("dblclick", "onDoubleClick"), $e("focusin", "onFocus"), $e("focusout", "onBlur"), $e(Im, "onTransitionRun"), $e(Pm, "onTransitionStart"), $e(t1, "onTransitionCancel"), $e(Ir, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ua(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ua(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ua("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ua(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ui = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), X1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ui)
  );
  function Th(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var u = a.length - 1; 0 <= u; u--) {
            var s = a[u], f = s.instance, x = s.currentTarget;
            if (s = s.listener, f !== i && n.isPropagationStopped())
              break t;
            i = s, n.currentTarget = x;
            try {
              i(n);
            } catch (_) {
              Ri(_);
            }
            n.currentTarget = null, i = f;
          }
        else
          for (u = 0; u < a.length; u++) {
            if (s = a[u], f = s.instance, x = s.currentTarget, s = s.listener, f !== i && n.isPropagationStopped())
              break t;
            i = s, n.currentTarget = x;
            try {
              i(n);
            } catch (_) {
              Ri(_);
            }
            n.currentTarget = null, i = f;
          }
      }
    }
  }
  function dt(t, e) {
    var l = e[or];
    l === void 0 && (l = e[or] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Nh(e, t, 2, !1), l.add(a));
  }
  function uo(t, e, l) {
    var a = 0;
    e && (a |= 4), Nh(
      l,
      t,
      a,
      e
    );
  }
  var Uu = "_reactListening" + Math.random().toString(36).slice(2);
  function co(t) {
    if (!t[Uu]) {
      t[Uu] = !0, dr.forEach(function(l) {
        l !== "selectionchange" && (X1.has(l) || uo(l, !1, t), uo(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Uu] || (e[Uu] = !0, uo("selectionchange", !1, e));
    }
  }
  function Nh(t, e, l, a) {
    switch (g0(e)) {
      case 2:
        var n = Rg;
        break;
      case 8:
        n = Lg;
        break;
      default:
        n = _o;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !gc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function so(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var u = a.tag;
        if (u === 3 || u === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (u === 4)
            for (u = a.return; u !== null; ) {
              var f = u.tag;
              if ((f === 3 || f === 4) && u.stateNode.containerInfo === n)
                return;
              u = u.return;
            }
          for (; s !== null; ) {
            if (u = ia(s), u === null) return;
            if (f = u.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = i = u;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Tr(function() {
      var x = i, _ = hc(l), D = [];
      t: {
        var v = Pr.get(t);
        if (v !== void 0) {
          var T = Di, G = t;
          switch (t) {
            case "keypress":
              if (wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              T = _m;
              break;
            case "focusin":
              G = "focus", T = bc;
              break;
            case "focusout":
              G = "blur", T = bc;
              break;
            case "beforeblur":
            case "afterblur":
              T = bc;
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
              T = _r;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              T = pm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              T = Dm;
              break;
            case Wr:
            case $r:
            case Fr:
              T = bm;
              break;
            case Ir:
              T = Hm;
              break;
            case "scroll":
            case "scrollend":
              T = mm;
              break;
            case "wheel":
              T = Lm;
              break;
            case "copy":
            case "cut":
            case "paste":
              T = Sm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              T = Or;
              break;
            case "submit":
              T = wm;
              break;
            case "toggle":
            case "beforetoggle":
              T = Ym;
          }
          var k = (e & 4) !== 0, st = !k && (t === "scroll" || t === "scrollend"), b = k ? v !== null ? v + "Capture" : null : v;
          k = [];
          for (var g = x, z; g !== null; ) {
            var C = g;
            if (z = C.stateNode, C = C.tag, C !== 5 && C !== 26 && C !== 27 || z === null || b === null || (C = _n(g, b), C != null && k.push(
              ci(g, C, z)
            )), st) break;
            g = g.return;
          }
          0 < k.length && (v = new T(
            v,
            G,
            null,
            l,
            _
          ), D.push({ event: v, listeners: k }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (T = t === "mouseover" || t === "pointerover", v = t === "mouseout" || t === "pointerout", T && l !== dc && (G = l.relatedTarget || l.fromElement) && (ia(G) || G[Oa]))
            break t;
          (v || T) && (G = _.window === _ ? _ : (T = _.ownerDocument) ? T.defaultView || T.parentWindow : window, v ? (T = l.relatedTarget || l.toElement, v = x, T = T ? ia(T) : null, T !== null && (st = j(T), k = T.tag, T !== st || k !== 5 && k !== 27 && k !== 6) && (T = null)) : (v = null, T = x), v !== T && (k = _r, C = "onMouseLeave", b = "onMouseEnter", g = "mouse", (t === "pointerout" || t === "pointerover") && (k = Or, C = "onPointerLeave", b = "onPointerEnter", g = "pointer"), st = v == null ? G : An(v), z = T == null ? G : An(T), G = new k(
            C,
            g + "leave",
            v,
            l,
            _
          ), G.target = st, G.relatedTarget = z, C = null, ia(_) === x && (k = new k(
            b,
            g + "enter",
            T,
            l,
            _
          ), k.target = z, k.relatedTarget = st, C = k), st = C, k = v && T ? ut(
            v,
            T,
            Q1
          ) : null, v !== null && Ah(
            D,
            G,
            v,
            k,
            !1
          ), T !== null && st !== null && Ah(
            D,
            st,
            T,
            k,
            !0
          )));
        }
        t: {
          if (v = x ? An(x) : window, T = v.nodeName && v.nodeName.toLowerCase(), T === "select" || T === "input" && v.type === "file")
            var Q = Br;
          else if (Rr(v))
            if (Yr)
              Q = Wm;
            else {
              Q = Km;
              var pt = km;
            }
          else
            T = v.nodeName, !T || T.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? x && fc(x.elementType) && (Q = Br) : Q = Jm;
          if (Q && (Q = Q(t, x))) {
            Lr(
              D,
              Q,
              l,
              _
            );
            break t;
          }
          pt && pt(t, v, x);
        }
        switch (pt = x ? An(x) : window, t) {
          case "focusin":
            (Rr(pt) || pt.contentEditable === "true") && (Ya = pt, Nc = x, Rn = null);
            break;
          case "focusout":
            Rn = Nc = Ya = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, Kr(D, l, _);
            break;
          case "selectionchange":
            if (Fm) break;
          case "keydown":
          case "keyup":
            Kr(D, l, _);
        }
        var F;
        if (Sc)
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
          Ba ? Ur(t, l) && (tt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (tt = "onCompositionStart");
        tt && (wr && l.locale !== "ko" && (Ba || tt !== "onCompositionStart" ? tt === "onCompositionEnd" && Ba && (F = Nr()) : (wl = _, pc = "value" in wl ? wl.value : wl.textContent, Ba = !0)), pt = Hu(x, tt), 0 < pt.length && (tt = new Mr(
          tt,
          t,
          null,
          l,
          _
        ), D.push({ event: tt, listeners: pt }), F ? tt.data = F : (F = Hr(l), F !== null && (tt.data = F)))), (F = Gm ? Zm(t, l) : Vm(t, l)) && (tt = Hu(x, "onBeforeInput"), 0 < tt.length && (pt = new Mr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), D.push({
          event: pt,
          listeners: tt
        }), pt.data = F)), G1(
          D,
          t,
          x,
          l,
          _
        );
      }
      Th(D, e);
    });
  }
  function ci(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Hu(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = _n(t, l), n != null && a.unshift(
        ci(t, n, i)
      ), n = _n(t, e), n != null && a.push(
        ci(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Q1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Ah(t, e, l, a, n) {
    for (var i = e._reactName, u = []; l !== null && l !== a; ) {
      var s = l, f = s.alternate, x = s.stateNode;
      if (s = s.tag, f !== null && f === a) break;
      s !== 5 && s !== 26 && s !== 27 || x === null || (f = x, n ? (x = _n(l, i), x != null && u.unshift(
        ci(l, x, f)
      )) : n || (x = _n(l, i), x != null && u.push(
        ci(l, x, f)
      ))), l = l.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var k1 = /\r\n?/g, K1 = /\u0000|\uFFFD/g;
  function _h(t) {
    return (typeof t == "string" ? t : "" + t).replace(k1, `
`).replace(K1, "");
  }
  function Mh(t, e) {
    return e = _h(e), _h(t) === e;
  }
  function Dt(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ha(t, "" + a);
        else return;
        break;
      case "className":
        _i(t, "class", a);
        break;
      case "tabIndex":
        _i(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _i(t, l, a);
        break;
      case "style":
        zr(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          _i(t, "data", a);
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
        a = Mi(a), t.setAttribute(l, a);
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
        a = Mi(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = ll);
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
        l = Mi(a), t.setAttributeNS(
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
        dt("beforetoggle", t), dt("toggle", t), Ai(t, "popover", a);
        break;
      case "xlinkActuate":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ai(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = dm.get(l) || l, Ai(t, l, a);
        else return;
    }
    zt = !0;
  }
  function oo(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        zr(t, a, i);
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
        if (typeof a == "string") Ha(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ha(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && dt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && dt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ll);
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
        if (!hr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[xe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            zt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Ai(t, l, a);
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
        var s = i = u = n = null, f = null, x = null;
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
                  f = _;
                  break;
                case "defaultChecked":
                  x = _;
                  break;
                case "value":
                  i = _;
                  break;
                case "defaultValue":
                  s = _;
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
        br(
          t,
          i,
          s,
          f,
          x,
          u,
          n,
          !1
        );
        return;
      case "select":
        dt("invalid", t), a = u = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                i = s;
                break;
              case "defaultValue":
                u = s;
                break;
              case "multiple":
                a = s;
              default:
                Dt(t, e, n, s, l, null);
            }
        e = i, l = u, t.multiple = !!a, e != null ? Ua(t, !!a, e, !1) : l != null && Ua(t, !!a, l, !0);
        return;
      case "textarea":
        dt("invalid", t), i = n = a = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (s = l[u], s != null))
            switch (u) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                i = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(r(91));
                break;
              default:
                Dt(t, e, u, s, l, null);
            }
        Sr(t, a, n, i);
        return;
      case "option":
        for (f in l)
          if (l.hasOwnProperty(f) && (a = l[f], a != null))
            switch (f) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Dt(t, e, f, a, l, null);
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
        for (a = 0; a < ui.length; a++)
          dt(ui[a], t);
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
        for (x in l)
          if (l.hasOwnProperty(x) && (a = l[x], a != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                Dt(t, e, x, a, l, null);
            }
        return;
      default:
        if (fc(e)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && oo(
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
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Dt(t, e, s, a, l, null));
  }
  var J1 = {};
  function W1(t, e, l, a) {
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
        var n = null, i = null, u = null, s = null, f = null, x = null, _ = null;
        for (T in l) {
          var D = l[T];
          if (l.hasOwnProperty(T) && D != null)
            switch (T) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = D;
              default:
                a.hasOwnProperty(T) || Dt(t, e, T, null, a, D);
            }
        }
        for (var v in a) {
          var T = a[v];
          if (D = l[v], a.hasOwnProperty(v) && (T != null || D != null))
            switch (v) {
              case "type":
                T !== D && (zt = !0), i = T;
                break;
              case "name":
                T !== D && (zt = !0), n = T;
                break;
              case "checked":
                T !== D && (zt = !0), x = T;
                break;
              case "defaultChecked":
                T !== D && (zt = !0), _ = T;
                break;
              case "value":
                T !== D && (zt = !0), u = T;
                break;
              case "defaultValue":
                T !== D && (zt = !0), s = T;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (T != null)
                  throw Error(r(137, e));
                break;
              default:
                T !== D && Dt(
                  t,
                  e,
                  v,
                  T,
                  a,
                  D
                );
            }
        }
        oc(
          t,
          u,
          s,
          f,
          x,
          _,
          i,
          n
        );
        return;
      case "select":
        T = u = s = v = null;
        for (i in l)
          if (f = l[i], l.hasOwnProperty(i) && f != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                T = f;
              default:
                a.hasOwnProperty(i) || Dt(
                  t,
                  e,
                  i,
                  null,
                  a,
                  f
                );
            }
        for (n in a)
          if (i = a[n], f = l[n], a.hasOwnProperty(n) && (i != null || f != null))
            switch (n) {
              case "value":
                i !== f && (zt = !0), v = i;
                break;
              case "defaultValue":
                i !== f && (zt = !0), s = i;
                break;
              case "multiple":
                i !== f && (zt = !0), u = i;
              default:
                i !== f && Dt(
                  t,
                  e,
                  n,
                  i,
                  a,
                  f
                );
            }
        e = s, l = u, a = T, v != null ? Ua(t, !!l, v, !1) : !!a != !!l && (e != null ? Ua(t, !!l, e, !0) : Ua(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        T = v = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, s, null, a, n);
            }
        for (u in a)
          if (n = a[u], i = l[u], a.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (zt = !0), v = n;
                break;
              case "defaultValue":
                n !== i && (zt = !0), T = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Dt(t, e, u, n, a, i);
            }
        xr(t, v, T);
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
        for (f in a)
          if (v = a[f], T = l[f], a.hasOwnProperty(f) && v !== T && (v != null || T != null))
            switch (f) {
              case "selected":
                v !== T && (zt = !0), t.selected = v && typeof v != "function" && typeof v != "symbol";
                break;
              default:
                Dt(
                  t,
                  e,
                  f,
                  v,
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
        for (var k in l)
          v = l[k], l.hasOwnProperty(k) && v != null && !a.hasOwnProperty(k) && Dt(t, e, k, null, a, v);
        for (x in a)
          if (v = a[x], T = l[x], a.hasOwnProperty(x) && v !== T && (v != null || T != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(r(137, e));
                break;
              default:
                Dt(
                  t,
                  e,
                  x,
                  v,
                  a,
                  T
                );
            }
        return;
      default:
        if (fc(e)) {
          for (var st in l)
            v = l[st], l.hasOwnProperty(st) && v !== void 0 && !a.hasOwnProperty(st) && oo(
              t,
              e,
              st,
              void 0,
              a,
              v
            );
          for (_ in a)
            v = a[_], T = l[_], !a.hasOwnProperty(_) || v === T || v === void 0 && T === void 0 || oo(
              t,
              e,
              _,
              v,
              a,
              T
            );
          return;
        }
    }
    for (var b in l)
      v = l[b], l.hasOwnProperty(b) && v != null && !a.hasOwnProperty(b) && Dt(t, e, b, null, a, v);
    for (D in a)
      v = a[D], T = l[D], !a.hasOwnProperty(D) || v === T || v == null && T == null || Dt(t, e, D, v, a, T);
  }
  function Oh(t) {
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
  function $1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, u = n.initiatorType, s = n.duration;
        if (i && s && Oh(u)) {
          for (u = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var f = l[a], x = f.startTime;
            if (x > s) break;
            var _ = f.transferSize, D = f.initiatorType;
            _ && Oh(D) && (f = f.responseEnd, u += _ * (f < s ? 1 : (s - x) / (f - x)));
          }
          if (--a, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ro = null, fo = null;
  function si(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function wh(t) {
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
    return l = si(
      l
    ).createElement(t), l[ie] = a, l[xe] = e, re(l, t, e), ee(l), l;
  }
  function ho(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var mo = null;
  function F1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === mo ? !1 : (mo = t, !0) : (mo = null, !1);
  }
  var go = typeof setTimeout == "function" ? setTimeout : void 0, I1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Uh = typeof Promise == "function" ? Promise : void 0, Hh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : go, P1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Uh < "u" ? function(t) {
    return Uh.resolve(null).then(t).catch(tg);
  } : go;
  function tg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Rh(t, e) {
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
          zo(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, zo(l);
          for (var i = l.firstChild; i; ) {
            var u = i.nextSibling, s = i.nodeName;
            i[Nn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = u;
          }
        } else
          l === "body" && zo(t.ownerDocument.body);
      l = n;
    } while (l);
    bn(e);
  }
  function Lh(t, e) {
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
  function Bh(t, e, l) {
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
  function Yh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function eg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function po(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return eg(e, l, t);
  }
  function lg(t) {
    return t.documentElement.clientHeight;
  }
  function ag(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function ng(t, e, l, a, n, i, u, s, f) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var _ = x.startViewTransition({
        update: function() {
          var v = x.defaultView, T = v.navigation && v.navigation.transition, G = x.fonts.status;
          a();
          var k = [];
          if (G === "loaded" && (lg(x), x.fonts.status === "loading" && k.push(x.fonts.ready)), G = k.length, t !== null)
            for (var st = t.suspenseyImages, b = 0, g = 0; g < st.length; g++) {
              var z = st[g];
              if (!z.complete) {
                var C = z.getBoundingClientRect();
                if (0 < C.bottom && 0 < C.right && C.top < v.innerHeight && C.left < v.innerWidth) {
                  if (b += u0(z), b > Bu) {
                    k.length = G;
                    break;
                  }
                  z = new Promise(
                    ag.bind(z)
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
            ]).then(n, n), (T ? Promise.allSettled([T.finished, v]) : v).then(i, i);
          if (n(), T)
            return T.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      x.__reactViewTransition = _;
      var D = [];
      return _.ready.then(
        function() {
          for (var v = x.documentElement.getAnimations({
            subtree: !0
          }), T = 0; T < v.length; T++) {
            var G = v[T], k = G.effect, st = k.pseudoElement;
            if (st != null && st.startsWith("::view-transition")) {
              D.push(G), G = k.getKeyframes();
              for (var b = st = void 0, g = !0, z = 0; z < G.length; z++) {
                var C = G[z], Q = C.width;
                if (st === void 0) st = Q;
                else if (st !== Q) {
                  g = !1;
                  break;
                }
                if (Q = C.height, b === void 0) b = Q;
                else if (b !== Q) {
                  g = !1;
                  break;
                }
                delete C.width, delete C.height, C.transform === "none" && delete C.transform;
              }
              g && st !== void 0 && b !== void 0 && (k.setKeyframes(G), g = getComputedStyle(
                k.target,
                k.pseudoElement
              ), g.width !== st || g.height !== b) && (g = G[0], g.width = st, g.height = b, g = G[G.length - 1], g.width = st, g.height = b, k.setKeyframes(G));
            }
          }
          u();
        },
        function(v) {
          x.__reactViewTransition === _ && (x.__reactViewTransition = null);
          try {
            if (typeof v == "object" && v !== null)
              switch (v.name) {
                case "InvalidStateError":
                  (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null);
              }
            v !== null && f(v);
          } finally {
            a(), n(), u();
          }
        }
      ), _.finished.finally(function() {
        for (var v = 0; v < D.length; v++)
          D[v].cancel();
        x.__reactViewTransition === _ && (x.__reactViewTransition = null), s();
      }), _;
    } catch {
      return a(), n(), u(), null;
    }
  }
  function Na(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Na.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : et({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Na.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function qh(t) {
    return {
      name: t,
      group: new Na("group", t),
      imagePair: new Na("image-pair", t),
      old: new Na("old", t),
      new: new Na("new", t)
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
      if (Zh(i, t, e, l) === -1) {
        var u = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(f) {
          u.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), a !== null && (n = u.removeEventListener.bind(
          u,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), S(
          this._fragmentFiber.child,
          !1,
          ig,
          t,
          s,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function ig(t, e, l, a) {
    return I(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Le.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Zh(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = hn(n.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        ug,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function ug(t, e, l, a) {
    return I(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function hn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Gh(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Zh(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Gh(a);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && Gh(i.optionsOrUseCapture) === a)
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
            hn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            hn(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Le.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      Vh,
      t,
      void 0,
      void 0
    );
  };
  function Vh(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), vg(t, e));
  }
  Le.prototype.focusLast = function(t) {
    var e = [];
    S(
      this._fragmentFiber.child,
      !0,
      yo,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Vh(e[l], t); l--) ;
  };
  function yo(t, e) {
    return e.push(t), !1;
  }
  Le.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = I(t), t = si(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      cg,
      t,
      void 0,
      void 0
    ));
  };
  function cg(t, e) {
    return t.tag === 6 ? !1 : (t = I(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Le.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      sg,
      t,
      void 0,
      void 0
    );
  };
  function sg(t, e) {
    return t.tag === 6 || (t = I(t), e.observe(t)), !1;
  }
  Le.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        og,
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
  function og(t, e) {
    return t.tag === 6 || (t = I(t), e.unobserve(t)), !1;
  }
  var el = [], vo = !1;
  function rg(t, e, l) {
    el.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), vo || (vo = !0, bg(function() {
      vo = !1;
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
    return S(
      this._fragmentFiber.child,
      !1,
      fg,
      t,
      void 0,
      void 0
    ), t;
  };
  function fg(t, e) {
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
    S(
      this._fragmentFiber.child,
      !1,
      yo,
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = jt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = I(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = I(l[0]), n = I(l[l.length - 1]);
    var i = at(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), f = u & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && i && u & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || f || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || dg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function dg(t, e, l, a, n) {
    var i = ia(n);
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
    ), e === null ? e = !1 : (S(
      e,
      !0,
      Tt,
      i,
      l
    ), i = ot, ot = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = ut(
      a,
      i,
      _t
    ), e === null ? e = !1 : (S(
      e,
      !0,
      Ot,
      i,
      a
    ), i = ot, Et = ot = null, e = i !== null)), e) : !1;
  }
  function Xh(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Le.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      yo,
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
        t = I(a), Xh(t, l);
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
      n.tag === 6 ? (n = I(n), Xh(n, l)) : I(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function hg(t, e) {
    return t = I(t), Qh(t, e), !1;
  }
  function Qh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function kh(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var u = 0, s = 0; s < el.length; s++) {
        var f = el[s];
        (f.fragmentInstance !== e || f.observer !== i || f.instance !== t) && (el[u++] = f);
      }
      el.length = u, i.observe(t);
    }), Qh(t, e));
  }
  function mg(t, e) {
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
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? rg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function bo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          bo(l), Ni(l);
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
  function gg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Nn])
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
  function pg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function Kh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ke(t.nextSibling), t === null)) return null;
    return t;
  }
  function xo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function So(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function yg(t, e) {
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
  var jo = null;
  function Jh(t) {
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
  function Wh(t) {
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
  function vg(t, e) {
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
  function bg(t) {
    Hh(function() {
      Hh(function(e) {
        return t(e);
      });
    });
  }
  function $h(t, e, l) {
    switch (e = si(l), t) {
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
  function Fh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Dt(t, e, a, null, J1, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ll && (t.onclick = null), Ni(t);
  }
  function zo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ni(t);
  }
  var Ke = /* @__PURE__ */ new Map(), Ih = /* @__PURE__ */ new Set();
  function oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Al = lt.d;
  lt.d = {
    f: xg,
    r: Sg,
    D: jg,
    C: zg,
    L: Eg,
    m: Tg,
    X: Ag,
    S: Ng,
    M: _g
  };
  function xg() {
    var t = Al.f(), e = Mu();
    return t || e;
  }
  function Sg(t) {
    var e = wa(t);
    e !== null && e.tag === 5 && e.type === "form" ? td(e) : Al.r(t);
  }
  var mn = typeof document > "u" ? null : document;
  function Ph(t, e, l) {
    var a = mn;
    if (a && typeof e == "string" && e) {
      var n = Ye(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Ih.has(n) || (Ih.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), re(e, "link", t), ee(e), a.head.appendChild(e)));
    }
  }
  function jg(t) {
    Al.D(t), Ph("dns-prefetch", t, null);
  }
  function zg(t, e) {
    Al.C(t, e), Ph("preconnect", t, e);
  }
  function Eg(t, e, l) {
    Al.L(t, e, l);
    var a = mn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ye(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ye(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ye(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ye(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = gn(t);
          break;
        case "script":
          i = pn(t);
      }
      if (!(Ke.has(i) || (t = et(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ke.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(ri(i)) || e === "script" && a.querySelector(fi(i))))) {
        var u = a.createElement("link");
        re(u, "link", t), e === "style" && (u[Ti] = !0, u.onload = u.onerror = function() {
          fr(u);
        }), ee(u), a.head.appendChild(u);
      }
    }
  }
  function Tg(t, e) {
    Al.m(t, e);
    var l = mn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ye(a) + '"][href="' + Ye(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = pn(t);
      }
      if (!Ke.has(i) && (t = et({ rel: "modulepreload", href: t }, e), Ke.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(fi(i)))
              return;
        }
        a = l.createElement("link"), re(a, "link", t), ee(a), l.head.appendChild(a);
      }
    }
  }
  function Ng(t, e, l) {
    Al.S(t, e, l);
    var a = mn;
    if (a && t) {
      var n = Ca(a).hoistableStyles, i = gn(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var s = { loading: 0, preload: null };
        if (u = a.querySelector(
          ri(i)
        ))
          s.loading = 5;
        else {
          t = et(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ke.get(i)) && Eo(t, l);
          var f = u = a.createElement("link");
          ee(f), re(f, "link", t), f._p = new Promise(function(x, _) {
            f.onload = x, f.onerror = _;
          }), f.addEventListener("load", function() {
            s.loading |= 1;
          }), f.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Ru(u, e, a);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: s
        }, n.set(i, u);
      }
    }
  }
  function Ag(t, e) {
    Al.X(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = pn(t), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (t = et({ src: t, async: !0 }, e), (e = Ke.get(n)) && To(t, e), i = l.createElement("script"), ee(i), re(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function _g(t, e) {
    Al.M(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = pn(t), i = a.get(n);
      i || (i = l.querySelector(fi(n)), i || (t = et({ src: t, async: !0, type: "module" }, e), (e = Ke.get(n)) && To(t, e), i = l.createElement("script"), ee(i), re(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function t0(t, e, l, a) {
    var n = (n = bt.current) ? oi(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = gn(l.href), e = Ca(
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
          var i = Ca(
            n
          ).hoistableStyles, u = i.get(t);
          if (u || (n = n.ownerDocument || n, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, u), (i = n.querySelector(
            ri(t)
          )) ? i._p || (u.instance = i, u.state.loading = 5) : (i = Ke.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ke.set(t, i)), Mg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = pn(l), e = Ca(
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
    return 'href="' + Ye(t) + '"';
  }
  function ri(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function e0(t) {
    return et({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Mg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Ti] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Ti] = !0, e.onload = e.onerror = fr.bind(null, e), re(e, "link", l), ee(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function pn(t) {
    return '[src="' + Ye(t) + '"]';
  }
  function fi(t) {
    return "script[async]" + t;
  }
  function l0(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ye(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ee(a), a;
          var n = et({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ee(a), re(a, "style", n), Ru(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var i = t.querySelector(
            ri(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ee(i), i;
          a = e0(l), (n = Ke.get(n)) && Eo(a, n), i = (t.ownerDocument || t).createElement("link"), ee(i);
          var u = i;
          return u._p = new Promise(function(s, f) {
            u.onload = s, u.onerror = f;
          }), re(i, "link", a), e.state.loading |= 4, Ru(i, l.precedence, t), e.instance = i;
        case "script":
          return i = pn(l.src), (n = t.querySelector(
            fi(i)
          )) ? (e.instance = n, ee(n), n) : (a = l, (n = Ke.get(i)) && (a = et({}, l), To(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ee(n), re(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Ru(a, l.precedence, t));
    return e.instance;
  }
  function Ru(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, u = 0; u < a.length; u++) {
      var s = a[u];
      if (s.dataset.precedence === e) i = s;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Eo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function To(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Lu = null;
  function a0(t, e, l) {
    if (Lu === null) {
      var a = /* @__PURE__ */ new Map(), n = Lu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Lu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Nn] || i[ie] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = i.getAttribute(e) || "";
        u = t + u;
        var s = a.get(u);
        s ? s.push(i) : a.set(u, [i]);
      }
    }
    return a;
  }
  function No(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Og(t, e, l) {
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
  function n0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function i0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function u0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function c0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += u0(e), t.suspenseyImages.push(e)), t = Dg.bind(t), e.decode().then(t, t));
  }
  function wg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), i = e.querySelector(
          ri(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = di.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ee(i);
          return;
        }
        i = e.ownerDocument || e, a = e0(a), (n = Ke.get(n)) && Eo(a, n), i = i.createElement("link"), ee(i);
        var u = i;
        u._p = new Promise(function(s, f) {
          u.onload = s, u.onerror = f;
        }), re(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = di.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Bu = 0;
  function Cg(t, e) {
    return t.stylesheets && t.count === 0 && qu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && qu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Bu === 0 && (Bu = 62500 * $1());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && qu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Bu ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function s0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) qu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function di() {
    this.count--, s0(this);
  }
  function Dg() {
    this.imgCount--, s0(this);
  }
  var Yu = null;
  function qu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yu = /* @__PURE__ */ new Map(), e.forEach(Ug, t), Yu = null, di.call(t));
  }
  function Ug(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Yu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Yu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var u = n[i];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (l.set(u.dataset.precedence, u), a = u);
        }
        a && l.set(null, a);
      }
      n = e.instance, u = n.getAttribute("data-precedence"), i = l.get(u) || a, i === a && l.set(null, n), l.set(u, n), this.count++, a = di.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var yn = {
    $$typeof: V,
    Provider: null,
    Consumer: null,
    _currentValue: We,
    _currentValue2: We,
    _threadCount: 0
  };
  function Hg(t, e, l, a, n, i, u, s, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ic(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ic(0), this.hiddenUpdates = ic(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function o0(t, e, l, a, n, i, u, s, f, x, _, D) {
    return t = new Hg(
      t,
      e,
      l,
      u,
      f,
      x,
      _,
      D,
      s
    ), e = 1, i === !0 && (e |= 24), i = Se(3, null, null, e), t.current = i, i.stateNode = t, e = qc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Xc(i), t;
  }
  function r0(t) {
    return t ? (t = Za, t) : Za;
  }
  function f0(t, e, l, a, n, i) {
    n = r0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Yl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = ql(t, a, e), l !== null && (Te(l, t, e), Vn(l, t, e));
  }
  function d0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ao(t, e) {
    d0(t, e), (t = t.alternate) && d0(t, e);
  }
  function h0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = oa(t, 67108864);
      e !== null && Te(e, t, 67108864), Ao(t, 67108864);
    }
  }
  function m0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Re();
      e = uc(e);
      var l = oa(t, e);
      l !== null && Te(l, t, e), Ao(t, e);
    }
  }
  var vn = !0;
  function Rg(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = lt.p;
    try {
      lt.p = 2, _o(t, e, l, a);
    } finally {
      lt.p = i, K.T = n;
    }
  }
  function Lg(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = lt.p;
    try {
      lt.p = 8, _o(t, e, l, a);
    } finally {
      lt.p = i, K.T = n;
    }
  }
  function _o(t, e, l, a) {
    if (vn) {
      var n = Mo(a);
      if (n === null)
        so(
          t,
          e,
          a,
          Gu,
          l
        ), p0(t, a);
      else if (Yg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (p0(t, a), e & 4 && -1 < Bg.indexOf(t)) {
        for (; n !== null; ) {
          var i = wa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = na(i.pendingLanes);
                  if (u !== 0) {
                    var s = i;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; u; ) {
                      var f = 1 << 31 - Me(u);
                      s.entanglements[1] |= f, u &= ~f;
                    }
                    dl(i), (At & 6) === 0 && (Nu = Ae() + 500, ii(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = oa(i, 2), s !== null && Te(s, i, 2), Mu(), Ao(i, 2);
            }
          if (i = Mo(a), i === null && so(
            t,
            e,
            a,
            Gu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        so(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Mo(t) {
    return t = hc(t), Oo(t);
  }
  var Gu = null;
  function Oo(t) {
    if (Gu = null, t = ia(t), t !== null) {
      var e = j(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = O(e), t !== null) return t;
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
    return Gu = t, null;
  }
  function g0(t) {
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
        switch ($0()) {
          case Po:
            return 2;
          case tr:
            return 8;
          case xi:
          case F0:
            return 32;
          case er:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wo = !1, Il = null, Pl = null, ta = null, hi = /* @__PURE__ */ new Map(), mi = /* @__PURE__ */ new Map(), ea = [], Bg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function p0(t, e) {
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
        hi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mi.delete(e.pointerId);
    }
  }
  function gi(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = wa(e), e !== null && h0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Yg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Il = gi(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Pl = gi(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ta = gi(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return hi.set(
          i,
          gi(
            hi.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, mi.set(
          i,
          gi(
            mi.get(i) || null,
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
    var e = ia(t.target);
    if (e !== null) {
      var l = j(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = O(l), e !== null) {
            t.blockedOn = e, sr(t.priority, function() {
              m0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = N(l), e !== null) {
            t.blockedOn = e, sr(t.priority, function() {
              m0(l);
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
  function Zu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Mo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        dc = a, l.target.dispatchEvent(a), dc = null;
      } else
        return e = wa(l), e !== null && h0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function v0(t, e, l) {
    Zu(t) && l.delete(e);
  }
  function qg() {
    wo = !1, Il !== null && Zu(Il) && (Il = null), Pl !== null && Zu(Pl) && (Pl = null), ta !== null && Zu(ta) && (ta = null), hi.forEach(v0), mi.forEach(v0);
  }
  function Vu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, wo || (wo = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      qg
    )));
  }
  var Xu = null;
  function b0(t) {
    Xu !== t && (Xu = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Xu === t && (Xu = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Oo(a || l) === null)
              continue;
            break;
          }
          var i = wa(l);
          i !== null && (t.splice(e, 3), e -= 3, fs(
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
  function bn(t) {
    function e(f) {
      return Vu(f, t);
    }
    Il !== null && Vu(Il, t), Pl !== null && Vu(Pl, t), ta !== null && Vu(ta, t), hi.forEach(e), mi.forEach(e);
    for (var l = 0; l < ea.length; l++) {
      var a = ea[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (l = ea[0], l.blockedOn === null); )
      y0(l), l.blockedOn === null && ea.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], u = n[xe] || null;
        if (typeof i == "function")
          u || b0(l);
        else if (u) {
          var s = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[xe] || null)
              s = u.formAction;
            else if (Oo(n) !== null) continue;
          } else s = u.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), b0(l);
        }
      }
  }
  function x0() {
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
  function Co(t) {
    this._internalRoot = t;
  }
  Qu.prototype.render = Co.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = Re();
    f0(l, a, t, e, null, null);
  }, Qu.prototype.unmount = Co.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      f0(t.current, 2, null, t, null, null), Mu(), e[Oa] = null;
    }
  };
  function Qu(t) {
    this._internalRoot = t;
  }
  Qu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = cr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ea.length && e !== 0 && e < ea[l].priority; l++) ;
      ea.splice(l, 0, t), l === 0 && y0(t);
    }
  };
  var S0 = m.version;
  if (S0 !== "19.3.1")
    throw Error(
      r(
        527,
        S0,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = q(e), t = t !== null ? U(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Gg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: K,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ku = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ku.isDisabled && ku.supportsFiber)
      try {
        zn = ku.inject(
          Gg
        ), _e = ku;
      } catch {
      }
  }
  return yi.createRoot = function(t, e) {
    if (!h(t)) throw Error(r(299));
    var l = !1, a = "", n = rd, i = fd, u = dd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = o0(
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
      x0
    ), t[Oa] = e.current, co(t), new Co(e);
  }, yi.hydrateRoot = function(t, e, l) {
    if (!h(t)) throw Error(r(299));
    var a = !1, n = "", i = rd, u = fd, s = dd, f = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (f = l.formState)), e = o0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      f,
      i,
      u,
      s,
      x0
    ), e.context = r0(null), l = e.current, a = Re(), a = uc(a), n = Yl(a), n.callback = null, ql(l, n, a), l = a, e.current.lanes = l, Tn(e, l), dl(e), t[Oa] = e.current, co(t), new Qu(e);
  }, yi.version = "19.3.1", yi;
}
var w0;
function tp() {
  if (w0) return Ho.exports;
  w0 = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (m) {
        console.error(m);
      }
  }
  return o(), Ho.exports = Pg(), Ho.exports;
}
var ep = tp();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lp = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), B0 = (...o) => o.filter((m, y, r) => !!m && m.trim() !== "" && r.indexOf(m) === y).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var ap = {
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
const np = qt.forwardRef(
  ({
    color: o = "currentColor",
    size: m = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: r,
    className: h = "",
    children: j,
    iconNode: O,
    ...N
  }, A) => qt.createElement(
    "svg",
    {
      ref: A,
      ...ap,
      width: m,
      height: m,
      stroke: o,
      strokeWidth: r ? Number(y) * 24 / Number(m) : y,
      className: B0("lucide", h),
      ...N
    },
    [
      ...O.map(([q, U]) => qt.createElement(q, U)),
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
const be = (o, m) => {
  const y = qt.forwardRef(
    ({ className: r, ...h }, j) => qt.createElement(np, {
      ref: j,
      iconNode: m,
      className: B0(`lucide-${lp(o)}`, r),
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
const ip = be("Activity", [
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
const up = be("BatteryCharging", [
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
const cp = be("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = be("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const op = be("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C0 = be("GitBranch", [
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
const rp = be("House", [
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
const fp = be("LayoutGrid", [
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
const dp = be("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = be("Pencil", [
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
const mp = be("Sun", [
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
const Y0 = be("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gp = be("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q0 = be("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G0 = be("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), Wu = (o, m) => {
  var r, h;
  const y = (r = o == null ? void 0 : o.states) == null ? void 0 : r[m];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((h = y.attributes) != null && h.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function pp({ data: o, unit: m }) {
  const y = o.map((U) => ({ t: Date.parse(U.last_changed || U.last_updated || ""), v: Number(U.state) })).filter((U) => Number.isFinite(U.t) && Number.isFinite(U.v));
  if (y.length < 2) return /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let r = Math.min(...y.map((U) => U.v)), h = Math.max(...y.map((U) => U.v));
  r === h && (r -= 1, h += 1);
  const j = y[0].t, O = y[y.length - 1].t, N = (U) => 34 + (U - j) / Math.max(1, O - j) * 462, A = (U) => 162 - (U - r) / (h - r) * 139, q = y.map((U) => `${N(U.t)},${A(U.v)}`).join(" ");
  return /* @__PURE__ */ c.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ c.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((U) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("line", { x1: "34", y1: 23 + U * 46.3, x2: "496", y2: 23 + U * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ c.jsx("text", { x: "29", y: 27 + U * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (h - (h - r) * U / 3).toFixed(1) })
    ] }, U)),
    /* @__PURE__ */ c.jsx("polygon", { points: `34,162 ${q} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ c.jsx("polyline", { points: q, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ c.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(j).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(O).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ c.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: m })
  ] }) });
}
function yp({ sensor: o, hass: m, onClose: y }) {
  var at, jt, ht, I;
  const [r, h] = Gt.useState(24), [j, O] = Gt.useState([]), [N, A] = Gt.useState(!1), [q, U] = Gt.useState(""), S = (at = m == null ? void 0 : m.states) == null ? void 0 : at[o.entityId], B = ((jt = S == null ? void 0 : S.attributes) == null ? void 0 : jt.unit_of_measurement) || "";
  return Gt.useEffect(() => {
    let ot = !1;
    return (async () => {
      if (O([]), U(""), !o.entityId) {
        U("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(m != null && m.callApi)) {
        U("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      A(!0);
      try {
        const Tt = /* @__PURE__ */ new Date(), Ot = new Date(Tt.getTime() - r * 36e5), _t = "history/period/" + encodeURIComponent(Ot.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", ut = await m.callApi("GET", _t);
        ot || O(Array.isArray(ut == null ? void 0 : ut[0]) ? ut[0] : []);
      } catch (Tt) {
        ot || U("Historie konnte nicht geladen werden: " + (Tt instanceof Error ? Tt.message : "HA Recorder prüfen"));
      } finally {
        ot || A(!1);
      }
    })(), () => {
      ot = !0;
    };
  }, [o.entityId, r, m == null ? void 0 : m.callApi]), /* @__PURE__ */ c.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ot) => {
    ot.target === ot.currentTarget && y();
  }, children: /* @__PURE__ */ c.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ c.jsx("h3", { children: o.label || ((ht = S == null ? void 0 : S.attributes) == null ? void 0 : ht.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(q0, { size: 19 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Wu(m, o.entityId) })
      ] }),
      /* @__PURE__ */ c.jsx(op, { size: 33 })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(ip, { size: 14 }),
        " ",
        ((I = S == null ? void 0 : S.attributes) == null ? void 0 : I.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(sp, { size: 14 }),
        " ",
        S != null && S.last_changed ? new Date(S.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ c.jsxs("strong", { children: [
        /* @__PURE__ */ c.jsx(gp, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ c.jsx("div", { children: [6, 24, 168].map((ot) => /* @__PURE__ */ c.jsx("button", { type: "button", className: r === ot ? "active" : "", onClick: () => h(ot), children: ot === 168 ? "7 Tage" : ot + " h" }, ot)) })
    ] }),
    N ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : q ? /* @__PURE__ */ c.jsx("p", { className: "es-sensor-note", children: q }) : /* @__PURE__ */ c.jsx(pp, { data: j, unit: B }),
    /* @__PURE__ */ c.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
function vp({ device: o }) {
  const m = (o.houseAddons || []).filter((y) => y.enabled !== !1);
  return /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 360 236", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ c.jsxs("defs", { children: [
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-roof-" + o.id, x1: "0", x2: ".8", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#526d78" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#263d4c" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-brick-" + o.id, x1: "0", x2: "1", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#c47759" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#894d43" })
      ] }),
      /* @__PURE__ */ c.jsxs("linearGradient", { id: "house-window-" + o.id, x1: "0", x2: ".4", y1: "0", y2: "1", children: [
        /* @__PURE__ */ c.jsx("stop", { stopColor: "#f9d99d" }),
        /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#a8704b" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx("path", { d: "M22 177L233 91L351 155L142 227Z", fill: "#213744", stroke: "#41616b", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M38 129L222 62L222 157L38 219Z", fill: "url(#house-brick-" + o.id + ")", stroke: "#b37c68", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M222 62L334 105L334 191L222 157Z", fill: "#8f544b", stroke: "#b77866" }),
    /* @__PURE__ */ c.jsx("path", { d: "M27 130L141 37L231 57L222 71L45 143Z", fill: "url(#house-roof-" + o.id + ")", stroke: "#849ba1", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M141 37L244 53L349 107L231 57Z", fill: "#3c5965", stroke: "#7f99a1", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M222 62L276 38L349 107L334 110Z", fill: "#2b4353", stroke: "#8497a0", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M52 131L225 66M73 113L199 61M92 98L173 55", stroke: "#82949c", opacity: ".27", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M246 57L337 105M232 66L322 113M269 67L326 95", stroke: "#b4c7cc", opacity: ".17", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M95 103L95 73L114 61L134 76L134 88Z", fill: "#2e4655", stroke: "#8095a0" }),
    /* @__PURE__ */ c.jsx("path", { d: "M91 75L113 56L140 73L134 78L113 65L95 81Z", fill: "#516b76", stroke: "#849ba1" }),
    /* @__PURE__ */ c.jsx("path", { d: "M103 80L116 75L116 93L103 98Z", fill: "url(#house-window-" + o.id + ")", stroke: "#263b47", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M120 74L129 78L129 90L120 93Z", fill: "#d9a77b", stroke: "#263b47", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M167 83L167 54L186 45L212 61L212 70Z", fill: "#334d5b", stroke: "#8495a0" }),
    /* @__PURE__ */ c.jsx("path", { d: "M162 56L185 40L218 61L213 65L186 49L168 60Z", fill: "#607984", stroke: "#8ba0a7" }),
    /* @__PURE__ */ c.jsx("path", { d: "M177 61L189 56L189 76L177 81ZM194 59L204 64L204 74L194 78Z", fill: "url(#house-window-" + o.id + ")", stroke: "#243944", strokeWidth: "2" }),
    [[54, 153], [92, 138], [153, 117], [193, 103]].map(([y, r], h) => /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("path", { d: "M" + y + " " + r + "l21 -8v31l-21 8Z", fill: "url(#house-window-" + o.id + ")", stroke: "#263b46", strokeWidth: "3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M" + (y + 10) + " " + (r - 4) + "v31", stroke: "#385462", strokeWidth: "1.5" })
    ] }, h)),
    /* @__PURE__ */ c.jsx("path", { d: "M136 123L149 118V168L136 173Z", fill: "#243845", stroke: "#ba856c", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "145", cy: "145", r: "1.6", fill: "#f3c98d" }),
    /* @__PURE__ */ c.jsx("path", { d: "M238 112L254 118V149L238 143Z M291 131L309 138V163L291 156Z", fill: "url(#house-window-" + o.id + ")", stroke: "#263b46", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M269 145L287 153V180L269 172Z", fill: "url(#house-window-" + o.id + ")", stroke: "#263b46", strokeWidth: "3" }),
    /* @__PURE__ */ c.jsx("path", { d: "M258 79L270 84V100L258 95Z", fill: "#d8a574", stroke: "#233d4c", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M36 220L223 158L334 192", fill: "none", stroke: "#e6b486", strokeOpacity: ".33", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M27 162L77 145L112 155L61 174Z", fill: "#7ea7ab", fillOpacity: ".42", stroke: "#9ebdc2", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("path", { d: "M28 163V199M61 174V215M112 155V187M77 145L78 205", stroke: "#667d83", strokeWidth: "2" }),
    /* @__PURE__ */ c.jsx("path", { d: "M44 156L79 167M62 149L96 161", stroke: "#93b4b8", strokeOpacity: ".65" }),
    m.map((y) => /* @__PURE__ */ c.jsx(bp, { a: y }, y.id)),
    /* @__PURE__ */ c.jsx("path", { d: "M142 227L351 155", fill: "none", stroke: "#6b988c", strokeWidth: "1", opacity: ".38" })
  ] });
}
function bp({ a: o }) {
  const m = 36 + o.x * 2.9, y = 38 + o.y * 1.65;
  if (o.kind === "pv") {
    const r = o.cols || 4, h = o.rows || 2, j = 10, O = 13;
    return /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + y + ") skewY(-21)", "aria-label": o.label, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-2", y: "-2", width: r * j + 4, height: h * O + 4, rx: "1", fill: "#172c3c", stroke: "#9cc5d4", strokeWidth: ".8" }),
      Array.from({ length: h * r }, (N, A) => /* @__PURE__ */ c.jsx("rect", { x: A % r * j + 0.7, y: Math.floor(A / r) * O + 0.7, width: j - 1.6, height: O - 1.6, fill: "#315c77", stroke: "#6995b0", strokeWidth: ".55" }, A))
    ] });
  }
  return o.kind === "wallbox" ? /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + y + ")", "aria-label": o.label, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-6", y: "-10", width: "13", height: "22", rx: "3", fill: "#253b47", stroke: "#b7c3c5", strokeWidth: "1.4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "0", cy: "-2", r: "3", fill: "#65c6aa" }),
    /* @__PURE__ */ c.jsx("path", { d: "M7 1q8 4 3 15", fill: "none", stroke: "#6f9ca8", strokeWidth: "2" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + y + ")", "aria-label": o.label, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-14 -7h28v21h-28Z", fill: "#9ba9ad", stroke: "#d4dfe0", strokeWidth: "1" }),
    /* @__PURE__ */ c.jsx("circle", { r: "8", cx: "0", cy: "3", fill: "#364b59", stroke: "#667d88", strokeWidth: "2" }),
    Array.from({ length: 4 }, (r, h) => /* @__PURE__ */ c.jsx("path", { d: "M0 -3Q9 -5 5 3L0 3Z", fill: "#a8bdc2", transform: "rotate(" + h * 90 + " 0 3)" }, h))
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: "translate(" + m + " " + y + ")", "aria-label": o.label, children: [
    /* @__PURE__ */ c.jsx("rect", { x: "-9", y: "-15", width: "20", height: "30", rx: "4", fill: "#8298a7", stroke: "#cfdddf", strokeWidth: "1.5" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-6", y: "-12", width: "14", height: "24", rx: "4", fill: "#b46d52", fillOpacity: ".65" }),
    /* @__PURE__ */ c.jsx("path", { d: "M-6 2h14M-6 -4h14", stroke: "#e8b48a", strokeWidth: "1" })
  ] });
}
function $u({ device: o }) {
  const { width: m, height: y, type: r } = o, h = m / 2, j = Math.min(y * 0.45, 85);
  if (r === "schichtspeicher" || r === "warmwasserspeicher") return null;
  if (r === "wohnhaus") return /* @__PURE__ */ c.jsx(vp, { device: o });
  if (r === "gebaude")
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "2", width: m - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ c.jsxs("g", { transform: `scale(${m / 360} ${y / 290})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ c.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ c.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: o.name }),
        /* @__PURE__ */ c.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (r === "pv_anlage" || r === "solarthermie")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${j - 38})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ c.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ c.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (r === "windkraftanlage")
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
  if (r === "wasserkraftanlage")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (N, A) => /* @__PURE__ */ c.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${A * 45} 18 21)` }, A)),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (r === "batteriespeicher" || r === "wechselrichter" || r === "stromzaehler" || r === "wallbox")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 35},${j - 35})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ c.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ c.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ c.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (r === "waermepumpe")
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 47},${j - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ c.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ c.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (N, A) => /* @__PURE__ */ c.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${A * 72} 35 42)` }, A)),
      /* @__PURE__ */ c.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(r)) {
    const N = r === "holzvergaser" ? "#e58b52" : r === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h - 43},${j - 33})`, children: [
      /* @__PURE__ */ c.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ c.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ c.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ c.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ c.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: N }),
      /* @__PURE__ */ c.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(r) ? /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j - 5}) scale(${r === "pumpe" ? 0.7 : 0.78})`, children: [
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
  ] }) : /* @__PURE__ */ c.jsxs("g", { transform: `translate(${h},${j - 3})`, children: [
    /* @__PURE__ */ c.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ c.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ c.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ c.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
const xp = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Sp = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], jp = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], zp = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Ep = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), _a = [
  ["heat", xp],
  ["hydraulic", Sp],
  ["electric", jp],
  ["general", zp]
].flatMap(([o, m]) => m.map((y) => ({
  id: y === "Gruppe" ? "gebaude" : Ep(y),
  label: y,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
}))), Z0 = { version: 1, name: "Meine Energieanlage", devices: [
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
function Tp(o) {
  if (!o || typeof o != "object") throw Error("Ungültiges Objekt");
  const m = o;
  if (m.version !== 1 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.pipes) || m.devices.length > 1e3 || m.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const y = /* @__PURE__ */ new Set();
  for (const r of m.devices) {
    if (!r || typeof r.id != "string" || y.has(r.id) || !_a.some((h) => h.id === r.type) || typeof r.name != "string" || typeof r.x != "number" || typeof r.y != "number" || !Number.isFinite(r.x) || !Number.isFinite(r.y)) throw Error("Ungültiges Gerät");
    y.add(r.id);
  }
  for (const r of m.pipes) if (!r || !y.has(r.source) || !y.has(r.target) || r.source === r.target || !["thermal", "electric"].includes(r.kind) || r.lineType !== void 0 && !["supply", "return", "electric"].includes(r.lineType) || r.bendX !== void 0 && (!Number.isFinite(r.bendX) || typeof r.bendX != "number")) throw Error("Ungültige Leitung");
  return m;
}
const Wo = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function Np(o) {
  const m = _a.find((h) => h.id === o);
  if (!m) return [];
  const y = m.kind === "electric", r = m.kind === "heat" || m.kind === "hydraulic";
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
function V0(o, m = 120, y = 100, r) {
  const h = _a.find((A) => A.id === o);
  if (!h) throw Error("Unbekannter Komponententyp");
  const j = o === "schichtspeicher" || o === "warmwasserspeicher", O = o === "gebaude", N = o === "wohnhaus";
  return {
    id: Wo(),
    type: o,
    name: r || h.label,
    x: m,
    y,
    width: N ? 440 : O ? 360 : j ? 118 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: N ? 315 : O ? 290 : j ? 190 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: Np(o),
    temperatures: j ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: N ? [] : void 0,
    volumeLiters: j ? 1e3 : void 0
  };
}
function Fu(o, m, y) {
  var r;
  return (r = o.devices.find((h) => h.id === m)) == null ? void 0 : r.ports.find((h) => h.id === y);
}
function Ma(o, m) {
  const y = Math.max(0, Math.min(100, m.height)) / 100;
  return m.side === "top" ? { x: o.x + o.width * y, y: o.y } : m.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (m.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function X0(o, m) {
  return o.medium !== m.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || m.role === "neutral" ? !0 : o.role === m.role : !0;
}
function D0(o, m, y, r, h) {
  if (m === r) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const j = Fu(o, m, y), O = Fu(o, r, h);
  if (!j || !O || !X0(j, O)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const N = o.devices.find((B) => B.id === m), A = o.devices.find((B) => B.id === r), q = Ma(N, j), U = Ma(A, O), S = (q.x + U.x) / 2;
  return {
    id: Wo(),
    fromId: m,
    fromPort: y,
    toId: r,
    toPort: h,
    medium: j.medium,
    role: j.medium === "electric" ? "neutral" : j.role === "neutral" ? O.role : j.role,
    width: 4,
    waypoints: [{ x: S, y: q.y }, { x: S, y: U.y }],
    sensors: []
  };
}
function Ap(o) {
  return { ...o, sensors: [...o.sensors, { id: Wo(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function _p(o) {
  const m = o.devices.map((h) => {
    var O;
    const j = V0(h.type, h.x, h.y, h.name);
    return j.id = h.id, j.entityId = (O = h.bindings) == null ? void 0 : O.primary, h.id === "central" && (j.volumeLiters = 1500), (h.id === "house" || h.id === "eduard") && (j.volumeLiters = 1e3), j;
  }), y = { schema: 2, name: o.name, devices: m, lines: [] }, r = (h) => m.find((j) => j.id === h);
  for (const h of o.pipes) {
    const j = r(h.source), O = r(h.target);
    if (!j || !O) continue;
    const N = h.kind === "electric" ? "electric" : "thermal", A = j.ports.find((S) => S.medium === N && S.role !== "return" && S.side === "right") || j.ports.find((S) => S.medium === N && S.role !== "return") || j.ports[0], q = O.ports.find((S) => S.medium === N && S.role === (A == null ? void 0 : A.role) && S.side === "left") || O.ports.find((S) => S.medium === N && S.role === (A == null ? void 0 : A.role)) || O.ports.find((S) => S.medium === N) || O.ports[0];
    if (!A || !q) continue;
    const U = {
      id: h.id,
      fromId: j.id,
      fromPort: A.id,
      toId: O.id,
      toPort: q.id,
      medium: N,
      role: N === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(U);
  }
  return y;
}
const ko = { schema: 2, name: "Meine Anlage", devices: [], lines: [] }, Je = (o) => typeof o == "number" && Number.isFinite(o);
function vi(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const m = o;
  if (m.schema !== 2 || typeof m.name != "string" || !Array.isArray(m.devices) || !Array.isArray(m.lines) || m.devices.length > 400 || m.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const h of m.devices) {
    if (!h || typeof h.id != "string" || y.has(h.id) || !_a.some((N) => N.id === h.type) || typeof h.name != "string" || !Je(h.x) || !Je(h.y) || !Je(h.width) || !Je(h.height) || h.width < 60 || h.height < 60 || h.width > 1e3 || h.height > 1e3 || !Array.isArray(h.ports) || !Array.isArray(h.temperatures) || h.ports.length > 30 || h.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(h.id), h.parentId !== void 0 && typeof h.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (h.views !== void 0 && (!Array.isArray(h.views) || h.views.some((N) => !["overview", "electric", "heat"].includes(N)))) throw Error("Ungültige Seitenzuordnung");
    if (h.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(h.display)) throw Error("Ungültige Sensor-Darstellung");
    if (h.showStatus !== void 0 && typeof h.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (h.houseAddons !== void 0) {
      if (h.type !== "wohnhaus" || !Array.isArray(h.houseAddons) || h.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const N = /* @__PURE__ */ new Set();
      for (const A of h.houseAddons) {
        if (!A || typeof A.id != "string" || N.has(A.id) || !["pv", "wallbox", "klima", "speicher"].includes(A.kind) || typeof A.label != "string" || !Je(A.x) || !Je(A.y) || A.x < 0 || A.x > 100 || A.y < 0 || A.y > 100 || A.cols !== void 0 && (!Number.isInteger(A.cols) || A.cols < 1 || A.cols > 12) || A.rows !== void 0 && (!Number.isInteger(A.rows) || A.rows < 1 || A.rows > 8) || A.entityId !== void 0 && typeof A.entityId != "string" || A.enabled !== void 0 && typeof A.enabled != "boolean") throw Error("Ungültiges Gebäudeelement");
        N.add(A.id);
      }
    }
    const j = /* @__PURE__ */ new Set();
    for (const N of h.ports) {
      if (!N || typeof N.id != "string" || j.has(N.id) || !Je(N.height) || N.height < 0 || N.height > 100 || !["left", "right", "top", "bottom"].includes(N.side) || !["thermal", "electric"].includes(N.medium) || !["supply", "return", "neutral"].includes(N.role) || typeof N.label != "string") throw Error("Ungültiger Anschluss");
      j.add(N.id);
    }
    const O = /* @__PURE__ */ new Set();
    for (const N of h.temperatures) {
      if (!N || typeof N.id != "string" || O.has(N.id) || !Je(N.height) || N.height < 0 || N.height > 100 || typeof N.entityId != "string" || typeof N.label != "string" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display)) throw Error("Ungültiger Temperatursensor");
      O.add(N.id);
    }
  }
  for (const h of m.devices)
    if (h.parentId) {
      const j = m.devices.find((O) => O.id === h.parentId);
      if (!j || j.type !== "gebaude" || j.id === h.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const r = /* @__PURE__ */ new Set();
  for (const h of m.lines) {
    const j = Fu(m, h == null ? void 0 : h.fromId, h == null ? void 0 : h.fromPort), O = Fu(m, h == null ? void 0 : h.toId, h == null ? void 0 : h.toPort);
    if (!h || typeof h.id != "string" || r.has(h.id) || h.fromId === h.toId || !j || !O || !X0(j, O) || !["thermal", "electric"].includes(h.medium) || h.medium !== j.medium || !["supply", "return", "neutral"].includes(h.role) || !Je(h.width) || h.width < 1 || h.width > 24 || !Array.isArray(h.waypoints) || h.waypoints.length > 40 || !Array.isArray(h.sensors) || h.sensors.length > 20) throw Error("Ungültige Leitung");
    r.add(h.id);
    for (const N of h.waypoints) if (!Je(N == null ? void 0 : N.x) || !Je(N == null ? void 0 : N.y)) throw Error("Ungültiger Wegpunkt");
    for (const N of h.sensors) if (!N || typeof N.id != "string" || !Je(N.position) || N.position < 0 || N.position > 1 || typeof N.entityId != "string" || typeof N.label != "string" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display)) throw Error("Ungültiger Leitungssensor");
  }
  return m;
}
function Mp(o, m) {
  const y = o.devices.find((q) => q.id === m.fromId), r = o.devices.find((q) => q.id === m.toId), h = y == null ? void 0 : y.ports.find((q) => q.id === m.fromPort), j = r == null ? void 0 : r.ports.find((q) => q.id === m.toPort);
  if (!y || !r || !h || !j) return [];
  const O = Ma(y, h), N = Ma(r, j);
  if (m.waypoints.length) return [O, ...m.waypoints, N];
  const A = (O.x + N.x) / 2;
  return [O, { x: A, y: O.y }, { x: A, y: N.y }, N];
}
function Op(o, m) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((j, O) => Math.hypot(j.x - o[O].x, j.y - o[O].y)), r = y.reduce((j, O) => j + O, 0);
  if (r < 1e-3) return o[0];
  let h = r * Math.max(0, Math.min(1, m));
  for (let j = 0; j < y.length; j++) {
    if (h <= y[j]) {
      const O = y[j] ? h / y[j] : 0;
      return { x: o[j].x + (o[j + 1].x - o[j].x) * O, y: o[j].y + (o[j + 1].y - o[j].y) * O };
    }
    h -= y[j];
  }
  return o[o.length - 1];
}
function Sn(o, m) {
  var h;
  const y = m ? (h = o == null ? void 0 : o[m]) == null ? void 0 : h.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const r = Number(y);
  return Number.isFinite(r) ? r : null;
}
function aa(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function $o({ entityId: o, label: m, display: y = "value", hass: r, onOpen: h, insideTank: j = !1 }) {
  var at, jt, ht;
  const [O, N] = Gt.useState([]);
  if (Gt.useEffect(() => {
    const I = r == null ? void 0 : r.callApi;
    if (y !== "chart" || !o || !I) return;
    let ot = !1;
    return (async () => {
      try {
        const Tt = /* @__PURE__ */ new Date(), Ot = new Date(Tt.getTime() - 6 * 36e5), _t = "history/period/" + encodeURIComponent(Ot.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Tt.toISOString()) + "&minimal_response&no_attributes", ut = await I("GET", _t), et = ((ut == null ? void 0 : ut[0]) || []).map((it) => Number(it.state)).filter(Number.isFinite);
        ot || N(et.filter((it, Kt) => Kt % Math.max(1, Math.floor(et.length / 30)) === 0).slice(-32));
      } catch {
        ot || N([]);
      }
    })(), () => {
      ot = !0;
    };
  }, [y, o, r == null ? void 0 : r.callApi]), y === "hidden") return null;
  const A = (at = r == null ? void 0 : r.states) == null ? void 0 : at[o], q = A && !["unknown", "unavailable"].includes(A.state) ? A.state + (((jt = A.attributes) == null ? void 0 : jt.unit_of_measurement) || "") : "–", U = Sn(r == null ? void 0 : r.states, o), S = U === null ? "#9fb5c7" : aa(U), B = m || ((ht = A == null ? void 0 : A.attributes) == null ? void 0 : ht.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (I) => {
    I.stopPropagation(), h == null || h();
  }, role: h ? "button" : void 0, "aria-label": B, children: [
    /* @__PURE__ */ c.jsx("circle", { r: j ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ c.jsx("circle", { r: j ? 3 : 5, fill: S })
  ] });
  if (y === "chart") {
    const I = O.length ? Math.min(...O) : 0, ot = O.length ? Math.max(...O) : 1, Et = O.map((Tt, Ot) => `${-39 + (O.length === 1 ? 0 : Ot / (O.length - 1)) * 78},${-1 - (Tt - I) / (ot - I || 1) * 20}`).join(" ");
    return /* @__PURE__ */ c.jsxs("g", { className: "es-sensor-hit", onClick: (Tt) => {
      Tt.stopPropagation(), h == null || h();
    }, role: h ? "button" : void 0, "aria-label": B, children: [
      /* @__PURE__ */ c.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ c.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      Et && /* @__PURE__ */ c.jsx("polyline", { points: Et, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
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
    /* @__PURE__ */ c.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: S }),
    /* @__PURE__ */ c.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: q }),
    /* @__PURE__ */ c.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: B.length > 14 ? B.slice(0, 13) + "…" : B })
  ] });
}
const Ku = 1100, Ju = 710, Aa = (o, m, y) => Math.max(m, Math.min(y, o));
function wp({ device: o, index: m, states: y, hass: r, onOpenSensor: h }) {
  const j = "es-gradient-" + m, O = o.temperatures.map((q) => ({ height: q.height, value: Sn(y, q.entityId), id: q.id, label: q.label })).sort((q, U) => q.height - U.height), N = O.filter((q) => q.value !== null), A = o.height - 35;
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
    /* @__PURE__ */ c.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: A, rx: "9", fill: "url(#es-steel-" + m + ")" }),
    /* @__PURE__ */ c.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: A - 8, rx: "4", fill: "url(#" + j + ")" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ c.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + A, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    O.map((q) => {
      var U, S;
      return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + q.height / 100 * (A - 8)})`, children: [
        /* @__PURE__ */ c.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ c.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ c.jsx($o, { entityId: ((U = o.temperatures.find((B) => B.id === q.id)) == null ? void 0 : U.entityId) || "", label: q.label, display: ((S = o.temperatures.find((B) => B.id === q.id)) == null ? void 0 : S.display) || "value", hass: r, insideTank: !0, onOpen: () => {
          var B;
          return h == null ? void 0 : h({ entityId: ((B = o.temperatures.find((at) => at.id === q.id)) == null ? void 0 : B.entityId) || "", label: o.name + " · " + q.label });
        } }) })
      ] }, q.id);
    })
  ] });
}
function Cp({ device: o, states: m, index: y, hass: r, onOpenSensor: h }) {
  var A, q, U, S, B;
  const j = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", O = o.type === "gebaude" || o.type === "wohnhaus", N = Sn(m, o.entityId || "");
  if (O && o.type === "gebaude") return /* @__PURE__ */ c.jsx($u, { device: o });
  if (O && o.type === "wohnhaus") return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: "0 0 360 236", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ c.jsx($u, { device: { ...o, width: 360, height: 236 } }) }),
    /* @__PURE__ */ c.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const at = o.entityId ? (A = m == null ? void 0 : m[o.entityId]) == null ? void 0 : A.state : void 0, jt = at && !["unknown", "unavailable"].includes(at) ? at : "–", ht = N === null ? jt || "–" : N.toFixed(1) + "°C";
    return /* @__PURE__ */ c.jsxs("g", { children: [
      /* @__PURE__ */ c.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ c.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ c.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: N === null ? "#9db4c5" : aa(N) }),
      /* @__PURE__ */ c.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: ht }),
      /* @__PURE__ */ c.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ c.jsxs("g", { children: [
    /* @__PURE__ */ c.jsx("rect", { width: o.width, height: o.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    j ? /* @__PURE__ */ c.jsx(wp, { device: o, states: m, index: y, hass: r, onOpenSensor: h }) : /* @__PURE__ */ c.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ c.jsx($u, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ c.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ c.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ c.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ c.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((U = (q = r == null ? void 0 : r.states) == null ? void 0 : q[o.entityId || ""]) == null ? void 0 : U.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((B = (S = r == null ? void 0 : r.states) == null ? void 0 : S[o.entityId || ""]) == null ? void 0 : B.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ c.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9})`, children: /* @__PURE__ */ c.jsx($o, { entityId: o.entityId, label: o.name, display: o.display, hass: r, onOpen: () => h == null ? void 0 : h({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function Q0({
  plant: o,
  states: m,
  hass: y,
  onOpenSensor: r,
  onOpenDevice: h,
  editing: j = !1,
  selectedDevice: O,
  selectedLine: N,
  onPickDevice: A,
  onPickPort: q,
  onConnectPorts: U,
  portEditing: S = !1,
  onMovePort: B,
  onPickLine: at,
  onPickLineSensor: jt,
  onMoveDevice: ht,
  onAssignParent: I,
  onResizeDevice: ot,
  onMoveWaypoint: Et,
  onAddWaypoint: Tt
}) {
  const Ot = qt.useRef(null), _t = qt.useRef(null), [ut, et] = qt.useState(null);
  function it(Z) {
    var H;
    const V = (H = Ot.current) == null ? void 0 : H.getScreenCTM();
    if (!V || !Ot.current) return null;
    const w = Ot.current.createSVGPoint();
    w.x = Z.clientX, w.y = Z.clientY;
    const M = w.matrixTransform(V.inverse());
    return { x: M.x, y: M.y };
  }
  function Kt(Z, V, w, M) {
    var yt;
    if (!j) return;
    Z.stopPropagation();
    const H = it(Z);
    if (!H) return;
    const Y = o.devices.find((Wt) => Wt.id === V), X = o.lines.find((Wt) => Wt.id === V);
    w === "device" && (A == null || A(V)), _t.current = {
      type: w,
      id: V,
      index: M,
      start: H,
      origin: w === "waypoint" ? (X == null ? void 0 : X.waypoints[M || 0]) || H : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (yt = Ot.current) == null || yt.setPointerCapture(Z.pointerId);
  }
  function W(Z, V, w) {
    var Y;
    if (!j) return;
    Z.stopPropagation();
    const M = it(Z);
    if (!M) return;
    const H = S && O === V.id;
    _t.current = { type: H ? "port-adjust" : "port", id: V.id, portId: w.id, start: M, origin: M }, H || et({ from: Ma(V, w), to: M }), (Y = Ot.current) == null || Y.setPointerCapture(Z.pointerId);
  }
  function Nt(Z, V) {
    const w = it(Z);
    let M = !1;
    if (w && V.portId)
      for (const H of o.devices) {
        for (const Y of H.ports) {
          const X = Ma(H, Y);
          if (H.id !== V.id && Math.hypot(w.x - X.x, w.y - X.y) < 19) {
            U == null || U(V.id, V.portId, H.id, Y.id), M = !0;
            break;
          }
        }
        if (M) break;
      }
    !M && V.portId && Math.hypot(((w == null ? void 0 : w.x) || 0) - V.start.x, ((w == null ? void 0 : w.y) || 0) - V.start.y) < 14 && (q == null || q(V.id, V.portId)), et(null);
  }
  function Zt(Z) {
    const V = _t.current, w = it(Z);
    if (!V || !w) return;
    if (V.type === "port") {
      et((Y) => Y ? { ...Y, to: w } : null);
      return;
    }
    if (V.type === "port-adjust" && V.portId) {
      const Y = o.devices.find((de) => de.id === V.id);
      if (!Y) return;
      const X = [
        { side: "left", v: Math.abs(w.x - Y.x) },
        { side: "right", v: Math.abs(w.x - (Y.x + Y.width)) },
        { side: "top", v: Math.abs(w.y - Y.y) },
        { side: "bottom", v: Math.abs(w.y - (Y.y + Y.height)) }
      ];
      X.sort((de, p) => de.v - p.v);
      const yt = X[0].side, Wt = yt === "left" || yt === "right" ? (w.y - Y.y) / Y.height : (w.x - Y.x) / Y.width;
      B == null || B(Y.id, V.portId, yt, Math.round(Aa(Wt * 100, 0, 100)));
      return;
    }
    const M = w.x - V.start.x, H = w.y - V.start.y;
    V.type === "device" && (ht == null || ht(V.id, Aa(V.origin.x + M, 0, Ku - 60), Aa(V.origin.y + H, 0, Ju - 60))), V.type === "resize" && (ot == null || ot(V.id, Aa((V.width || 120) + M, 65, 420), Aa((V.height || 130) + H, 70, 440))), V.type === "waypoint" && V.index !== void 0 && (Et == null || Et(V.id, V.index, { x: Aa(V.origin.x + M, 0, Ku), y: Aa(V.origin.y + H, 0, Ju) }));
  }
  function Bt(Z) {
    var V, w;
    if (((V = _t.current) == null ? void 0 : V.type) === "port" && Nt(Z, _t.current), ((w = _t.current) == null ? void 0 : w.type) === "device") {
      const M = o.devices.find((H) => {
        var Y;
        return H.id === ((Y = _t.current) == null ? void 0 : Y.id);
      });
      if (M && M.type !== "gebaude") {
        const H = M.x + M.width / 2, Y = M.y + M.height / 2, X = [...o.devices].reverse().find((yt) => yt.type === "gebaude" && H > yt.x + 12 && H < yt.x + yt.width - 12 && Y > yt.y + 30 && Y < yt.y + yt.height - 12);
        I == null || I(M.id, X == null ? void 0 : X.id);
      }
    }
    _t.current = null, Z.currentTarget.hasPointerCapture(Z.pointerId) && Z.currentTarget.releasePointerCapture(Z.pointerId);
  }
  return /* @__PURE__ */ c.jsxs(
    "svg",
    {
      ref: Ot,
      viewBox: `0 0 ${Ku} ${Ju}`,
      className: "es-studio-svg" + (j ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: Zt,
      onPointerUp: Bt,
      onPointerCancel: Bt,
      children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ c.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }) }),
        j && /* @__PURE__ */ c.jsx("rect", { width: Ku, height: Ju, fill: "url(#es-studio-grid)" }),
        o.lines.map((Z) => {
          const V = Mp(o, Z);
          if (V.length < 2) return null;
          const w = V.map((H) => `${H.x},${H.y}`).join(" "), M = Z.medium === "electric" ? "#dfbf75" : Z.role === "return" ? "#4f93ca" : "#dd6855";
          return /* @__PURE__ */ c.jsxs("g", { className: j ? "es-studio-line-edit" : "", children: [
            j && /* @__PURE__ */ c.jsx("polyline", { points: w, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, Z.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (H) => {
              H.stopPropagation(), at == null || at(Z.id);
            }, onDoubleClick: (H) => {
              if (!Tt) return;
              const Y = it(H);
              Y && Tt(Z.id, Y);
            } }),
            /* @__PURE__ */ c.jsx("polyline", { points: w, fill: "none", stroke: M, strokeWidth: Z.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            Z.sensors.map((H) => {
              const Y = Op(V, H.position);
              return Sn(m, H.entityId), /* @__PURE__ */ c.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (X) => {
                j && (X.stopPropagation(), at == null || at(Z.id), jt == null || jt(Z.id, H.id));
              }, className: j ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ c.jsx($o, { entityId: H.entityId, label: H.label, display: H.display, hass: y, onOpen: () => r == null ? void 0 : r({ entityId: H.entityId, label: H.label, display: H.display }) }) }, H.id);
            }),
            j && N === Z.id && Z.waypoints.map((H, Y) => /* @__PURE__ */ c.jsx("rect", { x: H.x - 7, y: H.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (X) => Kt(X, Z.id, "waypoint", Y) }, Y))
          ] }, Z.id);
        }),
        ut && /* @__PURE__ */ c.jsx("path", { d: `M${ut.from.x} ${ut.from.y} L${ut.to.x} ${ut.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((Z, V) => (Z.type === "gebaude" ? -1 : 0) - (V.type === "gebaude" ? -1 : 0)).map((Z, V) => /* @__PURE__ */ c.jsxs("g", { transform: `translate(${Z.x},${Z.y})`, className: j ? "es-studio-object-edit" : "es-studio-object-view", onClick: (w) => {
          j || (w.stopPropagation(), h == null || h(Z.id));
        }, children: [
          /* @__PURE__ */ c.jsx("rect", { x: "-3", y: "-3", width: Z.width + 6, height: Z.height + 6, rx: "14", fill: "none", stroke: O === Z.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ c.jsx(Cp, { device: Z, states: m, index: V, hass: y, onOpenSensor: j ? void 0 : r }),
          j && /* @__PURE__ */ c.jsx("rect", { x: "0", y: "0", width: Z.width, height: Z.type === "gebaude" ? 87 : (Z.type === "wohnhaus", Z.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (w) => Kt(w, Z.id, "device") }),
          j && Z.ports.map((w) => {
            const M = Ma(Z, w);
            return /* @__PURE__ */ c.jsxs("g", { transform: `translate(${M.x - Z.x},${M.y - Z.y})`, className: "es-studio-port", style: { cursor: S && O === Z.id ? "move" : "crosshair" }, onPointerDown: (H) => W(H, Z, w), children: [
              /* @__PURE__ */ c.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ c.jsx("circle", { r: "6", fill: w.medium === "electric" ? "#e1ba72" : w.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, w.id);
          }),
          j && O === Z.id && /* @__PURE__ */ c.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (w) => Kt(w, Z.id, "resize"), children: [
            /* @__PURE__ */ c.jsx("rect", { x: Z.width - 14, y: Z.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ c.jsx("path", { d: `M${Z.width - 9} ${Z.height + 2}l11 -11 M${Z.width - 2} ${Z.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, Z.id))
      ]
    }
  );
}
function Dp({ plant: o, device: m, hass: y, onClose: r, onSensor: h }) {
  const j = ["schichtspeicher", "warmwasserspeicher"].includes(m.type), O = o.lines.filter((A) => A.fromId === m.id || A.toId === m.id), N = [...m.temperatures].filter((A) => Sn(y == null ? void 0 : y.states, A.entityId) !== null).sort((A, q) => A.height - q.height);
  return /* @__PURE__ */ c.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ c.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ c.jsx("h2", { children: m.name }),
        /* @__PURE__ */ c.jsx("span", { children: m.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: r, "aria-label": "Schließen", children: /* @__PURE__ */ c.jsx(q0, { size: 20 }) })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-object-preview", children: j ? /* @__PURE__ */ c.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ c.jsx("defs", { children: /* @__PURE__ */ c.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: N.length === 0 ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ c.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : N.map((A) => /* @__PURE__ */ c.jsx("stop", { offset: A.height + "%", stopColor: aa(Sn(y == null ? void 0 : y.states, A.entityId)) }, A.id)) }) }),
        /* @__PURE__ */ c.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ c.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ c.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ c.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": m.name, children: /* @__PURE__ */ c.jsx($u, { device: { ...m, width: 140, height: 130 } }) }) }),
      m.type === "wohnhaus" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(C0, { size: 16 }),
          " Gebäudeausstattung (",
          (m.houseAddons || []).length,
          ")"
        ] }),
        (m.houseAddons || []).filter((A) => A.enabled !== !1).length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (m.houseAddons || []).filter((A) => A.enabled !== !1).map((A) => A.entityId ? /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: A.entityId, label: m.name + " · " + A.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: A.label }),
          /* @__PURE__ */ c.jsx("strong", { children: Wu(y, A.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, A.id) : /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: A.label }),
          /* @__PURE__ */ c.jsx("strong", { children: A.kind === "pv" ? (A.cols || 4) * (A.rows || 2) + " Module" : "–" })
        ] }, A.id))
      ] }),
      j && m.volumeLiters !== void 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ c.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ c.jsxs("strong", { children: [
          m.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      m.entityId && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: m.entityId, label: m.name }), children: [
        /* @__PURE__ */ c.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ c.jsx("strong", { children: Wu(y, m.entityId) }),
        /* @__PURE__ */ c.jsx("span", { children: "›" })
      ] }),
      m.temperatures.length > 0 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          /* @__PURE__ */ c.jsx(Y0, { size: 16 }),
          " Temperaturen"
        ] }),
        m.temperatures.map((A) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => h({ entityId: A.entityId, label: m.name + " · " + A.label }), children: [
          /* @__PURE__ */ c.jsx("span", { children: A.label }),
          /* @__PURE__ */ c.jsx("strong", { children: Wu(y, A.entityId) }),
          /* @__PURE__ */ c.jsx("span", { children: "›" })
        ] }, A.id))
      ] }),
      /* @__PURE__ */ c.jsxs("h3", { children: [
        /* @__PURE__ */ c.jsx(C0, { size: 16 }),
        " Verbindungen (",
        O.length,
        ")"
      ] }),
      O.length === 0 && /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      O.map((A) => {
        const q = o.devices.find((U) => U.id === (A.fromId === m.id ? A.toId : A.fromId));
        return /* @__PURE__ */ c.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ c.jsx("span", { children: A.medium === "electric" ? "Strom" : A.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ c.jsx("strong", { children: (q == null ? void 0 : q.name) || "Verbindung" })
        ] }, A.id);
      }),
      /* @__PURE__ */ c.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Yo = (o, m) => {
  var r;
  const y = o == null ? void 0 : o[m];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((r = y.attributes) != null && r.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, Up = (o) => o === "wohnhaus" ? rp : ["pv_anlage", "wechselrichter"].includes(o) ? mp : ["batteriespeicher"].includes(o) ? up : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? Y0 : G0;
function Hp({ plant: o, states: m, onSelect: y, onClose: r }) {
  const h = o.devices.filter((O) => ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"].includes(O.type)), j = o.devices.filter((O) => O.type === "wohnhaus");
  return /* @__PURE__ */ c.jsxs("aside", { className: "es-flow-sidebar", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ c.jsxs("span", { children: [
        /* @__PURE__ */ c.jsx(fp, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: r, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ c.jsx(cp, { size: 17 }) })
    ] }),
    /* @__PURE__ */ c.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    h.length === 0 && /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge im Editor ein Haus oder ein Energiegerät hinzu. Hier erscheinen deine Systeme." }),
    /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-list", children: h.map((O) => {
      const N = Up(O.type), A = O.temperatures.find((q) => q.entityId);
      return /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => y(O.id), className: "es-flow-sidebar-item", children: [
        /* @__PURE__ */ c.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ c.jsx(N, { size: 16 }) }),
        /* @__PURE__ */ c.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
          O.name,
          /* @__PURE__ */ c.jsx("small", { children: O.type === "wohnhaus" ? "Gebäude" : O.type.replaceAll("_", " ") })
        ] }),
        /* @__PURE__ */ c.jsx("strong", { children: O.entityId ? Yo(m, O.entityId) : A ? Yo(m, A.entityId) : "›" })
      ] }, O.id);
    }) }),
    j.some((O) => (O.houseAddons || []).length > 0) && /* @__PURE__ */ c.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ c.jsx("h4", { children: "Dach & Gebäude" }),
      j.flatMap((O) => (O.houseAddons || []).filter((N) => N.enabled !== !1).map((N) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => y(O.id), children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          N.kind === "pv" ? "☀" : N.kind === "wallbox" ? "ϟ" : N.kind === "klima" ? "❄" : "◉",
          " ",
          N.label
        ] }),
        /* @__PURE__ */ c.jsx("b", { children: N.entityId ? Yo(m, N.entityId) : "›" })
      ] }, N.id)))
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const qo = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, Go = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, Zo = (o, m) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : m, Vo = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, Xo = { pv: "PV-Modulfeld", wallbox: "Wallbox", klima: "Klima-Außengerät", speicher: "Pufferspeicher" }, Qo = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, U0 = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function H0({ value: o, min: m, max: y, onCommit: r }) {
  const [h, j] = Gt.useState(String(Math.round(o)));
  Gt.useEffect(() => j(String(Math.round(o))), [o]);
  const O = () => {
    const N = Number(h);
    Number.isFinite(N) ? r(Math.max(m, Math.min(y, N))) : j(String(Math.round(o)));
  };
  return /* @__PURE__ */ c.jsx(
    "input",
    {
      type: "number",
      min: m,
      max: y,
      value: h,
      onChange: (N) => j(N.target.value),
      onBlur: O,
      onKeyDown: (N) => {
        N.key === "Enter" && N.currentTarget.blur();
      }
    }
  );
}
function Rp({ plant: o, states: m, onSave: y, onClose: r, forceSave: h = !1 }) {
  var Ne;
  const [j, O] = qt.useState(() => structuredClone(o)), [N, A] = qt.useState(null), [q, U] = qt.useState(null), [S, B] = qt.useState(null), [at, jt] = qt.useState("all"), [ht, I] = qt.useState(""), [ot, Et] = qt.useState(!1), [Tt, Ot] = qt.useState(!1), [_t, ut] = qt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [et, it] = qt.useState(!0), [Kt, W] = qt.useState(!0), [Nt, Zt] = qt.useState(!1), [Bt, Z] = qt.useState(!1), V = qt.useMemo(() => Object.entries(m || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [m]), w = qt.useMemo(() => _a.filter((d) => (at === "all" || Zo(d.id, d.kind) === at) && d.label.toLowerCase().includes(ht.toLowerCase())), [at, ht]), M = j.devices.find((d) => d.id === N), H = j.lines.find((d) => d.id === q), Y = (d) => {
    O((E) => d(E)), Et(!0);
  }, X = (d) => {
    N && Y((E) => ({ ...E, devices: E.devices.map((R) => R.id === N ? { ...R, ...d } : R) }));
  }, yt = (d) => {
    q && Y((E) => ({ ...E, lines: E.lines.map((R) => R.id === q ? { ...R, ...d } : R) }));
  }, Wt = (d, E) => {
    if (!M) return;
    const R = M.ports.map((P) => P.id === d ? { ...P, ...E } : P);
    X({ ports: R });
  }, de = (d, E) => {
    M && X({ temperatures: M.temperatures.map((R) => R.id === d ? { ...R, ...E } : R) });
  }, p = (d) => {
    const E = j.devices.length, R = j.devices.find((Xt) => Xt.id === N && Xt.type === "gebaude"), P = d !== "gebaude" && d !== "wohnhaus" ? R : void 0, bt = V0(d, P ? P.x + 70 : 55 + E % 5 * 170, P ? P.y + 95 : 65 + Math.floor(E / 5) % 3 * 160);
    P && (bt.parentId = P.id), Y((Xt) => ({ ...Xt, devices: [...Xt.devices, bt] })), A(bt.id), U(null), W(!0), ut("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, L = (d, E) => {
    if (!S) {
      B({ device: d, port: E }), ut("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const R = D0(j, S.device, S.port, d, E);
      Y((P) => ({ ...P, lines: [...P.lines, R] })), U(R.id), A(null), ut("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (R) {
      ut(R instanceof Error ? R.message : "Verbindung nicht möglich");
    }
    B(null);
  }, $ = async () => {
    Ot(!0);
    try {
      await y(vi(j)), Et(!1), r();
    } catch (d) {
      ut("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      Ot(!1);
    }
  }, J = () => {
    M ? (Y((d) => ({ ...d, lines: d.lines.filter((E) => E.fromId !== M.id && E.toId !== M.id), devices: d.devices.filter((E) => E.id !== M.id).map((E) => E.parentId === M.id ? { ...E, parentId: void 0 } : E) })), A(null)) : H && (Y((d) => ({ ...d, lines: d.lines.filter((E) => E.id !== H.id) })), U(null));
  }, vt = () => {
    const d = new Blob([JSON.stringify(j, null, 2)], { type: "application/json" }), E = URL.createObjectURL(d), R = document.createElement("a");
    R.href = E, R.download = "energy-studio-anlage.json", R.click(), setTimeout(() => URL.revokeObjectURL(E), 2e3);
  }, xt = async (d) => {
    var R;
    const E = (R = d.currentTarget.files) == null ? void 0 : R[0];
    if (E) {
      try {
        const P = vi(JSON.parse(await E.text()));
        O(P), Et(!0), A(null), U(null), B(null), ut("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (P) {
        ut(P instanceof Error ? P.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, mt = (d, E) => {
    H && yt({ sensors: H.sensors.map((R) => R.id === d ? { ...R, ...E } : R) });
  }, K = () => {
    var E;
    if (!M) return;
    const d = ((E = _a.find((R) => R.id === M.type)) == null ? void 0 : E.kind) === "electric" ? "electric" : "thermal";
    X({ ports: [...M.ports, { id: qo(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, lt = (d) => {
    M && (X({ ports: M.ports.filter((E) => E.id !== d) }), Y((E) => ({ ...E, lines: E.lines.filter((R) => !(R.fromId === M.id && R.fromPort === d) && !(R.toId === M.id && R.toPort === d)) })));
  }, We = (d, E, R, P) => {
    try {
      const bt = D0(j, d, E, R, P);
      Y((Xt) => ({ ...Xt, lines: [...Xt.lines, bt] })), U(bt.id), A(null), B(null), W(!0), ut("Verbindung erstellt");
    } catch (bt) {
      ut(bt instanceof Error ? bt.message : "Verbindung nicht möglich");
    }
  }, jn = (d) => {
    U(d), A(null), W(!0);
  }, _l = (d) => {
    A(d), U(null), W(!0);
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
      /* @__PURE__ */ c.jsx("button", { title: "Komponenten", onClick: () => it((d) => !d), type: "button", children: "＋" }),
      /* @__PURE__ */ c.jsx("button", { title: "Eigenschaften", onClick: () => W((d) => !d), type: "button", children: "⚙" }),
      /* @__PURE__ */ c.jsx("button", { title: "Anlage als JSON sichern", onClick: vt, type: "button", children: "↓" }),
      /* @__PURE__ */ c.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ c.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          xt(d);
        } })
      ] }),
      /* @__PURE__ */ c.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (O({ schema: 2, name: j.name, devices: [], lines: [] }), Et(!0), A(null), U(null), B(null), ut("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-save", type: "button", onClick: $, disabled: !ot && !h || Tt, children: Tt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ c.jsx("button", { className: "studio-close", type: "button", onClick: r, children: "Schließen" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "studio-panels", children: [
      et && /* @__PURE__ */ c.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ c.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ c.jsx("span", { className: "studio-palette-count", children: w.length })
        ] }),
        /* @__PURE__ */ c.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: ht, onChange: (d) => I(d.target.value) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-category-nav", children: Object.entries(Go).map(([d, E]) => /* @__PURE__ */ c.jsxs("button", { type: "button", className: at === d ? "active" : "", onClick: () => jt(d), children: [
          d === "all" ? "▦" : Vo[d],
          " ",
          /* @__PURE__ */ c.jsx("span", { children: E })
        ] }, d)) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-catalog", children: (at === "all" && !ht ? Object.keys(Go).filter((d) => d !== "all") : ["results"]).map((d) => /* @__PURE__ */ c.jsxs("section", { className: "studio-catalog-section", children: [
          d !== "results" && /* @__PURE__ */ c.jsxs("h4", { children: [
            Vo[d],
            " ",
            Go[d]
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-catalog-items", children: w.filter((E) => d === "results" || Zo(E.id, E.kind) === d).map((E) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => p(E.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-symbol", children: Vo[Zo(E.id, E.kind)] }),
            /* @__PURE__ */ c.jsx("span", { children: E.label }),
            /* @__PURE__ */ c.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, E.id)) })
        ] }, d)) })
      ] }),
      /* @__PURE__ */ c.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ c.jsx("strong", { children: j.name }),
          /* @__PURE__ */ c.jsx("span", { children: S ? "● Zielanschluss wählen" : "Ziehen · Verbinden · Skalieren" }),
          S && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            B(null), ut("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ c.jsx(
          Q0,
          {
            plant: j,
            states: m,
            editing: !0,
            selectedDevice: N,
            selectedLine: q,
            onPickDevice: _l,
            onPickLine: jn,
            onPickPort: L,
            onConnectPorts: We,
            portEditing: Bt && !!N,
            onMovePort: (d, E, R, P) => Y((bt) => ({ ...bt, devices: bt.devices.map((Xt) => Xt.id === d ? { ...Xt, ports: Xt.ports.map((Be) => Be.id === E ? { ...Be, side: R, height: P } : Be) } : Xt) })),
            onPickLineSensor: (d, E) => {
              U(d), W(!0);
            },
            onMoveDevice: (d, E, R) => Y((P) => {
              const bt = P.devices.find((he) => he.id === d);
              if (!bt) return P;
              const Xt = E - bt.x, Be = R - bt.y;
              return { ...P, devices: P.devices.map((he) => he.id === d ? { ...he, x: E, y: R } : bt.type === "gebaude" && he.parentId === d ? { ...he, x: he.x + Xt, y: he.y + Be } : he) };
            }),
            onAssignParent: (d, E) => Y((R) => ({ ...R, devices: R.devices.map((P) => P.id === d ? { ...P, parentId: E } : P) })),
            onResizeDevice: (d, E, R) => Y((P) => ({ ...P, devices: P.devices.map((bt) => bt.id === d ? { ...bt, width: E, height: R } : bt) })),
            onMoveWaypoint: (d, E, R) => Y((P) => ({ ...P, lines: P.lines.map((bt) => bt.id === d ? { ...bt, waypoints: bt.waypoints.map((Xt, Be) => Be === E ? R : Xt) } : bt) })),
            onAddWaypoint: (d, E) => Y((R) => ({ ...R, lines: R.lines.map((P) => P.id === d ? { ...P, waypoints: [...P.waypoints, E] } : P) }))
          }
        ) }),
        /* @__PURE__ */ c.jsx("div", { className: "studio-message", children: _t })
      ] }),
      Kt && /* @__PURE__ */ c.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ c.jsx("h3", { children: "Eigenschaften" }),
        M ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsx("p", { className: "studio-kind", children: (Ne = _a.find((d) => d.id === M.type)) == null ? void 0 : Ne.label }),
          M.type !== "gebaude" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ c.jsxs("select", { value: M.parentId || "", onChange: (d) => X({ parentId: d.target.value || void 0 }), children: [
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
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => it(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          M.type === "wohnhaus" && /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ c.jsx("strong", { children: "⌂ Gebäudeausstattung" }),
            /* @__PURE__ */ c.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ c.jsx("div", { className: "studio-addon-actions", children: Object.keys(Xo).map((d) => /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => X({ houseAddons: [...M.houseAddons || [], { id: qo(), kind: d, label: Xo[d] + " " + ((M.houseAddons || []).filter((E) => E.kind === d).length + 1), x: d === "pv" ? 25 : d === "wallbox" ? 80 : d === "klima" ? 65 : 40, y: d === "pv" ? 14 : 70, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              Xo[d]
            ] }, d)) }),
            (M.houseAddons || []).map((d) => /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ c.jsxs("summary", { children: [
                d.enabled === !1 ? "○" : "●",
                " ",
                d.label
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, label: E.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ c.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, enabled: E.target.checked } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, x: Math.min(100, Math.max(0, Number(E.target.value) || 0)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, y: Math.min(100, Math.max(0, Number(E.target.value) || 0)) } : R) }) })
                ] })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, cols: Math.min(12, Math.max(1, Number(E.target.value) || 1)) } : R) }) })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, rows: Math.min(8, Math.max(1, Number(E.target.value) || 1)) } : R) }) })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (E) => X({ houseAddons: M.houseAddons.map((R) => R.id === d.id ? { ...R, entityId: E.target.value } : R) }) })
              ] }),
              /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: () => X({ houseAddons: M.houseAddons.filter((E) => E.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ c.jsx("input", { value: M.name, onChange: (d) => X({ name: d.target.value }) })
          ] }),
          M.entityId && /* @__PURE__ */ c.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ c.jsx("select", { value: M.display || "value", onChange: (d) => X({ display: d.target.value }), children: Object.entries(Qo).map(([d, E]) => /* @__PURE__ */ c.jsx("option", { value: d, children: E }, d)) })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ c.jsx(H0, { value: M.width, min: 65, max: 800, onCommit: (d) => X({ width: d }) }, M.id + "-w")
            ] }),
            /* @__PURE__ */ c.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ c.jsx(H0, { value: M.height, min: 70, max: 650, onCommit: (d) => X({ height: d }) }, M.id + "-h")
            ] })
          ] }),
          U0(M.type) && /* @__PURE__ */ c.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ c.jsx("input", { type: "number", min: "1", value: M.volumeLiters || 0, onChange: (d) => X({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(M.type) && /* @__PURE__ */ c.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ c.jsx("input", { type: "checkbox", checked: M.showStatus !== !1, onChange: (d) => X({ showStatus: d.target.checked }) })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ c.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: M.entityId || "", onChange: (d) => X({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ c.jsxs("button", { type: "button", className: "studio-section-toggle" + (Bt ? " active" : ""), onClick: () => Z((d) => !d), children: [
            "◎ Anschlüsse (",
            M.ports.length,
            ") ",
            Bt ? "· Ziehen aktiv" : "⌄"
          ] }),
          Bt && /* @__PURE__ */ c.jsxs("div", { className: "studio-collapsible", children: [
            M.ports.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => lt(d.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => Wt(d.id, { label: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ c.jsxs("select", { value: d.role, disabled: d.medium === "electric", onChange: (E) => Wt(d.id, { role: E.target.value }), children: [
                    /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ c.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ c.jsxs("select", { value: d.side, onChange: (E) => Wt(d.id, { side: E.target.value }), children: [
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
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (E) => Wt(d.id, { height: Number(E.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: K, children: "＋ Anschluss" })
          ] }),
          U0(M.type) && /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              M.temperatures.length,
              ")"
            ] }),
            M.temperatures.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => X({ temperatures: M.temperatures.filter((E) => E.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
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
                /* @__PURE__ */ c.jsx("select", { value: d.display || "value", onChange: (E) => de(d.id, { display: E.target.value }), children: Object.entries(Qo).map(([E, R]) => /* @__PURE__ */ c.jsx("option", { value: E, children: R }, E)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (E) => de(d.id, { height: Number(E.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => X({ temperatures: [...M.temperatures, { id: qo(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: J, children: "✕ Löschen" })
        ] }) : H ? /* @__PURE__ */ c.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ c.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            H.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          H.medium === "thermal" && /* @__PURE__ */ c.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ c.jsxs("select", { value: H.role, onChange: (d) => yt({ role: d.target.value }), children: [
              /* @__PURE__ */ c.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ c.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ c.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("label", { children: [
            "Dicke der Leitung: ",
            H.width,
            "px",
            /* @__PURE__ */ c.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: H.width, onChange: (d) => yt({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ c.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => {
            const d = j.devices.find((R) => R.id === H.fromId), E = j.devices.find((R) => R.id === H.toId);
            yt({ waypoints: [...H.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((E == null ? void 0 : E.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((E == null ? void 0 : E.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          H.waypoints.map((d, E) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ c.jsxs("span", { children: [
              E + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ waypoints: H.waypoints.filter((R, P) => P !== E) }), children: "×" })
          ] }, E)),
          /* @__PURE__ */ c.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ c.jsxs("summary", { children: [
              "◎ Sensoren (",
              H.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt(Ap(H)), children: "＋ Sensor an Leitung" }),
            H.sensors.map((d) => /* @__PURE__ */ c.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ c.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ c.jsx("strong", { children: d.label }),
                /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => yt({ sensors: H.sensors.filter((E) => E.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ c.jsx("input", { value: d.label, onChange: (E) => mt(d.id, { label: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ c.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (E) => mt(d.id, { entityId: E.target.value }) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ c.jsx("select", { value: d.display || "value", onChange: (E) => mt(d.id, { display: E.target.value }), children: Object.entries(Qo).map(([E, R]) => /* @__PURE__ */ c.jsx("option", { value: E, children: R }, E)) })
              ] }),
              /* @__PURE__ */ c.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ c.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (E) => mt(d.id, { position: Number(E.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-danger", onClick: J, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ c.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ c.jsx("datalist", { id: "studio-entities", children: V.map(([d, E]) => {
          var R;
          return /* @__PURE__ */ c.jsx("option", { value: d, label: ((R = E.attributes) == null ? void 0 : R.friendly_name) || d }, d);
        }) }),
        Nt && /* @__PURE__ */ c.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ c.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ c.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ c.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => Zt((d) => !d), children: Nt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const k0 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}", Lp = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}';
function Ko(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function Bp(o) {
  try {
    if (o.plant) {
      const m = Tp(o.plant);
      return m.devices.length === 7 && m.pipes.length === 5 && m.devices.every((r) => {
        var j;
        const h = Z0.devices.find((O) => O.id === r.id);
        return h && h.type === r.type && h.name === r.name && h.x === r.x && h.y === r.y && !((j = r.bindings) != null && j.primary);
      }) ? structuredClone(ko) : _p(m);
    }
  } catch {
  }
  return structuredClone(ko);
}
function R0(o) {
  try {
    const m = localStorage.getItem(Ko(o));
    if (m) {
      const y = vi(JSON.parse(m));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((h) => {
        const j = Z0.devices.find((O) => O.id === h.id);
        return j && j.name === h.name && j.x === h.x && j.y === h.y && !h.entityId && !h.parentId && h.temperatures.every((O) => !O.entityId);
      }) ? structuredClone(ko) : y;
    }
  } catch (m) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", m);
  }
  return Bp(o);
}
function L0(o, m) {
  var r, h;
  if (!m) return "–";
  const y = (r = o == null ? void 0 : o.states) == null ? void 0 : r[m];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((h = y.attributes) != null && h.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function Yp({ config: o, hass: m }) {
  var Kt;
  const [y, r] = Gt.useState(null), [h, j] = Gt.useState(null), O = Gt.useRef(null), [N, A] = Gt.useState(() => R0(o)), [q, U] = Gt.useState(!1), [S, B] = Gt.useState(!0), [at, jt] = Gt.useState(""), [ht, I] = Gt.useState("loading"), [ot, Et] = Gt.useState(!1), Tt = Gt.useRef(0), Ot = Gt.useRef(null), _t = o.project_id || "main";
  Gt.useEffect(() => {
    let W = !0;
    const Nt = R0(o);
    A(Nt), I("loading"), Et(!1), Tt.current = 0;
    const Zt = m == null ? void 0 : m.callWS;
    if (!Zt) {
      I("local");
      return;
    }
    return Zt({ type: "energy_studio/get_plant", project_id: _t }).then((Bt) => {
      W && (Tt.current = Bt.revision, Bt.plant && A(vi(Bt.plant)), Et(!Bt.plant && Nt.devices.length > 0), I("connected"), !Bt.plant && Nt.devices.length > 0 ? jt("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : jt(""));
    }).catch(() => {
      W && (I("local"), jt("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      W = !1;
    };
  }, [_t, m == null ? void 0 : m.callWS]), Gt.useEffect(() => {
    const W = Ot.current;
    W && (q && !W.open && W.showModal(), !q && W.open && W.close());
  }, [q]), Gt.useEffect(() => {
    const W = O.current;
    W && (h && !W.open && W.showModal(), !h && W.open && W.close());
  }, [h]);
  const ut = N, et = async (W) => {
    const Nt = vi(W), Zt = m == null ? void 0 : m.callWS;
    if (Zt && ht === "connected") {
      const Bt = await Zt({
        type: "energy_studio/save_plant",
        project_id: _t,
        plant: Nt,
        revision: Tt.current
      });
      Tt.current = Bt.revision, A(Nt), Et(!1);
      try {
        localStorage.setItem(Ko(o), JSON.stringify(Nt));
      } catch {
      }
      jt("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(Ko(o), JSON.stringify(Nt)), A(Nt), jt("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, it = ((Kt = m == null ? void 0 : m.user) == null ? void 0 : Kt.is_admin) !== !1;
  return Gt.createElement("ha-card", null, /* @__PURE__ */ c.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ c.jsx(G0, { size: 19 }),
        o.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ c.jsx("b", { children: "●" }),
          " ",
          m ? "Home Assistant" : "Vorschau"
        ] }),
        N.devices.length > 0 && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => B((W) => !W), title: S ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ c.jsx(dp, { size: 15 }),
          /* @__PURE__ */ c.jsx("span", { children: "Übersicht" })
        ] }),
        it && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => U(!0), children: [
          /* @__PURE__ */ c.jsx(hp, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ c.jsx("span", { className: "es-storage-state es-storage-" + ht, children: ht === "connected" ? "● HA verbunden" : ht === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    N.devices.length === 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ c.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ c.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ c.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => U(!0), children: "Anlage erstellen" })
    ] }),
    N.devices.length > 0 && /* @__PURE__ */ c.jsxs("div", { className: "es-flow-layout", children: [
      S && /* @__PURE__ */ c.jsx(Hp, { plant: N, states: m == null ? void 0 : m.states, onSelect: j, onClose: () => B(!1) }),
      /* @__PURE__ */ c.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ c.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ c.jsx(Q0, { plant: ut, states: m == null ? void 0 : m.states, hass: m, onOpenSensor: r, onOpenDevice: j }) }) })
    ] }),
    N.devices.length > 0 && /* @__PURE__ */ c.jsx("div", { className: "es-mobile", children: N.devices.map((W) => /* @__PURE__ */ c.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ c.jsx("span", { children: W.name }),
      /* @__PURE__ */ c.jsx("small", { children: W.entityId ? L0(m, W.entityId) : W.temperatures.find((Nt) => Nt.entityId) ? L0(m, W.temperatures.find((Nt) => Nt.entityId).entityId) : "–" })
    ] }, W.id)) }),
    at && /* @__PURE__ */ c.jsx("div", { className: "es-hint", children: at }),
    /* @__PURE__ */ c.jsx("dialog", { ref: O, className: "es-object-dialog", onClose: () => j(null), onClick: (W) => {
      W.target === W.currentTarget && j(null);
    }, children: h && N.devices.find((W) => W.id === h) && /* @__PURE__ */ c.jsx(
      Dp,
      {
        plant: N,
        device: N.devices.find((W) => W.id === h),
        hass: m,
        onClose: () => j(null),
        onSensor: (W) => {
          j(null), r(W);
        }
      }
    ) }),
    y && /* @__PURE__ */ c.jsx(yp, { sensor: y, hass: m, onClose: () => r(null) }),
    /* @__PURE__ */ c.jsx("dialog", { ref: Ot, className: "es-modal-dialog", onClose: () => U(!1), children: q && /* @__PURE__ */ c.jsx(Rp, { plant: N, states: m == null ? void 0 : m.states, forceSave: ot, onSave: et, onClose: () => U(!1) }, _t) })
  ] }));
}
class qp extends HTMLElement {
  constructor() {
    super();
    xn(this, "root");
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    xn(this, "homeAssistant");
    xn(this, "container");
    const y = this.attachShadow({ mode: "open" }), r = document.createElement("style");
    r.textContent = k0 + `
` + Lp, y.append(r), this.container = document.createElement("div"), y.append(this.container), this.root = ep.createRoot(this.container);
  }
  setConfig(y) {
    if (!y || y.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...y }, this.render();
  }
  set hass(y) {
    this.homeAssistant = y, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ c.jsx(Yp, { config: this.config, hass: this.homeAssistant }));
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
class Gp extends HTMLElement {
  constructor() {
    super(...arguments);
    xn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    y.textContent = k0, this.append(y);
    const r = document.createElement("div");
    r.className = "es-editor";
    const h = document.createElement("strong");
    h.textContent = "Energy Studio – Kartenoptionen", r.append(h);
    const j = (N, A, q, U) => {
      const S = document.createElement("label");
      S.textContent = N, r.append(S);
      const B = document.createElement("input");
      B.value = A, B.addEventListener("change", () => U(B.value)), r.append(B);
    };
    j("Titel", this.config.title || "Energy Studio", void 0, (N) => this.update({ title: N })), j("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (N) => this.update({ project_id: N }));
    const O = document.createElement("small");
    O.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", r.append(O), this.append(r);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", qp);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", Gp);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.8");
